import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated';
import { StageBackdrop } from './stage';
import { useScreenSize } from '@/ui/screenSize';

/** Little emojis floating gently up and down: devils for Spicy, drinks for Party. */
const DEVILS = [
  { x: 0.1, y: 0.18, size: 34, dur: 2600, delay: 0 },
  { x: 0.88, y: 0.14, size: 40, dur: 3100, delay: 400 },
  { x: 0.92, y: 0.5, size: 30, dur: 2800, delay: 900 },
  { x: 0.07, y: 0.62, size: 38, dur: 3300, delay: 200 },
  { x: 0.8, y: 0.86, size: 36, dur: 2900, delay: 700 },
  { x: 0.2, y: 0.92, size: 30, dur: 3500, delay: 1100 },
  { x: 0.5, y: 0.05, size: 28, dur: 3000, delay: 500 },
];

function Floater({ d, w, h, emoji }: { d: (typeof DEVILS)[number]; w: number; h: number; emoji: string }) {
  const t = useSharedValue(0);
  const o = useSharedValue(0);
  useEffect(() => {
    o.value = withDelay(d.delay / 3, withTiming(1, { duration: 600 }));
    t.value = withDelay(d.delay, withRepeat(withTiming(1, { duration: d.dur, easing: Easing.inOut(Easing.sin) }), -1, true));
  }, [d.delay, d.dur, t, o]);
  const style = useAnimatedStyle(() => ({
    opacity: o.value * 0.55,
    transform: [{ translateY: -14 * t.value }, { rotate: `${(t.value - 0.5) * 12}deg` }],
  }));
  return (
    <Animated.Text style={[{ position: 'absolute', left: d.x * w - d.size / 2, top: d.y * h, fontSize: d.size }, style]}>{emoji}</Animated.Text>
  );
}

/** Extra spots for the devils that join the drinks when Spicy is switched on. Mostly near
 * the edges, between the drinks, so the screen gets a little busier without covering the
 * buttons. */
const EXTRA_DEVILS = [
  { x: 0.13, y: 0.36, size: 32, dur: 2700, delay: 0 },
  { x: 0.9, y: 0.31, size: 34, dur: 3000, delay: 150 },
  { x: 0.86, y: 0.7, size: 30, dur: 2600, delay: 300 },
  { x: 0.12, y: 0.78, size: 34, dur: 3200, delay: 450 },
  { x: 0.62, y: 0.95, size: 28, dur: 2900, delay: 600 },
];

/** A devil that pops in (springy scale) when Spicy turns on, then floats like the rest. */
function PopFloater({ d, w, h, emoji }: { d: (typeof DEVILS)[number]; w: number; h: number; emoji: string }) {
  const s = useSharedValue(0);
  useEffect(() => {
    s.value = withDelay(d.delay, withTiming(1, { duration: 420, easing: Easing.out(Easing.back(2.2)) }));
  }, [d.delay, s]);
  const st = useAnimatedStyle(() => ({ transform: [{ scaleX: s.value }, { scaleY: s.value }] }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, st]} pointerEvents="none">
      <Floater d={d} w={w} h={h} emoji={emoji} />
    </Animated.View>
  );
}

// Drinks for Party (the same seven spots every time).
const FLOATERS: Partial<Record<Tint, string[]>> = {
  spicy: ['😈'],
  drinks: ['🍺', '🍸'],
  drinksSpicy: ['🍺', '🍸'],
};

export type Tint = 'red' | 'green' | 'party' | 'spicy' | 'fire' | 'drinks' | 'drinksSpicy';

const TONES: Partial<Record<Tint, readonly [string, string, string]>> = {
  red: ['#8A1F45', '#4F0F2B', '#290516'],
  green: ['#17805A', '#0B4433', '#05241C'],
  party: ['#7A1F78', '#410F52', '#1E0530'],
  spicy: ['#7A1F78', '#410F52', '#1E0530'],
  drinks: ['#7A1F78', '#410F52', '#1E0530'],
  drinksSpicy: ['#7A1F78', '#410F52', '#1E0530'],
  fire: ['#96330C', '#541A08', '#2A0B04'],
};

/** `stage`: 'home' = spotlights and a hill, 'show' = spotlights only. */
export function Background({ tint, stage }: { tint?: Tint; stage?: 'home' | 'show' }) {
  const floaters = tint ? FLOATERS[tint] : undefined;
  const { width, height } = useScreenSize();
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <StageBackdrop tones={tint && TONES[tint]} beams={!!stage} hill={stage === 'home'} />
      {floaters && DEVILS.map((d, i) => <Floater key={`base-${i}`} d={d} w={width} h={height} emoji={floaters[i % floaters.length]} />)}
      {/* Party + Spicy: every drink stays exactly where it is; devils pop up in extra spots. */}
      {tint === 'drinksSpicy' && EXTRA_DEVILS.map((d, i) => <PopFloater key={`devil-${i}`} d={d} w={width} h={height} emoji="😈" />)}
    </View>
  );
}
