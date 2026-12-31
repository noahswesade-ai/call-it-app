import { router } from 'expo-router';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { useT, type StringKey } from '@/i18n';
import { PromoCodeEntry } from '@/monetize/PromoCode';
import { useAccount } from '@/state/account';
import { useProfile } from '@/state/profile';
import { APP_STORE_URL } from '@/state/webGuest';
import { Icon, type IconName } from '@/ui/Icon';
import { Logo } from '@/ui/Logo';
import { Button, Screen } from '@/ui/kit';
import { FadeIn } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';

const PERKS: [IconName, StringKey][] = [
  ['crown', 'web.perk3'],
  ['coins', 'web.perk1'],
  ['users', 'web.perk2'],
];

/**
 * Website version only: opens from anything that needs Premium. Guests are asked to log in or
 * sign up; players with an account can type a promo code. Nothing is sold on the website.
 */
export default function WebPremium() {
  const t = useT();
  const { user } = useAccount();
  const { profile } = useProfile();
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const has = profile.premium;
  return (
    <Screen scroll style={{ justifyContent: 'center', gap: 16 }}>
      <FadeIn>
        <View style={{ alignItems: 'center', gap: 10 }}>
          <Logo width={150} />
          <AnimalAvatar avatar={profile.avatar} size={84} mood="happy" premium={has} />
          <Text style={styles.title}>{t(has ? 'web.titleOn' : 'web.title')}</Text>
          <Text style={styles.sub}>{t(has ? 'web.subOn' : user ? 'web.subUser' : 'web.sub')}</Text>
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
      {has ? null : user ? <PromoCodeEntry startOpen /> : <Button big icon="sparkles" label={t('account.signIn')} onPress={() => router.push('/login')} />}
      {APP_STORE_URL ? <Button variant="secondary" icon="phone" label={t('web.appStore')} onPress={() => void Linking.openURL(APP_STORE_URL)} /> : null}
      <Button variant="ghost" label={t('web.keepPlaying')} onPress={back} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 28, textAlign: 'center', lineHeight: 32 },
  sub: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 15, textAlign: 'center' },
  perks: { gap: 10, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 18, padding: 14, borderWidth: 1, borderColor: colors.cardBorder },
  perk: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  perkText: { flex: 1, color: colors.white, fontFamily: fonts.bodySemi, fontSize: 15 },
});
