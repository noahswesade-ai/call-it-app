import { useCallback, useEffect } from 'react';
import { addBlocked, findBlocked, type BlockedPlayer } from '@/net/blocks';
import { blockPlayer, unblockPlayer } from '@/net/friends';
import { useAccount } from './account';
import { useProfile } from './profile';

/** Block and unblock players (see net/blocks.ts for what a block does). */
export function useBlocks() {
  const { profile, change } = useProfile();
  const account = useAccount();
  const userId = account.mode === 'cloud' ? account.user?.id : undefined;
  const blocked = profile.blocked;

  /** Takes effect on this phone straight away; useBlockSync tells the server. */
  const block = useCallback((p: BlockedPlayer) => change((old) => ({ ...old, blocked: addBlocked(old.blocked, p) })), [change]);

  /** False if the server couldn't be reached (then they stay blocked). */
  const unblock = useCallback(
    async (p: BlockedPlayer): Promise<boolean> => {
      if (p.accountId && userId) {
        try {
          await unblockPlayer(p.accountId);
        } catch {
          return false;
        }
      }
      change((old) => ({ ...old, blocked: (old.blocked ?? []).filter((b) => findBlocked([p], b) === undefined) }));
      return true;
    },
    [change, userId],
  );
  return { blocked, block, unblock, isBlocked: (p: { id?: string; accountId?: string }) => !!findBlocked(blocked, p) };
}

/** Mounted once: tells the server about blocks it doesn't know yet, and keeps trying if offline. */
export function BlockSync() {
  const { profile, change } = useProfile();
  const account = useAccount();
  const userId = account.mode === 'cloud' ? account.user?.id : undefined;
  const next = userId ? profile.blocked?.find((b) => b.accountId && !b.synced && b.accountId !== userId)?.accountId : undefined;
  useEffect(() => {
    if (!next) return;
    let stop = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const send = async () => {
      try {
        await blockPlayer(next);
        if (!stop) change((old) => ({ ...old, blocked: old.blocked?.map((b) => (b.accountId === next ? { ...b, synced: true } : b)) }));
      } catch {
        if (!stop) timer = setTimeout(send, 30_000);
      }
    };
    void send();
    return () => {
      stop = true;
      clearTimeout(timer);
    };
  }, [next, change]);
  return null;
}
