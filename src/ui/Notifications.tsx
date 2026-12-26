import { usePathname } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';
import { Pressable } from './Press';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { useT } from '@/i18n';
import { listRequests, respondToRequest, subscribeToFriendRequests, type FriendRequest } from '@/net/friends';
import { useAccount } from '@/state/account';
import { Icon } from './Icon';
import { InviteBanner, noticeStyles } from './InviteBanner';
import { tap } from './kit';
import { PopIn } from './motion';
import { colors, fonts } from './theme';

/**
 * The notification stack at the top of every screen: game invites from friends and
 * friend requests. Each is a small card; the screen underneath keeps working.
 */
export function Notifications() {
  const insets = useSafeAreaInsets();
  const path = usePathname();
  if (path === '/login' || path === '/confirmed') return null;
  return (
    <View style={[styles.stack, { top: insets.top + 8 }]} pointerEvents="box-none">
      <InviteBanner />
      {path !== '/friends' && <FriendRequestNotice />}
    </View>
  );
}

/**
 * "Maya wants to be friends" with Accept / Decline, on whatever screen you're on. Arrives
 * instantly (Supabase Realtime), with a check every 30 seconds and whenever the app comes
 * back. One request at a time; the next one shows after you answer.
 */
function FriendRequestNotice() {
  const t = useT();
  const account = useAccount();
  const userId = account.mode === 'cloud' ? account.user?.id : undefined;
  const [queue, setQueue] = useState<FriendRequest[]>([]);
  const [done, setDone] = useState<{ name: string; accepted: boolean }>();
  const answered = useRef(new Set<number>());

  const check = useCallback(async () => {
    if (!userId) return;
    try {
      const list = (await listRequests()).filter((r) => !answered.current.has(r.id));
      setQueue((old) => {
        if (list.some((r) => !old.some((o) => o.id === r.id))) tap('heavy');
        return list;
      });
    } catch {
      // Offline: try again next time.
    }
  }, [userId]);

  useEffect(() => {
    if (!userId) return setQueue([]);
    void check();
    const unsub = subscribeToFriendRequests(userId, () => void check());
    const poll = setInterval(() => void check(), 30_000);
    const sub = AppState.addEventListener('change', (s) => s === 'active' && void check());
    return () => {
      unsub();
      clearInterval(poll);
      sub.remove();
    };
  }, [userId, check]);

  const answer = (r: FriendRequest, accept: boolean) => {
    tap(accept ? 'heavy' : 'light');
    answered.current.add(r.id);
    setQueue((q) => q.filter((x) => x.id !== r.id));
    void respondToRequest(r.id, accept).catch(() => answered.current.delete(r.id));
    setDone({ name: r.name, accepted: accept });
    setTimeout(() => setDone(undefined), 2200);
  };

  if (done) {
    return (
      <PopIn>
        <View style={[noticeStyles.card, styles.small]}>
          <Icon name={done.accepted ? 'handshake' : 'check'} size={20} color={done.accepted ? colors.green : colors.dim} />
          <Text style={noticeStyles.text} numberOfLines={2}>
            {done.accepted ? t('freq.nowFriends', { name: done.name }) : t('freq.declined')}
          </Text>
        </View>
      </PopIn>
    );
  }
  const r = queue[0];
  if (!r) return null;
  return (
    <PopIn key={r.id}>
      <View style={noticeStyles.card}>
        <AnimalAvatar avatar={r.avatar} size={44} mood="happy" />
        <View style={{ flex: 1 }}>
          <Text style={noticeStyles.text} numberOfLines={2}>
            {t('freq.wants', { name: r.name })}
          </Text>
          {queue.length > 1 ? <Text style={styles.more}>{t('freq.more', { n: queue.length - 1 })}</Text> : null}
        </View>
        <Pressable onPress={() => answer(r, true)} style={noticeStyles.join} accessibilityRole="button" accessibilityLabel={t('friends.accept')}>
          <Text style={noticeStyles.joinText}>{t('friends.accept')}</Text>
        </Pressable>
        <Pressable onPress={() => answer(r, false)} style={styles.decline} accessibilityRole="button" accessibilityLabel={t('friends.decline')} hitSlop={6}>
          <Icon name="close" size={18} color={colors.white} strokeWidth={2.6} />
        </Pressable>
      </View>
    </PopIn>
  );
}

const styles = StyleSheet.create({
  stack: { position: 'absolute', left: 10, right: 10, zIndex: 100, gap: 8 },
  small: { paddingVertical: 12 },
  more: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 12, marginTop: 2 },
  decline: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
