import { createGame, reduce, type GameState } from '@/game/engine';
import type { Player, Question } from '@/game/types';
import { CHUNK_CHARS, joiner, split } from '../chunks';
import { cleanName, guestAction as check, isPlayableState, isSyncMessage, stepKey } from '../guard';
import { diffMessage, fullMessage, receive } from '../sync';

const player = (id: string): Player => ({ id, name: id, avatar: { animal: 'fox' }, isHost: false, playing: true, premium: false, joinOrder: 0, connected: true });
const bank: Question[] = Array.from({ length: 40 }, (_, i) => ({ id: `q${i}`, category: 'basic', type: 'SPOKEN_EXACT', difficulty: 'E', prompt: `Q${i}`, answer: 'x' }));
function room(): GameState {
  let s = createGame({ code: 'ABCD', host: player('host'), settings: { mode: 'classic', spicy: false, rounds: 5, categories: ['basic'] }, bank });
  for (const id of ['g1', 'g2', 'g3']) s = reduce(s, { type: 'join', player: player(id) });
  return s;
}
const NOW = 1_000_000;
/** A move made on the screen the host is on now. */
const guestAction = (s: GameState, from: string, a: unknown, now: number) => check(s, from, a, now, stepKey(s));

describe('guestAction', () => {
  test('host-only moves from a guest are refused', () => {
    const s = room();
    for (const a of [
      { type: 'kick', playerId: 'g2' }, { type: 'updateSettings', patch: { rounds: 99 } }, { type: 'unlock', feature: 'spicy' }, { type: 'start', now: 1 }, { type: 'tick', now: 1 },
      { type: 'transferHost', to: 'g1' }, { type: 'takeOver', newHostId: 'g1' }, { type: 'backToLobby' }, { type: 'rematch' }, { type: 'pause', now: 1 }, { type: 'resume', now: 1 },
      { type: 'setHostPlaying', playing: false }, { type: 'setConnected', playerId: 'g2', connected: false }, { type: 'nonsense' },
    ])
      expect(guestAction(s, 'g1', a, NOW)).toBeUndefined();
  });
  test('nobody can act for someone else, or as the host', () => {
    const s = room();
    expect(guestAction(s, 'g1', { type: 'leave', playerId: 'g2' }, NOW)).toBeUndefined();
    expect(guestAction(s, 'g1', { type: 'bet', playerId: 'g2', pick: 'A', now: 1 }, NOW)).toBeUndefined();
    expect(guestAction(s, 'g1', { type: 'updatePlayer', playerId: 'g2', patch: { name: 'x' } }, NOW)).toBeUndefined();
    expect(guestAction(s, 'g1', { type: 'join', player: player('g9') }, NOW)).toBeUndefined();
    expect(guestAction(s, 'host', { type: 'leave', playerId: 'host' }, NOW)).toBeUndefined();
    expect(guestAction(s, 'stranger', { type: 'addCustom', question: bank[0] }, NOW)).toBeUndefined();
    expect(guestAction(s, 'g1', { type: 'removeCustom', id: 'q', by: 'host', now: 1 }, NOW)).toMatchObject({ by: 'g1' });
  });
  test('normal moves go through, on the host clock', () => {
    const s = room();
    expect(guestAction(s, 'g1', { type: 'bet', playerId: 'g1', pick: 'B', now: 5 }, NOW)).toEqual({ type: 'bet', playerId: 'g1', pick: 'B', now: NOW });
    expect(guestAction(s, 'g1', { type: 'leave', playerId: 'g1' }, NOW)).toEqual({ type: 'leave', playerId: 'g1' });
    expect(guestAction(s, 'g9', { type: 'join', player: player('g9') }, NOW)).toMatchObject({ type: 'join', player: { id: 'g9', name: 'g9' } });
    expect(guestAction(s, 'g1', { type: 'seen', ids: ['a', 3, null] }, NOW)).toEqual({ type: 'seen', ids: ['a'] });
  });
  test('only the stand-in host runs a round', () => {
    let s = reduce(room(), { type: 'start', now: 1 });
    s = { ...s, phase: 'challenge', round: { ...s.round!, judgeId: 'g3' } };
    expect(guestAction(s, 'g3', { type: 'judge', by: 'g3', outcome: 'A', now: 1 }, NOW)).toEqual({ type: 'judge', by: 'g3', outcome: 'A', now: NOW });
    for (const a of [{ type: 'judge', by: 'g3', outcome: 'A' }, { type: 'next' }, { type: 'skipRound' }, { type: 'regenQuestion' }, { type: 'showAnswerToAll' }, { type: 'swapChallenger', out: 'g2' }])
      expect(guestAction(s, 'g1', a, NOW)).toBeUndefined();
  });
  test('late taps from an earlier screen or round are ignored', () => {
    let s = reduce(room(), { type: 'start', now: 1 });
    s = { ...s, phase: 'spin', round: { ...s.round!, judgeId: 'g3', challengers: ['host', 'g1'], bettors: ['g2', 'g3'] } };
    const onWheel = stepKey(s);
    expect(check(s, 'g3', { type: 'next', now: 1 }, NOW, onWheel)).toEqual({ type: 'next', now: NOW });
    s = { ...s, phase: 'betting' };
    expect(check(s, 'g3', { type: 'next', now: 1 }, NOW, onWheel)).toBeUndefined();
    expect(check(s, 'g2', { type: 'bet', playerId: 'g2', pick: 'A', now: 1 }, NOW, `${s.round!.number - 1}-betting`)).toBeUndefined();
    expect(check(s, 'g2', { type: 'bet', playerId: 'g2', pick: 'A', now: 1 }, NOW, stepKey(s))).toMatchObject({ pick: 'A' });
  });
  test('contents are cleaned', () => {
    const s = room();
    const a = guestAction(s, 'g9', { type: 'join', player: { id: 'g9', name: 'n'.repeat(500), avatar: { animal: 'nope', head: { x: 1 } }, isHost: true, premium: 'yes', accountId: 'x' } }, NOW);
    expect(a).toMatchObject({ player: { isHost: false, premium: false, avatar: { animal: 'dog' }, accountId: undefined } });
    expect((a as { player: Player }).player.name).toHaveLength(16);
    expect(guestAction(s, 'g9', { type: 'join', player: { id: 'g9' } }, NOW)).toMatchObject({ player: { name: 'Player', avatar: { animal: 'dog' } } });
    expect(cleanName('kys')).toBe('Player');
    expect(guestAction(s, 'g1', { type: 'addCustom', question: { ...bank[0], category: 'constructor' } }, NOW)).toBeUndefined();
    expect(guestAction(s, 'g1', { type: 'addCustom', question: { ...bank[0], prompt: 'p'.repeat(999), addedBy: 'host' } }, NOW)).toMatchObject({ by: 'g1', questions: [{ custom: true }] });
    for (const junk of [undefined, null, 1, 'x', [], {}, { type: 'join' }, { type: 'join', player: null }]) expect(guestAction(s, 'g1', junk, NOW)).toBeUndefined();
  });
});

