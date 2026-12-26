import { router, useLocalSearchParams } from 'expo-router';
import { useT, type StringKey } from '@/i18n';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Pressable } from '@/ui/Press';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { PASSWORD_MIN, useAccount } from '@/state/account';
import { launch } from '@/state/launch';
import { useProfile } from '@/state/profile';
import { Icon, type IconName } from '@/ui/Icon';
import { Button, Screen, tap } from '@/ui/kit';
import { Logo } from '@/ui/Logo';
import { FadeIn } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';
import { GetTheApp } from '@/ui/GetTheApp';
import { LegalLinks } from '@/ui/LegalLinks';
import { WEB_GUEST } from '@/state/webGuest';

/**
 * Sign up / log in. The first screen on every app open for guests (see state/launch.ts),
 * and reachable from the profile screen.
 *
 * Opens on "Log in" so returning players are one step away. New players get a big,
 * gold-outlined "Don't have an account? Sign up now" button that switches to the sign-up
 * form (with the reasons to sign up). "Continue as guest" is deliberately plain small text
 * at the bottom; it stays readable and easy to tap (store reviewers must be able to find it).
 */

const WHY: [IconName, StringKey][] = [
  ['coins', 'login.why1'],
  ['crown', 'login.why2'],
  ['write', 'login.why3'],
];

export default function Login() {
  // Website version: accounts are only in the app.
  if (WEB_GUEST) return <GetTheApp />;
  return <LoginScreen />;
}

