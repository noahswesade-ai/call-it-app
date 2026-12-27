import type { Phase } from '@/game/engine';

/**
 * Where the menu music plays: everywhere outside of a game. In a lobby only the host's phone
 * plays it: friends sit in the same room, and ten phones playing it slightly apart is noise.
 */
export function wantsMusic(phase: Phase | undefined, isHost: boolean): boolean {
  if (!phase) return true;
  return phase === 'lobby' && isHost;
}
