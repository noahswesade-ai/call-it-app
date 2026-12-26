import { router, usePathname } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';
import { Pressable } from './Press';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { useT } from '@/i18n';
import { markInviteSeen, pendingInvites, subscribeToInvites, type Invite } from '@/net/friends';
import { useRoom } from '@/net/RoomProvider';
import { useAccount } from '@/state/account';
import { launch } from '@/state/launch';
import { Icon } from './Icon';
import { tap } from './kit';
import { PopIn } from './motion';
import { colors, fonts } from './theme';

/**
 * In-app notification when a friend invites you to their game: avatar, "Maya invited you
 * to a game" and a one-tap Join. Arrives instantly (Supabase Realtime), with a check every
 * 30 seconds and whenever the app comes back as a fallback. Shown on any screen, in the
 * notification stack at the top (Notifications.tsx).
 */
export function InviteBanner() {
  const t = useT();
  const account = useAccount();
  const { state, joinRoom } = useRoom();
  const path = usePathname();
  const [invite, setInvite] = useState<Invite>();
  const shown = useRef(new Set<number>());
  const userId = account.mode === 'cloud' ? account.user?.id : undefined;

  const check = useCallback(async () => {
    if (!userId) return;
    try {
      const list = await pendingInvites();
      // Not for the room you're already in.
      const next = list.find((i) => !shown.current.has(i.id) && i.roomCode !== state?.code);
      if (next) {
        shown.current.add(next.id);
        setInvite(next);
        tap('heavy');
      }
    } catch {
      // Offline: try again next time.
    }
  }, [userId, state?.code]);

  useEffect(() => {
    if (!userId) return;
    void check();
    const unsub = subscribeToInvites(userId, () => void check());
    const poll = setInterval(() => void check(), 30_000);
    const sub = AppState.addEventListener('change', (s) => s === 'active' && void check());
    return () => {
      unsub();
      clearInterval(poll);
      sub.remove();
    };
  }, [userId, check]);

  if (!invite || path === '/login') return null;
  const dismiss = () => {
    void markInviteSeen(invite.id).catch(() => {});
    setInvite(undefined);
  };
  const join = () => {
    tap('medium');
    void markInviteSeen(invite.id).catch(() => {});
    setInvite(undefined);
    // Straight in: an invite skips the sign-in and Premium screens.
    launch.authDone = true;
    launch.premiumDone = true;
    joinRoom(invite.roomCode);
    router.replace({ pathname: '/room', params: { code: invite.roomCode } });
  };
  return (
    <View pointerEvents="box-none">
      <PopIn>
        <View style={noticeStyles.card}>
          <AnimalAvatar avatar={invite.fromAvatar} size={44} mood="happy" />
          <Text style={noticeStyles.text} numberOfLines={2}>
            {t('invite.banner', { name: invite.fromName })}
          </Text>
          <Pressable onPress={join} style={noticeStyles.join} accessibilityRole="button" accessibilityLabel={t('invite.join')}>
            <Text style={noticeStyles.joinText}>{t('invite.join')}</Text>
          </Pressable>
          <Pressable onPress={dismiss} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('common.close')}>
            <Icon name="close" size={18} color={colors.dim} />
          </Pressable>
        </View>
      </PopIn>
    </View>
  );
}

export const noticeStyles = StyleSheet.create({
  card: {
    // Shared with the friend-request card.
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#2A0B52',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.gold,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  text: { flex: 1, color: colors.white, fontFamily: fonts.bodyBold, fontSize: 14 },
  join: { backgroundColor: colors.green, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 9 },
  joinText: { color: colors.ink, fontFamily: fonts.display, fontSize: 16 },
});