function LoginScreen() {
  const account = useAccount();
  const { profile } = useProfile();
  const t = useT();
  const [tab, setTab] = useState<'signup' | 'login'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const [note, setNote] = useState<string>();
  const { reason } = useLocalSearchParams<{ reason?: string }>();

  const done = () => {
    launch.authDone = true;
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  const submit = async () => {
    setError(undefined);
    setNote(undefined);
    setBusy(true);
    const r = tab === 'signup' ? await account.signUp(email, password) : await account.logIn(email, password);
    setBusy(false);
    if (!r.ok) return setError(r.error);
    if (r.needsConfirm) {
      setTab('login');
      setNote(t('login.confirmEmail'));
      return;
    }
    tap('heavy');
    done();
  };

  const switchTo = (t: 'signup' | 'login') => {
    tap('light');
    setTab(t);
    setError(undefined);
    setNote(undefined);
  };

  const forgot = async () => {
    setError(undefined);
    const r = await account.resetPassword(email);
    if (!r.ok) setError(r.error);
    else setNote(t('login.resetSent'));
  };

  return (
    <Screen scroll style={{ justifyContent: 'center', gap: 14 }}>
      <FadeIn>
        <View style={{ alignItems: 'center', gap: 6 }}>
          <Logo width={120} />
          <AnimalAvatar avatar={profile.avatar} size={64} mood="happy" premium={profile.premium} />
          <Text style={styles.title}>{tab === 'signup' ? t('login.titleSignup') : t('login.titleLogin')}</Text>
        </View>
      </FadeIn>

      {tab === 'signup' && (
        <View style={styles.why}>
          {WHY.map(([icon, text]) => (
            <View key={text} style={styles.whyRow}>
              <Icon name={icon} size={18} color={colors.gold} />
              <Text style={styles.whyText}>{t(text)}</Text>
            </View>
          ))}
        </View>
      )}

      {reason === 'banned' ? (
        <Text style={styles.error}>{t('login.banned')}</Text>
      ) : reason === 'loggedout' ? (
        <Text style={styles.note}>{t('login.loggedOut')}</Text>
      ) : null}

      <View style={{ gap: 10 }}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder={t('login.email')}
          placeholderTextColor={colors.dim}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          keyboardType="email-address"
          textContentType={tab === 'signup' ? 'username' : 'emailAddress'}
          accessibilityLabel={t('login.email')}
          style={styles.input}
        />
        <View>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder={tab === 'signup' ? t('login.passwordNew', { min: PASSWORD_MIN }) : t('login.password')}
            placeholderTextColor={colors.dim}
            secureTextEntry={!show}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete={tab === 'signup' ? 'new-password' : 'current-password'}
            textContentType={tab === 'signup' ? 'newPassword' : 'password'}
            accessibilityLabel={t('login.password')}
            style={[styles.input, { paddingRight: 70 }]}
            onSubmitEditing={submit}
          />
          <Pressable onPress={() => setShow((v) => !v)} style={styles.showBtn} accessibilityRole="button" hitSlop={8}>
            <Text style={styles.showText}>{show ? t('login.hide') : t('login.show')}</Text>
          </Pressable>
        </View>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {note ? <Text style={styles.note}>{note}</Text> : null}
        <Button big icon={tab === 'signup' ? 'sparkles' : 'next'} label={tab === 'signup' ? t('login.create') : t('login.logIn')} loading={busy} onPress={submit} />
        {tab === 'login' && (
          <Pressable onPress={forgot} accessibilityRole="button" style={{ alignSelf: 'center', padding: 6 }}>
            <Text style={styles.link}>{t('login.forgot')}</Text>
          </Pressable>
        )}
        {tab === 'signup' && <Text style={styles.legal}>{t('login.terms')}</Text>}
        {tab === 'login' ? (
          // New players: a clear second button, much more visible than "continue as guest".
          <Pressable onPress={() => switchTo('signup')} accessibilityRole="button" style={styles.signupBtn}>
            <Text style={styles.signupText}>
              {t('login.noAccount')} <Text style={styles.signupStrong}>{t('login.signUpNow')}</Text>
            </Text>
          </Pressable>
        ) : (
          <Pressable onPress={() => switchTo('login')} accessibilityRole="button" style={{ alignSelf: 'center', padding: 8 }}>
            <Text style={styles.switchText}>
              {t('login.haveAccount')} <Text style={styles.link}>{t('login.logIn')}</Text>
            </Text>
          </Pressable>
        )}
        {account.mode === 'local' && <Text style={styles.legal}>{t('login.testMode')}</Text>}
      </View>

      {/* Deliberately low-key, but always visible, readable and tappable. */}
      <Pressable onPress={done} accessibilityRole="button" accessibilityLabel={t('login.guest')} style={styles.guest}>
        <Text style={styles.guestText}>{t('login.guest')}</Text>
      </Pressable>
      <LegalLinks />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 28, textAlign: 'center', letterSpacing: -0.5 },
  why: { gap: 8, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 14, borderWidth: 1, borderColor: colors.cardBorder, padding: 12 },
  whyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  whyText: { flex: 1, color: colors.white, fontFamily: fonts.bodySemi, fontSize: 14 },
  signupBtn: {
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.gold,
    backgroundColor: 'rgba(255,194,61,0.10)',
    paddingVertical: 15,
    paddingHorizontal: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  signupText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 16, textAlign: 'center' },
  signupStrong: { color: colors.gold, fontFamily: fonts.display, fontSize: 17 },
  switchText: { color: colors.white, fontFamily: fonts.bodySemi, fontSize: 14 },
  input: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.16)',
    color: colors.white,
    fontFamily: fonts.bodySemi,
    fontSize: 17,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  showBtn: { position: 'absolute', right: 14, top: 0, bottom: 0, justifyContent: 'center' },
  showText: { color: colors.gold, fontFamily: fonts.bodyBold, fontSize: 14 },
  error: { color: colors.red, fontFamily: fonts.bodyBold, fontSize: 14, textAlign: 'center' },
  note: { color: colors.green, fontFamily: fonts.bodyBold, fontSize: 14, textAlign: 'center' },
  link: { color: colors.gold, fontFamily: fonts.bodyBold, fontSize: 14, textDecorationLine: 'underline' },
  legal: { color: colors.dim, fontFamily: fonts.body, fontSize: 11.5, textAlign: 'center' },
  guest: { alignSelf: 'center', minHeight: 44, justifyContent: 'center', paddingHorizontal: 16, marginTop: 4 },
  guestText: { color: 'rgba(185,166,217,0.75)', fontFamily: fonts.body, fontSize: 13 },
});
