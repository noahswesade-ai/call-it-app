import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { useT } from '@/i18n';
import { getSupabase } from '@/net/supabase';
import { PASSWORD_MIN, useAccount } from '@/state/account';
import { launch } from '@/state/launch';
import { WEB_GUEST } from '@/state/webGuest';
import { Icon } from '@/ui/Icon';
import { Logo } from '@/ui/Logo';
import { Body, Button, Card, Screen } from '@/ui/kit';
import { PopIn } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';

/**
 * Where the links in Supabase's emails land (sign-up confirmation and password reset).
 * Links are opened in a browser, so this page is part of the web version of the game:
 *   <web address>/confirmed
 * Supabase adds what happened to the address: "#…type=signup" after a confirmation,
 * "#…type=recovery" for a password reset, or "#error=…" when the link has expired.
 */
type Kind = 'confirmed' | 'recovery' | 'expired' | 'error';

function readLink(): { kind: Kind; access?: string; refresh?: string } {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return { kind: 'confirmed' };
  const p = new URLSearchParams(window.location.hash.replace(/^#/, '') + '&' + window.location.search.replace(/^\?/, ''));
  if (p.get('error') || p.get('error_code')) {
    return { kind: p.get('error_code') === 'otp_expired' ? 'expired' : 'error' };
  }
  if (p.get('type') === 'recovery') return { kind: 'recovery', access: p.get('access_token') ?? undefined, refresh: p.get('refresh_token') ?? undefined };
  return { kind: 'confirmed', access: p.get('access_token') ?? undefined, refresh: p.get('refresh_token') ?? undefined };
}

export default function Confirmed() {
  const t = useT();
  const account = useAccount();
  const [link] = useState(readLink);
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'failed'>('idle');

  useEffect(() => {
    // Don't leave the one-time login tokens sitting in the address bar.
    if (Platform.OS === 'web' && typeof window !== 'undefined' && (window.location.hash || window.location.search)) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  // Website: the link also logs them in, so a new player goes straight on to playing. Never
  // swaps out an account that's already logged in here.
  useEffect(() => {
    if (!WEB_GUEST || link.kind !== 'confirmed' || !link.access || !link.refresh || !account.loaded || account.user) return;
    void getSupabase()?.auth.setSession({ access_token: link.access, refresh_token: link.refresh }).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account.loaded]);

  const loggedIn = WEB_GUEST && !!account.user;
  const next = () => {
    launch.premiumDone = true;
    router.replace(loggedIn ? '/' : '/login');
  };

  const savePassword = async () => {
    const sb = getSupabase();
    if (!sb || !link.access || !link.refresh || password.length < PASSWORD_MIN) return;
    setStatus('saving');
    const s = await sb.auth.setSession({ access_token: link.access, refresh_token: link.refresh });
    const u = s.error ? s : await sb.auth.updateUser({ password });
    setStatus(u.error ? 'failed' : 'saved');
  };

  const { icon, color, title, body } =
    link.kind === 'confirmed'
      ? { icon: 'yes' as const, color: colors.green, title: t('conf.title'), body: t(loggedIn ? 'conf.bodyIn' : 'conf.body') }
      : link.kind === 'recovery'
        ? status === 'saved'
          ? { icon: 'yes' as const, color: colors.green, title: t('conf.pwSaved'), body: t('conf.pwSavedBody') }
          : { icon: 'lock' as const, color: colors.gold, title: t('conf.pwTitle'), body: t('conf.pwBody', { n: PASSWORD_MIN }) }
        : link.kind === 'expired'
          ? { icon: 'timer' as const, color: colors.gold, title: t('conf.expired'), body: t('conf.expiredBody') }
          : { icon: 'no' as const, color: colors.red, title: t('conf.error'), body: t('conf.errorBody') };

  return (
    <Screen style={{ justifyContent: 'center', alignItems: 'center', gap: 18 }}>
      <Logo width={170} />
      <PopIn>
        <Card style={styles.card}>
          <View style={[styles.badge, { borderColor: color }]}>
            <Icon name={icon} size={44} color={color} strokeWidth={2.4} />
          </View>
          <Text style={styles.title}>{title}</Text>
          <Body style={styles.body}>{body}</Body>
          {link.kind === 'recovery' && status !== 'saved' ? (
            <>
              <TextInput
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoComplete="new-password"
                placeholder={t('conf.pwPlaceholder')}
                placeholderTextColor={colors.dim}
                style={styles.input}
                onSubmitEditing={savePassword}
              />
              {status === 'failed' ? <Text style={styles.err}>{t('conf.pwFailed')}</Text> : null}
              <Button label={t('conf.pwSave')} loading={status === 'saving'} disabled={password.length < PASSWORD_MIN} onPress={savePassword} />
            </>
          ) : (
            <Button icon="next" label={t(loggedIn ? 'conf.play' : 'conf.login')} onPress={next} />
          )}
          <Text style={styles.small}>{t('conf.phoneHint')}</Text>
        </Card>
      </PopIn>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', maxWidth: 420, alignItems: 'stretch', gap: 12, paddingVertical: 24 },
  badge: {
    alignSelf: 'center',
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 28, textAlign: 'center' },
  body: { textAlign: 'center' },
  input: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.16)',
    color: colors.white,
    fontFamily: fonts.bodyBold,
    fontSize: 17,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  err: { color: colors.red, fontFamily: fonts.bodyBold, fontSize: 13, textAlign: 'center' },
  small: { color: colors.dim, fontFamily: fonts.body, fontSize: 12, textAlign: 'center' },
});
