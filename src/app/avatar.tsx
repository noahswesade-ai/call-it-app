import { router } from 'expo-router';
import { t } from '@/i18n';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Pressable } from '@/ui/Press';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import {
  ACCESSORIES,
  ACCESSORY_BY_ID,
  ANIMALS,
  SLOT_LABEL,
  TIER_COLOR,
  TIER_LABEL,
  itemKey,
  type AccessorySlot,
  type Tier,
} from '@/avatar/catalog';
import { ACCESSORY_IMAGES } from '@/avatar/images';
import { useProfile } from '@/state/profile';
import { UpgradeSpace } from '@/monetize/PremiumNudges';
import { Coin, CoinCounter } from '@/ui/Coin';
import { Button, Dim, Row, Screen, tap } from '@/ui/kit';
import { Bob, PopIn } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';
import { Icon, IconLabel } from '@/ui/Icon';
import { SELLING } from '@/monetize/store';
import { openPremium } from '@/monetize/openPremium';

type Tab = 'animal' | AccessorySlot;

const TABS: { value: Tab; label: string }[] = [
  { value: 'animal', get label() { return t('av.avatars'); } },
  ...(['head', 'eyes', 'mouth', 'neck', 'ears'] as const).map((value) => ({ value, get label() { return SLOT_LABEL[value]; } })),
];

interface Cell {
  key: string;
  id: string;
  name: string;
  tier: Tier;
  price: number;
  adult?: boolean;
  premiumOnly?: boolean;
}

