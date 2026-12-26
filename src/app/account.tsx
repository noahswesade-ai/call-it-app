import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { adPrivacyNeeded, openAdPrivacy } from '@/monetize/ads';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { CATEGORIES } from '@/content/categories';
import { CategoryIcon } from '@/content/CategoryIcon';
import type { Category } from '@/game/types';
import { MyQuestionsList } from '@/room/MyQuestions';
import { useProfile } from '@/state/profile';
import { LANGUAGES, useI18n, useT } from '@/i18n';
import { useAccount } from '@/state/account';
import { Button, Card, Dim, H2, Row, Screen, Toggle } from '@/ui/kit';
import { Bob } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';
import { Icon, IconLabel } from '@/ui/Icon';
import { LegalLinks } from '@/ui/LegalLinks';
import { SELLING } from '@/monetize/store';
import { openPremium } from '@/monetize/openPremium';

/** "You": avatar, stats, Premium status and "My questions" (your personal question bank). */
export default function Account() {
  const [adPrivacy, setAdPrivacy] = useState(false);
  useEffect(() => {
    void adPrivacyNeeded().then(setAdPrivacy);
  }, []);
  const { profile, update } = useProfile();
  const account = useAccount();
  const t = useT();
  const { lang, setLang } = useI18n();
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const mine = profile.myQuestions ?? [];
  const used = CATEGORIES.filter((c) => mine.some((q) => q.category === c.id));
  const shown = filter === 'all' ? mine : mine.filter((q) => q.category === filter);
  const winRate = profile.gamesPlayed ? Math.round((profile.gamesWon / profile.gamesPlayed) * 100) : 0;

  return (
    <Screen scroll>
      <Row style={{ justifyContent: 'space-between' }}>
        <Button small variant="ghost" label={t('common.back')} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
        {profile.premium ? <IconLabel icon="crown" textStyle={styles.premium}>PREMIUM</IconLabel> : null}
      </Row>

      <View style={{ alignItems: 'center', gap: 6 }}>
        <Pressable onPress={() => router.push('/avatar')} accessibilityLabel={t('account.customize')}>
          <Bob amount={5} duration={900}>
            <AnimalAvatar avatar={profile.avatar} size={110} mood="happy" premium={profile.premium} />
          </Bob>
        </Pressable>
        <Text style={styles.name}>{profile.name}</Text>
        <Button small variant="secondary" icon="palette" label={t('account.customize')} onPress={() => router.push('/avatar')} />
      </View>

      <Row style={{ gap: 8 }}>
        <Stat label={t('common.games')} value={profile.gamesPlayed} />
        <Stat label={t('common.wins')} value={profile.gamesWon} />
        <Stat label={t('common.winRate')} value={`${winRate}%`} />
        <Stat label={t('common.coins')} value={profile.tokens} />
      </Row>

      <AccountCard />

      {profile.developer && !!account.user && (
        <Card>
          <IconLabel icon="settings" size={20} textStyle={{ color: colors.white, fontSize: 20, fontFamily: fonts.display }}>{t('account.dev')}</IconLabel>
          <Toggle icon="crown" label={t('account.devPremium')} value={profile.premium} onChange={(v) => update({ premium: v })} />
          <Dim style={{ fontSize: 13 }}>{t('account.devNote')}</Dim>
        </Card>
      )}

      {/* Friends: add friends, invite them to games, send gifts, compare stats. */}
      <Pressable onPress={() => router.push('/friends')} accessibilityRole="button">
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <IconLabel icon="users" size={20} textStyle={{ color: colors.white, fontSize: 20, fontFamily: fonts.display }}>{t('account.friends')}</IconLabel>
            <Text style={styles.count}>›</Text>
          </Row>
          <Dim style={{ fontSize: 13 }}>{t('account.friendsSub')}</Dim>
        </Card>
      </Pressable>

      {SELLING && !profile.premium && (
        <Pressable onPress={() => openPremium('general')}>
          <View style={styles.upsell}>
            <Text style={styles.upsellText}>{t('account.premiumUpsell')}</Text>
          </View>
        </Pressable>
      )}

      <Card>
        <IconLabel icon="settings" size={20} textStyle={{ color: colors.white, fontSize: 20, fontFamily: fonts.display }}>{t('account.thisPhone')}</IconLabel>
        <Toggle icon="sound" label={t('account.sound')} value={profile.soundOn !== false} onChange={(v) => update({ soundOn: v })} />
        <Toggle icon="vibrate" label={t('account.vibration')} value={profile.hapticsOn !== false} onChange={(v) => update({ hapticsOn: v })} />
        {adPrivacy && <Button small variant="ghost" label={t('ad.privacy')} onPress={() => void openAdPrivacy()} />}
        <Text style={styles.langLabel}>{t('account.language')}</Text>
        <View style={styles.langs}>
          {LANGUAGES.map((l) => (
            <Pressable
              key={l.id}
              accessibilityRole="button"
              accessibilityState={{ selected: lang === l.id }}
              onPress={() => setLang(l.id)}
              style={[styles.lang, lang === l.id && styles.langOn]}
            >
              <Text style={[styles.langText, lang === l.id && { color: colors.ink }]}>{l.label}</Text>
            </Pressable>
          ))}
        </View>
      </Card>

      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <IconLabel icon="book" size={20} textStyle={{ color: colors.white, fontSize: 20, fontFamily: fonts.display }}>{t('acc.myQuestions')}</IconLabel>
          <Text style={styles.count}>{mine.length}</Text>
        </Row>
        <Dim style={{ fontSize: 13 }}>
          {t('acc.myQuestionsBody')}
        </Dim>
        {used.length > 0 && (
          <View style={styles.filters}>
            <Pressable accessibilityRole="button" onPress={() => setFilter('all')} style={[styles.filter, filter === 'all' && styles.filterOn]}>
              <Text style={[styles.filterText, filter === 'all' && { color: colors.ink }]}>{t('acc.all')}</Text>
            </Pressable>
            {used.map((c) => {
              const n = mine.filter((q) => q.category === c.id).length;
              const on = filter === c.id;
              return (
                <Pressable key={c.id} accessibilityRole="button" accessibilityLabel={`${c.label}: ${n}`} onPress={() => setFilter(c.id)} style={[styles.filter, on && styles.filterOn]}>
                  <CategoryIcon category={c.id} size={14} />
                  <Text style={[styles.filterText, on && { color: colors.ink }]}>{n}</Text>
                </Pressable>
              );
            })}
          </View>
        )}
        {mine.length === 0 ? (
          <Dim style={{ textAlign: 'center', paddingVertical: 10 }}>{t('acc.noQuestions')}</Dim>
        ) : (
          <MyQuestionsList questions={shown} />
        )}
      </Card>
      <LegalLinks />
    </Screen>
  );
}

