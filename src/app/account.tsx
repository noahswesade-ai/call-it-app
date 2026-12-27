import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { adPrivacyNeeded, openAdPrivacy } from '@/monetize/ads';
import { StyleSheet, Text, View } from 'react-native';
import { Pressable } from '@/ui/Press';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { CATEGORIES } from '@/content/categories';
import { CategoryIcon } from '@/content/CategoryIcon';
import type { Category } from '@/game/types';
import { MyQuestionsList } from '@/room/MyQuestions';
import { usePresence } from '@/net/presence';
import { FaceStack } from '@/ui/FriendsOnline';
import { useProfile } from '@/state/profile';
import { LANGUAGES, useI18n, useT } from '@/i18n';
import { useAccount } from '@/state/account';
import { useBlocks } from '@/state/blocks';
import { Button, Card, Dim, Row, Screen, Toggle } from '@/ui/kit';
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
  const [showMine, setShowMine] = useState(false);
  const online = (usePresence().friends ?? []).filter((f) => f.online);
  const mine = profile.myQuestions ?? [];
  const used = CATEGORIES.filter((c) => mine.some((q) => q.category === c.id));
  const shown = filter === 'all' ? mine : mine.filter((q) => q.category === filter);
  const winRate = profile.gamesPlayed ? Math.round((profile.gamesWon / profile.gamesPlayed) * 100) : 0;

  return (
    <Screen long>
      <Row style={{ gap: 12 }}>
        <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} style={styles.back} accessibilityRole="button" accessibilityLabel={t('common.back')} hitSlop={8}>
          <Icon name="back" size={22} />
        </Pressable>
        <Text style={styles.title}>{t('prof.title')}</Text>
        {profile.premium ? <IconLabel icon="crown" textStyle={styles.premium}>PREMIUM</IconLabel> : null}
      </Row>

      <Card style={{ alignItems: 'center', borderRadius: 24, gap: 8 }}>
        <Pressable onPress={() => router.push('/avatar')} accessibilityRole="button" accessibilityLabel={t('account.customize')}>
          <Bob amount={5} duration={900}>
            <AnimalAvatar avatar={profile.avatar} size={176} mood="happy" premium={profile.premium} />
          </Bob>
        </Pressable>
        <Text style={styles.name} numberOfLines={1} adjustsFontSizeToFit>
          {profile.name}
        </Text>
        <Button icon="palette" label={t('account.customize')} style={{ alignSelf: 'stretch' }} onPress={() => router.push('/avatar')} />
      </Card>

      <Row style={{ gap: 8 }}>
        <Stat label={t('common.games')} value={profile.gamesPlayed} />
        <Stat label={t('common.wins')} value={profile.gamesWon} />
        <Stat label={t('common.winRate')} value={`${winRate}%`} />
        <Stat label={t('common.coins')} value={profile.tokens} />
      </Row>

      {/* Friends: add friends, invite them to games, send gifts, compare stats. */}
      <Pressable onPress={() => router.push('/friends')} accessibilityRole="button">
        <Card style={styles.linkRow}>
          {online.length ? <FaceStack avatars={online.map((f) => f.avatar)} /> : <Icon name="users" size={24} color={colors.gold} />}
          <View style={{ flex: 1 }}>
            <Text style={styles.linkTitle}>{t('account.friends')}</Text>
            <Dim style={styles.linkSub}>{online.length ? t('prof.online', { n: online.length }) : t('account.friendsSub')}</Dim>
          </View>
          <Icon name="next" size={22} color={colors.gold} />
        </Card>
      </Pressable>

      {/* My questions: opens in place. */}
      <Card>
        <Pressable onPress={() => setShowMine((v) => !v)} accessibilityRole="button" accessibilityState={{ expanded: showMine }} style={styles.linkRow}>
          <Icon name="write" size={24} color={colors.gold} />
          <View style={{ flex: 1 }}>
            <Text style={styles.linkTitle}>{t('acc.myQuestions')}</Text>
            <Dim style={styles.linkSub}>{t('prof.saved', { n: mine.length })}</Dim>
          </View>
          <Icon name="next" size={22} color={colors.gold} style={{ transform: [{ rotate: showMine ? '90deg' : '0deg' }] }} />
        </Pressable>
        {showMine && (
          <>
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
          </>
        )}
      </Card>

      {profile.developer && !!account.user && (
        <Card>
          <IconLabel icon="settings" size={20} textStyle={{ color: colors.white, fontSize: 20, fontFamily: fonts.display }}>{t('account.dev')}</IconLabel>
          <Toggle icon="crown" label={t('account.devPremium')} value={profile.premium} onChange={(v) => update({ premium: v })} />
          <Dim style={{ fontSize: 13 }}>{t('account.devNote')}</Dim>
        </Card>
      )}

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
        <Toggle icon="music" label={t('account.music')} value={profile.musicOn !== false} onChange={(v) => update({ musicOn: v })} />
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
              <Text style={[styles.langText, lang === l.id && { color: colors.gold }]}>{l.label}</Text>
            </Pressable>
          ))}
        </View>
      </Card>

      <BlockedCard />
      <AccountCard />
      <LegalLinks />
    </Screen>
  );
}

