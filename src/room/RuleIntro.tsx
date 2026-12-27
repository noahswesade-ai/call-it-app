import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View, type HostInstance } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { tap } from '@/ui/kit';
import { useScreenSize } from '@/ui/screenSize';
import { playSfx } from '@/ui/sound';
import { colors, fonts } from '@/ui/theme';

/** How long the instructions stay big: 2 seconds, up to 3 for the longest ones. */
export function ruleReadMs(text: string): number {
  return Math.round(Math.max(2000, Math.min(3000, 1100 + text.length * 22)));
}
/** A mounted View (what a ref to one holds). */
export type ViewRef = HostInstance;

const SHRINK_MS = 480;

/**
 * The round's instructions, big and alone in the middle of the screen, before anything else is
 * shown. Then they shrink into their place above the question (`target`) while the rest of the screen appears. People used to start shouting answers
 * without knowing how the round worked.
 */
export function RuleIntro({ icon, text, label, note, target, onShrink }: { icon: string; text: string; label: string; note?: string; target: React.RefObject<ViewRef | null>; onShrink: () => void }) {
  const screen = useScreenSize();
  const side = Math.max(16, (screen.width - 528) / 2); // iPad: a centred card, not edge to edge
  const [height, setHeight] = useState(0);
  const [done, setDone] = useState(false);
  const enter = useSharedValue(0);
  const go = useSharedValue(0);
  const k = useSharedValue(0.4);
  const dy = useSharedValue(-120);
  const shrink = useRef(onShrink);
  shrink.current = onShrink;

  // Long instructions, a reminder or a short phone: a step smaller, so it always fits.
  const tight = (text.length > 80 ? 1 : 0) + (screen.height < 740 ? 1 : 0) + ((note?.length ?? 0) > 130 ? 1 : 0);
  const size = 34 - tight * 4;

  // A little above the middle of the phone, where eyes rest.
  const top = Math.max(screen.height < 740 ? 70 : 110, (screen.height - height) * 0.42);
  const box = useRef({ top, height });
  box.current = { top, height };

  useEffect(() => {
    enter.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.back(1.4)) });
    playSfx('whoosh');
    tap('medium');
    const read = ruleReadMs(text);
    const timers = [
      // Where the small version sits on this phone, measured just before it's needed.
      setTimeout(() => {
        target.current?.measureInWindow((_x, y, _w, h) => {
          const b = box.current;
          if (!h || !b.height) return;
          k.value = Math.min(1, h / b.height);
          dy.value = y + h / 2 - (b.top + b.height / 2);
        });
      }, read - 150),
      setTimeout(() => {
        go.value = withTiming(1, { duration: SHRINK_MS, easing: Easing.inOut(Easing.cubic) });
        shrink.current();
      }, read),
      setTimeout(() => setDone(true), read + SHRINK_MS + 60),
    ];
    return () => timers.forEach(clearTimeout);
  }, [text, enter, go, k, dy, target]);

  const st = useAnimatedStyle(() => {
    const s = (0.8 + 0.2 * enter.value) * (1 - (1 - k.value) * go.value);
    // Fades out over the last stretch, as the real card fades in underneath it.
    const out = Math.max(0, (go.value - 0.55) / 0.45);
    return { opacity: Math.min(1, enter.value * 1.5) * (1 - out), transform: [{ translateY: dy.value * go.value }, { scaleX: s }, { scaleY: s }] };
  });

  if (done) return null;
  return (
    <Animated.View pointerEvents="none" accessibilityLiveRegion="assertive" onLayout={(e) => setHeight(e.nativeEvent.layout.height)} style={[styles.card, { top, left: side, right: side, opacity: 0 }, st]}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.text, { fontSize: size, lineHeight: Math.round(size * 1.2) }]}>{text}</Text>
      {note ? <Text style={styles.note}>{note}</Text> : null}
      <ReadBar ms={ruleReadMs(text)} />
    </Animated.View>
  );
}

/** Thin gold line that runs out as the reading time ends, so the pause feels intended. */
function ReadBar({ ms }: { ms: number }) {
  const v = useSharedValue(0);
  const [w, setW] = useState(0);
  useEffect(() => {
    v.value = withDelay(120, withTiming(1, { duration: ms - 120, easing: Easing.linear }));
  }, [ms, v]);
  const st = useAnimatedStyle(() => ({ transform: [{ translateX: -w * v.value }] }), [w]);
  return (
    <View style={styles.track} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      <Animated.View style={[styles.fill, st]} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#240844',
    borderRadius: 30,
    borderWidth: 4,
    borderColor: colors.gold,
    paddingVertical: 26,
    paddingHorizontal: 20,
  },
  icon: { fontSize: 64, lineHeight: 76 },
  label: { color: colors.gold, fontFamily: fonts.display, fontSize: 24, letterSpacing: 2, textAlign: 'center' },
  text: { color: colors.white, fontFamily: fonts.display, textAlign: 'center' },
  note: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 16, lineHeight: 22, textAlign: 'center', marginTop: 4 },
  track: { height: 5, borderRadius: 3, alignSelf: 'stretch', marginTop: 8, marginHorizontal: 30, backgroundColor: 'rgba(255,255,255,0.12)', overflow: 'hidden' },
  fill: { height: 5, borderRadius: 3, width: '100%', backgroundColor: colors.gold },
});
