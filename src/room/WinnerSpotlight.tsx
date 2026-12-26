import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import type { Player } from '@/game/types';
import { t } from '@/i18n';
import { Confetti } from '@/ui/Confetti';
import { tap } from '@/ui/kit';
import { PopIn, Sway } from '@/ui/motion';
import { useScreenSize } from '@/ui/screenSize';
import { playSfx } from '@/ui/sound';
import { FramedText, nameSize } from '@/ui/stage';

/** How long the light searches before it finds the winner (ms). */
export const SEARCH_MS = 2300;
/** How long the winner stands in the light before the podium comes back (ms). */
export const HOLD_MS = 2400;

const HOLE = 340;
/** The dark panels reach this far over the hole's (already dark) edge, so no seam shows. */
const LAP = 8;
const DARK = '#05000C';

/**
 * The lights go down, a spotlight sweeps the stage, and it lands on the winner with a trumpet.
 * The darkness is one moving group: a round hole with four large plain panels around it, so
 * the phone only has to slide it (no full-screen drawing per frame).
 */
export function WinnerSpotlight({ winners, onDone }: { winners: Player[]; onDone: () => void }) {
  const { width: w, height: h } = useScreenSize();
  const [found, setFound] = useState(false);
  const all = useSharedValue(0);
  const dim = useSharedValue(0.86);
  // One clock for the whole search, so the light lands on time even if frames are dropped.
  const search = useSharedValue(0);
  const zoom = useSharedValue(0.62);
  const cx = w / 2;
  const cy = h * 0.42;

  useEffect(() => {
    all.value = withTiming(1, { duration: 300 });
    search.value = withTiming(1, { duration: SEARCH_MS, easing: Easing.linear });
    zoom.value = withDelay(SEARCH_MS - 120, withTiming(1.12, { duration: 420, easing: Easing.out(Easing.back(1.6)) }));
    dim.value = withDelay(SEARCH_MS - 120, withTiming(0.94, { duration: 300 }));
    const timers = [
      setTimeout(() => {
        setFound(true);
        playSfx('trumpet');
        tap('heavy');
      }, SEARCH_MS),
      setTimeout(() => {
        all.value = withTiming(0, { duration: 350 });
      }, SEARCH_MS + HOLD_MS - 350),
      setTimeout(onDone, SEARCH_MS + HOLD_MS),
    ];
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const allSt = useAnimatedStyle(() => ({ opacity: all.value }));
  const dimSt = useAnimatedStyle(() => ({ opacity: dim.value }));
  const move = useAnimatedStyle(() => {
    const xs = [w * 0.12, w * 0.85, w * 0.2, w * 0.78, cx];
    const ys = [h * 0.2, h * 0.36, h * 0.68, h * 0.62, cy];
    const at = search.value * 4;
    const leg = Math.min(3, Math.floor(at));
    const p = at - leg;
    const e = p * p * (3 - 2 * p); // slow at each turn, quick in between
    const x = xs[leg] + (xs[leg + 1] - xs[leg]) * e;
    const y = ys[leg] + (ys[leg + 1] - ys[leg]) * e;
    return { transform: [{ translateX: x - HOLE / 2 }, { translateY: y - HOLE / 2 }, { scaleX: zoom.value }, { scaleY: zoom.value }] };
  });
  // Big enough to cover the screen wherever the light is, even while it's zoomed out.
  const reach = Math.ceil(Math.max(w, h) * 1.8);
  const panels = useMemo(
    () => [
      { left: -reach, top: -reach, width: reach * 2 + HOLE, height: reach + LAP },
      { left: -reach, top: HOLE - LAP, width: reach * 2 + HOLE, height: reach },
      { left: -reach, top: 0, width: reach + LAP, height: HOLE },
      { left: HOLE - LAP, top: 0, width: reach, height: HOLE },
    ],
    [reach],
  );
  const n = winners.length;
  const face = n === 1 ? 170 : n === 2 ? 120 : 92;

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { overflow: 'hidden', zIndex: 20 }, allSt]}>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, dimSt]}>
        <Animated.View style={[{ position: 'absolute', left: 0, top: 0, width: HOLE, height: HOLE }, move]}>
          {panels.map((p, i) => (
            <View key={i} style={[{ position: 'absolute', backgroundColor: DARK }, p]} />
          ))}
          <Svg width={HOLE} height={HOLE}>
            <Defs>
              <RadialGradient id="winhole" cx="50%" cy="50%" r="47%">
                <Stop offset="0" stopColor="#FFF0B8" stopOpacity={0.28} />
                <Stop offset="0.6" stopColor="#FFE9A0" stopOpacity={0.12} />
                <Stop offset="0.74" stopColor={DARK} stopOpacity={0.05} />
                <Stop offset="0.9" stopColor={DARK} stopOpacity={0.7} />
                <Stop offset="1" stopColor={DARK} stopOpacity={1} />
              </RadialGradient>
            </Defs>
            <Rect width={HOLE} height={HOLE} fill="url(#winhole)" />
          </Svg>
        </Animated.View>
      </Animated.View>
      {found && (
        <>
          {/* The podium behind goes fully dark: only the winner is lit now. */}
          <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: cy - 150, alignItems: 'center' }}>
            <PopIn from={0.1}>
              <View style={{ width: w, alignItems: 'center', height: 220, justifyContent: 'center' }}>
                <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                  {winners.map((p) => (
                    <Sway key={p.id} deg={4}>
                      <AnimalAvatar avatar={p.avatar} size={face} mood="happy" premium={p.premium} />
                    </Sway>
                  ))}
                </View>
              </View>
            </PopIn>
            <PopIn delay={180} from={0.4}>
              <FramedText size={nameSize(winners.map((p) => p.name).join(' & '), 44, w - 40)} lines={1} color="#FFD76B">
                {winners.map((p) => p.name).join(' & ')}
              </FramedText>
            </PopIn>
          </View>
          <Confetti count={70} origin="center" />
          <Pressable style={StyleSheet.absoluteFill} accessibilityRole="button" accessibilityLabel={t('cont.tapA11y')} onPress={onDone} />
        </>
      )}
    </Animated.View>
  );
}