/** Players you blocked, with Unblock. Only shown when there are any. */
function BlockedCard() {
  const t = useT();
  const { blocked, unblock } = useBlocks();
  const [error, setError] = useState(false);
  if (!blocked?.length) return null;
  return (
    <Card>
      <IconLabel icon="ban" size={20} textStyle={{ color: colors.white, fontSize: 20, fontFamily: fonts.display }}>{t('block.list')}</IconLabel>
      {blocked.map((b) => (
        <View key={b.accountId ?? b.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <AnimalAvatar avatar={b.avatar ?? { animal: 'dog' }} size={36} bare />
          <Text style={{ flex: 1, color: colors.white, fontFamily: fonts.bodyBold, fontSize: 16 }} numberOfLines={1}>
            {b.name}
          </Text>
          <Button small variant="secondary" label={t('block.unblock')} onPress={async () => setError(!(await unblock(b)))} />
        </View>
      ))}
      {error ? <Text style={{ color: colors.red, fontFamily: fonts.bodyBold }}>{t('friends.error')}</Text> : null}
    </Card>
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
        <>
          <Button variant="secondary" icon="leave" label={t('account.logOut')} onPress={() => void account.logOut()} />
          <Pressable onPress={() => setConfirm(true)} accessibilityRole="button" style={{ alignSelf: 'center', padding: 12 }}>
            <Text style={styles.deleteLink}>{t('account.delete')}</Text>
          </Pressable>
        </>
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
  back: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.cardBorder, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, color: colors.white, fontFamily: fonts.display, fontSize: 25 },
  linkRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  linkTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 20 },
  linkSub: { fontSize: 14, lineHeight: 18 },
  deleteLink: { color: '#FF9D9D', fontFamily: fonts.bodyBold, fontSize: 15, textDecorationLine: 'underline' },
  langLabel: { color: colors.white, fontFamily: fonts.bodySemi, fontSize: 16, marginTop: 4 },
  langs: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  lang: { width: '48%', flexGrow: 1, minHeight: 48, borderRadius: 14, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  langOn: { borderColor: colors.gold, borderWidth: 2.5, backgroundColor: 'rgba(255,194,61,0.12)' },
  langText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 16 },
  name: { color: colors.white, fontFamily: fonts.display, fontSize: 34, maxWidth: '100%' },
  premium: { color: colors.gold, fontFamily: fonts.display, fontSize: 16 },
  stat: { flex: 1, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 18, paddingVertical: 12 },
  statValue: { color: colors.gold, fontFamily: fonts.display, fontSize: 26 },
  statLabel: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 13 },
  upsell: { borderWidth: 2, borderColor: colors.gold, borderRadius: 16, padding: 10, backgroundColor: 'rgba(255,201,60,0.12)' },
  upsellText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 14, textAlign: 'center' },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  filter: { flexDirection: 'row', alignItems: 'center', gap: 4, borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 3 },
  filterOn: { backgroundColor: colors.gold, borderColor: colors.gold },
  filterText: { color: colors.white, fontFamily: fonts.display, fontSize: 13 },
});
