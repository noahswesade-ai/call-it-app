import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { availableCategories } from '@/content/categories';
import { ALL_QUESTIONS } from '@/content/questions';
import { randomStarterAvatar } from '@/avatar/catalog';
import { createGame, reduce, type Action, type GameState } from '@/game/engine';
import { randomId, roomCode } from '@/game/rng';
import type { GameSettings, Pick, Player } from '@/game/types';
import { useProfile } from '@/state/profile';
import { broadcastAvailable, createBroadcastTransport } from './broadcastTransport';
import { createSupabaseTransport, supabaseConfigured } from './supabase';
import { useAccount } from '@/state/account';
import type { RoomTransport } from './transport';
import { beatMessage, betterOffset, diffMessage, fullMessage, receive, type SyncMessage } from './sync';
import { compareStates } from './ordering';
import { guestAction, isPlayableState, isSyncMessage, stepKey } from './guard';
import { onOnlineStatus } from './status';
import { findBlocked, hideBlocked } from './blocks';
import { useT } from '@/i18n';

/**
 * Runs a room on this phone.
 * - Host: owns the GameState, runs the reducer and timers, publishes every change.
 * - Guest: renders the state the host publishes and sends its actions to the host.
 * - Practice: host with bots, no network at all.
 * If the host leaves, the next player who joined is promoted and takes over.
 */

export type Connection = 'practice' | 'supabase' | 'broadcast';

interface RoomApi {
  state?: GameState;
  myId: string;
  isHost: boolean;
  connection?: Connection;
  /** Add this to Date.now() to get the host's clock. */
  clockOffset: number;
  hostRoom: (opts: { practiceBots?: number; mode?: 'classic' | 'party'; partyUnlocked?: boolean }) => string;
  joinRoom: (code: string) => void;
  leaveRoom: () => void;
  dispatch: (action: Action) => void;
  onlineAvailable: boolean;
  /** True on guests' phones while the host is away (app in background or disconnected). */
  hostAway: boolean;
}

const Ctx = createContext<RoomApi | null>(null);

/**
 * Question ids this phone has seen (shared with any room it joins or hosts). Saved on
 * the phone, so the next game night doesn't repeat last week's questions either.
 */
const sessionSeen = new Set<string>();
const SEEN_KEY = 'callit.seen.v1';
const SEEN_MAX = 3000;
let seenLoaded = false;
function loadSeen() {
  if (seenLoaded) return;
  seenLoaded = true;
  AsyncStorage.getItem(SEEN_KEY)
    .then((raw) => {
      const ids = raw ? (JSON.parse(raw) as string[]) : [];
      // Older entries first, so newer ones stay "most recent" in insertion order.
      const now = [...sessionSeen];
      sessionSeen.clear();
      for (const id of [...ids, ...now]) sessionSeen.add(id);
    })
    .catch(() => {});
}
function saveSeen() {
  const ids = [...sessionSeen].slice(-SEEN_MAX);
  void AsyncStorage.setItem(SEEN_KEY, JSON.stringify(ids)).catch(() => {});
}
// Kept slow on purpose: every message goes to every phone in the room, and the server counts each one.
const PING_MS = 15_000;
const BEAT_MS = 8000;
/** With no word from the host for this long, guests see "paused" (two heartbeats missed). */
const STALE_MS = 20_000;
/** Changes within this window travel together (five votes at once = one update). */
const SEND_EVERY_MS = 50;
/** A guest silent for this long is removed from the game. */
const GONE_MS = 50_000;
const CREATOR_GONE_MS = 180_000;
/** With no word from the host for this long, the next player in line takes over hosting. */
// Long enough for a host to lock their phone or answer a text without losing the room.
const HOST_GONE_MS = 60_000;
const HOST_PAUSED_GONE_MS = 90_000;

const BOT_NAMES = ['Mittens', 'Biscuit', 'Toad', 'Bruno', 'Pickles', 'Noodle', 'Waffles', 'Pepper', 'Ziggy'];
const TICK_MS = 250;

