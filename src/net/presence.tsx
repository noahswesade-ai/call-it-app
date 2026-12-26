import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { useAccount } from '@/state/account';
import { friendsOnline, goOffline, type FriendStatus } from './friends';
import { useRoom } from './RoomProvider';

/** How often the app says "I'm here" and hears which friends are (the server allows 75 s). */
const CHECK_MS = 30_000;

interface PresenceApi {
  /** All friends, online ones first. Undefined for guests, offline, or before the first answer. */
  friends?: FriendStatus[];
  refresh: () => void;
}
const Ctx = createContext<PresenceApi>({ refresh: () => {} });
export const usePresence = () => useContext(Ctx);

/**
 * Which friends have the app open (supabase/migrations/0008_friends_online.sql). Runs for
 * logged-in players while the app is on screen; putting it away shows them as offline.
 */
export function PresenceProvider({ children }: { children: React.ReactNode }) {
  const account = useAccount();
  const { state } = useRoom();
  const userId = account.mode === 'cloud' ? account.user?.id : undefined;
  const playing = !!state && state.phase !== 'lobby' && state.phase !== 'podium';
  const playingRef = useRef(playing);
  playingRef.current = playing;
  const [friends, setFriends] = useState<FriendStatus[]>();
  const current = useRef(userId);
  current.current = userId;

  const refresh = useCallback(() => {
    if (!userId || AppState.currentState === 'background') return;
    friendsOnline(playingRef.current)
      .then((f) => current.current === userId && setFriends(f))
      .catch(() => {
        // No connection (or the server isn't set up for it yet): say nothing rather than guess.
        if (current.current === userId) setFriends(undefined);
      });
  }, [userId]);

  useEffect(() => {
    setFriends(undefined);
    if (!userId) return;
    refresh();
    const timer = setInterval(refresh, CHECK_MS);
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') refresh();
      else if (s === 'background') void goOffline().catch(() => {});
    });
    return () => {
      clearInterval(timer);
      sub.remove();
    };
  }, [userId, refresh]);

  // Friends see "In a game" the moment it starts, not up to 30 seconds later.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else refresh();
  }, [playing, refresh]);

  const api = useMemo(() => ({ friends, refresh }), [friends, refresh]);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}