describe('states from the host', () => {
  test('real ones pass in every phase, broken ones and other rooms do not', () => {
    let s = room();
    const seen = new Set<string>();
    s = reduce(s, { type: 'start', now: 1 }, () => 0.3);
    for (let i = 0; i < 60 && s.phase !== 'podium'; i++) {
      seen.add(s.phase);
      expect(isPlayableState(JSON.parse(JSON.stringify(fullMessage(s, 1))).state, 'ABCD')).toBe(true);
      if (s.phase === 'challenge') s = reduce(s, { type: 'judge', by: s.round!.judgeId, outcome: 'A', now: 1 });
      else s = reduce(s, { type: 'next', now: 1 }, () => 0.3);
    }
    expect(s.phase).toBe('podium');
    expect(seen.size).toBeGreaterThanOrEqual(6);
    expect(isPlayableState(s, 'ABCD')).toBe(true);
    expect(isPlayableState(s, 'WXYZ')).toBe(false);
    expect(isPlayableState({ ...s, players: 'x' }, 'ABCD')).toBe(false);
    expect(isPlayableState({ ...s, phase: 'challenge', round: {} }, 'ABCD')).toBe(false);
    for (const junk of [null, 1, {}, { kind: 'full' }, { kind: 'full', sentAt: 1 }, { kind: 'patch', sentAt: 1 }]) expect(isSyncMessage(junk)).toBe(false);
    expect(isSyncMessage(fullMessage(s, 1))).toBe(true);
  });
  test('the list of questions already seen stays on the host', () => {
    const a = room();
    const b = { ...reduce(a, { type: 'seen', ids: ['z1', 'z2'] }), rev: 1 };
    expect((fullMessage(b, 1) as { state: GameState }).state.usedQuestions).toEqual([]);
    expect(JSON.stringify(diffMessage(a, b, 1))).not.toContain('z1');
    expect(receive({ ...a, usedQuestions: [] }, diffMessage(a, b, 1))).toMatchObject({ rev: 1 });
  });
});

describe('long messages', () => {
  test('are cut up and put back together, in any order', () => {
    const data = { text: 'é🐶"'.repeat(60_000) };
    const parts = split(data, 'm1');
    expect(parts.length).toBeGreaterThan(1);
    for (const p of parts) expect((p as { s: string }).s.length).toBeLessThanOrEqual(CHUNK_CHARS);
    const join = joiner();
    const out = [...parts].reverse().map((p) => join(JSON.parse(JSON.stringify(p))));
    expect(out.slice(0, -1).every((x) => x === undefined)).toBe(true);
    expect(out[out.length - 1]).toEqual(data);
  });
  test('short ones are sent as they are; junk is ignored', () => {
    const join = joiner();
    expect(split({ a: 1 }, 'x')).toEqual([{ d: { a: 1 } }]);
    expect(join({ d: { a: 1 } })).toEqual({ a: 1 });
    for (const junk of [null, 5, {}, { id: 'a', i: 0, n: 1e9, s: '' }, { id: 'a', i: 5, n: 2, s: '' }]) expect(join(junk)).toBeUndefined();
  });
});
