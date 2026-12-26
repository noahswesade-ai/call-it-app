import { LinearGradient } from 'expo-linear-gradient';
import React, { useMemo } from 'react';
import { Platform, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient as SvgGradient, Path, Pattern, Polygon, RadialGradient, Rect, Stop, Text as SvgText } from 'react-native-svg';
import { AnimalAvatar } from '@/avatar/AnimalAvatar';
import type { Player } from '@/game/types';
import { fonts, INK } from './theme';
import { useScreenSize } from './screenSize';

/**
 * The approved "toy show" look (Dec 2026): a dim purple paw-print stage lit by two spotlights,
 * chunky cards with thick black frames, white text with a black outline, and real gold.
 * All endless movement here is CSS animation, so none of it costs any code per frame.
 */
export const GOLD = ['#FFE3A0', '#F3B63C', '#D98F1A', '#B06A0A'] as const;
const GOLD_STOPS = [0, 0.38, 0.72, 1] as const;

/** A CSS-style animation for an Animated.View (typed loosely: Reanimated's types are strict). */
export function css(name: object, ms: number, extra: object = {}): ViewStyle {
  return { animationName: name, animationDuration: ms, animationFillMode: 'both', ...extra } as unknown as ViewStyle;
}

let ids = 0;
const useId = (p: string) => useMemo(() => `${p}${++ids}`, [p]);

// ───────────────────────── Background ─────────────────────────

const DRIFT = css({ from: { transform: [{ translateX: -120 }, { translateY: -120 }] }, to: { transform: [{ translateX: 0 }, { translateY: 0 }] } }, 30000, { animationIterationCount: 'infinite', animationTimingFunction: 'linear' });
const sweep = (a: number, b: number, delay: number) =>
  css({ from: { transform: [{ rotate: `${a}deg` }] }, to: { transform: [{ rotate: `${b}deg` }] } }, 6000, { animationIterationCount: 'infinite', animationDirection: 'alternate', animationTimingFunction: 'ease-in-out', animationDelay: delay });
const SWEEP_L = sweep(-26, -7, 0);
const SWEEP_R = sweep(26, 7, -2500);

