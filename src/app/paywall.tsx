import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { i18nNow, t, type StringKey } from '@/i18n';
import { localizeQuestion } from '@/content/translations';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Pressable } from '@/ui/Press';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import { ANIMALS } from '@/avatar/catalog';
import { CATEGORIES } from '@/content/categories';
import { CategoryIcon } from '@/content/CategoryIcon';
import { ALL_QUESTIONS } from '@/content/questions';
import type { Category } from '@/game/types';
import type { PremiumReason } from '@/monetize/openPremium';
import { WEB_GUEST } from '@/state/webGuest';
import { PREMIUM_PRICE, SELLING, STORE_IS_PLACEHOLDER, STORE_NOT_LIVE, purchasePremium, restorePurchases } from '@/monetize/store';
import { useProfile } from '@/state/profile';
import { Background } from '@/ui/Background';
import { Icon, type IconName } from '@/ui/Icon';
import { AutoFit, Button, tap } from '@/ui/kit';
import { Logo } from '@/ui/Logo';
import { FadeIn } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';

/**
 * The Premium screen ("Underdog Premium"), built from the paywall research
 * (reports/Party game Premium paywall conversion.md):
 *  - opened from the thing the host just tapped, so the headline and preview match it;
 *  - host-pays framing first: one purchase, the whole room plays Premium;
 *  - room benefits before personal ones;
 *  - the full one-time price is the biggest number, with "one-time · no subscription";
 *  - one primary button; close (X) and "Not now" always visible; Restore in the header;
 *  - no countdowns, crossed-out prices, fake scarcity or guilt-trip decline copy.
 */

const HEADLINES: Record<PremiumReason, { title: string; icon: IconName | 'chili' }> = {
  get party() { return { title: t('pay.h.party'), icon: 'beer' as IconName | 'chili' }; },
  get spicy() { return { title: t('pay.h.spicy'), icon: 'chili' as IconName | 'chili' }; },
  get players() { return { title: t('pay.h.players'), icon: 'users' as IconName | 'chili' }; },
  get custom() { return { title: t('pay.h.custom'), icon: 'write' as IconName | 'chili' }; },
  get avatar() { return { title: t('pay.h.avatar'), icon: 'crown' as IconName | 'chili' }; },
  get categories() { return { title: t('pay.h.categories'), icon: 'settings' as IconName | 'chili' }; },
  get rounds() { return { title: t('pay.h.rounds'), icon: 'settings' as IconName | 'chili' }; },
  get regen() { return { title: t('pay.h.regen'), icon: 'refresh' as IconName | 'chili' }; },
  get ads() { return { title: t('pay.h.ads'), icon: 'ban' as IconName | 'chili' }; },
  get launch() { return { title: t('pay.h.launch'), icon: 'party' as IconName | 'chili' }; },
  get general() { return { title: t('pay.h.general'), icon: 'party' as IconName | 'chili' }; },
};

// Room benefits first (everyone in the host's room gets them), then personal ones.
const PERKS: [IconName | 'chili', StringKey][] = [
  ['beer', 'pay.perk1'],
  ['users', 'pay.perk2'],
  ['ban', 'pay.perk3'],
  ['write', 'pay.perk4'],
  ['crown', 'pay.perk5'],
];

const CUSTOM_EXAMPLES = ['lx.ex1', 'lx.ex3', 'lx.ex4'] as const;

function PerkIcon({ name, color = colors.gold }: { name: IconName | 'chili'; color?: string }) {
  if (name === 'chili') return <Text style={{ fontSize: 20 }}>🌶️</Text>;
  return <Icon name={name} size={20} color={color} />;
}

