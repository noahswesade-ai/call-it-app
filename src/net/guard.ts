import { sanitizeLoadout } from '@/avatar/catalog';
import { CATEGORY_BY_ID } from '@/content/categories';
import { isAllowedQuestion } from '@/content/moderation';
import { actingHostId, MAX_CUSTOM, type Action, type GameState } from '@/game/engine';
import type { Player, Question } from '@/game/types';
import type { SyncMessage } from './sync';

/**
 * Everything that arrives from another phone passes through here before the game sees it.
 * A modified copy of the app (or a broken message) can send anything, so the host only
 * accepts moves a player is allowed to make, for themselves, with sensible contents; and
 * guests only accept a game state that has the parts the screens need.
 */

const PHASES = new Set(['lobby', 'matchup', 'spin', 'betting', 'betsReveal', 'challenge', 'result', 'podium']);
const TYPES = new Set(['SPOKEN_EXACT', 'SPOKEN_CLOSEST', 'TURN_BASED', 'HOST_JUDGED', 'SUBJECT_JUDGED', 'MINIGAME']);
const NAME_MAX = 16;
const SEEN_MAX = 3000;

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const isId = (v: unknown): v is string => typeof v === 'string' && v.length > 0 && v.length <= 80 && v !== '__proto__';
const clip = (v: unknown, n: number): string => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const uuid = (v: unknown): string | undefined => (typeof v === 'string' && /^[0-9a-f-]{36}$/i.test(v) ? v : undefined);

/** A name fit to show the whole room: short, never empty, no slurs. */
export function cleanName(v: unknown): string {
  const name = clip(v, NAME_MAX);
  return name && isAllowedQuestion(name) ? name : 'Player';
}

function cleanPlayer(v: unknown): Player | undefined {
  if (!isObj(v) || !isId(v.id) || v.id.startsWith('bot-')) return undefined;
  return {
    id: v.id,
    name: cleanName(v.name),
    avatar: sanitizeLoadout(isObj(v.avatar) ? v.avatar : {}),
    isHost: false,
    playing: true,
    premium: v.premium === true,
    joinOrder: 0,
    connected: true,
    accountId: uuid(v.accountId),
  };
}

function cleanQuestion(v: unknown): Question | undefined {
  if (!isObj(v) || !isId(v.id)) return undefined;
  const prompt = clip(v.prompt, 240);
  if (!prompt || !Object.hasOwn(CATEGORY_BY_ID, String(v.category)) || !TYPES.has(String(v.type)) || !['E', 'M', 'H'].includes(String(v.difficulty))) return undefined;
  const answer = clip(v.answer, 240);
  return {
    id: v.id,
    category: v.category as Question['category'],
    type: v.type as Question['type'],
    difficulty: v.difficulty as Question['difficulty'],
    prompt,
    ...(answer ? { answer } : null),
    ...(typeof v.numericAnswer === 'number' && Number.isFinite(v.numericAnswer) ? { numericAnswer: v.numericAnswer } : null),
    ...(v.closest === true ? { closest: true } : null),
    custom: true,
  };
}

const ids = (v: unknown, max: number): string[] => (Array.isArray(v) ? v.filter(isId).slice(-max) : []);

/** Which screen of which round this is. */
export const stepKey = (s: GameState): string => `${s.round?.number ?? 0}-${s.phase}`;

/** Moves that only make sense on the screen they were made on. */
const TIED = new Set(['bet', 'judge', 'next', 'showAnswerToAll', 'skipRound', 'swapChallenger', 'regenQuestion']);

/**
 * A move sent by another phone, checked and cleaned, or undefined if it isn't allowed.
 * Times are replaced by this phone's clock: a stand-in host whose clock is wrong would
 * otherwise make the betting timer far too long or already over.
 */