export default function AvatarEditor() {
  const { profile, loaded, update, owns, buy } = useProfile();
  const [tab, setTab] = useState<Tab>('animal');
  const [name, setName] = useState(profile.name);
  // Opened straight onto this screen (app reopened here): show the saved name once it has
  // loaded, not the placeholder starter name, so tapping out of the box can't save the wrong one.
  useEffect(() => {
    if (loaded) setName(profile.name);
  }, [loaded, profile.name]);
  // The preview is always neutral, except a ~1.5s happy flash whenever something is put on.
  const [mood, setMood] = useState<'neutral' | 'happy'>('neutral');
  const moodTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const flashHappy = () => {
    setMood('happy');
    clearTimeout(moodTimer.current);
    moodTimer.current = setTimeout(() => setMood('neutral'), 1500);
  };
  useEffect(() => () => clearTimeout(moodTimer.current), []);
  // A locked item being tried on (not owned yet): shown on the preview with a buy bar.
  const [tryOn, setTryOn] = useState<Cell | undefined>();

  const cells: Cell[] = useMemo(() => {
    const list: Cell[] =
      tab === 'animal'
        ? ANIMALS.map((a) => ({ key: itemKey('animal', a.id), id: a.id, name: a.name, tier: a.tier, price: a.price }))
        : ACCESSORIES.filter((x) => x.slot === tab && (!x.adult || profile.ageConfirmed) && (SELLING || !x.premiumOnly || profile.premium || owns(itemKey('accessory', x.id)))).map((x) => ({
            key: itemKey('accessory', x.id),
            id: x.id,
            name: x.name,
            tier: x.tier,
            price: x.price,
            adult: x.adult,
            premiumOnly: x.premiumOnly,
          }));
    return list.sort((a, b) => a.price - b.price);
  }, [tab, profile.ageConfirmed, profile.premium, owns]);

  const slotOf = (c: Cell): Tab => (c.key.startsWith('animal:') ? 'animal' : (ACCESSORY_BY_ID[c.id]?.slot as Tab));

  const previewAvatar = tryOn ? { ...profile.avatar, [slotOf(tryOn)]: tryOn.id } : profile.avatar;
  const isOwned = (c: Cell) => c.price === 0 || owns(c.key);
  const isEquipped = (c: Cell) => (tab === 'animal' ? profile.avatar.animal === c.id : profile.avatar[tab] === c.id);

  const equip = (c: Cell) => {
    const slot = slotOf(c);
    setTryOn(undefined);
    if (slot === 'animal') {
      update({ avatar: { ...profile.avatar, animal: c.id } });
      flashHappy();
      return;
    }
    // Tapping an equipped accessory takes it off.
    const removing = profile.avatar[slot] === c.id;
    update({ avatar: { ...profile.avatar, [slot]: removing ? undefined : c.id } });
    if (!removing) flashHappy();
  };

  const onCell = (c: Cell) => {
    tap();
    if (isOwned(c)) return equip(c);
    // Try it on first: show it on the avatar with a happy face, then offer to unlock it.
    setTryOn(c);
    flashHappy();
  };

  // In-app confirmation (not the browser's/phone's own pop-up, which some browsers and
  // in-app web views block silently, so "Unlock" seemed to do nothing).
  const [confirming, setConfirming] = useState<Cell | undefined>();
  const unlock = (c: Cell) => {
    if (c.premiumOnly) return openPremium('avatar');
    tap();
    setConfirming(c);
  };
  const confirmUnlock = () => {
    const c = confirming;
    setConfirming(undefined);
    if (c && buy(c.key, c.price)) {
      tap('heavy');
      equip(c);
    }
  };

  const save = () => {
    if (loaded && name.trim() && name.trim() !== profile.name) update({ name: name.trim(), namedByUser: true });
  };

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <Text style={styles.title}>{t('av.title')}</Text>
        <CoinCounter coins={profile.tokens} onPress={() => router.push('/shop')} />
      </Row>
      <UpgradeSpace />

      <View style={{ alignItems: 'center', gap: 4 }}>
        <PopIn key={JSON.stringify(previewAvatar)} from={0.7} style={{ marginTop: 26 }}>
          <Bob amount={6} duration={900}>
            <AnimalAvatar avatar={previewAvatar} size={140} mood={mood} premium={profile.premium} />
          </Bob>
        </PopIn>
        {tryOn ? (
          <PopIn from={0.6}>
            <View style={styles.buyBar}>
              <View style={{ flex: 1 }}>
                <Text style={styles.buyName} numberOfLines={1}>
                  {tryOn.name}
                </Text>
                <Text style={[styles.tier, { color: TIER_COLOR[tryOn.tier] }]}>{TIER_LABEL[tryOn.tier].toUpperCase()}</Text>
              </View>
              <Button
                small
                icon={tryOn.premiumOnly ? 'crown' : undefined}
                label={tryOn.premiumOnly ? t('av.getPremium') : t('av.unlockPrice', { n: tryOn.price.toLocaleString() })}
                onPress={() => unlock(tryOn)}
              />
              <Pressable onPress={() => setTryOn(undefined)} style={styles.buyClose} accessibilityLabel={t('av.stopTry')}>
                <Icon name="close" size={16} color={colors.white} />
              </Pressable>
            </View>
          </PopIn>
        ) : (
          <TextInput value={name} onChangeText={setName} onBlur={save} onSubmitEditing={save} maxLength={16} style={styles.name} />
        )}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsScroll} contentContainerStyle={styles.tabs}>
        {TABS.map((t) => (
          <Pressable
            key={t.value}
            onPress={() => {
              tap();
              setTab(t.value);
            }}
            style={[styles.tab, tab === t.value && styles.tabOn]}
          >
            <Text style={[styles.tabText, tab === t.value && { color: colors.ink }]}>{t.label}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.grid}>
        {cells.map((c, i) => {
          const owned = isOwned(c);
          const equipped = isEquipped(c);
          return (
            <PopIn key={c.key} delay={Math.min(i, 12) * 30} from={0.6}>
              <Pressable
                onPress={() => onCell(c)}
                style={[styles.cell, { borderColor: equipped ? colors.white : TIER_COLOR[c.tier] }, equipped && styles.cellOn]}
                accessibilityRole="button"
                accessibilityLabel={`${c.name}, ${TIER_LABEL[c.tier]}${owned ? '' : ', ' + t('shop.coinsN', { n: c.price })}`}
              >
                <View style={{ opacity: owned ? 1 : 0.6 }}>
                  {tab === 'animal' ? (
                    <AnimalAvatar avatar={{ animal: c.id }} size={62} bare />
                  ) : (
                    <Image source={ACCESSORY_IMAGES[c.id]} style={{ width: 58, height: 58 }} resizeMode="contain" />
                  )}
                </View>
                <Text style={styles.cellName} numberOfLines={1}>
                  {c.adult ? '🍻 ' : ''}
                  {c.name}
                </Text>
                <Text style={[styles.tier, { color: TIER_COLOR[c.tier] }]}>{TIER_LABEL[c.tier].toUpperCase()}</Text>
                {equipped ? (
                  <IconLabel icon="check" gap={3} textStyle={styles.status}>{t('av.on')}</IconLabel>
                ) : owned ? (
                  <Text style={styles.statusDim}>{tab === 'animal' ? t('av.owned') : t('av.tapWear')}</Text>
                ) : c.premiumOnly ? (
                  <IconLabel icon="crown" gap={3} textStyle={styles.premiumOnly}>PREMIUM</IconLabel>
                ) : (
                  <Row style={{ gap: 3 }}>
                    <Coin size={15} />
                    <Text style={styles.price}>{c.price.toLocaleString()}</Text>
                  </Row>
                )}
              </Pressable>
            </PopIn>
          );
        })}
      </ScrollView>
      <Dim style={{ textAlign: 'center', fontSize: 13 }}>{t('av.earnHint')}</Dim>
      <Button
        label={t('common.done')}
        onPress={() => {
          save();
          router.back();
        }}
      />
      <Modal visible={!!confirming} transparent animationType="fade" onRequestClose={() => setConfirming(undefined)}>
        <View style={styles.sheetBg}>
          {confirming && (
            <PopIn from={0.9}>
              <View style={styles.sheet}>
                <AnimalAvatar avatar={{ ...profile.avatar, [slotOf(confirming)]: confirming.id }} size={96} mood="happy" />
                {profile.tokens >= confirming.price ? (
                  <>
                    <Text style={styles.sheetTitle}>{t('av.unlockQ', { name: confirming.name })}</Text>
                    <Row style={{ gap: 6, justifyContent: 'center' }}>
                      <Coin size={20} />
                      <Text style={styles.sheetPrice}>{confirming.price.toLocaleString()}</Text>
                      <Dim style={{ fontSize: 13 }}>· {t('av.youHave', { n: profile.tokens.toLocaleString() })}</Dim>
                    </Row>
                    <Button label={t('av.unlock')} icon="unlock" onPress={confirmUnlock} style={{ alignSelf: 'stretch' }} />
                    <Button small variant="ghost" label={t('nudge.notNow')} onPress={() => setConfirming(undefined)} />
                  </>
                ) : (
                  <>
                    <Text style={styles.sheetTitle}>{t('av.notEnough')}</Text>
                    <Dim style={{ textAlign: 'center' }}>
                      {t('av.notEnoughBody', { name: confirming.name, n: confirming.price.toLocaleString(), have: profile.tokens.toLocaleString() })}
                    </Dim>
                    <Button
                      label={t('av.getCoins')}
                      icon="coins"
                      onPress={() => {
                        setConfirming(undefined);
                        router.push('/shop');
                      }}
                      style={{ alignSelf: 'stretch' }}
                    />
                    <Button small variant="ghost" label={t('nudge.notNow')} onPress={() => setConfirming(undefined)} />
                  </>
                )}
              </View>
            </PopIn>
          )}
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  sheetBg: { flex: 1, backgroundColor: 'rgba(10,2,22,0.7)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  sheet: { width: 320, maxWidth: '100%', backgroundColor: colors.surface, borderRadius: 22, padding: 20, gap: 12, alignItems: 'center' },
  sheetTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 22, textAlign: 'center' },
  sheetPrice: { color: colors.gold, fontFamily: fonts.display, fontSize: 20 },
  title: { color: colors.white, fontFamily: fonts.display, fontSize: 30 },
  name: { color: colors.white, fontSize: 24, fontFamily: fonts.display, textAlign: 'center', minWidth: 200, padding: 2 },
  tabsScroll: { flexGrow: 0, flexShrink: 0 },
  tabs: { gap: 6, paddingVertical: 2 },
  tab: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 12, backgroundColor: 'rgba(20,4,40,0.45)' },
  tabOn: { backgroundColor: colors.gold },
  tabText: { color: colors.white, fontFamily: fonts.display, fontSize: 15 },
  buyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(20,4,40,0.7)',
    borderColor: colors.gold,
    borderWidth: 2,
    borderRadius: 18,
    paddingVertical: 6,
    paddingHorizontal: 12,
    width: 330,
  },
  buyName: { color: colors.white, fontFamily: fonts.display, fontSize: 17 },
  buyClose: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.15)' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', paddingBottom: 12 },
  cell: {
    width: 100,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 18,
    paddingVertical: 8,
    borderWidth: 3,
    gap: 1,
  },
  cellOn: { backgroundColor: 'rgba(255,255,255,0.22)' },
  cellName: { color: colors.white, fontFamily: fonts.display, fontSize: 13, maxWidth: 92 },
  tier: { fontFamily: fonts.display, fontSize: 10, letterSpacing: 1 },
  status: { color: colors.green, fontFamily: fonts.display, fontSize: 13 },
  statusDim: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 11 },
  price: { color: colors.gold, fontFamily: fonts.display, fontSize: 14 },
  premiumOnly: { color: colors.gold, fontFamily: fonts.display, fontSize: 12 },
});