/** A few real cards from the mode being unlocked, flipping every couple of seconds. */
function Preview({ reason }: { reason: PremiumReason }) {
  const { profile } = useProfile();
  const cards = useMemo(() => {
    if (reason === 'custom') return CUSTOM_EXAMPLES.map((k) => ({ prompt: t(k), category: 'kyf' as Category, label: t('ph.yourCrews').replace('✍️ ', '') }));
    const cat: Category = reason === 'spicy' && profile.ageConfirmed ? 'spicy' : reason === 'regen' ? 'kyf' : 'party';
    return ALL_QUESTIONS.map((q) => localizeQuestion(q, i18nNow.lang))
      .filter((q) => q.category === cat && q.prompt.length < 90)
      .map((q) => ({ ...q, prompt: q.prompt.replace(/\{S\}/g, 'Sam') }))
      .slice(0, 12)
      .map((q) => ({ prompt: q.prompt, category: cat, label: reason === 'regen' ? t('ph.newQ').toUpperCase() : cat === 'spicy' ? 'SPICY' : 'PARTY' }));
  }, [reason, profile.ageConfirmed]);
  const [i, setI] = useState(0);
  const flip = useSharedValue(1);
  useEffect(() => {
    if (['players', 'avatar', 'categories', 'rounds', 'ads'].includes(reason) || cards.length < 2) return;
    const id = setInterval(() => {
      flip.value = withSequence(withTiming(0, { duration: 220 }), withTiming(1, { duration: 260 }));
      setTimeout(() => setI((n) => (n + 1) % cards.length), 220);
    }, 2600);
    return () => clearInterval(id);
  }, [cards.length, reason, flip]);
  const st = useAnimatedStyle(() => ({ opacity: flip.value, transform: [{ scaleX: 0.85 + 0.15 * flip.value }] }));

  if (reason === 'players') {
    return (
      <View style={styles.crowd}>
        {ANIMALS.slice(0, 14).map((a) => (
          <AnimalAvatar key={a.id} avatar={{ animal: a.id }} size={30} mood="happy" />
        ))}
      </View>
    );
  }
  if (reason === 'categories') {
    // Every category as a chip: some on, some off, the way a Premium host sets them.
    return (
      <View style={styles.chips}>
        {CATEGORIES.map((c, n) => (
          <View key={c.id} style={[styles.chip, n % 3 === 1 && styles.chipOff]}>
            <CategoryIcon category={c.id} size={14} />
            <Text style={[styles.chipText, n % 3 === 1 && { color: colors.dim, textDecorationLine: 'line-through' }]}>{c.label}</Text>
          </View>
        ))}
      </View>
    );
  }
  if (reason === 'rounds') {
    return (
      <View style={styles.rounds}>
        <Text style={styles.roundsOld}>10</Text>
        <Icon name="next" size={26} color={colors.gold} />
        <Text style={styles.roundsNew}>5 · 15 · 25 · 40</Text>
      </View>
    );
  }
  if (reason === 'ads') {
    return (
      <View style={styles.rounds}>
        <View style={styles.adBox}>
          <Text style={styles.adText}>{t('ad.tag')}</Text>
        </View>
        <Icon name="next" size={26} color={colors.gold} />
        <Icon name="trophy" size={44} color={colors.gold} />
      </View>
    );
  }
  if (reason === 'avatar') {
    return (
      <View style={{ alignItems: 'center' }}>
        <AnimalAvatar avatar={{ ...profile.avatar, head: 'crown' }} size={88} mood="happy" />
      </View>
    );
  }
  const card = cards[i % Math.max(1, cards.length)];
  if (!card) return null;
  return (
    <Animated.View style={[styles.card, st]}>
      <View style={styles.cardTop}>
        <CategoryIcon category={card.category} size={22} />
        <Text style={styles.cardLabel}>{card.label}</Text>
      </View>
      <Text style={styles.cardPrompt}>{card.prompt}</Text>
    </Animated.View>
  );
}

/** Nothing is for sale yet: an old link here just goes home. */
export default function PaywallRoute() {
  return SELLING ? <Paywall /> : <Redirect href="/" />;
}