/** Logged in: who, log out, delete account (required by the App Store). Guest: sign up. */
function AccountCard() {
  const account = useAccount();
  const t = useT();
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  if (!account.user) {
    return (
      <Card>
        <IconLabel icon="users" size={20} textStyle={{ color: colors.white, fontSize: 20, fontFamily: fonts.display }}>{t('account.account')}</IconLabel>
        <Dim>{t('account.guestNote')}</Dim>
        <Button icon="sparkles" label={t('account.signIn')} onPress={() => router.push('/login')} />
      </Card>
    );
  }
  return (
    <Card>
      <IconLabel icon="users" size={20} textStyle={{ color: colors.white, fontSize: 20, fontFamily: fonts.display }}>{t('account.account')}</IconLabel>
      <Dim>{t('account.loggedInAs', { email: account.user.email })}</Dim>
      {confirm ? (
        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.white, fontFamily: fonts.bodySemi, fontSize: 14 }}>
            {t('account.deleteConfirm')}
          </Text>
          {error ? <Text style={{ color: colors.red, fontFamily: fonts.bodyBold }}>{error}</Text> : null}
          <Button small variant="secondary" label={t('account.keep')} onPress={() => setConfirm(false)} />
          <Button
            small
            variant="ghost"
            label={t('account.deleteForever')}
            loading={busy}
            onPress={async () => {
              setBusy(true);
              const r = await account.deleteAccount();
              setBusy(false);
              if (!r.ok) setError(r.error);
              else setConfirm(false);
            }}
          />
        </View>
      ) : (
        <Row style={{ gap: 8 }}>
          <Button small variant="secondary" label={t('account.logOut')} style={{ flex: 1 }} onPress={() => void account.logOut()} />
          <Button small variant="ghost" label={t('account.delete')} style={{ flex: 1 }} onPress={() => setConfirm(true)} />
        </Row>
      )}
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  langLabel: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 15, marginTop: 4 },
  langs: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  lang: { borderRadius: 99, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 7 },
  langOn: { backgroundColor: colors.gold, borderColor: colors.gold },
  langText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 14 },
  name: { color: colors.white, fontFamily: fonts.display, fontSize: 30 },
  premium: { color: colors.gold, fontFamily: fonts.display, fontSize: 16 },
  stat: { flex: 1, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 16, paddingVertical: 8 },
  statValue: { color: colors.gold, fontFamily: fonts.display, fontSize: 22 },
  statLabel: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 11 },
  upsell: { borderWidth: 2, borderColor: colors.gold, borderRadius: 16, padding: 10, backgroundColor: 'rgba(255,201,60,0.12)' },
  upsellText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 14, textAlign: 'center' },
  count: { color: colors.gold, fontFamily: fonts.display, fontSize: 20 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  filter: { flexDirection: 'row', alignItems: 'center', gap: 4, borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 3 },
  filterOn: { backgroundColor: colors.gold, borderColor: colors.gold },
  filterText: { color: colors.white, fontFamily: fonts.display, fontSize: 13 },
});