function Beam({ side, h }: { side: 'l' | 'r'; h: number }) {
  const id = useId('beam');
  return (
    <Animated.View style={[{ position: 'absolute', top: -50, width: 210, height: h, transformOrigin: 'top' }, side === 'l' ? { left: -30 } : { right: -30 }, side === 'l' ? SWEEP_L : SWEEP_R]}>
      <Svg width={210} height={h}>
        <Defs>
          <SvgGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#FFF3CC" stopOpacity={0.27} />
            <Stop offset="0.55" stopColor="#FFEEBB" stopOpacity={0.09} />
            <Stop offset="0.92" stopColor="#FFEEBB" stopOpacity={0} />
          </SvgGradient>
        </Defs>
        {/* Two shapes, one inside the other: a softer edge without a costly blur. */}
        <Polygon points={`88,0 122,0 210,${h} 0,${h}`} fill={`url(#${id})`} />
        <Polygon points={`93,0 117,0 190,${h} 20,${h}`} fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

/** Purple stage: soft light in the middle, faint drifting paw prints; optional spotlights and hill. */
export const StageBackdrop = React.memo(function StageBackdrop({ tones = ['#4B1B86', '#2C0D55', '#170530'], beams, hill }: { tones?: readonly [string, string, string]; beams?: boolean; hill?: boolean }) {
  const { width: w, height: h } = useScreenSize();
  const bg = useId('bg');
  const paw = useId('paw');
  const hl = useId('hill');
  return (
    <View style={[StyleSheet.absoluteFill, { overflow: 'hidden', backgroundColor: tones[2] }]} pointerEvents="none">
      <Svg width={w} height={h} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id={bg} cx={w / 2} cy={h * 0.4} rx={w * 1.1} ry={h * 0.55} gradientUnits="userSpaceOnUse">
            <Stop offset="0" stopColor={tones[0]} />
            <Stop offset="0.55" stopColor={tones[1]} />
            <Stop offset="1" stopColor={tones[2]} />
          </RadialGradient>
        </Defs>
        <Rect width={w} height={h} fill={`url(#${bg})`} />
      </Svg>
      <Animated.View style={[{ position: 'absolute', left: 0, top: 0, width: w + 120, height: h + 120, opacity: 0.085 }, DRIFT]}>
        <Svg width={w + 120} height={h + 120}>
          <Defs>
            <Pattern id={paw} width={120} height={120} patternUnits="userSpaceOnUse">
              <G transform="rotate(-18 34 36)" fill="#C9A4FF">
                <Ellipse cx={34} cy={42} rx={12} ry={10} />
                <Circle cx={19} cy={31} r={5} />
                <Circle cx={28} cy={23} r={5.5} />
                <Circle cx={40} cy={23} r={5.5} />
                <Circle cx={49} cy={31} r={5} />
              </G>
              <Path d="M92 78l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#C9A4FF" />
            </Pattern>
          </Defs>
          <Rect width={w + 120} height={h + 120} fill={`url(#${paw})`} />
        </Svg>
      </Animated.View>
      {hill && (
        <Svg width={w} height={170} style={{ position: 'absolute', left: 0, bottom: 0 }}>
          <Defs>
            <SvgGradient id={hl} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#4F2090" />
              <Stop offset="1" stopColor="#2A0D50" />
            </SvgGradient>
          </Defs>
          <Ellipse cx={w / 2} cy={206} rx={w * 0.8} ry={200} fill={`url(#${hl})`} stroke="#7440B8" strokeWidth={7} />
        </Svg>
      )}
      {beams && <Beam side="l" h={h + 50} />}
      {beams && <Beam side="r" h={h + 50} />}
    </View>
  );
});

// ───────────────────────── Text ─────────────────────────

const ringOf = (r: number, drop: number) => {
  const n = 16;
  const out: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    out.push([x, y]);
    if (y >= -0.01) out.push([x, y + drop / 2], [x, y + drop]);
  }
  return out;
};

/** White cartoon text with a thick rounded black outline and a drop underneath. */
export function FramedText({ children, size, ring = size * 0.12, drop = ring * 1.1, color = '#FFFFFF', style, lines }: { children: string; size: number; ring?: number; drop?: number; color?: string; style?: StyleProp<TextStyle>; lines?: number }) {
  const offs = useMemo(() => ringOf(ring, drop), [ring, drop]);
  const base: TextStyle = { fontFamily: fonts.display, fontSize: size, lineHeight: Math.round(size * 1.12), textAlign: 'center', letterSpacing: 0, paddingHorizontal: ring + 1, paddingBottom: ring + drop, paddingTop: ring };
  if (Platform.OS === 'web') {
    const textShadow = offs.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px 0 ${INK}`).join(',');
    return (
      <Text numberOfLines={lines} style={[base, { color }, { textShadow } as unknown as TextStyle, style]}>
        {children}
      </Text>
    );
  }
  return (
    <View>
      {offs.map(([x, y], i) => (
        <Text key={i} numberOfLines={lines} accessibilityElementsHidden importantForAccessibility="no" style={[base, style, { color: INK, position: 'absolute', left: 0, right: 0, top: 0, transform: [{ translateX: x }, { translateY: y }] }]}>
          {children}
        </Text>
      ))}
      <Text numberOfLines={lines} style={[base, { color }, style]}>
        {children}
      </Text>
    </View>
  );
}

/** A name that always fits: long names get smaller letters. */
export function nameSize(name: string, max: number, width: number) {
  return Math.max(11, Math.min(max, (width - 10) / (Math.max(3, name.length) * 0.6)));
}

/** The big gold multiplier ("×3"). */
export function GoldTimes({ text, size = 108 }: { text: string; size?: number }) {
  const id = useId('gold');
  const w = size * (0.72 * text.length + 0.6);
  const h = size * 1.24;
  const y = size * 0.96;
  const common = { x: w / 2, textAnchor: 'middle' as const, fontFamily: fonts.display, fontSize: size, strokeLinejoin: 'round' as const };
  return (
    <View accessible accessibilityLabel={text}>
      <Svg width={w} height={h}>
        <Defs>
          <SvgGradient id={id} x1="0" y1={y - size * 0.76} x2="0" y2={y} gradientUnits="userSpaceOnUse">
            <Stop offset="0.05" stopColor="#FFEDB8" />
            <Stop offset="0.42" stopColor="#F5BD48" />
            <Stop offset="0.7" stopColor="#D68A16" />
            <Stop offset="1" stopColor="#A86108" />
          </SvgGradient>
        </Defs>
        <SvgText {...common} y={y + size * 0.08} fill={INK} stroke={INK} strokeWidth={size * 0.17}>
          {text}
        </SvgText>
        <SvgText {...common} y={y} fill={INK} stroke={INK} strokeWidth={size * 0.17}>
          {text}
        </SvgText>
        <SvgText {...common} y={y} fill={`url(#${id})`}>
          {text}
        </SvgText>
      </Svg>
    </View>
  );
}

// ───────────────────────── Chunky pieces ─────────────────────────

/** A box with a thick black frame, a black drop underneath and a highlight along the top. */
export function ToyBox({ faces, stops, radius = 28, frame = 5, drop = 9, style, inner, children }: { faces: readonly [string, string, ...string[]]; stops?: readonly [number, number, ...number[]]; radius?: number; frame?: number; drop?: number; style?: StyleProp<ViewStyle>; inner?: StyleProp<ViewStyle>; children?: React.ReactNode }) {
  return (
    <View style={[{ backgroundColor: INK, borderRadius: radius, padding: frame, paddingBottom: frame + drop }, styles.bigShadow, style]}>
      <LinearGradient colors={faces} locations={stops} style={[{ borderRadius: radius - frame, overflow: 'hidden', flexGrow: 1 }, inner]}>
        <View pointerEvents="none" style={[styles.shine, { borderRadius: radius - frame }]} />
        {children}
      </LinearGradient>
    </View>
  );
}

export function GoldBox(p: Omit<React.ComponentProps<typeof ToyBox>, 'faces' | 'stops'>) {
  return <ToyBox {...p} faces={GOLD} stops={GOLD_STOPS} />;
}

const FIGHT = { A: ['#FF8A9E', '#E23C5F'], B: ['#6FCDFA', '#1F86D4'] } as const;

/** One challenger's card: red or blue, thick black frame, white outlined name. */
export function FightCard({ player, side, width, unit = 1, mood = 'neutral' }: { player?: Player; side: 'A' | 'B'; width: number; /** Thickens the frame when the card is drawn big and shrunk later. */ unit?: number; mood?: React.ComponentProps<typeof AnimalAvatar>['mood'] }) {
  if (!player) return null;
  return (
    <ToyBox faces={FIGHT[side]} radius={width * 0.2} frame={6 * unit} drop={Math.min(13 * unit, width * 0.08)} style={{ width }} inner={{ alignItems: 'center', paddingTop: width * 0.09, paddingBottom: width * 0.03 }}>
      <AnimalAvatar avatar={player.avatar} size={width * 0.82} mood={mood} premium={player.premium} />
      <FramedText size={nameSize(player.name, width * 0.16, width - 14)} lines={1}>
        {player.name}
      </FramedText>
    </ToyBox>
  );
}

/** The square gold VS. */
export function VsBox({ size = 88 }: { size?: number }) {
  return (
    <GoldBox radius={size * 0.3} frame={size > 60 ? 6 : 4} drop={size * 0.1} style={{ width: size, height: size * 1.1, transform: [{ rotate: '-8deg' }] }} inner={{ alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: fonts.display, fontSize: size * 0.42, color: INK }}>VS</Text>
    </GoldBox>
  );
}

/** White speech pill with a black frame. */
export function TagPill({ children }: { children: string }) {
  return (
    <View style={[styles.tag, styles.bigShadow]}>
      <View style={styles.tagFace}>
        <Text style={styles.tagText}>{children}</Text>
      </View>
    </View>
  );
}

/** Peel-off sticker: green for points won, red for sips to drink. */
export function ScoreSticker({ label, kind, size = 18 }: { label: string; kind: 'points' | 'sips'; size?: number }) {
  return (
    <View style={[styles.sticker, { borderRadius: size * 0.6 }]}>
      <LinearGradient colors={kind === 'points' ? ['#4BE08F', '#12994F'] : ['#FF6B6B', '#D3172F']} style={{ borderRadius: size * 0.6 - 2.5, paddingHorizontal: size * 0.4, paddingVertical: size * 0.06 }}>
        <Text numberOfLines={1} style={{ color: '#FFFFFF', fontFamily: fonts.display, fontSize: size, lineHeight: size * 1.25, textShadowColor: 'rgba(0,0,0,0.55)', textShadowOffset: { width: 0, height: 1.5 }, textShadowRadius: 0 }}>{label}</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  bigShadow: { shadowColor: '#000', shadowOpacity: 0.55, shadowRadius: 13, shadowOffset: { width: 0, height: 14 }, elevation: 12 },
  shine: { ...StyleSheet.absoluteFill, borderTopWidth: 4, borderBottomWidth: 6, borderTopColor: 'rgba(255,255,255,0.55)', borderBottomColor: 'rgba(0,0,0,0.13)' },
  tag: { backgroundColor: INK, borderRadius: 99, padding: 5, paddingBottom: 11, alignSelf: 'center' },
  tagFace: { backgroundColor: '#FFFFFF', borderRadius: 99, paddingHorizontal: 20, paddingVertical: 10 },
  tagText: { fontFamily: fonts.display, fontSize: 18, color: INK, textAlign: 'center' },
  sticker: { backgroundColor: '#FFFFFF', padding: 2.5, borderWidth: 2.5, borderColor: INK, transform: [{ rotate: '9deg' }], shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 3, shadowOffset: { width: 0, height: 3 }, elevation: 6 },
});