function Paywall() {
  const { profile, update } = useProfile();
  const { reason: raw } = useLocalSearchParams<{ reason?: string }>();
  const reason: PremiumReason = raw && raw in HEADLINES ? (raw as PremiumReason) : 'general';
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string>();
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

  const restore = async () => {
    tap();
    if (await restorePurchases()) {
      update({ premium: true });
      setNote(t('pay.restored'));
    } else setNote(t('pay.noPurchase'));
  };

  if (profile.premium) {
    return (
      <View style={{ flex: 1 }}>
        <Background tint="party" />
        <SafeAreaView style={styles.done}>
          <Logo width={150} />
          <Text style={styles.title}>{t('pay.youreP')}</Text>
          <Text style={styles.sub}>{t('pay.unlockedAll')}</Text>
          <Button label={t('join.back')} onPress={close} style={{ alignSelf: 'stretch' }} />
        </SafeAreaView>
      </View>
    );
  }

  const head = HEADLINES[reason];
  return (
    <View style={{ flex: 1 }}>
      <Background tint="party" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <Pressable onPress={close} accessibilityRole="button" accessibilityLabel={t('common.close')} hitSlop={10} style={styles.x}>
            <Icon name="close" size={20} color={colors.white} />
          </Pressable>
          <Pressable onPress={restore} accessibilityRole="button" hitSlop={10}>
            <Text style={styles.restore}>{t('pay.restore')}</Text>
          </Pressable>
        </View>
        {/* Everything fits on one screen: on short phones the content scales down a little. */}
        <AutoFit style={styles.body}>
          <Logo width={64} style={{ alignSelf: 'center' }} />
          <FadeIn>
            <Preview reason={reason} />
          </FadeIn>
          <View style={{ gap: 4 }}>
            <Text style={styles.title}>{head.title}</Text>
            <Text style={styles.sub}>{t('pay.payOnce')}</Text>
          </View>
          <View style={styles.perks}>
            {PERKS.map(([icon, text], i) => (
              <FadeIn key={text} delay={120 + i * 70}>
                <View style={styles.perk}>
                  <View style={styles.perkIcon}>
                    <PerkIcon name={icon} />
                  </View>
                  <Text style={styles.perkText}>{t(text)}</Text>
                  <Icon name="check" size={18} color={colors.green} strokeWidth={3} />
                </View>
              </FadeIn>
            ))}
          </View>
          <Text style={styles.small}>{t('pay.oneDrink')}</Text>
        </AutoFit>
        <View style={styles.footer}>
          {/* The full price is always on screen, next to the button. */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>{PREMIUM_PRICE}</Text>
            <Text style={styles.deal}>{t('pay.oneTime')}</Text>
          </View>
          <Button
            big
            icon="unlock"
            label={WEB_GUEST ? t('web.premiumInApp') : t('pay.unlockAll')}
            loading={busy}
            onPress={async () => {
              // Website version: Premium is bought in the app.
              if (WEB_GUEST) return router.push('/premium');
              setBusy(true);
              const ok = await purchasePremium();
              setBusy(false);
              if (ok) {
                update({ premium: true });
                close();
              } else if (STORE_IS_PLACEHOLDER) setNote(STORE_NOT_LIVE);
            }}
          />
          <Pressable onPress={close} accessibilityRole="button" style={{ alignSelf: 'center', padding: 6 }}>
            <Text style={styles.notNow}>{t('nudge.notNow')}</Text>
          </Pressable>
          {note ? <Text style={styles.small}>{note}</Text> : null}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 18, paddingTop: 6, maxWidth: 560, width: '100%', alignSelf: 'center' },
  x: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  restore: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 13, textDecorationLine: 'underline' },
  body: { padding: 18, paddingTop: 0, gap: 10, justifyContent: 'center' },
  card: { backgroundColor: colors.white, borderRadius: 16, padding: 12, gap: 6, minHeight: 86, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 10, shadowOffset: { width: 0, height: 6 } },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  cardLabel: { color: colors.neon, fontFamily: fonts.bodyBold, fontSize: 12, letterSpacing: 1 },
  cardPrompt: { color: colors.ink, fontFamily: fonts.display, fontSize: 16, lineHeight: 20 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,194,61,0.16)', borderColor: colors.gold, borderWidth: 1, borderRadius: 99, paddingHorizontal: 9, paddingVertical: 4 },
  chipOff: { backgroundColor: 'transparent', borderColor: 'rgba(255,255,255,0.2)' },
  chipText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 12 },
  rounds: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, paddingVertical: 6 },
  roundsOld: { color: colors.dim, fontFamily: fonts.display, fontSize: 40, textDecorationLine: 'line-through' },
  roundsNew: { color: colors.gold, fontFamily: fonts.display, fontSize: 26 },
  adBox: { width: 70, height: 50, borderRadius: 10, borderWidth: 2, borderColor: colors.dim, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-6deg' }] },
  adText: { color: colors.dim, fontFamily: fonts.display, fontSize: 20, textDecorationLine: 'line-through' },
  crowd: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4 },
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 24, lineHeight: 27, textAlign: 'center', letterSpacing: -0.5 },
  sub: { color: '#E8DDF5', fontFamily: fonts.bodySemi, fontSize: 14, textAlign: 'center' },
  perks: { gap: 6, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 14, paddingVertical: 10, paddingHorizontal: 12, borderWidth: 1, borderColor: colors.cardBorder },
  perk: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  perkIcon: { width: 30, alignItems: 'center' },
  perkText: { flex: 1, color: colors.white, fontFamily: fonts.bodySemi, fontSize: 13.5 },
  priceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 4 },
  price: { color: colors.gold, fontFamily: fonts.display, fontSize: 36, letterSpacing: -1 },
  deal: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 13, lineHeight: 17 },
  small: { color: colors.dim, fontFamily: fonts.body, fontSize: 12, textAlign: 'center' },
  footer: { paddingHorizontal: 18, paddingBottom: 10, paddingTop: 8, gap: 4, maxWidth: 560, width: '100%', alignSelf: 'center' },
  notNow: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 15 },
  done: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, padding: 24 },
});
