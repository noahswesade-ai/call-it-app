import { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { AnimalAvatar, hatRise } from '@/avatar/AnimalAvatar';
import { AVATAR_IMAGES } from '@/avatar/images';
import { DURATIONS, isFinalRound, type GameState } from '@/game/engine';
import { winTimeline, type WinTimeline } from '@/game/winTimeline';
import { t } from '@/i18n';
import { useRoom } from '@/net/RoomProvider';
import { Confetti } from '@/ui/Confetti';
import { AutoFit, tap } from '@/ui/kit';
import { FadeIn, Sway } from '@/ui/motion';
import { useScreenSize } from '@/ui/screenSize';
import { playPop, playSfx } from '@/ui/sound';
import { css, FramedText, GoldBox, GoldTimes, nameSize, ScoreSticker, ToyBox } from '@/ui/stage';
import { fonts, INK } from '@/ui/theme';
import { playerById } from './shared';


/** Pops from nothing with a little overshoot, at `at` ms. */
function Pop({ at, from = 0, ms = 420, style, children }: { at: number; from?: number; ms?: number; style?: object; children: React.ReactNode }) {
  const anim = useMemo(
    () => css({ '0%': { opacity: 0, transform: [{ scaleX: from }, { scaleY: from }] }, '45%': { opacity: 1, transform: [{ scaleX: from > 1 ? 0.9 : 1.14 }, { scaleY: from > 1 ? 0.9 : 1.14 }] }, '100%': { opacity: 1, transform: [{ scaleX: 1 }, { scaleY: 1 }] } }, ms, { animationDelay: at, animationTimingFunction: 'ease-out' }),
    [at, from, ms],
  );
  return <Animated.View style={[style, anim]}>{children}</Animated.View>;
}

const SPIN = css({ from: { transform: [{ scaleX: 2.2 }, { scaleY: 2.2 }, { rotate: '0deg' }] }, to: { transform: [{ scaleX: 2.2 }, { scaleY: 2.2 }, { rotate: '360deg' }] } }, 40000, { animationIterationCount: 'infinite', animationTimingFunction: 'linear' });
const RAY = 640;

/** Purple rays turning slowly behind the winner. Drawn small and scaled up to save memory. */
function Rays() {
  const d = useMemo(() => {
    const c = RAY / 2;
    const p = (deg: number) => `${c + c * Math.cos((deg * Math.PI) / 180)},${c + c * Math.sin((deg * Math.PI) / 180)}`;
    return Array.from({ length: 12 }, (_, i) => `M${c},${c} L${p(i * 30)} L${p(i * 30 + 15)}Z`).join(' ');
  }, []);
  return (
    <Animated.View style={[{ width: RAY, height: RAY }, SPIN]}>
      <Svg width={RAY} height={RAY}>
        <Path d={d} fill="#6B30B8" />
      </Svg>
    </Animated.View>
  );
}

function Glow({ size, color, opacity }: { size: number; color: string; opacity: number }) {
  const id = `uwglow${color.slice(1)}`;
  return (
    <Svg width={size} height={size}>
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={color} stopOpacity={opacity} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Rect width={size} height={size} fill={`url(#${id})`} />
    </Svg>
  );
}

// One blink of the black shape, then it bursts into the real animal. Everyone already knows who
// won, so this is only a breath of suspense (winTimeline REVEAL).
const beat = css({ '0%': { transform: [{ scaleX: 0.72 }, { scaleY: 0.72 }] }, '45%': { transform: [{ scaleX: 0.82 }, { scaleY: 0.82 }] }, '100%': { transform: [{ scaleX: 0.68 }, { scaleY: 0.68 }] } }, 350);
const shadowOut = css({ from: { opacity: 1 }, to: { opacity: 0 } }, 90, { animationDelay: 350 });
const heroIn = css({ '0%': { opacity: 0, transform: [{ scaleX: 0.68 }, { scaleY: 0.68 }] }, '25%': { opacity: 1, transform: [{ scaleX: 1.28 }, { scaleY: 1.28 }] }, '60%': { opacity: 1, transform: [{ scaleX: 0.96 }, { scaleY: 0.96 }] }, '100%': { opacity: 1, transform: [{ scaleX: 1 }, { scaleY: 1 }] } }, 520, { animationDelay: 330 });

/** Faces with names; then a sticker slaps onto each one, one by one. */
function Faces({ state, ids, kind, faceAt, stickerAt, width }: { state: GameState; ids: string[]; kind: 'points' | 'sips'; faceAt: WinTimeline['greenFace']; stickerAt: WinTimeline['greenSticker']; width: number }) {
  const { myId } = useRoom();
  const score = state.round!.score!;
  const n = ids.length;
  const size = kind === 'points' ? (n <= 3 ? 80 : n <= 4 ? 66 : n <= 10 ? 50 : 38) : n <= 4 ? 60 : n <= 10 ? 48 : 38;
  const perRow = n <= 4 ? n : n <= 10 ? Math.min(5, Math.ceil(n / Math.ceil(n / 5))) : 7;
  const cell = Math.min(size + 34, (width - 26) / perRow);
  // Room above each row for the tallest hat, so it never covers the panel's title or the names above.
  const rise = Math.max(0, ...ids.map((id) => hatRise(playerById(state, id)?.avatar ?? { animal: 'dog' }))) * size;
  return (
    <View style={[styles.faces, { paddingTop: rise, rowGap: 10 + rise }]}>
      {ids.map((id, i) => {
        const p = playerById(state, id);
        if (!p) return null;
        const s = score.perPlayer[id];
        const label = kind === 'points' ? `+${s.points}` : t(s.sips === 1 ? 'uw.sip' : 'uw.sips', { n: s.sips });
        const name = id === myId ? t('ph.you') : p.name;
        return (
          <Pop key={id} at={faceAt(i)} style={{ width: cell, alignItems: 'center' }}>
            <View>
              <Sway>
                <AnimalAvatar avatar={p.avatar} size={size} mood={kind === 'points' ? 'happy' : 'sad'} />
              </Sway>
              <Pop at={stickerAt(i)} from={3} ms={300} style={kind === 'points' ? { position: 'absolute', top: -5, right: -size * 0.22 } : { position: 'absolute', top: -7, right: -size * 0.42, left: -20, alignItems: 'flex-end' }}>
                <ScoreSticker kind={kind} label={label} size={kind === 'points' ? Math.max(14, size * 0.29) : Math.max(11, size * 0.24)} />
              </Pop>
            </View>
            <Text numberOfLines={1} style={[styles.name, { fontSize: nameSize(name, size > 60 ? 17 : 14, cell), marginTop: 0 }]}>
              {name}
            </Text>
          </Pop>
        );
      })}
    </View>
  );
}

/** Should the full-screen moment play now? Not for someone who (re)joins when it's already over. */
export function useUnderdogWin(state: GameState | undefined): { showing: boolean; done: () => void } {
  const { clockOffset } = useRoom();
  const r = state?.round;
  const line = state?.phase === 'result' ? winTimeline(r?.score) : undefined;
  const key = line ? `${state!.code}-${r!.number}` : undefined;
  const [doneKey, setDoneKey] = useState<string>();
  const late = line && state!.phaseEndsAt !== undefined && state!.phaseEndsAt - Date.now() - clockOffset < DURATIONS.result + 1500;
  // Decided once per win: "late" is only about the moment this phone first sees it.
  const first = useMemo(() => ({ key, skip: !!late }), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return { showing: !!key && !first.skip && doneKey !== key, done: () => setDoneKey(key) };
}

/**
 * "THE UNDERDOG DID IT!": a blink of darkness, the winner bursts out, ×3 slams in, then
 * everyone who scored gets a green sticker and (Party) everyone who drinks gets a red one.
 */
export function UnderdogWin({ state, onDone }: { state: GameState; onDone: () => void }) {
  const r = state.round!;
  const score = r.score!;
  const line = useMemo(() => winTimeline(score)!, [score]);
  const { width: screen } = useScreenSize();
  const { myId } = useRoom();
  const winner = playerById(state, r.outcome === 'A' ? r.challengers[0] : r.challengers[1]);
  const width = Math.min(screen - 28, 420);
  const [burst, setBurst] = useState(false);
  const out = useSharedValue(1);
  const outStyle = useAnimatedStyle(() => ({ opacity: out.value }));

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    at(line.REVEAL, () => {
      setBurst(true);
      playSfx('yay');
      tap('heavy');
    });
    at(line.TIMES + 150, () => tap('heavy'));
    line.winners.forEach((id, i) =>
      at(line.greenSticker(i) + 130, () => {
        playSfx('coin');
        if (id === myId) tap('heavy');
      }),
    );
    line.drinkers.forEach((id, i) =>
      at(line.redSticker(i) + 130, () => {
        playPop(0.7);
        if (id === myId) tap('heavy');
      }),
    );
    out.value = withDelay(line.total - 300, withTiming(0, { duration: 300 }));
    at(line.total, onDone);
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!winner) return null;
  const crowd = line.winners.length + line.drinkers.length;
  const hero = crowd > 14 ? 130 : crowd > 9 || line.drinkers.length ? 165 : 205;
  const times = hero * 0.52;

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.root, outStyle]} accessibilityViewIsModal>
      <View style={styles.behind} pointerEvents="none">
        <Rays />
      </View>
      <FadeIn delay={line.REVEAL} duration={250} style={styles.glow}>
        <Glow size={520} color="#F3B63C" opacity={0.6} />
      </FadeIn>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#08010F' }, darkOut]} />
      <Animated.View pointerEvents="none" style={[styles.glow, shadowOut]}>
        <Glow size={430} color="#8B45E0" opacity={0.75} />
      </Animated.View>
      {burst && <Confetti count={36} />}

      <SafeAreaView style={{ flex: 1 }}>
        <AutoFit style={{ paddingHorizontal: 14, paddingTop: 14, gap: 0, justifyContent: 'center', alignItems: 'center' }}>
          <Pop at={line.TITLE}>
            <FramedText size={Math.min(34, width / 10.6)} ring={4.6} drop={5}>
              {t('uw.title')}
            </FramedText>
          </Pop>
          {/* A tall hat gets its own room, so it never covers the title. */}
          <View style={{ width: hero, height: hero, marginTop: 4 + hatRise(winner.avatar) * hero }}>
            <Animated.View style={[StyleSheet.absoluteFill, shadowOut]}>
              <Animated.View style={beat}>
                <Image source={AVATAR_IMAGES[`${winner.avatar.animal}-defiant`]} style={{ width: hero, height: hero, tintColor: '#000000' }} />
              </Animated.View>
            </Animated.View>
            <Animated.View style={heroIn}>
              <AnimalAvatar avatar={winner.avatar} size={hero} mood="defiant" />
            </Animated.View>
          </View>
          <Pop at={line.TITLE + 150} style={{ marginTop: -14, zIndex: 2 }}>
            <FramedText size={nameSize(winner.name, 27, width)} lines={1}>
              {winner.name}
            </FramedText>
          </Pop>
          <Pop at={line.TIMES} from={5} ms={340} style={{ marginTop: -10, zIndex: 3 }}>
            <GoldTimes text={`×${score.multiplier * (isFinalRound(state) ? 2 : 1)}`} size={times} />
          </Pop>

          <Pop at={line.greenPanel} style={{ width, marginTop: 6 }}>
            <GoldBox inner={styles.panel}>
              <FramedText size={23} ring={3.4} drop={2.5}>
                {t(isFinalRound(state) ? 'uw.pointsFinal' : 'uw.points')}
              </FramedText>
              <Faces state={state} ids={line.winners} kind="points" faceAt={line.greenFace} stickerAt={line.greenSticker} width={width} />
            </GoldBox>
          </Pop>
          {line.drinkers.length > 0 && (
            <Pop at={line.redPanel} style={{ width, marginTop: 12 }}>
              <ToyBox faces={['#FF8FC0', '#D8438C']} inner={styles.panel}>
                <FramedText size={21} ring={3.2} drop={2.5}>
                  {t('uw.drink')}
                </FramedText>
                <Faces state={state} ids={line.drinkers} kind="sips" faceAt={line.redFace} stickerAt={line.redSticker} width={width} />
              </ToyBox>
            </Pop>
          )}
          <View style={{ height: 14 }} />
        </AutoFit>
      </SafeAreaView>
      <TapToSkip after={line.total - 2200} onSkip={onDone} />
    </Animated.View>
  );
}

const darkOut = css({ '0%': { opacity: 0.94 }, '100%': { opacity: 0 } }, 220, { animationDelay: 310 });

/** Once every sticker is on, a tap moves this phone on to the results. */
function TapToSkip({ after, onSkip }: { after: number; onSkip: () => void }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setOn(true), after);
    return () => clearTimeout(id);
  }, [after]);
  return on ? <Pressable style={StyleSheet.absoluteFill} accessibilityRole="button" accessibilityLabel={t('cont.tapA11y')} onPress={onSkip} /> : null;
}

const styles = StyleSheet.create({
  root: { backgroundColor: '#481A86', overflow: 'hidden', zIndex: 5 },
  behind: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', top: -260 },
  glow: { position: 'absolute', left: 0, right: 0, top: 10, alignItems: 'center' },
  panel: { alignItems: 'center', paddingTop: 7, paddingBottom: 9, paddingHorizontal: 6 },
  faces: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', rowGap: 10, marginTop: 2 },
  name: { fontFamily: fonts.display, color: INK, textAlign: 'center', maxWidth: '100%' },
});
