import type { GameState } from '@/game/engine';

/**
 * Small updates instead of the whole game. The host used to re-send everything (questions
 * seen, history, custom questions, every player…) on every vote and every few seconds,
 * which is what made phones stutter once a room had 3+ people. Now:
 *  - `full`  the whole state: for a phone that just joined, reconnected or missed something
 *  - `patch` only the top-level parts that changed since the previous version
 *  - `beat`  a tiny "still here, we're at version N" heartbeat
 * A phone that sees a gap (a patch or beat for a version it doesn't have) asks for a full copy.
 * Parts that didn't change keep their identity, so React doesn't redraw them either.
 */
export type SyncMessage =
  | { kind: 'full'; state: GameState; sentAt: number }
  | { kind: 'patch'; epoch: number; hostId: string; base: number; rev: number; set: Partial<GameState>; add?: Record<string, unknown[]>; del?: string[]; sentAt: number }
  | { kind: 'beat'; epoch: number; hostId: string; rev: number; sentAt: number };

type Loose = Record<string, unknown>;
const same = (a: unknown, b: unknown) => a === b || JSON.stringify(a) === JSON.stringify(b);

/**
 * The bank and everyone's "already seen" list are large and only the host needs them, so they
 * never leave the host's phone. A phone that takes over uses its own (see becomeHost).
 */
export function publishable(state: GameState): GameState {
  return { ...state, bank: [], usedQuestions: [] };
}

export function fullMessage(state: GameState, sentAt: number): SyncMessage {
  return { kind: 'full', state: publishable(state), sentAt };
}

export function beatMessage(state: GameState, sentAt: number): SyncMessage {
  return { kind: 'beat', epoch: state.epoch ?? 0, hostId: state.hostId, rev: state.rev ?? 0, sentAt };
}

/** What changed from `prev` (the last version sent) to `next`. */
export function diffMessage(prev: GameState, next: GameState, sentAt: number): SyncMessage {
  if (prev.hostId !== next.hostId || (prev.epoch ?? 0) !== (next.epoch ?? 0) || prev.code !== next.code) return fullMessage(next, sentAt);
  const a = prev as unknown as Loose;
  const b = next as unknown as Loose;
  const set: Loose = {};
  const add: Record<string, unknown[]> = {};
  const del: string[] = [];
  for (const k of Object.keys(b)) {
    if (k === 'bank' || k === 'usedQuestions' || k === 'rev' || a[k] === b[k]) continue;
    if (b[k] === undefined) {
      if (a[k] !== undefined) del.push(k);
      continue;
    }
    const x = a[k];
    const y = b[k];
    // Lists that only grew (questions used, past rounds): send just the new items.
    if (Array.isArray(x) && Array.isArray(y) && x.length > 0 && y.length > x.length && x.every((v, i) => v === y[i])) add[k] = y.slice(x.length);
    else if (!same(x, y)) set[k] = y;
  }
  for (const k of Object.keys(a)) if (!(k in b) && a[k] !== undefined) del.push(k);
  return {
    kind: 'patch',
    epoch: next.epoch ?? 0,
    hostId: next.hostId,
    base: prev.rev ?? 0,
    rev: next.rev ?? 0,
    set: set as Partial<GameState>,
    ...(Object.keys(add).length ? { add } : null),
    ...(del.length ? { del } : null),
    sentAt,
  };
}

/**
 * A guest's phone receives a message. Returns the state it describes (to be compared with
 * what's on screen as before), 'missing' if this phone needs a full copy first, or 'old'.
 */
export function receive(mine: GameState | undefined, msg: SyncMessage): GameState | 'missing' | 'old' {
  if (msg.kind === 'full') return msg.state;
  if (!mine) return 'missing';
  const epoch = mine.epoch ?? 0;
  const rev = mine.rev ?? 0;
  if (msg.epoch < epoch) return 'old';
  if (msg.epoch > epoch || msg.hostId !== mine.hostId) return 'missing';
  if (msg.rev < rev) return 'old';
  if (msg.rev === rev) return mine;
  if (msg.kind === 'beat' || msg.base !== rev) return 'missing';
  const next: Loose = { ...(mine as unknown as Loose), ...(msg.set as Loose), rev: msg.rev };
  for (const [k, items] of Object.entries(msg.add ?? {})) next[k] = [...((mine as unknown as Record<string, unknown[]>)[k] ?? []), ...items];
  for (const k of msg.del ?? []) delete next[k];
  return next as unknown as GameState;
}

/**
 * The best guess of (host clock − this phone's clock). Every message arrives a little late,
 * by a different amount each time, so the raw difference jumps around and made countdowns
 * stutter. The least delayed message is the most accurate: keep that one.
 */
export function betterOffset(current: number | undefined, sample: number): number {
  if (current === undefined) return sample;
  // Clocks really changed (phone slept, new host): start over.
  if (sample < current - 5000) return sample;
  return sample > current + 40 ? sample : current;
}
