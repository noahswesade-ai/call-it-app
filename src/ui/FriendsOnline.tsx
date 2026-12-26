import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import type { AvatarLoadout } from '@/game/types';
import { t as tr, useT } from '@/i18n';
import { inviteFriend } from '@/net/friends';
import { usePresence } from '@/net/presence';
import { useRoom } from '@/net/RoomProvider';
import { inviteLink } from '@/room/Lobby';
import { Icon } from './Icon';
import { Button, Dim, Row, tap } from './kit';
import { SlideIn } from './motion';
import { Pressable } from './Press';
import { usePhoneRect } from './screenSize';
import { shareOrCopy } from './share';
import { colors, fonts } from './theme';

/** Up to three little faces, overlapping. */
export function FaceStack({ avatars, size = 38, dim }: { avatars: AvatarLoadout[]; size?: number; dim?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', opacity: dim ? 0.5 : 1 }}>
      {avatars.slice(0, 3).map((a, i) => (
        <View key={i} style={[styles.face, { width: size, height: size, borderRadius: size, marginLeft: i ? -size * 0.3 : 0 }]}>
          <AnimalAvatar avatar={a} size={size - 8} mood="happy" />
        </View>
      ))}
    </View>
  );
}

export const OnlineDot = () => <View style={styles.dot} />;

/**
 * Home screen: "3 friends online". Tap it to see who, and to invite them with one tap.
 * Grey when nobody is around. Not shown to guests, or when the server can't be reached.
 */
export function FriendsOnline() {
  const t = useT();
  const { friends, refresh } = usePresence();
  const [open, setOpen] = useState(false);
  useFocusEffect(useCallback(() => refresh(), [refresh]));
  if (!friends) return null;
  const online = friends.filter((f) => f.online);
  const n = online.length;
  const label = n === 0 ? t(friends.length ? 'fo.none' : 'fo.add') : n === 1 ? t('fo.one') : t('fo.many', { n });
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => {
          tap('light');
          if (!friends.length) return router.push('/friends');
          refresh();
          setOpen(true);
        }}
        style={({ pressed }) => [styles.pill, n === 0 && styles.pillNone, pressed && { opacity: 0.7 }]}
      >
        {n > 0 ? <FaceStack avatars={online.map((f) => f.avatar)} /> : <Icon name="users" size={18} />}
        {n > 0 ? <OnlineDot /> : null}
        <Text style={styles.pillText}>{label}</Text>
        <Icon name="next" size={18} />
      </Pressable>
      <Sheet visible={open} onClose={() => setOpen(false)} />
    </>
  );
}

function Sheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const t = useT();
  const { friends = [] } = usePresence();
  const { hostRoom, leaveRoom } = useRoom();
  const phone = usePhoneRect();
  const [busy, setBusy] = useState<string>();
  const [failed, setFailed] = useState(false);
  const online = friends.filter((f) => f.online);
  const free = online.filter((f) => !f.inGame);
  const offline = friends.filter((f) => !f.online);

  const close = () => {
    if (busy) return;
    setFailed(false);
    onClose();
  };
  /** Opens my lobby, invites them, and goes there. If no invite gets through, nothing happens. */
  const invite = async (ids: string[], key: string) => {
    if (busy) return;
    setBusy(key);
    setFailed(false);
    const code = hostRoom({ mode: 'classic' });
    const results = await Promise.allSettled(ids.map((id) => inviteFriend(id, code)));
    setBusy(undefined);
    if (!results.some((r) => r.status === 'fulfilled' && r.value !== 'not_friends')) {
      leaveRoom();
      return setFailed(true);
    }
    onClose();
    router.push({ pathname: '/room', params: { code } });
  };
  const shareLobby = async () => {
    const code = hostRoom({ mode: 'classic' });
    onClose();
    router.push({ pathname: '/room', params: { code } });
    await shareOrCopy(tr('lob.shareInvite', { code }), inviteLink(code));
  };

  const n = online.length;
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={close}>
      <View style={phone}>
        <Pressable style={styles.shade} onPress={close} accessibilityLabel={t('common.close')} />
        <SlideIn from="bottom">
          <View style={styles.sheet}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Row style={{ gap: 12, flex: 1 }}>
                {n > 0 ? <OnlineDot /> : null}
                <Text style={styles.title}>{n === 0 ? t('fo.noneTitle') : n === 1 ? t('fo.one') : t('fo.many', { n })}</Text>
              </Row>
              <Pressable onPress={close} hitSlop={12} accessibilityRole="button" accessibilityLabel={t('common.close')}>
                <Icon name="close" size={22} color={colors.dim} />
              </Pressable>
            </Row>
            {n > 0 ? (
              <ScrollView style={{ maxHeight: 290, flexGrow: 0 }}>
                {online.map((f) => (
                  <View key={f.id} style={styles.friend}>
                    <View>
                      <AnimalAvatar avatar={f.avatar} size={50} mood="happy" premium={f.premium} />
                      <View style={styles.badge} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.name} numberOfLines={1}>
                        {f.name}
                      </Text>
                      <Dim style={{ fontSize: 13, lineHeight: 17 }}>{t(f.inGame ? 'fo.inGame' : 'fo.ready')}</Dim>
                    </View>
                    {f.inGame ? <Dim style={{ fontSize: 13 }}>{t('fo.playing')}</Dim> : <Button small label={t('invite.send')} loading={busy === f.id} disabled={!!busy && busy !== f.id} onPress={() => void invite([f.id], f.id)} />}
                  </View>
                ))}
              </ScrollView>
            ) : (
              <>
                <Dim>{t('fo.noneBody')}</Dim>
                <Button icon="share" label={t('fo.shareLobby')} onPress={() => void shareLobby()} />
              </>
            )}
            {free.length > 1 ? <Button variant="green" label={t('fo.all')} loading={busy === 'all'} disabled={!!busy && busy !== 'all'} onPress={() => void invite(free.map((f) => f.id), 'all')} /> : null}
            {failed ? <Text style={styles.failed}>{t('fo.failed')}</Text> : null}
            <Row style={{ minHeight: 40 }}>
              {offline.length ? <FaceStack avatars={offline.map((f) => f.avatar)} size={32} dim /> : null}
              <Dim style={{ flex: 1, fontSize: 13 }}>{offline.length === 0 ? '' : offline.length === 1 ? t('fo.offlineOne') : t('fo.offline', { n: offline.length })}</Dim>
              <Pressable
                accessibilityRole="button"
                hitSlop={10}
                onPress={() => {
                  close();
                  router.push('/friends');
                }}
              >
                <Text style={styles.link}>{t('fo.add')}</Text>
              </Pressable>
            </Row>
          </View>
        </SlideIn>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    height: 52,
    paddingLeft: 8,
    paddingRight: 14,
    borderRadius: 99,
    backgroundColor: 'rgba(61,220,151,0.14)',
    borderWidth: 2,
    borderColor: 'rgba(61,220,151,0.7)',
  },
  pillNone: { height: 44, paddingLeft: 16, backgroundColor: colors.card, borderColor: colors.cardBorder },
  pillText: { color: colors.white, fontFamily: fonts.display, fontSize: 17 },
  dot: { width: 11, height: 11, borderRadius: 6, backgroundColor: colors.green },
  face: { backgroundColor: '#43207A', borderWidth: 2, borderColor: '#2C0D55', alignItems: 'center', justifyContent: 'center' },
  shade: { flex: 1, backgroundColor: 'rgba(10,1,20,0.72)' },
  sheet: { backgroundColor: '#2D0F55', borderTopLeftRadius: 28, borderTopRightRadius: 28, borderTopWidth: 3, borderTopColor: colors.gold, padding: 20, paddingBottom: 34, gap: 12, maxWidth: 560, width: '100%', alignSelf: 'center' },
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 23, flexShrink: 1 },
  friend: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.08)' },
  badge: { position: 'absolute', right: 0, bottom: 0, width: 15, height: 15, borderRadius: 8, backgroundColor: colors.green, borderWidth: 3, borderColor: '#2D0F55' },
  name: { color: colors.white, fontFamily: fonts.display, fontSize: 18 },
  failed: { color: colors.red, fontFamily: fonts.bodyBold, fontSize: 14, textAlign: 'center' },
  link: { color: colors.gold, fontFamily: fonts.bodyBold, fontSize: 14, textDecorationLine: 'underline' },
});
