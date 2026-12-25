import { router } from 'expo-router';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { useT, type StringKey } from '@/i18n';
import { SELLING } from '@/monetize/store';
import { APP_STORE_URL } from '@/state/webGuest';
import { Icon, type IconName } from './Icon';
import { Logo } from './Logo';
import { Button, Screen } from './kit';
import { FadeIn } from './motion';
import { colors, fonts } from './theme';

const PERKS: [IconName, StringKey][] = [
  ['coins', 'web.perk1'],
  ['users', 'web.perk2'],
  ['crown', SELLING ? 'web.perk3' : 'web.perk3Free'],
  ['gift', 'web.perk4'],
];

/**
 * Website version only: shown wherever the app would offer log-in, sign-up or a purchase.
 * Accounts, friends, Premium and coin packs live in the phone app.
 */
export function GetTheApp() {
  const t = useT();
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen scroll style={{ justifyContent: 'center', gap: 16 }}>
      <FadeIn>
        <View style={{ alignItems: 'center', gap: 10 }}>
          <Logo width={150} />
          <View style={styles.avatars}>
            <AnimalAvatar avatar={{ animal: 'fox' }} size={58} mood="happy" />
            <AnimalAvatar avatar={{ animal: 'panda' }} size={58} mood="happy" />
            <AnimalAvatar avatar={{ animal: 'frog' }} size={58} mood="happy" />
          </View>
          <Text style={styles.title}>{t('web.title')}</Text>
          <Text style={styles.sub}>{t('web.sub')}</Text>
        </View>
      </FadeIn>
      <View style={styles.perks}>
        {PERKS.map(([icon, key]) => (
          <View key={key} style={styles.perk}>
            <Icon name={icon} size={20} color={colors.gold} />
            <Text style={styles.perkText}>{t(key)}</Text>
          </View>
        ))}
      </View>
      {APP_STORE_URL ? (
        <Button big icon="phone" label={t('web.appStore')} onPress={() => void Linking.openURL(APP_STORE_URL)} />
      ) : (
        <Button big icon="phone" label={t('web.appStoreSoon')} disabled onPress={() => {}} />
      )}
      <Text style={styles.small}>{t('web.android')}</Text>
      <Button variant="ghost" label={t('web.keepPlaying')} onPress={back} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatars: { flexDirection: 'row', gap: 6 },
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 28, textAlign: 'center', lineHeight: 32 },
  sub: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 15, textAlign: 'center' },
  perks: { gap: 10, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 18, padding: 14, borderWidth: 1, borderColor: colors.cardBorder },
  perk: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  perkText: { flex: 1, color: colors.white, fontFamily: fonts.bodySemi, fontSize: 15 },
  small: { color: colors.dim, fontFamily: fonts.body, fontSize: 13, textAlign: 'center' },
});
