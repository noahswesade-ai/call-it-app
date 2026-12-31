import { router } from 'expo-router';
import { useState } from 'react';
import { Modal, StyleSheet, Text, TextInput, View } from 'react-native';
import { Pressable } from '@/ui/Press';
import { useT } from '@/i18n';
import { redeemPromo, type PromoResult } from '@/net/friends';
import { useAccount } from '@/state/account';
import { Icon } from '@/ui/Icon';
import { Button, Row, tap } from '@/ui/kit';
import { PopIn } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';

const MESSAGE: Record<Exclude<PromoResult, 'ok'>, 'promo.notFound' | 'promo.expired' | 'promo.usedUp' | 'promo.already' | 'promo.tooMany'> = {
  not_found: 'promo.notFound',
  expired: 'promo.expired',
  used_up: 'promo.usedUp',
  already_used: 'promo.already',
  too_many: 'promo.tooMany',
};

/**
 * "Have a promo code?" at the bottom of the shop: a small, plain link (not hidden, not
 * loud). Logged-in players type a code from the owner and get its coins and/or Premium
 * straight away (the usual gift pop-up announces it). Guests are told to log in first.
 */
export function PromoCodeEntry({ startOpen }: { startOpen?: boolean } = {}) {
  const t = useT();
  const account = useAccount();
  const loggedIn = account.mode === 'cloud' && !!account.user;
  const [open, setOpen] = useState(!!startOpen);
  const [needLogin, setNeedLogin] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ text: string; ok: boolean }>();

  const redeem = async () => {
    const c = code.trim().toUpperCase();
    if (c.length < 3) return;
    setBusy(true);
    try {
      const r = await redeemPromo(c);
      if (r.result === 'ok') {
        tap('heavy');
        setNote({ text: r.premium ? (r.coins ? t('promo.okBoth', { n: r.coins }) : t('promo.okPremium')) : t('promo.okCoins', { n: r.coins }), ok: true });
        setCode('');
        await account.claimGifts();
      } else {
        setNote({ text: t(MESSAGE[r.result]), ok: false });
      }
    } catch {
      setNote({ text: t('friends.error'), ok: false });
    }
    setBusy(false);
  };

  return (
    <View style={styles.wrap}>
      {!open ? (
        <Pressable
          onPress={() => {
            tap();
            if (!loggedIn) setNeedLogin(true);
            else setOpen(true);
          }}
          style={styles.link}
          accessibilityRole="button"
        >
          <Icon name="gift" size={15} color={colors.dim} />
          <Text style={styles.linkText}>{t('promo.have')}</Text>
        </Pressable>
      ) : (
        <View style={styles.box}>
          <Text style={styles.label}>{t('promo.enter')}</Text>
          <Row style={{ gap: 8 }}>
            <TextInput
              value={code}
              onChangeText={(v) => {
                setCode(v.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 20));
                setNote(undefined);
              }}
              placeholder="CODE"
              placeholderTextColor={colors.dim}
              autoCapitalize="characters"
              autoCorrect={false}
              autoFocus={!startOpen}
              onSubmitEditing={redeem}
              style={styles.input}
            />
            <Button small label={t('promo.redeem')} loading={busy} disabled={code.trim().length < 3} onPress={redeem} />
          </Row>
          {note ? <Text style={[styles.note, { color: note.ok ? colors.green : colors.red }]}>{note.text}</Text> : null}
        </View>
      )}

      <Modal visible={needLogin} transparent animationType="fade" onRequestClose={() => setNeedLogin(false)}>
        <View style={styles.bg}>
          <PopIn>
            <View style={styles.card}>
              <Icon name="lock" size={32} color={colors.gold} style={{ alignSelf: 'center' }} />
              <Text style={styles.title}>{t('promo.loginTitle')}</Text>
              <Text style={styles.body}>{t('promo.loginBody')}</Text>
              <Button
                icon="sparkles"
                label={t('account.signIn')}
                onPress={() => {
                  setNeedLogin(false);
                  router.push('/login');
                }}
              />
              <Button variant="ghost" label={t('common.cancel')} onPress={() => setNeedLogin(false)} />
            </View>
          </PopIn>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  link: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 12 },
  linkText: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 14, textDecorationLine: 'underline' },
  box: { alignSelf: 'stretch', gap: 8, backgroundColor: colors.card, borderRadius: 18, borderWidth: 1, borderColor: colors.cardBorder, padding: 12 },
  label: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 13 },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.16)',
    color: colors.white,
    fontFamily: fonts.bodyBold,
    fontSize: 17,
    letterSpacing: 2,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  note: { fontFamily: fonts.bodyBold, fontSize: 13 },
  bg: { flex: 1, backgroundColor: 'rgba(10,0,25,0.75)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#2A0E55', borderColor: colors.gold, borderWidth: 3, borderRadius: 28, padding: 22, gap: 12, maxWidth: 420, width: '100%' },
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 24, textAlign: 'center' },
  body: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 15, textAlign: 'center' },
});
