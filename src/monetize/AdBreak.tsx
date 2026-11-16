import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/ui/Icon';
import { Button } from '@/ui/kit';
import { PopIn, Pulse } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';
import { openPremium } from './openPremium';
import { STORE_IS_PLACEHOLDER, showEndOfGameAd } from './store';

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
export function AdBreak({ onDone }: { onDone: () => void }) {
  const [left, setLeft] = useState(SKIP_AFTER);

  useEffect(() => {
    if (STORE_IS_PLACEHOLDER) return;
    let done = false;
    void showEndOfGameAd(false).finally(() => {
      if (!done) onDone();
    });
    return () => {
      done = true;
    };
  }, [onDone]);

  useEffect(() => {
    if (!STORE_IS_PLACEHOLDER || left <= 0) return;
    const t = setTimeout(() => setLeft((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  if (!STORE_IS_PLACEHOLDER) {
    return (
      <View style={styles.wrap}>
        <Text style={styles.sub}>The results are coming up…</Text>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <Pulse scale={1.06} duration={600}>
        <Text style={styles.drum}>🥁 Final standings after this short ad</Text>
      </Pulse>
      <PopIn>
        <View style={styles.ad}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>AD</Text>
          </View>
          <Icon name="megaphone" size={44} color={colors.dim} />
          <Text style={styles.adTitle}>Your ad here</Text>
          <Text style={styles.sub}>Test ad. Real ads appear once the ad network is connected.</Text>
        </View>
      </PopIn>
      {left > 0 ? (
        <Text style={styles.count}>Skip in {left}…</Text>
      ) : (
        <Button big icon="trophy" label="See the winner" onPress={onDone} />
      )}
      <Pressable onPress={() => openPremium('ads')} accessibilityRole="button" style={styles.premium} hitSlop={8}>
        <Icon name="crown" size={16} color={colors.gold} />
        <Text style={styles.premiumText}>Go ad-free forever with Premium</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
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
