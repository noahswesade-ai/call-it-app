import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Pressable } from '@/ui/Press';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { useT } from '@/i18n';
import { inviteFriend, listFriends, type Friend } from '@/net/friends';
import { usePresence } from '@/net/presence';
import { useAccount } from '@/state/account';
import { Button, Dim, Row, tap } from '@/ui/kit';
import { PopIn } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';

/**
 * Lobby sheet: your friends, each with an Invite button. They get an in-app banner with a
 * one-tap Join. Friends already in this lobby are shown as "In the game".
 */
export function InviteFriendsSheet({ visible, onClose, code, inLobby }: { visible: boolean; onClose: () => void; code: string; inLobby: string[] }) {
  const t = useT();
  const account = useAccount();
  const loggedIn = account.mode === 'cloud' && !!account.user;
  const [friends, setFriends] = useState<Friend[]>();
  const { friends: status, refresh } = usePresence();
  const [sent, setSent] = useState<Record<string, boolean>>({});
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!visible || !loggedIn) return;
    setError(false);
    refresh();
    listFriends()
      .then(setFriends)
      .catch(() => setError(true));
  }, [visible, loggedIn, refresh]);
  // Friends with the app open come first.
  const isOn = (id: string) => !!status?.find((x) => x.id === id)?.online;
  const sorted = friends && [...friends].sort((a, b) => Number(isOn(b.id)) - Number(isOn(a.id)));

  const invite = async (f: Friend) => {
    setSent((s) => ({ ...s, [f.id]: true }));
    tap('medium');
    try {
      await inviteFriend(f.id, code);
    } catch {
      setSent((s) => ({ ...s, [f.id]: false }));
      setError(true);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.bg} onPress={onClose}>
        <PopIn>
          <Pressable style={styles.card} onPress={() => {}}>
            <Text style={styles.title}>{t('invite.title')}</Text>
            {!loggedIn ? (
              <>
                <Dim style={{ textAlign: 'center' }}>{t('invite.needAccount')}</Dim>
                <Button small label={t('account.signIn')} onPress={() => (onClose(), router.push('/login'))} />
              </>
            ) : !friends && !error ? (
              <Dim style={{ textAlign: 'center' }}>{t('friends.loading')}</Dim>
            ) : friends && friends.length === 0 ? (
              <Dim style={{ textAlign: 'center' }}>{t('invite.none')}</Dim>
            ) : (
              <ScrollView style={{ maxHeight: 360, alignSelf: 'stretch' }} contentContainerStyle={{ gap: 8 }}>
                {sorted?.map((f) => {
                  const here = inLobby.includes(f.id);
                  return (
                    <Row key={f.id} style={{ gap: 10 }}>
                      <View>
                        <AnimalAvatar avatar={f.avatar} size={40} mood="happy" premium={f.premium} />
                        {isOn(f.id) ? <View style={styles.on} /> : null}
                      </View>
                      <Text style={styles.name} numberOfLines={1}>
                        {f.name}
                      </Text>
                      <Button
                        small
                        variant={sent[f.id] || here ? 'ghost' : 'green'}
                        icon={sent[f.id] || here ? 'check' : undefined}
                        label={here ? t('invite.here') : sent[f.id] ? t('invite.sent') : t('invite.send')}
                        disabled={!!sent[f.id] || here}
                        onPress={() => invite(f)}
                      />
                    </Row>
                  );
                })}
              </ScrollView>
            )}
            {error ? <Dim style={{ textAlign: 'center', color: colors.red }}>{t('friends.error')}</Dim> : null}
            <Button small variant="ghost" label={t('common.close')} onPress={onClose} />
          </Pressable>
        </PopIn>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: 'rgba(10,0,25,0.8)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#2A0E55', borderColor: colors.gold, borderWidth: 3, borderRadius: 28, padding: 20, gap: 12, alignItems: 'center', width: 340, maxWidth: '100%' },
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 26, textAlign: 'center' },
  on: { position: 'absolute', right: -1, bottom: -1, width: 13, height: 13, borderRadius: 7, backgroundColor: colors.green, borderWidth: 2.5, borderColor: '#2A0E55' },
  name: { flex: 1, color: colors.white, fontFamily: fonts.bodyBold, fontSize: 16 },
});