export function guestAction(state: GameState, from: unknown, raw: unknown, now: number, at?: unknown): Action | undefined {
  if (!isId(from) || !isObj(raw)) return undefined;
  const a = raw as Record<string, unknown>;
  if (from === state.hostId) return undefined; // that's this phone; nobody else may speak for it
  if (a.type === 'join') {
    const player = cleanPlayer(a.player);
    return player && player.id === from ? { type: 'join', player } : undefined;
  }
  if (!state.players.some((p) => p.id === from)) return undefined;
  // Bad connection: taps can arrive late and all at once. Without this, a stand-in host tapping
  // "continue" a few times would skip the betting for the whole room.
  if (TIED.has(String(a.type)) && at !== stepKey(state)) return undefined;
  const runsRound = from === actingHostId(state);
  switch (a.type) {
    case 'ping':
      return { type: 'ping' };
    case 'leave':
      return a.playerId === from ? { type: 'leave', playerId: from } : undefined;
    case 'updatePlayer': {
      if (a.playerId !== from || !isObj(a.patch)) return undefined;
      const { name, avatar, premium, accountId } = a.patch;
      return {
        type: 'updatePlayer',
        playerId: from,
        patch: {
          ...(name !== undefined ? { name: cleanName(name) } : null),
          ...(isObj(avatar) ? { avatar: sanitizeLoadout(avatar) } : null),
          ...(premium !== undefined ? { premium: premium === true } : null),
          accountId: uuid(accountId),
        },
      };
    }
    case 'bet':
      return a.playerId === from && (a.pick === 'A' || a.pick === 'B' || a.pick === 'NONE') ? { type: 'bet', playerId: from, pick: a.pick, now } : undefined;
    case 'subjectAnswer': {
      const answer = clip(a.answer, 200);
      return a.playerId === from && answer ? { type: 'subjectAnswer', playerId: from, answer } : undefined;
    }
    case 'seen':
      return { type: 'seen', ids: ids(a.ids, SEEN_MAX) };
    case 'addCustom':
    case 'addCustomMany': {
      const list = a.type === 'addCustom' ? [a.question] : Array.isArray(a.questions) ? a.questions.slice(0, MAX_CUSTOM) : [];
      const questions = list.map(cleanQuestion).filter((q): q is Question => !!q);
      return questions.length ? { type: 'addCustomMany', questions, by: from } : undefined;
    }
    case 'removeCustom':
      return isId(a.id) ? { type: 'removeCustom', id: a.id, by: from, now } : undefined;
    case 'removeCustomMany':
      return { type: 'removeCustomMany', ids: ids(a.ids, MAX_CUSTOM), by: from, now };
    // The rest runs a round, so only the stand-in host of this round may do it.
    case 'judge':
      return runsRound && (a.outcome === 'A' || a.outcome === 'B' || a.outcome === 'DRAW') ? { type: 'judge', by: from, outcome: a.outcome, now } : undefined;
    case 'next':
      return runsRound ? { type: 'next', now } : undefined;
    case 'showAnswerToAll':
      return runsRound ? { type: 'showAnswerToAll' } : undefined;
    case 'skipRound':
      return runsRound ? { type: 'skipRound', now } : undefined;
    case 'swapChallenger':
      return runsRound && isId(a.out) ? { type: 'swapChallenger', out: a.out, now } : undefined;
    case 'regenQuestion':
      return runsRound ? { type: 'regenQuestion', now, ...(a.viaAd === true ? { viaAd: true } : null) } : undefined;
    default:
      return undefined; // kicking, settings, starting…: only on the host's own phone
  }
}

const num = (v: unknown) => typeof v === 'number' && Number.isFinite(v);

/** Is this a message about a game at all? (Checked before anything reads it.) */
export function isSyncMessage(v: unknown): v is SyncMessage {
  if (!isObj(v) || !num(v.sentAt)) return false;
  if (v.kind === 'full') return isObj(v.state);
  if (v.kind === 'beat') return num(v.epoch) && num(v.rev) && isId(v.hostId);
  return v.kind === 'patch' && num(v.epoch) && num(v.rev) && num(v.base) && isId(v.hostId) && isObj(v.set);
}

/** Does this state have what the screens need, for the room we're in? */
export function isPlayableState(s: unknown, code: string): s is GameState {
  if (!isObj(s) || s.code !== code || !isId(s.hostId) || !PHASES.has(String(s.phase))) return false;
  if (!Array.isArray(s.players) || s.players.length > 500 || !s.players.every((p) => isObj(p) && isId(p.id) && typeof p.name === 'string' && isObj(p.avatar))) return false;
  if (!isObj(s.settings) || !Array.isArray(s.settings.categories) || !num(s.settings.rounds) || !isObj(s.totals) || !Array.isArray(s.history)) return false;
  if (s.custom !== undefined && !Array.isArray(s.custom)) return false;
  if (s.phase === 'lobby' || s.phase === 'podium') return true;
  const r = s.round;
  return (
    isObj(r) &&
    Array.isArray(r.challengers) &&
    r.challengers.length === 2 &&
    r.challengers.every(isId) &&
    Array.isArray(r.bettors) &&
    isObj(r.bets) &&
    isObj(r.question) &&
    typeof r.question.prompt === 'string' &&
    Object.hasOwn(CATEGORY_BY_ID, String(r.category)) &&
    (s.phase !== 'result' || isObj(r.score))
  );
}

