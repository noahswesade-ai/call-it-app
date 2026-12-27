import { useEffect, useRef, useState } from 'react';
import { t } from '@/i18n';
import { StyleSheet, Text, View } from 'react-native';
import { Pressable } from '@/ui/Press';
import { Icon, type IconName } from '@/ui/Icon';
import { Button } from '@/ui/kit';
import { PopIn, Pulse } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';
import { openPremium } from './openPremium';
import { adsLive } from './ads';
import { SELLING, showEndOfGameAd } from './store';
import { WEB_GUEST } from '@/state/webGuest';

/** Seconds before the ad can be skipped (AdMob interstitials: the network decides; this is the placeholder). */
const SKIP_AFTER = 5;

/**
 * The end-of-game ad break, shown to a free host after the last round and BEFORE the
 * final standings: the winner reveal is the reward for sitting through it, so the ad
 * never interrupts a round and nobody misses a moment of play.
 *
 * With AdMob connected this just shows the real interstitial and moves on. Until then
 * (web preview and play-tests) it shows a stand-in "ad" with the same timing, so the
 * flow can be tested end to end.
 */
export function AdBreak({
  onDone,
  title = t('ad.finalTitle'),
  doneLabel = t('ad.seeWinner'),
  doneIcon = 'trophy',
}: {
  onDone: () => void;
  title?: string;
  doneLabel?: string;
  doneIcon?: IconName;
}) {
  const [left, setLeft] = useState(SKIP_AFTER);
  // The room redraws while the ad is up and hands over a new onDone each time; the ad must
  // still be shown exactly once.
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  // The website's guest version has no ads.
  useEffect(() => {
    if (WEB_GUEST) doneRef.current();
  }, []);

  useEffect(() => {
    if (!adsLive() || WEB_GUEST) return;
    let done = false;
    void showEndOfGameAd().finally(() => {
      if (!done) doneRef.current();
    });
    return () => {
      done = true;
    };
  }, []);

  useEffect(() => {
    if (adsLive() || left <= 0) return;
    const t = setTimeout(() => setLeft((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  if (adsLive() || WEB_GUEST) {
    return (
      <View style={styles.wrap}>
        <Text style={styles.sub}>{t('ad.resultsComing')}</Text>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <Pulse scale={1.06} duration={600}>
        <Text style={styles.drum}>{title}</Text>
      </Pulse>
      <PopIn>
        <View style={styles.ad}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{t('ad.tag')}</Text>
          </View>
          <Icon name="megaphone" size={44} color={colors.dim} />
          <Text style={styles.adTitle}>{t('ad.yourAd')}</Text>
          <Text style={styles.sub}>{t('ad.testNote')}</Text>
        </View>
      </PopIn>
      {left > 0 ? (
        <Text style={styles.count}>{t('ad.skipIn', { n: left })}</Text>
      ) : (
        <Button big icon={doneIcon} label={doneLabel} onPress={onDone} />
      )}
      {SELLING && (
        <Pressable onPress={() => openPremium('ads')} accessibilityRole="button" style={styles.premium} hitSlop={8}>
          <Icon name="crown" size={16} color={colors.gold} />
          <Text style={styles.premiumText}>{t('ad.adFree')}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: colors.bgBottom, paddingHorizontal: 20, paddingTop: 40, zIndex: 50 },
  wrap: { flexGrow: 1, gap: 18, alignItems: 'stretch', justifyContent: 'center', paddingVertical: 30 },
  drum: { color: colors.white, fontFamily: fonts.display, fontSize: 22, textAlign: 'center' },
  ad: { backgroundColor: 'rgba(255,255,255,0.08)', borderColor: colors.cardBorder, borderWidth: 1, borderRadius: 20, minHeight: 280, alignItems: 'center', justifyContent: 'center', gap: 10, padding: 20 },
  tag: { position: 'absolute', top: 10, left: 10, backgroundColor: colors.gold, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  tagText: { color: colors.ink, fontFamily: fonts.bodyBold, fontSize: 11 },
  adTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 24 },
  sub: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 13, textAlign: 'center' },
  count: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 16, textAlign: 'center', paddingVertical: 14 },
  premium: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  premiumText: { color: colors.gold, fontFamily: fonts.bodyBold, fontSize: 14, textDecorationLine: 'underline' },
});

/**
 * Mid-game ad break, on every free player's phone in the room, when a free host buys an
 * extra question swap with an ad (after their one free swap). Each player skips their own
 * after 5 seconds; Premium players never see it. It sits over the game until skipped.
 */
export function MidGameAdBreak({ hostName, onDone }: { hostName: string; onDone: () => void }) {
  return (
    <View style={styles.overlay}>
      <AdBreak onDone={onDone} title={t('ad.quick', { name: hostName })} doneLabel={t('ad.backToGame')} doneIcon="next" />
    </View>
  );
}
