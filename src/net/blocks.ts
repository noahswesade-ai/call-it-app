import type { GameState } from '@/game/engine';
import type { AvatarLoadout } from '@/game/types';

/**
 * Players this player has blocked. The list is part of the profile: saved on the phone, and
 * with the account for logged-in players. Works for guests too (by the phone's player id).
 */
export interface BlockedPlayer {
  /** The player's id on their phone (known when they were met in a room). */
  id?: string;
  accountId?: string;
  name: string;
  avatar?: AvatarLoadout;
  /** The server knows too (accounts only), so requests and invites are stopped there. */
  synced?: boolean;
}

export const BLOCKED_MAX = 500;

type Who = { id?: string; accountId?: string };
const same = (b: Who, p: Who) => (!!b.id && b.id === p.id) || (!!b.accountId && b.accountId === p.accountId);

export function findBlocked(list: BlockedPlayer[] | undefined, p: Who): BlockedPlayer | undefined {
  return list?.find((b) => same(b, p));
}

/** Adds a player, or completes what we know about one already there. */
export function addBlocked(list: BlockedPlayer[] | undefined, p: BlockedPlayer): BlockedPlayer[] {
  const old = (list ?? []).filter((b) => same(b, p));
  const id = p.id ?? old.find((b) => b.id)?.id;
  const accountId = p.accountId ?? old.find((b) => b.accountId)?.accountId;
  const known = old.some((b) => b.synced && b.accountId === accountId);
  return [{ ...p, id, accountId, synced: p.synced || known || undefined }, ...(list ?? []).filter((b) => !same(b, p))].slice(0, BLOCKED_MAX);
}

export function mergeBlocked(a: BlockedPlayer[] | undefined, b: BlockedPlayer[] | undefined): BlockedPlayer[] {
  return [...(b ?? [])].reverse().reduce((list, p) => addBlocked(list, p), a ?? []);
}

/** What this player sees: blocked players' names and the questions they wrote are hidden. */
export function hideBlocked(state: GameState, list: BlockedPlayer[] | undefined, label: string): GameState {
  if (!list?.length) return state;
  const ids = new Set(state.players.filter((p) => findBlocked(list, p)).map((p) => p.id));
  for (const b of list) if (b.id) ids.add(b.id);
  const hidesPlayer = state.players.some((p) => ids.has(p.id));
  const hidesQuestion = state.custom?.some((q) => q.addedBy && ids.has(q.addedBy));
  if (!hidesPlayer && !hidesQuestion) return state;
  return {
    ...state,
    players: hidesPlayer ? state.players.map((p) => (ids.has(p.id) ? { ...p, name: label } : p)) : state.players,
    custom: hidesQuestion ? state.custom!.filter((q) => !q.addedBy || !ids.has(q.addedBy)) : state.custom,
  };
}
