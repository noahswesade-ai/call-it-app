import { Modal, StyleSheet, Text, View } from 'react-native';
import { useAccount } from '@/state/account';
import { useT } from '@/i18n';
import { FRIEND_GIFT_COINS } from '@/net/friends';
import { Coin } from './Coin';
import { Icon } from './Icon';
import { Button } from './kit';
import { PopIn } from './motion';
import { colors, fonts } from './theme';

/** "You got a gift!" when the app collects Premium or coins given from the dashboard. */
export function GiftNotice() {
  const { gift, dismissGift } = useAccount();
  const t = useT();
  if (!gift) return null;
  const lines: string[] = [];
  if (gift.premium === true) lines.push(t('gift.premiumOn'));
  if (gift.fromFriends?.length) {
    // Friend gifts are 200 each; any other coins in the same batch are listed on their own.
    const counts = new Map<string, number>();
    for (const n of gift.fromFriends) counts.set(n, (counts.get(n) ?? 0) + 1);
    let fromFriendCoins = 0;
    for (const [name, n] of counts) {
      lines.push(t('gift.fromFriend', { name, coins: (n * FRIEND_GIFT_COINS).toLocaleString() }));
      fromFriendCoins += n * FRIEND_GIFT_COINS;
    }
    const rest = gift.coins - fromFriendCoins;
    if (rest > 0) lines.push(t('gift.coinsAdded', { coins: rest.toLocaleString() }));
    if (rest < 0) lines.push(t('gift.coinsRemoved', { coins: Math.abs(rest).toLocaleString() }));
  } else {
    if (gift.coins > 0) lines.push(t('gift.coinsAdded', { coins: gift.coins.toLocaleString() }));
    if (gift.coins < 0) lines.push(t('gift.coinsRemoved', { coins: Math.abs(gift.coins).toLocaleString() }));
  }
  if (gift.premium === false) lines.push(t('gift.premiumOff'));
  const good = gift.premium === true || gift.coins > 0;
  const title = good ? t('gift.title') : t('gift.updated');
  return (
    <Modal visible transparent animationType="fade" onRequestClose={dismissGift}>
      <View style={styles.bg}>
        <PopIn>
          <View style={styles.card}>
            <View style={styles.badge}>
              {gift.premium === true ? <Icon name="crown" size={34} color={colors.ink} /> : <Coin size={40} />}
            </View>
            <Text style={styles.title}>{title}</Text>
            {lines.map((l) => (
              <Text key={l} style={styles.body}>
                {l}
              </Text>
            ))}
            <Button label={good ? t('gift.nice') : t('gift.ok')} onPress={dismissGift} />
          </View>
        </PopIn>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: 'rgba(10,0,25,0.75)', alignItems: 'center', justifyContent: 'center', padding: 28 },
  card: { backgroundColor: '#2A0B52', borderRadius: 22, borderWidth: 1.5, borderColor: colors.gold, padding: 22, gap: 10, width: 320, maxWidth: '100%' },
  badge: { alignSelf: 'center', width: 64, height: 64, borderRadius: 32, backgroundColor: colors.gold, alignItems: 'center', justifyContent: 'center' },
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 26, textAlign: 'center' },
  body: { color: '#E8DDF5', fontFamily: fonts.bodySemi, fontSize: 15, textAlign: 'center' },
});