export function defaultSettings(): GameSettings {
  return {
    mode: 'classic',
    spicy: false,
    rounds: 10,
    categories: availableCategories('classic', false),
  };
}

function openTransport(code: string): { transport?: RoomTransport; connection: Connection } {
  // Rooms run through our own Supabase project. (They used to go through free public message
  // servers, where anyone could read or change them.)
  if (supabaseConfigured()) return { transport: createSupabaseTransport(code), connection: 'supabase' };
  if (broadcastAvailable()) return { transport: createBroadcastTransport(code), connection: 'broadcast' };
  return { connection: 'practice' };
}

export function RoomProvider({ children }: { children: React.ReactNode }) {
  const { profile } = useProfile();
  const account = useAccount();
  const t = useT();
  const blockedRef = useRef(profile.blocked);
  blockedRef.current = profile.blocked;
  const [state, setState] = useState<GameState>();
  const [isHost, setIsHost] = useState(false);
  const [connection, setConnection] = useState<Connection>();
  const [clockOffset, setClockOffset] = useState(0);
  const transportRef = useRef<RoomTransport | undefined>(undefined);
  const stateRef = useRef<GameState | undefined>(undefined);
  const botsRef = useRef<Set<string>>(new Set());
  const botTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isHostRef = useRef(false);
  /** The room this phone is in or joining: messages about any other room are ignored. */
  const codeRef = useRef('');
  /** The player id this phone entered that room with (it changes when someone logs in). */
  const joinedAsRef = useRef('');
  const lastSeenRef = useRef<Record<string, number>>({});
  const offsetRef = useRef<number | undefined>(undefined);
  const betRef = useRef<Action | undefined>(undefined);
  const [myBet, setMyBet] = useState<{ round?: number; pick: Pick }>();
  const joinLoopRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const me = useCallback(
    (host: boolean): Player => ({
      id: profile.id,
      name: profile.name || 'Player',
      avatar: profile.avatar,
      isHost: host,
      playing: true,
      premium: profile.premium,
      joinOrder: 0,
      connected: true,
      accountId: account.mode === 'cloud' ? account.user?.id : undefined,
    }),
    [profile, account.mode, account.user],
  );

  const applyLocal = useCallback((action: Action) => {
    const prev = stateRef.current;
    if (!prev) return;
    const reduced = reduce(prev, action);
    if (reduced !== prev) {
      // Number every change so other phones can drop updates that arrive late or twice.
      const next = { ...reduced, rev: (prev.rev ?? 0) + 1 };
      stateRef.current = next;
      setState(next);
    }
  }, []);

  // Host: send every change as a small update; a full copy only when someone needs one.
  const lastSentRef = useRef<GameState | undefined>(undefined);
  const sendTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const wantFull = useRef(false);
  const lastFullAt = useRef(0);
  const flush = useCallback(() => {
    sendTimer.current = undefined;
    const s = stateRef.current;
    const t = transportRef.current;
    if (!s || !t || !isHostRef.current) return;
    const last = lastSentRef.current;
    if (wantFull.current || !last) {
      wantFull.current = false;
      lastFullAt.current = Date.now();
      lastSentRef.current = s;
      t.publishState(fullMessage(s, Date.now()));
    } else if (last !== s) {
      lastSentRef.current = s;
      t.publishState(diffMessage(last, s, Date.now()));
    }
  }, []);
  const scheduleSend = useCallback(
    (delay: number) => {
      if (!sendTimer.current) sendTimer.current = setTimeout(flush, delay);
    },
    [flush],
  );
  /** Someone asked for the whole game. Several phones asking at once get one shared answer. */
  const sendFull = useCallback(() => {
    wantFull.current = true;
    scheduleSend(Math.max(0, Math.min(400, 400 - (Date.now() - lastFullAt.current))));
  }, [scheduleSend]);
  useEffect(() => {
    if (isHost && state && transportRef.current) scheduleSend(SEND_EVERY_MS);
  }, [isHost, state, scheduleSend]);

  // Guests: when did we last hear from the host? (The host re-sends the state every
  // few seconds as a heartbeat, so silence means the host's phone is away.)
  const lastStateAtRef = useRef(0);
  const [stale, setStale] = useState(false);
  useEffect(() => {
    if (isHost || !state) return setStale(false);
    let lastTick = Date.now();
    const t = setInterval(() => {
      const now = Date.now();
      // Only count silence we actually witnessed while awake and online. A phone that
      // was asleep (screen locked, app in the background, browser tab throttled) or
      // offline must not conclude the host is gone: it just asks for the latest state.
      const slept = now - lastTick > 3000;
      lastTick = now;
      if (slept || !onlineRef.current) {
        lastStateAtRef.current = now;
        if (slept) transportRef.current?.requestState();
      }
      const gap = now - lastStateAtRef.current;
      setStale(gap > STALE_MS);
      maybeTakeOver(gap);
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHost, !!state]);

  // Is this phone connected to the game server? (Other transports count as always online.)
  const onlineRef = useRef(true);
  useEffect(() => {
    if (connection !== 'supabase') {
      onlineRef.current = true;
      return;
    }
    return onOnlineStatus((on) => {
      onlineRef.current = on;
      if (on) lastStateAtRef.current = Date.now();
    });
  }, [connection]);

  // Any phone coming back to the app: ask for the latest state straight away, and
  // (guests) restart the "is the host still there?" clock from now.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => {
      if (st !== 'active') return;
      if (!isHostRef.current) lastStateAtRef.current = Date.now();
      transportRef.current?.requestState();
    });
    return () => sub.remove();
  }, []);

  // Every phone remembers which questions it has seen since the app was opened.
  useEffect(loadSeen, []);
  useEffect(() => {
    const id = state?.round?.question.id;
    if (id && !state?.round?.question.repeatable && !sessionSeen.has(id)) {
      sessionSeen.add(id);
      saveSeen();
    }
  }, [state?.round?.question.id, state?.round?.question.repeatable]);

  // Guests: tell the host we're still here.
  useEffect(() => {
    if (isHost || !state) return;
    const t = setInterval(() => {
      transportRef.current?.sendAction({ action: { type: 'ping' }, from: profile.id });
    }, PING_MS);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHost, !!state, profile.id]);

  // Host: remove players whose phones have gone completely silent.
  useEffect(() => {
    if (!isHost || connection === 'practice') return;
    lastSeenRef.current = {};
    const t = setInterval(() => {
      const s = stateRef.current;
      if (!s) return;
      const now = Date.now();
      for (const p of s.players) {
        if (p.id === profile.id || isBotId(p.id)) continue;
        const seen = lastSeenRef.current[p.id];
        if (seen === undefined) lastSeenRef.current[p.id] = now;
        // The room's creator gets longer: their phone may just be locked, and hosting goes back to them.
        else if (now - seen > (p.id === s.creatorId ? CREATOR_GONE_MS : GONE_MS)) {
          delete lastSeenRef.current[p.id];
          applyLocal({ type: 'leave', playerId: p.id });
        }
      }
    }, 3000);
    return () => clearInterval(t);
  }, [isHost, connection, profile.id, applyLocal]);

  // Host: heartbeat, so guests can tell the host is still here.
  useEffect(() => {
    if (!isHost) return;
    const t = setInterval(() => {
      if (stateRef.current && transportRef.current) {
        // Only if nothing is waiting to go out, or phones would think they missed an update.
        if (!sendTimer.current && lastSentRef.current === stateRef.current) transportRef.current.publishState(beatMessage(stateRef.current, Date.now()));
      }
    }, BEAT_MS);
    return () => clearInterval(t);
  }, [isHost]);

  // Host: pause the game while the host's app is in the background, resume on return.
  useEffect(() => {
    if (!isHost) return;
    const sub = AppState.addEventListener('change', (st) => {
      const s = stateRef.current;
      if (!s || s.phase === 'lobby' || s.phase === 'podium') return;
      applyLocal({ type: st === 'active' ? 'resume' : 'pause', now: Date.now() });
    });
    return () => sub.remove();
  }, [isHost, applyLocal]);

  // Host: timers.
  useEffect(() => {
    if (!isHost) return;
    const t = setInterval(() => applyLocal({ type: 'tick', now: Date.now() }), TICK_MS);
    return () => clearInterval(t);
  }, [isHost, applyLocal]);

  // Host: bots bet after a random delay and answer as Know Your Friends subjects.
  const botRoundRef = useRef<string>('');
  useEffect(() => {
    if (!isHost || !state?.round || botsRef.current.size === 0) return;
    const r = state.round;
    const key = `${r.number}-${state.phase}`;
    if (botRoundRef.current === key) return;
    botRoundRef.current = key;
    if (state.phase === 'matchup' && r.subjectId && botsRef.current.has(r.subjectId)) {
      applyLocal({ type: 'subjectAnswer', playerId: r.subjectId, answer: '(a bot — the host judges)' });
    }
    if (state.phase === 'betting') {
      const favorite: 'A' | 'B' = Math.random() < 0.5 ? 'A' : 'B';
      for (const id of r.bettors) {
        if (!botsRef.current.has(id)) continue;
        const delay = 1500 + Math.random() * 9000;
        // Like a real crowd, bots mostly pile onto this round's favorite,
        // which regularly creates an Underdog.
        const roll = Math.random();
        const pick = roll < 0.06 ? 'NONE' : roll < 0.84 ? favorite : favorite === 'A' ? 'B' : 'A';
        botTimers.current.push(
          setTimeout(() => applyLocal({ type: 'bet', playerId: id, pick, now: Date.now() }), delay),
        );
      }
    }
  }, [isHost, state, applyLocal]);

  /**
   * The host's phone restarted and is asking to join its own room: it has forgotten the game,
   * but we haven't. The first player in line hands it back, and it carries on as host.
   */
  const helpHostBackRef = useRef<(t: RoomTransport, a: Action) => void>(() => {});
  helpHostBackRef.current = (transport, action) => {
    const s = stateRef.current;
    if (!s || isHostRef.current || action?.type !== 'join' || action.player?.id !== s.hostId) return;
    const first = s.players.filter((p) => p.id !== s.hostId && !isBotId(p.id)).sort((a, b) => a.joinOrder - b.joinOrder)[0];
    if (first?.id === profile.id) transport.publishState(fullMessage(s, Date.now() + (offsetRef.current ?? 0)));
  };

  const attachHostHandlers = useCallback(
    (transport: RoomTransport) => {
      transport.onAction(({ action, from, at }) => {
        if (!isHostRef.current) return helpHostBackRef.current(transport, action); // handed hosting to someone else
        const s = stateRef.current;
        const safe = s && guestAction(s, from, action, Date.now(), at);
        if (!safe) return;
        // Someone I blocked can't join a game I started.
        if (safe.type === 'join' && s.creatorId === s.hostId && !s.players.some((p) => p.id === from) && findBlocked(blockedRef.current, safe.player)) {
          return applyLocal({ type: 'kick', playerId: from });
        }
        lastSeenRef.current[from] = Date.now();
        if (safe.type !== 'ping') applyLocal(safe);
      });
      transport.onStateRequest(() => {
        if (isHostRef.current && stateRef.current) sendFull();
      });
    },
    [applyLocal, sendFull],
  );

  /** Says goodbye to the room this phone is in (if any) and disconnects from it. Called before
   * hosting or joining another room too: otherwise the old room's phones keep sending moves
   * into the new game (people "joining the previous game", rounds advancing on their own). */
  const dropRoom = useCallback(() => {
    const t = transportRef.current;
    if (t) {
      if (isHostRef.current && stateRef.current) {
        const next = reduce(stateRef.current, { type: 'leave', playerId: profile.id });
        t.publishState(fullMessage({ ...next, rev: (stateRef.current.rev ?? 0) + 1 }, Date.now()));
      } else {
        t.sendAction({ action: { type: 'leave', playerId: profile.id }, from: profile.id });
      }
      setTimeout(() => t.close(), 300);
    }
    botTimers.current.forEach(clearTimeout);
    botTimers.current = [];
    if (joinLoopRef.current) clearInterval(joinLoopRef.current);
    clearTimeout(sendTimer.current);
    sendTimer.current = undefined;
    lastSentRef.current = undefined;
    offsetRef.current = undefined;
    betRef.current = undefined;
    transportRef.current = undefined;
    stateRef.current = undefined;
    isHostRef.current = false;
    botsRef.current = new Set();
  }, [profile.id]);

  const hostRoom = useCallback(
    ({ practiceBots, mode = 'classic', partyUnlocked }: { practiceBots?: number; mode?: 'classic' | 'party'; partyUnlocked?: boolean }) => {
      dropRoom();
      const code = roomCode();
      const settings = { ...defaultSettings(), mode, categories: availableCategories(mode, false) };
      let game = createGame({ code, host: me(true), settings, bank: ALL_QUESTIONS });
      if (partyUnlocked) game = reduce(game, { type: 'unlock', feature: 'party' });
      if (sessionSeen.size) game = reduce(game, { type: 'seen', ids: [...sessionSeen] });
      botsRef.current = new Set();
      if (practiceBots) {
        for (let i = 0; i < practiceBots; i++) {
          const id = `bot-${randomId()}`;
          botsRef.current.add(id);
          game = reduce(game, {
            type: 'join',
            player: {
              id,
              name: BOT_NAMES[i % BOT_NAMES.length],
              avatar: randomStarterAvatar(),
              isHost: false,
              playing: true,
              premium: false,
              joinOrder: 0,
              connected: true,
            },
          });
        }
        setConnection('practice');
      } else {
        const { transport, connection: conn } = openTransport(code);
        transportRef.current = transport;
        setConnection(conn);
        if (transport) {
          attachHostHandlers(transport);
          transport.onState((m) => handleStateRef.current(transport, m));
        }
      }
      codeRef.current = code;
      joinedAsRef.current = profile.id;
      stateRef.current = game;
      isHostRef.current = true;
      setIsHost(true);
      setClockOffset(0);
      setState(game);
      return code;
    },
    [me, attachHostHandlers, dropRoom, profile.id],
  );

  /** Keep asking to join until the host's phone has us in the room. */
  const startJoinLoop = useCallback(
    (transport: RoomTransport) => {
      if (joinLoopRef.current) clearInterval(joinLoopRef.current);
      let sentSeen = false;
      const ask = () => {
        if (isHostRef.current || transportRef.current !== transport) return clearInterval(loop);
        const s = stateRef.current;
        if (s?.kicked?.includes(profile.id)) return clearInterval(loop);
        if (s?.players.some((p) => p.id === profile.id)) {
          // In the room: share the questions we've already seen this session, once.
          if (!sentSeen && sessionSeen.size) transport.sendAction({ action: { type: 'seen', ids: [...sessionSeen] }, from: profile.id });
          sentSeen = true;
          return;
        }
        transport.sendAction({ action: { type: 'join', player: me(false) }, from: profile.id });
        transport.requestState();
      };
      ask();
      const loop = setInterval(ask, 2000);
      joinLoopRef.current = loop;
    },
    [me, profile.id],
  );

  /** Become the host of `s` on this phone (host left, or went silent for too long). */
  const becomeHost = useCallback(
    (transport: RoomTransport, s: GameState) => {
      // The old host kept the list of questions already used; this phone knows this game's and its own.
      const used = [...new Set([...s.usedQuestions, ...s.history.map((r) => r?.question?.id).filter(Boolean), ...(s.round ? [s.round.question.id] : []), ...sessionSeen])];
      let promoted: GameState = { ...s, bank: ALL_QUESTIONS, usedQuestions: used };
      if (promoted.paused) promoted = reduce(promoted, { type: 'resume', now: Date.now() });
      promoted = { ...promoted, rev: (s.rev ?? 0) + 1 };
      stateRef.current = promoted;
      isHostRef.current = true;
      lastSentRef.current = undefined; // new host: everyone gets a full copy first
      lastSeenRef.current = {};
      setIsHost(true);
      setClockOffset(0);
      attachHostHandlers(transport);
      setState(promoted);
    },
    [attachHostHandlers],
  );

  /** Every state message (guests and hosts both listen). */
  const handleStateRef = useRef<(t: RoomTransport, m: SyncMessage) => void>(() => {});
  const lastAskRef = useRef(0);
  handleStateRef.current = (transport, msg) => {
    if (!isSyncMessage(msg)) return;
    const mine = stateRef.current;
    const s = receive(mine, msg);
    if (s === 'old') return;
    if (s === 'missing') {
      // We missed something: ask for a full copy (not more than twice a second).
      if (Date.now() - lastAskRef.current > 500) {
        lastAskRef.current = Date.now();
        transport.requestState();
      }
      if (!isHostRef.current && mine && msg.kind !== 'full' && msg.hostId === mine.hostId) lastStateAtRef.current = Date.now();
      return;
    }
    if (!isPlayableState(s, codeRef.current)) return;
    // Newer, same or older than what we have? (Drops late, duplicate and stale copies,
    // and settles which phone is host if two ever claim it.)
    const cmp = mine ? compareStates(s, mine) : 1;
    if (isHostRef.current) {
      // Someone else legitimately took over while this phone was away: back to guest.
      if (s.hostId !== profile.id && cmp > 0) {
        isHostRef.current = false;
        setIsHost(false);
        lastStateAtRef.current = Date.now();
        stateRef.current = s;
        setState(s);
        startJoinLoop(transport);
      }
      return;
    }
    if (cmp < 0) return; // older than what's on screen: ignore it
    lastStateAtRef.current = Date.now();
    if (mine && mine.hostId !== s.hostId) offsetRef.current = undefined;
    const offset = betterOffset(offsetRef.current, msg.sentAt - Date.now());
    if (offset !== offsetRef.current) {
      offsetRef.current = offset;
      setClockOffset(offset);
    }
    if (cmp === 0) return; // a heartbeat of the state we already show
    // Host migration: if the host left and we're next in line, take over.
    if (s.hostId === profile.id) return becomeHost(transport, s);
    stateRef.current = s;
    setState(s);
  };

  /** Guests: if the host has been silent too long, the next player in line takes over. */
  const maybeTakeOver = (gap: number) => {
    const s = stateRef.current;
    const transport = transportRef.current;
    if (!s || !transport || isHostRef.current) return;
    const limit = s.paused ? HOST_PAUSED_GONE_MS : HOST_GONE_MS;
    if (gap < limit) return;
    const line = s.players.filter((p) => p.id !== s.hostId).sort((a, b) => a.joinOrder - b.joinOrder);
    // If the first in line is gone too, the next one takes over a little later.
    const turn = Math.min(line.length - 1, Math.floor((gap - limit) / 10_000));
    if (line[turn]?.id !== profile.id) return;
    const next = reduce({ ...s, bank: ALL_QUESTIONS }, { type: 'takeOver', newHostId: profile.id });
    becomeHost(transport, next);
  };

  const joinRoom = useCallback(
    (raw: string) => {
      const code = raw.toUpperCase();
      // Already in this room, or on the way in (the join screen and the room screen both ask):
      // joining again would say goodbye to the host right after saying hello.
      if (transportRef.current && codeRef.current === code && joinedAsRef.current === profile.id) return;
      dropRoom();
      const { transport, connection: conn } = openTransport(code);
      if (!transport) return;
      codeRef.current = code;
      joinedAsRef.current = profile.id;
      transportRef.current = transport;
      setConnection(conn);
      isHostRef.current = false;
      setIsHost(false);
      lastStateAtRef.current = Date.now();
      transport.onState((m) => handleStateRef.current(transport, m));
      transport.onAction(({ action }) => helpHostBackRef.current(transport, action));
      startJoinLoop(transport);
    },
    [startJoinLoop, dropRoom, profile.id],
  );

  const leaveRoom = useCallback(() => {
    dropRoom();
    setIsHost(false);
    setConnection(undefined);
    setState(undefined);
  }, [dropRoom]);

  const dispatch = useCallback(
    (action: Action) => {
      if (isHostRef.current) return applyLocal(action);
      const at = stateRef.current ? stepKey(stateRef.current) : undefined;
      transportRef.current?.sendAction({ action, from: profile.id, at });
      if (action.type !== 'bet') return;
      // Show my own vote straight away instead of waiting for the host's answer, and send it
      // again if the host's answer never comes (a message lost on bad Wi-Fi).
      betRef.current = action;
      setMyBet({ round: stateRef.current?.round?.number, pick: action.pick });
      let tries = 0;
      const again = setInterval(() => {
        const s = stateRef.current;
        if (betRef.current !== action || s?.phase !== 'betting' || s.round?.bets[profile.id] === action.pick || ++tries > 4) return clearInterval(again);
        transportRef.current?.sendAction({ action: { ...action, now: Date.now() }, from: profile.id, at });
      }, 1200);
    },
    [applyLocal, profile.id],
  );

  // Keep my name/avatar in sync if I edit them while in a lobby.
  useEffect(() => {
    if (!stateRef.current) return;
    const mine = stateRef.current.players.find((p) => p.id === profile.id);
    const accountId = account.mode === 'cloud' ? account.user?.id : undefined;
    if (mine && (mine.name !== profile.name || mine.avatar !== profile.avatar || mine.premium !== profile.premium || mine.accountId !== accountId)) {
      dispatch({
        type: 'updatePlayer',
        playerId: profile.id,
        patch: { name: profile.name, avatar: profile.avatar, premium: profile.premium, accountId },
      });
    }
  }, [profile.name, profile.avatar, profile.premium, profile.id, dispatch, account.mode, account.user]);

  // Host: after handing hosting to someone else, this phone goes back to being a guest.
  useEffect(() => {
    const transport = transportRef.current;
    if (!isHost || !state || !transport || state.hostId === profile.id) return;
    if (!state.players.some((p) => p.id === profile.id)) return; // we left: leaveRoom handles it
    clearTimeout(sendTimer.current);
    sendTimer.current = undefined;
    lastSentRef.current = undefined;
    transport.publishState(fullMessage(state, Date.now()));
    isHostRef.current = false;
    setIsHost(false);
    lastStateAtRef.current = Date.now();
    startJoinLoop(transport);
  }, [isHost, state, profile.id, startJoinLoop]);

  // My vote as I tapped it, until the host's phone confirms it.
  const shown = useMemo(() => {
    const r = state?.round;
    if (isHost || !state || !r || state.phase !== 'betting' || !myBet || myBet.round !== r.number) return state;
    if (r.bets[profile.id] === myBet.pick || !r.bettors.includes(profile.id)) return state;
    return { ...state, round: { ...r, bets: { ...r.bets, [profile.id]: myBet.pick } } };
  }, [state, isHost, myBet, profile.id]);

  // Blocked players' names and questions are hidden on this phone only; the game itself is unchanged.
  const hiddenName = t('block.hidden');
  const seen = useMemo(() => shown && hideBlocked(shown, profile.blocked, hiddenName), [shown, profile.blocked, hiddenName]);

  const api = useMemo<RoomApi>(
    () => ({
      state: seen,
      myId: profile.id,
      isHost,
      connection,
      clockOffset,
      hostRoom,
      joinRoom,
      leaveRoom,
      dispatch,
      onlineAvailable: supabaseConfigured() || broadcastAvailable(),
      hostAway: !isHost && !!shown && shown.phase !== 'lobby' && (stale || !!shown.paused),
    }),
    [seen, shown, profile.id, isHost, connection, clockOffset, hostRoom, joinRoom, leaveRoom, dispatch, stale],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useRoom(): RoomApi {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useRoom must be used inside RoomProvider');
  return ctx;
}

/** Ids of practice bots can't be known by guests; bots only exist on the host. */
export function isBotId(id: string): boolean {
  return id.startsWith('bot-');
}
