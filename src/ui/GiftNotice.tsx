import { Modal, StyleSheet, Text, View } from 'react-native';
import { useAccount } from '@/state/account';
import { Coin } from './Coin';
import { Icon } from './Icon';
import { Button } from './kit';
import { PopIn } from './motion';
import { colors, fonts } from './theme';

/** "You got a gift!" when the app collects Premium or coins given from the dashboard. */
export function GiftNotice() {
  const { gift, dismissGift } = useAccount();
  if (!gift) return null;
  const lines: string[] = [];
  if (gift.premium === true) lines.push('Premium is now unlocked on your account.');
  if (gift.coins > 0) lines.push(`${gift.coins.toLocaleString()} coins were added.`);
  if (gift.coins < 0) lines.push(`${Math.abs(gift.coins).toLocaleString()} coins were removed from your account.`);
  if (gift.premium === false) lines.push('Premium has been switched off on this account.');
  const title = gift.premium === true || gift.coins > 0 ? 'You got a gift!' : 'Account updated';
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
            <Button label={title === 'You got a gift!' ? 'Nice!' : 'OK'} onPress={dismissGift} />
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
