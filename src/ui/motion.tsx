import React, { useEffect } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

/**
 * Springy "boing" toward a value. Implemented as a timed overshoot curve rather
 * than withSpring, which stalls on the web build.
 */
export function bounce(toValue: number, duration = 380, overshoot = 1.8) {
  'worklet';
  // v2 style: a hint of overshoot, not a cartoon boing.
  return withTiming(toValue, { duration, easing: Easing.out(Easing.back(Math.min(overshoot, 1.1))) });
}

/**
 * Endless idle motion (float, breathe, wobble, sway) runs as a CSS animation: the phone's own
 * animation engine plays it, without any of our code running for every frame. With ten
 * animals on screen the old version was a big part of the stutter, above all in browsers.
 */
type Loop = { from: ViewStyle; to: ViewStyle; ms: number; delay?: number };
function useLoop({ from, to, ms, delay = 0 }: Loop, key: string) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return React.useMemo(
    () =>
      ({
        animationName: { from, to },
        animationDuration: ms,
        animationDelay: delay,
        animationIterationCount: 'infinite',
        animationDirection: 'alternate',
        animationTimingFunction: 'ease-in-out',
      }) as unknown as ViewStyle,
    [key],
  );
}

/** Gentle idle float. v2 style: half the travel, a little slower (calm, not bouncy). */
export function Bob({
  children,
  amount = 4,
  duration = 1400,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  amount?: number;
  duration?: number;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const loop = useLoop({ from: { transform: [{ translateY: 0 }] }, to: { transform: [{ translateY: -amount * 0.5 }] }, ms: duration * 1.4, delay }, `${amount}|${duration}|${delay}`);
  return <Animated.View style={[style, loop]}>{children}</Animated.View>;
}

/**
 * Repeating "breathing" nudge for things that want attention. iOS draws anything that isn't
 * at exactly 100% size with jagged, blurry edges, so this is a small lift, never a resize.
 */
export function Pulse({
  children,
  scale = 1.06,
  duration = 600,
  active = true,
  style,
}: {
  children: React.ReactNode;
  /** How strong the nudge is (kept as a "scale" number: 1.05 is gentle, 1.2 is lively). */
  scale?: number;
  duration?: number;
  active?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const lift = Math.min(5, 1.5 + (scale - 1) * 18);
  const loop = useLoop({ from: { transform: [{ translateY: lift / 2 }] }, to: { transform: [{ translateY: -lift / 2 }] }, ms: duration * 1.6 }, `${scale}|${duration}`);
  return <Animated.View style={[style, active ? loop : null]}>{children}</Animated.View>;
}

/** Slight continuous wobble (rotation). */
export function Wobble({ children, deg = 3, duration = 900, style }: { children: React.ReactNode; deg?: number; duration?: number; style?: StyleProp<ViewStyle> }) {
  const loop = useLoop({ from: { transform: [{ rotate: `${-deg * 0.4}deg` }] }, to: { transform: [{ rotate: `${deg * 0.4}deg` }] }, ms: duration }, `${deg}|${duration}`);
  return <Animated.View style={[style, loop]}>{children}</Animated.View>;
}

/** Shakes whenever `trigger` changes. */
export function Shake({ children, trigger, strength = 8, style }: { children: React.ReactNode; trigger: unknown; strength?: number; style?: StyleProp<ViewStyle> }) {
  const x = useSharedValue(0);
  useEffect(() => {
    x.value = withSequence(
      withTiming(strength, { duration: 50 }),
      withTiming(-strength, { duration: 50 }),
      withTiming(strength * 0.6, { duration: 50 }),
      withTiming(-strength * 0.6, { duration: 50 }),
      withTiming(0, { duration: 50 }),
    );
  }, [trigger, strength, x]);
  const s = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  return <Animated.View style={[style, s]}>{children}</Animated.View>;
}

/** Springs from 0 to full size on mount, after an optional delay. */
export function PopIn({ children, delay = 0, from = 0.85, style }: { children: React.ReactNode; delay?: number; from?: number; style?: StyleProp<ViewStyle> }) {
  const v = useSharedValue(from);
  const o = useSharedValue(0);
  useEffect(() => {
    o.value = withDelay(delay, withTiming(1, { duration: 160 }));
    v.value = withDelay(delay, withTiming(1, { duration: 320, easing: Easing.out(Easing.cubic) }));
  }, [delay, v, o]);
  const s = useAnimatedStyle(() => ({ opacity: o.value, transform: [{ scaleX: v.value }, { scaleY: v.value }] }));
  return <Animated.View style={[style, s]}>{children}</Animated.View>;
}

/** Slides in from a side with a springy overshoot. */
export function SlideIn({
  children,
  from = 'bottom',
  distance = 24,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  from?: 'left' | 'right' | 'bottom' | 'top';
  distance?: number;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const d = from === 'left' || from === 'top' ? -distance : distance;
  const v = useSharedValue(d);
  const o = useSharedValue(0);
  useEffect(() => {
    o.value = withDelay(delay, withTiming(1, { duration: 200 }));
    // Timed with an overshoot curve: bouncy, but always lands exactly in place.
    v.value = withDelay(delay, withTiming(0, { duration: 380, easing: Easing.out(Easing.cubic) }));
  }, [delay, v, o]);
  const horizontal = from === 'left' || from === 'right';
  const s = useAnimatedStyle(() => ({
    opacity: o.value,
    transform: horizontal ? [{ translateX: v.value }] : [{ translateY: v.value }],
  }));
  return <Animated.View style={[style, s]}>{children}</Animated.View>;
}

/**
 * Gentle side-to-side sway for avatars so screens never feel static. Each instance
 * starts at a random point with a slightly different speed, so a row of avatars
 * moves organically rather than in lockstep.
 */
export function Sway({ children, deg = 2, style }: { children: React.ReactNode; deg?: number; style?: StyleProp<ViewStyle> }) {
  // A negative delay starts each one partway through, so they're never in step.
  const seed = React.useMemo(() => ({ delay: -Math.round(Math.random() * 1400), ms: Math.round(1000 + Math.random() * 500) }), []);
  const loop = useLoop({ from: { transform: [{ rotate: `${-deg}deg` }] }, to: { transform: [{ rotate: `${deg}deg` }] }, ms: seed.ms, delay: seed.delay }, `${deg}`);
  return <Animated.View style={[style, loop]}>{children}</Animated.View>;
}

/** Plain fade-in after an optional delay (no movement). */
export function FadeIn({ children, delay = 0, duration = 380, style }: { children: React.ReactNode; delay?: number; duration?: number; style?: StyleProp<ViewStyle> }) {
  const o = useSharedValue(0);
  useEffect(() => {
    o.value = withDelay(delay, withTiming(1, { duration, easing: Easing.out(Easing.quad) }));
  }, [delay, duration, o]);
  const s = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View style={[style, s]}>{children}</Animated.View>;
}
