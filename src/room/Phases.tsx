import { SELLING } from '@/monetize/store';
import { openPremium } from '@/monetize/openPremium';
import { t, useI18n } from '@/i18n';
import { localizeQuestion } from '@/content/translations';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Haptics } from '@/ui/prefs';
import { AnimalAvatar, hatRise } from '@/avatar/AnimalAvatar';
import { CATEGORY_BY_ID, DIFFICULTY_LABEL } from '@/content/categories';
import { wheelSlices } from '@/content/picker';
import { actingHostId, bettingMs, canRegen, currentUnderdog, DURATIONS, FREE_REGENS, host, isFinalRound, pendingBettors, rankings, type GameState } from '@/game/engine';
import type { Outcome, Pick } from '@/game/types';
import { useRoom } from '@/net/RoomProvider';
import { useCountUp } from '@/ui/Coin';
import { Confetti } from '@/ui/Confetti';
import { Button, Dim, LiftRing, Pill, Row, tap, useLift } from '@/ui/kit';
import { Bob, FadeIn, PopIn, Pulse, Shake, SlideIn, Sway, Wobble } from '@/ui/motion';
import { A_COLOR, A_LIP, B_COLOR, B_LIP, colors, fonts } from '@/ui/theme';
import { CountdownRing, DangerVignette, EmojiRain, GrowBar, Slam, Sunburst } from './fx';
import { PlayerBadge, playerById, useSecondsLeft, useTimeLeft } from './shared';
import { Wheel } from './Wheel';
import { css, FightCard, FramedText, nameSize, TagPill, VsBox } from '@/ui/stage';
import { useScreenSize } from '@/ui/screenSize';
import { CategoryIcon } from '@/content/CategoryIcon';
import { UnderdogAlert, UnderdogTag, UnderdogVictory } from './Underdog';
import { FinalUnderdogAlert } from './Jackpot';
import { bounce } from '@/ui/motion';
import { StreakFlame } from './Streak';
import { playClock, playPop, playSfx } from '@/ui/sound';
import { RuleIntro, type ViewRef } from './RuleIntro';
import { Icon } from '@/ui/Icon';

function RoundHeader({ state }: { state: GameState }) {
  const r = state.round!;
  return (
    <View style={{ gap: 6 }}>
      {/* Left margin leaves room for the 🏠 button in the corner. */}
      <Row style={{ justifyContent: 'space-between', marginLeft: 46 }}>
        <Pill label={t('ph.roundOf', { n: r.number, total: state.settings.rounds })} color="rgba(20,4,40,0.55)" />
        {isFinalRound(state) ? (
          <Pulse scale={1.08} duration={450}>
            <Pill label={t('ph.finalPill')} color={colors.red} />
          </Pulse>
        ) : (
          <HostPill state={state} />
        )}
      </Row>
      {/* The room code is always visible in the game, so anyone who drops out can rejoin. */}
      <Row style={{ justifyContent: 'space-between', marginLeft: 46 }}>
        <View style={styles.codePill} accessibilityLabel={t('ph.roomCodeA11y', { code: state.code.split('').join(' ') })}>
          <Text style={styles.codeLabel}>{t('ph.code')}</Text>
          <Text style={styles.codeText}>{state.code}</Text>
        </View>
        {isFinalRound(state) && <HostPill state={state} />}
      </Row>
    </View>
  );
}

/**
 * Who is hosting right now. While the host is one of the challengers, a stand-in
 * runs the round; this little pill is how everyone finds out (no interruption).
 */
export function HostPill({ state }: { state: GameState }) {
  const { myId } = useRoom();
  const acting = actingHostId(state);
  const name = playerById(state, acting)?.name ?? t('ph.hostWord');
  const standIn = acting !== state.hostId;
  if (acting === myId) {
    return (
      <View style={[styles.hostPill, styles.hostPillMe]}>
        <Text style={[styles.hostPillText, { color: colors.ink }]}>🎙️ {standIn ? t('ph.youHostRound') : t('ph.youHost')}</Text>
      </View>
    );
  }
  return (
    <View style={styles.hostPill}>
      <Text style={styles.hostPillText} numberOfLines={1}>
        🎙️ {standIn ? t('ph.hostsRound', { name }) : t('ph.hostIs', { name })}
      </Text>
    </View>
  );
}

function CategoryLine({ state }: { state: GameState }) {
  const r = state.round!;
  const c = CATEGORY_BY_ID[r.category];
  return (
    <Row style={{ justifyContent: 'center' }}>
      <PopIn>
        <View style={[styles.catPill, { backgroundColor: c.color }]}>
          <CategoryIcon category={r.category} size={24} />
          <Text style={styles.catPillText}>{c.label.toUpperCase()}</Text>
        </View>
      </PopIn>
      <PopIn delay={120}>
        {r.question.category !== 'kyf' && <Pill label={DIFFICULTY_LABEL[r.question.difficulty].toUpperCase()} color="rgba(20,4,40,0.55)" />}
      </PopIn>
      {r.question.custom && (
        // Written by someone in this lobby: make sure the room notices.
        <PopIn delay={240}>
          <Pill label={t('ph.yourCrews')} color={colors.gold} textColor={colors.ink} />
        </PopIn>
      )}
    </Row>
  );
}

function VsBadge({ delay = 300, size = 60 }: { delay?: number; size?: number }) {
  return (
    <PopIn delay={delay} from={0}>
      <VsBox size={size} />
    </PopIn>
  );
}

/** The two challengers side by side on their cards. */
function FaceOff({ state, size = 110, moodFor }: { state: GameState; size?: number; moodFor?: (id: string) => any }) {
  const [a, b] = state.round!.challengers;
  const width = size * 1.3;
  return (
    <View style={[styles.faceoff, { justifyContent: 'center', gap: 14 }]}>
      <SlideIn from="left" distance={220}>
        <View style={{ transform: [{ rotate: '-3deg' }] }}>
          <FightCard player={playerById(state, a)} side="A" width={width} mood={moodFor?.(a)} />
        </View>
      </SlideIn>
      <View style={styles.vsWrap}>
        <VsBadge size={size * 0.55} />
      </View>
      <SlideIn from="right" distance={220}>
        <View style={{ transform: [{ rotate: '3deg' }] }}>
          <FightCard player={playerById(state, b)} side="B" width={width} mood={moodFor?.(b)} />
        </View>
      </SlideIn>
    </View>
  );
}

/** The cards are drawn at their big size and shrunk into place, so they're sharp throughout. */
const BIG = 1.6;
const SMALL = 1 / BIG;

/** How long the player reveal takes (ms). */
export const REVEAL_MS = 2700;

/**
 * Player reveal: the first challenger slams in huge in the middle, shrinks to their side; the
 * second does the same; the cards clash and VS lands between them.
 */
function RevealCards({ state }: { state: GameState }) {
  const [a, b] = state.round!.challengers;
  const stage = Math.min(useScreenSize().width - 32, 400);
  const width = Math.min(172, (stage - 16) / 2);
  const height = width * 1.32;
  const anims = useMemo(() => {
    const dx = stage / 2 - width / 2;
    const at = (x: number, y: number, scale: number, deg = 0, opacity = 1) => ({ opacity, transform: [{ translateX: x }, { translateY: y }, { scaleX: scale }, { scaleY: scale }, { rotate: `${deg}deg` }] });
    const card = (x: number, tilt: number, from: number) => ({
      '0%': at(x, -10, 0.2, 0, 0),
      ...(from ? { [`${from}%`]: at(x, -10, 0.2, 0, 0) } : null),
      [`${from + 8}%`]: at(x, -10, 1.07),
      [`${from + 12}%`]: at(x, -10, 0.97),
      [`${from + 30}%`]: at(x, -10, 1),
      [`${from + 39}%`]: at(0, 0, SMALL),
      ...(from ? null : { '80%': at(0, 0, SMALL) }),
      '84%': at(-Math.sign(tilt) * 12, 0, SMALL, -tilt),
      '91%': at(0, 0, SMALL, tilt),
      '100%': at(0, 0, SMALL, tilt),
    });
    return {
      a: css(card(dx, -3, 0), REVEAL_MS),
      b: css(card(-dx, 3, 41), REVEAL_MS),
      vs: css({ '0%': { opacity: 0, transform: [{ scaleX: 4 }, { scaleY: 4 }] }, '55%': { opacity: 1, transform: [{ scaleX: 0.88 }, { scaleY: 0.88 }] }, '100%': { opacity: 1, transform: [{ scaleX: 1 }, { scaleY: 1 }] } }, 360, { animationDelay: 2200 }),
    };
  }, [stage, width]);
  // When they've landed, swap the shrunk cards for ones drawn at that exact size (sharp on iOS).
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const timers = [
      setTimeout(() => setSettled(true), REVEAL_MS + 60),
      setTimeout(() => playPop(), 60),
      setTimeout(() => tap('heavy'), 220),
      setTimeout(() => playPop(), REVEAL_MS * 0.43),
      setTimeout(() => tap('heavy'), REVEAL_MS * 0.49),
      setTimeout(() => {
        playSfx('land');
        tap('heavy');
      }, 2260),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <View style={{ width: stage, height, alignSelf: 'center' }}>
      {settled ? (
        <>
          <View style={[styles.revealCard, { left: 0, width, height, transform: [{ rotate: '-3deg' }] }]}>
            <FightCard player={playerById(state, a)} side="A" width={width} />
          </View>
          <View style={[styles.revealCard, { right: 0, width, height, transform: [{ rotate: '3deg' }] }]}>
            <FightCard player={playerById(state, b)} side="B" width={width} />
          </View>
        </>
      ) : (
        <>
          <Animated.View style={[styles.revealCard, { left: 0, width, height }, anims.a]}>
            <FightCard player={playerById(state, a)} side="A" width={width * BIG} unit={BIG} />
          </Animated.View>
          <Animated.View style={[styles.revealCard, { right: 0, width, height }, anims.b]}>
            <FightCard player={playerById(state, b)} side="B" width={width * BIG} unit={BIG} />
          </Animated.View>
        </>
      )}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center' }]}>
        <Animated.View style={anims.vs}>
          <VsBox size={84} />
        </Animated.View>
      </View>
    </View>
  );
}

export function Matchup({ state }: { state: GameState }) {
  const screenW = useScreenSize().width;
  const { myId } = useRoom();
  const r = state.round!;
  const mine = r.challengers.includes(myId);
  const final = isFinalRound(state);
  useEffect(() => {
    Haptics.notificationAsync(mine ? Haptics.NotificationFeedbackType.Warning : Haptics.NotificationFeedbackType.Success).catch(() => {});
  }, [mine]);
  if (final) return <FinalRoundIntro state={state} mine={mine} />;
  return (
    <View style={[styles.stage, { gap: 34 }]}>
      <PopIn from={1.6} style={{ alignItems: 'center' }}>
        <FramedText size={46} ring={5.5} drop={6}>
          {t('ph.round', { n: r.number })}
        </FramedText>
        <Text style={styles.subHead}>{t('ph.ofTotal', { total: state.settings.rounds })}</Text>
      </PopIn>
      <RevealCards state={state} />
      <View style={{ minHeight: 70, alignItems: 'center', justifyContent: 'center' }}>
        <PopIn delay={REVEAL_MS - 80} from={0.3}>
          {mine ? (
            <Pulse scale={1.2} duration={420}>
              <FramedText size={nameSize(t('ph.youreUp').replace(/⚡/g, '').trim(), 48, screenW - 40)} ring={5} drop={6} color="#FFD76B" lines={1}>
                {t('ph.youreUp').replace(/⚡/g, '').trim()}
              </FramedText>
            </Pulse>
          ) : (
            <TagPill>{t('ph.whoBacking')}</TagPill>
          )}
        </PopIn>
      </View>
      <StandInNote state={state} />
    </View>
  );
}

/** Small side note when the host is playing this round and someone else stands in. */
function StandInNote({ state }: { state: GameState }) {
  const { myId } = useRoom();
  const acting = actingHostId(state);
  if (acting === state.hostId) return <Row style={{ justifyContent: 'center' }}><HostPill state={state} /></Row>;
  const orig = playerById(state, state.hostId)?.name ?? t('ph.theHostCap');
  const name = playerById(state, acting)?.name ?? t('ph.someone');
  return (
    <SlideIn from="bottom" delay={REVEAL_MS}>
      <View style={[styles.standIn, acting === myId && styles.standInMe]}>
        <Text style={[styles.standInText, acting === myId && { color: colors.ink }]}>
          {acting === myId
            ? t('ph.standInMe', { orig })
            : t('ph.standInOther', { orig, name })}
        </Text>
      </View>
    </SlideIn>
  );
}

/** The last round's build-up: fire, a giant 2×, and who's leading, before the face-off. */
function FinalRoundIntro({ state, mine }: { state: GameState; mine: boolean }) {
  const { myId } = useRoom();
  const party = state.settings.mode === 'party';
  const ranks = rankings(state);
  const leader = ranks[0];
  const gap = ranks.length > 1 ? leader.totals.points - ranks[1].totals.points : 0;
  useEffect(() => {
    [0, 200, 400, 1300, 1450].forEach((ms) => setTimeout(() => tap('heavy'), ms));
  }, []);
  return (
    <View style={styles.stage}>
      <EmojiRain emoji="🔥" count={18} />
      <View style={{ alignItems: 'center', justifyContent: 'center', minHeight: 250 }}>
        <Sunburst size={460} color="rgba(255,190,60,0.2)" />
        <Shake trigger={1} strength={10}>
          <Slam text={t('ph.finalRound')} size={44} color={colors.white} />
        </Shake>
        <PopIn delay={1300} from={4}>
          <Pulse scale={1.08} duration={300}>
            <View style={styles.doubleWrap}>
              <Text style={styles.double}>2×</Text>
              <Text style={styles.doubleLabel}>{party ? t('ph.pointsSips') : t('ph.pointsCaps')}</Text>
            </View>
          </Pulse>
        </PopIn>
        <SlideIn from="bottom" delay={2100}>
          <Text style={styles.finalSub}>{t('ph.finalSub')}</Text>
        </SlideIn>
        {leader && leader.totals.points > 0 && (
          <SlideIn from="bottom" delay={2500}>
            <View style={styles.leaderPill}>
              <AnimalAvatar avatar={leader.player.avatar} size={30} mood="happy" />
              <Text style={styles.leaderText}>
                👑 {t(gap === 1 ? 'ph.leadsBy1' : 'ph.leadsBy', { name: leader.player.name, n: gap })}
              </Text>
            </View>
          </SlideIn>
        )}
      </View>
      <SlideIn from="bottom" delay={3000}>
        <FaceOff state={state} size={84} moodFor={() => 'neutral'} />
      </SlideIn>
      <StandInNote state={state} />
      {mine && (
        <PopIn delay={3600}>
          <Pulse scale={1.1} duration={400}>
            <Text style={styles.youreUp}>{t('ph.youreUp')}</Text>
          </Pulse>
        </PopIn>
      )}
    </View>
  );
}

/** How far the players sit above their final spot while the wheel spins: centred in the
 * empty slot the category box will fill (slot 150 + gap 16 + half the players row). */
const SPIN_LIFT = 141;
const SPIN_SCALE = 1.35;
/** Drawn at their biggest size while the wheel spins, then redrawn at the small one. */
const SPIN_FACE = Math.round(76 * SPIN_SCALE);
const DROP_MS = 480;

/** The two players under the wheel. `k` is 1 for the small resting size. */
function SpinPair({ state, k, mood, still }: { state: GameState; k: number; mood: 'happy' | 'neutral'; still?: boolean }) {
  const [a, b] = state.round!.challengers;
  const vs = <VsBox size={Math.round(60 * k)} />;
  const badge = (id: string, color: string) => <PlayerBadge player={playerById(state, id)} size={Math.round(76 * k)} nameSize={15 * k} color={color} bob mood={mood} />;
  return (
    <Row style={{ justifyContent: 'center', gap: 4 }}>
      {still ? badge(a, A_COLOR) : <SlideIn from="left" delay={250}>{badge(a, A_COLOR)}</SlideIn>}
      {still ? vs : <PopIn delay={450} from={0}>{vs}</PopIn>}
      {still ? badge(b, B_COLOR) : <SlideIn from="right" delay={250}>{badge(b, B_COLOR)}</SlideIn>}
    </Row>
  );
}

export function Spin({ state }: { state: GameState }) {
  const r = state.round!;
  const h = host(state);
  // While the wheel spins the two players are big and central with calm faces; when the
  // category pops up they glide down to make room for it and light up.
  const [revealed, setRevealed] = useState(false);
  // Down and small: from here they're drawn at exactly that size. Leaving them shrunk made
  // iOS draw the faces and the VS box jagged for as long as the screen was up.
  const [settled, setSettled] = useState(false);
  const drop = useSharedValue(0);
  const playersStyle = useAnimatedStyle(() => {
    const k = 1 - (1 - 1 / SPIN_SCALE) * drop.value;
    return { transform: [{ translateY: -SPIN_LIFT * (1 - drop.value) }, { scaleX: k }, { scaleY: k }] };
  });
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const onReveal = () => {
    setRevealed(true);
    drop.value = withTiming(1, { duration: DROP_MS, easing: Easing.out(Easing.cubic) });
    timer.current = setTimeout(() => setSettled(true), DROP_MS + 40);
  };
  const mood = revealed ? 'happy' : 'neutral';
  return (
    <View style={styles.stage}>
      <RoundHeader state={state} />
      <SlideIn from="top" distance={30}>
        <Text style={styles.spinTitle}>{t('ph.spinning')}</Text>
      </SlideIn>
      <Wheel
        slices={wheelSlices(state.settings.categories)}
        landOn={r.slice}
        randomResult={r.category}
        difficulty={r.question.difficulty}
        lockedSlice={state.settings.mode === 'classic' && !h?.premium}
        durationMs={DURATIONS.spin}
        onReveal={onReveal}
      />
      {/* Who's facing off, so everyone knows whose challenge the wheel is picking. */}
      <View style={{ zIndex: 1, marginVertical: -17, height: SPIN_FACE + 24, justifyContent: 'center' }}>
        {settled ? (
          <SpinPair key="small" state={state} k={1} mood={mood} still />
        ) : (
          <Animated.View key="big" style={playersStyle}>
            <SpinPair state={state} k={SPIN_SCALE} mood={mood} />
          </Animated.View>
        )}
      </View>
    </View>
  );
}

/** Big tappable card for one challenger during betting. */
function PickCard({ state, id, side, onPick, chosen, disabled }: { state: GameState; id: string; side: 'A' | 'B'; onPick: () => void; chosen?: boolean; disabled?: boolean }) {
  const p = playerById(state, id);
  const press = useSharedValue(0);
  const face = useAnimatedStyle(() => ({ transform: [{ translateY: press.value * 6 }] }));
  const color = side === 'A' ? A_COLOR : B_COLOR;
  const lip = side === 'A' ? A_LIP : B_LIP;
  const { scaleStyle, ringStyle, handlers } = useLift(!disabled);
  return (
    <Pressable
      style={{ flex: 1 }}
      disabled={disabled}
      onHoverIn={handlers.onHoverIn}
      onHoverOut={handlers.onHoverOut}
      onPressIn={() => {
        handlers.onPressIn();
        press.value = withTiming(1, { duration: 60 });
      }}
      onPressOut={() => {
        handlers.onPressOut();
        press.value = bounce(0);
      }}
      onPress={onPick}
      accessibilityRole="button"
      accessibilityLabel={t('ph.callA11y', { name: p?.name ?? '' })}
    >
      <Animated.View style={scaleStyle}>
      <LiftRing style={ringStyle} radius={26} />
      <View style={[styles.pickLip, { backgroundColor: lip }]}>
        <Animated.View style={[styles.pickFace, { backgroundColor: color }, face]}>
          <Bob amount={4} duration={600} delay={side === 'A' ? 0 : 300}>
            {p && (
              <Sway deg={4}>
                <AnimalAvatar avatar={p.avatar} size={100} mood="neutral" />
              </Sway>
            )}
          </Bob>
          <Text style={styles.pickName} numberOfLines={1}>
            {p?.name}
          </Text>
          {chosen && (
            <View style={StyleSheet.absoluteFill}>
              <PopIn from={2.2} style={styles.stampWrap}>
                <Text style={styles.stamp}>{t('ph.calledItStamp')}</Text>
              </PopIn>
            </View>
          )}
        </Animated.View>
      </View>
      </Animated.View>
    </Pressable>
  );
}

function BettingRing({ state, danger }: { state: GameState; danger: boolean }) {
  return <CountdownRing endsAt={state.phaseEndsAt} total={bettingMs(state)} danger={danger} size={danger ? 130 : 116} />;
}

export function Betting({ state }: { state: GameState }) {
  const { myId, dispatch } = useRoom();
  const r = state.round!;
  const secs = useSecondsLeft(state.phaseEndsAt);
  const pressure = secs * 1000 <= DURATIONS.bettingPressure;
  const canBet = r.bettors.includes(myId);
  const myBet = r.bets[myId];
  const lastSec = useRef(secs);

  useEffect(() => {
    if (pressure && canBet && !myBet && secs !== lastSec.current) {
      Haptics.impactAsync(secs <= 3 ? Haptics.ImpactFeedbackStyle.Heavy : Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    lastSec.current = secs;
  }, [secs, pressure, canBet, myBet]);

  // A very quiet clock, a touch firmer in the last ten seconds.
  useEffect(() => {
    if (secs > 0) playClock(secs, pressure ? (secs <= 3 ? 1.9 : 1.45) : 0.8);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secs]);

  const voted = r.bettors.filter((id) => id in r.bets);
  const bet = (pick: Pick) => {
    tap('heavy');
    dispatch({ type: 'bet', playerId: myId, pick, now: Date.now() });
  };
  const [a, b] = r.challengers;
  const isChallenger = r.challengers.includes(myId);
  const waitingOnMe = canBet && !myBet;

  return (
    <View style={styles.stage}>
      <DangerVignette active={pressure && waitingOnMe} />
      <RoundHeader state={state} />
      <CategoryLine state={state} />
      <View style={{ alignItems: 'center' }}>
        <Shake trigger={pressure ? secs : 0} strength={pressure ? 6 : 0}>
          <BettingRing state={state} danger={pressure} />
        </Shake>
      </View>
      <Text style={styles.dogHint}>{t('ph.dogHint')}</Text>

      {canBet ? (
        <>
          <SlideIn from="bottom" distance={20}>
            <Text style={styles.callIt}>{myBet ? (myBet === 'NONE' ? t('ph.sittingOut') : t('ph.calledIt')) : t('ph.whoWins')}</Text>
            {myBet ? <Text style={styles.changeHint}>{t('ph.changeHint')}</Text> : null}
          </SlideIn>
          <Row style={{ gap: 12, alignItems: 'stretch' }}>
            <SlideIn from="left" distance={160} style={{ flex: 1 }}>
              <PickCard state={state} id={a} side="A" onPick={() => bet('A')} chosen={myBet === 'A'} disabled={myBet === 'A'} />
            </SlideIn>
            <SlideIn from="right" distance={160} style={{ flex: 1 }}>
              <PickCard state={state} id={b} side="B" onPick={() => bet('B')} chosen={myBet === 'B'} disabled={myBet === 'B'} />
            </SlideIn>
          </Row>
          {!myBet && (
            <SlideIn from="bottom" delay={250}>
              <Button small variant="ghost" label={state.settings.mode === 'party' ? t('ph.noVoteSip') : t('ph.noVote')} onPress={() => bet('NONE')} />
            </SlideIn>
          )}
        </>
      ) : (
        <>
          <FaceOff state={state} size={92} moodFor={() => 'neutral'} />
          <Pulse scale={1.05} duration={700}>
            <Text style={styles.callIt}>{isChallenger ? t('ph.bettingOnYou') : t('ph.betsComing')}</Text>
          </Pulse>
        </>
      )}

      <View style={{ alignItems: 'center', gap: 6 }}>
        <Text style={styles.votedLabel}>
          {t('ph.votedCount', { n: voted.length, total: r.bettors.length })}
        </Text>
        <Row style={{ flexWrap: 'wrap', justifyContent: 'center', gap: 2 }}>
          {voted.map((id) => {
            const p = playerById(state, id);
            return p ? (
              <PopIn key={id} from={0}>
                <View style={{ alignItems: 'center', width: 56 }}>
                  <Sway>
                    <AnimalAvatar avatar={p.avatar} size={34} mood="neutral" />
                  </Sway>
                  <Text style={styles.backerName} numberOfLines={1}>
                    {p.name}
                  </Text>
                </View>
              </PopIn>
            ) : null;
          })}
        </Row>
      </View>
    </View>
  );
}

function PercentLabel({ pct, color, delay = 0 }: { pct: number; color: string; delay?: number }) {
  const [target, setTarget] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setTarget(pct), delay);
    return () => clearTimeout(t);
  }, [pct, delay]);
  const shown = useCountUp(target, 900);
  return <Text style={[styles.pct, { color }]}>{shown}%</Text>;
}

/** Pulsing gold ring + buzz that calls attention to the Underdog's percentage. */
function UnderdogCallout({ delay }: { delay: number }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      setOn(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
    }, delay);
    return () => clearTimeout(t);
  }, [delay]);
  if (!on) return null;
  return (
    <View pointerEvents="none" style={styles.calloutWrap}>
      <Pulse scale={1.18} duration={330}>
        <View style={styles.calloutRing} />
      </Pulse>
    </View>
  );
}

/** Timing of the bets-reveal sequence: 1) votes drop in 2) percentages count up 3) the <33% callout 4) UNDERDOG takeover. */
export function revealTimeline(state: GameState) {
  const r = state.round!;
  const count = (pick: 'A' | 'B') => r.bettors.filter((id) => r.bets[id] === pick).length;
  const VOTES_AT = 300;
  const VOTE_STEP = 120;
  const PCT_AT = VOTES_AT + Math.max(count('A'), count('B')) * VOTE_STEP + 400;
  const CALLOUT_AT = PCT_AT + 1100;
  const ALERT_AT = CALLOUT_AT + 1300;
  return { VOTES_AT, VOTE_STEP, PCT_AT, CALLOUT_AT, ALERT_AT };
}

/**
 * The full-screen UNDERDOG takeover. Rendered by the room screen as an overlay above
 * everything (so it covers the whole phone screen, not just the scrolling content).
 */
export function UnderdogOverlay({ state }: { state: GameState }) {
  const r = state.round;
  const dog = currentUnderdog(state);
  if (!r || state.phase !== 'betsReveal' || !dog) return null;
  const dogPlayer = playerById(state, r.challengers[dog === 'A' ? 0 : 1]);
  if (!dogPlayer) return null;
  const backers = r.bettors.filter((id) => r.bets[id] === dog).map((id) => playerById(state, id)!).filter(Boolean);
  const total = r.bettors.filter((id) => r.bets[id] === 'A' || r.bets[id] === 'B').length;
  // Final round + Underdog: both multipliers apply (2× · 3× = 6×), with its own story.
  if (isFinalRound(state)) {
    return <FinalUnderdogAlert underdog={dogPlayer} mode={state.settings.mode} delay={revealTimeline(state).ALERT_AT} />;
  }
  return (
    <UnderdogAlert
      underdog={dogPlayer}
      share={backers.length / Math.max(1, total)}
      backers={backers}
      mode={state.settings.mode}
      delay={revealTimeline(state).ALERT_AT}
    />
  );
}

export function BetsReveal({ state }: { state: GameState }) {
  const r = state.round!;
  const side = (pick: 'A' | 'B') => r.bettors.filter((id) => r.bets[id] === pick).map((id) => playerById(state, id)!).filter(Boolean);
  const none = r.bettors.filter((id) => !r.bets[id] || r.bets[id] === 'NONE').map((id) => playerById(state, id)!).filter(Boolean);
  const total = side('A').length + side('B').length;
  const pct = (n: number) => (total === 0 ? 0 : Math.round((n / total) * 100));
  const dog = currentUnderdog(state);
  const { VOTES_AT, VOTE_STEP, PCT_AT, CALLOUT_AT } = revealTimeline(state);
  // A soft pop as each vote drops in, then a short roll while the percentages count up.
  const votes = Math.max(side('A').length, side('B').length);
  useEffect(() => {
    const timers = Array.from({ length: votes }, (_, i) => setTimeout(() => playPop(0.5), VOTES_AT + i * VOTE_STEP + 60));
    timers.push(setTimeout(() => playSfx('drumroll'), PCT_AT - 200));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [r.number]);

  return (
    <View style={styles.stage}>
      <RoundHeader state={state} />
      <Slam text={t('ph.roomSpoken')} size={34} />
      {/* Room for tall hats, which stick out above the avatar. */}
      <Row style={{ alignItems: 'flex-start', gap: 10, marginTop: 18 }}>
        {(['A', 'B'] as const).map((p, i) => {
          const color = p === 'A' ? A_COLOR : B_COLOR;
          const backers = side(p);
          return (
            <View key={p} style={{ flex: 1, alignItems: 'center', gap: 8 }}>
              <SlideIn from={p === 'A' ? 'left' : 'right'} distance={120}>
                <PlayerBadge player={playerById(state, r.challengers[i])} size={92} color={color} bob mood={dog === p ? 'sad' : 'neutral'} />
              </SlideIn>
              <PopIn delay={PCT_AT} from={0.3}>
                <View style={{ alignItems: 'center' }}>
                  {dog === p && <UnderdogCallout delay={CALLOUT_AT - PCT_AT} />}
                  <PercentLabel pct={pct(backers.length)} color={color} delay={PCT_AT} />
                </View>
              </PopIn>
              <GrowBar pct={pct(backers.length)} color={color} delay={PCT_AT} />
              {dog === p && (
                <PopIn delay={CALLOUT_AT + 200} from={2}>
                  <Text style={styles.under33} numberOfLines={1}>{t('ph.under33')}</Text>
                </PopIn>
              )}
              <View style={styles.stack}>
                {backers.length === 0 && (
                  <PopIn delay={PCT_AT}>
                    <Text style={styles.noBackers}>{t('ph.nobody')}</Text>
                  </PopIn>
                )}
                {backers.map((pl, j) => (
                  <SlideIn key={pl.id} from="top" distance={50} delay={VOTES_AT + j * VOTE_STEP}>
                    <Sway>
                      <AnimalAvatar avatar={pl.avatar} size={40} mood="neutral" />
                    </Sway>
                    <Text style={styles.backerName} numberOfLines={1}>
                      {pl.name}
                    </Text>
                  </SlideIn>
                ))}
              </View>
            </View>
          );
        })}
      </Row>
      {none.length > 0 && (
        <SlideIn from="bottom" delay={800}>
          <Dim style={{ textAlign: 'center' }}>{t('ph.noVoteList', { names: none.map((p) => p.name).join(', ') })}</Dim>
        </SlideIn>
      )}
    </View>
  );
}

/** The white question card flips in like a game-show card. */
function QuestionCard({ text, hint }: { text: string; hint?: string }) {
  const flip = useSharedValue(90);
  useEffect(() => {
    flip.value = bounce(0);
  }, [flip]);
  const st = useAnimatedStyle(() => ({ transform: [{ perspective: 800 }, { rotateX: `${flip.value}deg` }] }));
  return (
    <Animated.View style={[styles.qCard, st]}>
      <Text style={styles.question}>{text}</Text>
      {hint ? <Text style={styles.qHint}>{hint}</Text> : null}
    </Animated.View>
  );
}

function AnswerReveal({ answer }: { answer: string }) {
  const flip = useSharedValue(-90);
  useEffect(() => {
    flip.value = bounce(0);
    tap('heavy');
    playSfx('reveal');
  }, [flip]);
  const st = useAnimatedStyle(() => ({ transform: [{ perspective: 800 }, { rotateY: `${flip.value}deg` }] }));
  return (
    <Animated.View style={[styles.answerCard, st]}>
      <Text style={styles.answerLabel}>{t('ph.answer')}</Text>
      <Text style={styles.answer}>{answer}</Text>
    </Animated.View>
  );
}

/** How to win this round, shown to everyone before the question. */
export function howToWin(state: GameState, actingName: string): { icon: string; text: string } {
  const r = state.round!;
  const q = r.question;
  const subject = playerById(state, r.subjectId);
  switch (q.type) {
    case 'SPOKEN_CLOSEST':
      return { icon: '🔢', text: t('ph.rule.closest') };
    case 'SPOKEN_EXACT':
      return q.difficulty === 'H'
        ? { icon: '⏱️', text: t('ph.rule.exactHard') }
        : { icon: '🗣️', text: t('ph.rule.exact') };
    case 'TURN_BASED':
      return { icon: '🔁', text: t('ph.rule.turns') };
    case 'SUBJECT_JUDGED':
      return { icon: '🤫', text: t(q.closest ? 'ph.rule.subjectClosest' : 'ph.rule.subjectBest', { name: subject?.name ?? t('ph.they') }) };
    default:
      return { icon: '🎙️', text: t('ph.rule.host', { name: actingName }) };
  }
}

/** Puts the subject's name into a Know Your Friends prompt. With no name (never expected),
 * it still reads as English: "What is your friend’s middle name?". */
export function fillSubject(prompt: string, name: string | undefined): string {
  return prompt.replace(/\{S\}/g, () => name ?? t('game.yourFriend'));
}

const isChallengeType = (state: GameState) => state.round!.question.type === 'HOST_JUDGED';

/** Which instructions belong to this round. Changes after a swap only if the new one plays differently. */
export function introKeyOf(state: GameState): string {
  return state.phase === 'challenge' && state.round ? `${state.round.number}|${howToWin(state, '').text}` : '';
}

/**
 * The round's instructions, big, over the whole screen of every phone (drawn by the room
 * screen). The host's version also reminds them to read everything out loud.
 */
export function ChallengeIntro({ state, target, onShrink }: { state: GameState; target: React.RefObject<ViewRef | null>; onShrink: () => void }) {
  const { myId } = useRoom();
  const r = state.round!;
  const acting = actingHostId(state);
  const rule = howToWin(state, playerById(state, acting)?.name ?? t('ph.theHost'));
  const type = r.question.type;
  const note =
    acting === myId
      ? `💡 ${r.challengers.includes(myId) ? t('ph.tipPlaying') + ' ' : ''}${t(isChallengeType(state) ? 'ph.tipReadChallenge' : 'ph.tipReadQuestion')}${type === 'TURN_BASED' || type === 'HOST_JUDGED' ? '' : t('ph.tipSecret')}`
      : undefined;
  return <RuleIntro icon={rule.icon} text={rule.text} label={t('ph.howToWin')} note={note} target={target} onShrink={onShrink} />;
}

/** `intro`: the big instructions are up, so everything below the header waits (laid out, unseen). */
export function Challenge({ state, intro, ruleRef }: { state: GameState; intro: boolean; ruleRef: React.RefObject<ViewRef | null> }) {
  const { myId, dispatch } = useRoom();
  const r = state.round!;
  const { lang } = useI18n();
  // Each phone shows the question in its own language (custom questions stay as written).
  const q = localizeQuestion(r.question, lang);
  const [revealed, setRevealed] = useState(false);
  const [subjectDraft, setSubjectDraft] = useState('');
  const [stallStart, setStallStart] = useState<number>();
  const stallLeft = useTimeLeft(stallStart !== undefined ? stallStart + 5000 : undefined);
  useEffect(() => {
    setRevealed(false);
  }, [q.id]);
  const subject = playerById(state, r.subjectId);
  const acting = actingHostId(state);
  const actingName = playerById(state, acting)?.name ?? t('ph.theHost');
  // Only the host running this round (or the stand-in) sees the answer and judges.
  const canJudge = acting === myId;
  const isChallenger = r.challengers.includes(myId);
  const isSubject = r.subjectId === myId;
  const prompt = fillSubject(q.prompt, subject?.name);
  const answer = q.type === 'SUBJECT_JUDGED' ? r.subjectAnswer : q.answer;
  const dog = currentUnderdog(state);
  const rule = howToWin(state, actingName);
  const challengeType = isChallengeType(state);
  const regenOk = canRegen(state);
  const freeLeft = Math.max(0, FREE_REGENS - (state.regens ?? 0));
  const hostPremium = !!host(state)?.premium;

  const judge = (outcome: Outcome) => {
    tap('heavy');
    dispatch({ type: 'judge', by: myId, outcome, now: Date.now() });
  };
  const [a, b] = r.challengers;
  // Tall hats get their own room, so they never cover the category line above.
  const hatRoom = Math.max(0, ...[a, b].map((id) => hatRise(playerById(state, id)?.avatar ?? { animal: 'dog' }))) * (isChallenger ? 72 : 64);
  return (
    <View style={{ flexGrow: 1 }}>
    <View style={{ gap: 14 }}>
      <RoundHeader state={state} />
      <CategoryLine state={state} />
    </View>
    {/* Hidden (but laid out, so the big card knows where to land) while the instructions are up. */}
    <View key={intro ? 'intro' : 'play'} style={{ gap: 14, marginTop: 14, opacity: intro ? 0 : 1 }} pointerEvents={intro ? 'none' : 'auto'} accessibilityElementsHidden={intro} importantForAccessibility={intro ? 'no-hide-descendants' : 'auto'}>
      <Row style={{ justifyContent: 'center', gap: 6, marginTop: hatRoom }}>
        <SlideIn from="left" style={{ alignItems: 'center', gap: 4 }}>
          <PlayerBadge player={playerById(state, a)} size={isChallenger ? 72 : 64} color={A_COLOR} bob mood={dog === 'A' ? 'defiant' : 'neutral'} />
          {dog === 'A' && <UnderdogTag mode={state.settings.mode} final={isFinalRound(state)} />}
        </SlideIn>
        <VsBadge delay={150} />
        <SlideIn from="right" style={{ alignItems: 'center', gap: 4 }}>
          <PlayerBadge player={playerById(state, b)} size={isChallenger ? 72 : 64} color={B_COLOR} bob mood={dog === 'B' ? 'defiant' : 'neutral'} />
          {dog === 'B' && <UnderdogTag mode={state.settings.mode} final={isFinalRound(state)} />}
        </SlideIn>
      </Row>
      <View ref={ruleRef} collapsable={false}>
      <FadeIn delay={260} duration={200}>
        <View style={[styles.rule, isChallenger && styles.ruleBig]}>
          <Text style={styles.ruleLabel}>{t('ph.howToWin')}</Text>
          <Text style={[styles.ruleText, isChallenger && styles.ruleTextBig]}>
            {rule.icon} {rule.text}
          </Text>
        </View>
      </FadeIn>
      </View>

      {isChallenger && !canJudge ? (
        // Challengers don't get to read ahead: they hear it from the host. (A host who is
        // also a challenger with nobody to stand in still has to see it to read it out.)
        <PopIn delay={300}>
          <View style={styles.listenCard}>
            <Pulse scale={1.08} duration={700}>
              <Text style={styles.listenEmoji}>👂</Text>
            </Pulse>
            <Pulse scale={1.06} duration={700}>
              <Text style={styles.listenText}>{t('ph.earsOpen')}</Text>
            </Pulse>
            <Text style={styles.listenSub}>
              {t(challengeType ? 'ph.aboutToReadChallenge' : 'ph.aboutToReadQuestion', { name: actingName })}
            </Text>
          </View>
        </PopIn>
      ) : (
        <QuestionCard text={prompt} />
      )}

      {isSubject && (
        <SlideIn from="bottom" delay={300}>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>{t('ph.aboutYou')}</Text>
            {r.subjectAnswer ? (
              <Text style={styles.panelBody}>{t('ph.yourSecret', { answer: r.subjectAnswer })}</Text>
            ) : (
              <>
                <Text style={styles.panelBody}>{t('ph.typeSecret')}</Text>
                <TextInput value={subjectDraft} onChangeText={setSubjectDraft} placeholder={t('ph.realAnswer')} placeholderTextColor="#8A84A6" style={styles.input} />
                <Button
                  icon="lock"
                  label={t('ph.lockIn')}
                  disabled={!subjectDraft.trim()}
                  onPress={() => dispatch({ type: 'subjectAnswer', playerId: myId, answer: subjectDraft.trim() })}
                />
              </>
            )}
          </View>
        </SlideIn>
      )}

      {/* Once the host reveals the answer, everyone except the two challengers sees it. */}
      {r.answerShownToAll && answer && !canJudge && !isChallenger && <AnswerReveal answer={answer} />}

      {canJudge ? (
        <SlideIn from="bottom" delay={350}>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>{t('ph.youJudge')}</Text>
            {(answer !== undefined || q.answer) &&
              (revealed ? (
                <AnswerReveal answer={answer ?? '—'} />
              ) : (
                <Pulse scale={1.03} duration={800}>
                  <Button
                    variant="secondary"
                    icon="eye"
                    label={t('ph.reveal')}
                    subtitle={t('ph.revealSub')}
                    disabled={q.type === 'SUBJECT_JUDGED' && !r.subjectAnswer}
                    onPress={() => {
                      setRevealed(true);
                      dispatch({ type: 'showAnswerToAll' });
                    }}
                  />
                </Pulse>
              ))}
            {q.type === 'SUBJECT_JUDGED' && !r.subjectAnswer && <Dim>{t('ph.waitingSubject', { name: subject?.name ?? '' })}</Dim>}
            {q.type === 'TURN_BASED' && (
              <Button
                small
                variant="ghost"
                icon="timer"
                label={stallStart !== undefined && stallLeft > 0 ? `${Math.ceil(stallLeft / 1000)}…` : t('ph.stallTimer')}
                onPress={() => setStallStart(Date.now())}
              />
            )}
            <Text style={styles.whoWon}>{t('ph.whoWon')}</Text>
            <Row>
              <Button style={{ flex: 1 }} variant="a" label={playerById(state, a)?.name ?? 'A'} onPress={() => judge('A')} />
              <Button style={{ flex: 1 }} variant="b" label={playerById(state, b)?.name ?? 'B'} onPress={() => judge('B')} />
            </Row>
            <Button small variant="ghost" icon="handshake" label={t('ph.draw')} onPress={() => judge('DRAW')} />
          </View>
        </SlideIn>
      ) : (
        <Pulse scale={1.04} duration={800}>
          <Text style={styles.waitText}>{t('ph.judging', { name: actingName })}</Text>
        </Pulse>
      )}

      {canJudge && (
        <Row style={{ justifyContent: 'center', flexWrap: 'wrap', gap: 8 }}>
          {regenOk ? (
            <Button
              small
              variant="ghost"
              icon="refresh"
              label={hostPremium ? t('ph.newQ') : t('ph.newQLeft', { n: freeLeft })}
              onPress={() => {
                tap('light');
                dispatch({ type: 'regenQuestion', now: Date.now() });
              }}
            />
          ) : (
            <>
              {/* Free swap used: as many more as they like, each paid for by a short ad on
                  every free player's phone, or Premium for unlimited swaps with no ads. */}
              <Button
                small
                variant="ghost"
                icon="refresh"
                label={t('ph.newQAd')}
                onPress={() => {
                  tap('light');
                  dispatch({ type: 'regenQuestion', now: Date.now(), viaAd: true });
                }}
              />
              {SELLING && (
                <Button
                  small
                  variant="ghost"
                  icon="crown"
                  label={t('ph.noAdsPremium')}
                  onPress={() => {
                    tap('light');
                    openPremium('regen');
                  }}
                />
              )}
            </>
          )}
          {q.custom && (
            <Button
              small
              variant="ghost"
              icon="flag"
              label={t('ph.removeQ')}
              onPress={() => {
                tap('medium');
                dispatch({ type: 'removeCustom', id: q.id, by: myId, now: Date.now() });
              }}
            />
          )}
          <Button small variant="ghost" label={t('ph.skipRound')} onPress={() => dispatch({ type: 'skipRound', now: Date.now() })} />
          <Button small variant="ghost" label={t('ph.swap', { name: playerById(state, a)?.name ?? '' })} onPress={() => dispatch({ type: 'swapChallenger', out: a, now: Date.now() })} />
          <Button small variant="ghost" label={t('ph.swap', { name: playerById(state, b)?.name ?? '' })} onPress={() => dispatch({ type: 'swapChallenger', out: b, now: Date.now() })} />
        </Row>
      )}
    </View>
    </View>
  );
}

/** "+1" that pops in beside a supporter, then floats gently. */
function PlusPoints({ points, delay }: { points: number; delay: number }) {
  useEffect(() => {
    const t = setTimeout(() => {
      tap('light');
      playPop(0.5);
    }, delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <PopIn delay={delay} from={2.4}>
      <Bob amount={3} duration={500} delay={delay}>
        <View style={[styles.plus, points >= 3 && styles.plusBig]}>
          <Text style={styles.plusText}>+{points}</Text>
        </View>
      </Bob>
    </PopIn>
  );
}

/** Per-player result kind, used to tint the whole screen. */
export function myResultTint(state: GameState, myId: string): 'green' | 'red' | undefined {
  const s = state.round?.score?.perPlayer[myId];
  if (!s) return undefined;
  if (s.points > 0) return 'green';
  if (s.result === 'draw') return undefined;
  // Wrong call, losing challenger or No Vote: red in both modes.
  return 'red';
}

const TALLY_MS = 800;

/** "12 pts +3": starts at the old score, then this round's points are counted on. */
function TallyPoints({ total, gained, at, color, plusColor }: { total: number; gained: number; at: number; color?: string; plusColor: string }) {
  const [counting, setCounting] = useState(false);
  useEffect(() => {
    if (!gained) return;
    const timer = setTimeout(() => setCounting(true), at);
    return () => clearTimeout(timer);
  }, [gained, at]);
  const shown = useCountUp(counting || !gained ? total : total - gained, TALLY_MS);
  return (
    <Text style={[styles.rowVal, color ? { color } : null]}>
      {t('ph.pts', { n: shown })}
      {gained ? <Text style={{ color: plusColor }}>  +{gained}</Text> : null}
    </Text>
  );
}

function Standings({ state, delay = 500 }: { state: GameState; delay?: number }) {
  const rows = rankings(state).slice(0, 4);
  const max = Math.max(1, ...rows.map((r) => r.totals.points));
  const lastRound = state.round?.score?.perPlayer ?? {};
  // Once every row is in, the new points are added to everyone at the same time, with one tally.
  const tallyAt = delay + rows.length * 260 + 200;
  const someoneScored = rows.some((r) => (lastRound[r.player.id]?.points ?? 0) > 0);
  useEffect(() => {
    if (!someoneScored) return;
    const timer = setTimeout(() => playSfx('tally'), tallyAt);
    return () => clearTimeout(timer);
  }, [someoneScored, tallyAt]);
  return (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>{t('ph.standings')}</Text>
      {rows.map((r, i) => {
        // The leader's whole row turns gold: the spot everyone wants.
        const lead = r.rank === 1 && r.totals.points > 0;
        const ink = lead ? colors.ink : undefined;
        return (
        <FadeIn key={r.player.id} delay={delay + i * 260}>
          <Row style={[styles.standRow, lead && styles.standRowLead]}>
            <Text style={[styles.rankNum, ink ? { color: ink } : null]}>{r.rank}</Text>
            <AnimalAvatar avatar={r.player.avatar} size={26} mood={i === 0 ? 'happy' : undefined} />
            <View style={{ flex: 1, gap: 3 }}>
              <Row style={{ justifyContent: 'space-between' }}>
                <Row style={{ flex: 1, gap: 6 }}>
                  <Text style={[styles.rowName, { flexShrink: 1 }, ink ? { color: ink } : null]} numberOfLines={1}>
                    {lead ? '👑 ' : ''}
                    {r.player.name}
                  </Text>
                  <StreakFlame n={r.totals.streak ?? 0} />
                </Row>
                <TallyPoints total={r.totals.points} gained={lastRound[r.player.id]?.points ?? 0} at={tallyAt} color={ink} plusColor={lead ? '#0E6B3E' : colors.green} />
              </Row>
              <GrowBar
                pct={(r.totals.points / max) * 100}
                color={lead ? colors.ink : colors.violet}
                track={lead ? 'rgba(23,5,48,0.18)' : undefined}
                height={8}
                delay={tallyAt}
              />
            </View>
          </Row>
        </FadeIn>
        );
      })}
    </View>
  );
}

export function Result({ state }: { state: GameState }) {
  const { myId, isHost, dispatch } = useRoom();
  const r = state.round!;
  const score = r.score!;
  const mine = score.perPlayer[myId];
  const party = state.settings.mode === 'party';
  const winnerId = r.outcome === 'A' ? r.challengers[0] : r.outcome === 'B' ? r.challengers[1] : undefined;
  const me = playerById(state, myId);
  const left = useSecondsLeft(state.phaseEndsAt);

  useEffect(() => {
    // After the Underdog's own celebration, this screen comes in quietly.
    if (r.outcome !== 'DRAW' && score.multiplier <= 1) playSfx('fanfare');
    const timer = setTimeout(() => {
      if (!mine || mine.result === 'draw') return;
      playSfx(mine.points > 0 ? 'coin' : 'lose');
    }, 1100);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [r.number]);

  useEffect(() => {
    if (!mine) return;
    Haptics.notificationAsync(mine.points > 0 ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error).catch(() => {});
  }, [mine]);

  let headline = '';
  let sub = '';
  let kind: 'win' | 'drink' | 'loss' | 'neutral' = 'neutral';
  if (!mine) {
    headline = r.outcome === 'DRAW' ? t('ph.itsDraw') : t('ph.wins', { name: playerById(state, winnerId)?.name ?? '' });
  } else if (mine.points > 0) {
    kind = 'win';
    headline = `+${mine.points}`;
    sub =
      score.multiplier > 1
        ? mine.result === 'challengerWin'
          ? t('ph.wonAsDog', { x: score.multiplier })
          : mine.result === 'betWin'
            ? t('ph.dogBonus', { x: score.multiplier })
            : ''
        : '';
  } else if (party && (mine.sips > 0 || mine.shot)) {
    kind = 'drink';
    headline = mine.shot ? t('ph.shotHead') : t('ph.drinkHead', { n: mine.sips });
    sub =
      mine.result === 'noVote'
        ? t('ph.noVoteTax')
        : mine.result === 'draw'
          ? t('ph.drawsDrink')
          : mine.result === 'betLoss' && score.multiplier > 1
            ? t('ph.dogSips', { x: score.multiplier })
            : t('ph.bottomsUp');
  } else {
    kind = 'loss';
    headline = mine.result === 'noVote' ? t('ph.noVoteCaps') : mine.result === 'draw' ? t('ph.drawCaps') : t('ph.missed');
    sub = mine.result === 'draw' ? t('ph.nobodyScores') : t('ph.betterLuck');
    if (mine.result === 'draw') kind = 'neutral';
  }

  const winner = playerById(state, winnerId);
  const supporters = winnerId
    ? r.bettors.filter((id) => score.perPlayer[id]?.result === 'betWin').map((id) => playerById(state, id)!).filter(Boolean)
    : [];
  // Timeline: winner → supporters one by one → their +points → your result → the rest.
  const SUP_START = 1900;
  const SUP_STEP = 260;
  const plusAt = SUP_START + supporters.length * SUP_STEP + 250;
  const youAt = plusAt + supporters.length * 160 + 400;

  return (
    <View style={{ gap: 14 }}>
      {winner && <Confetti count={70} />}
      {kind === 'drink' && <EmojiRain emoji={mine?.shot ? '🥃' : '🍺'} count={16} />}
      <RoundHeader state={state} />

      {/* 1. The winner, front and centre */}
      <View style={{ alignItems: 'center', justifyContent: 'center', minHeight: 180 }}>
        <Sunburst size={400} color="rgba(255,255,255,0.13)" />
        {winner ? (
          <>
            <PopIn from={0.1}>
              <Bob amount={9} duration={380}>
                <Sway deg={5}>
                  <AnimalAvatar avatar={winner.avatar} size={104} mood="happy" />
                </Sway>
              </Bob>
            </PopIn>
            <Slam text={t('ph.wins', { name: winner.name })} size={38} color={colors.gold} delay={200} />
          </>
        ) : (
          <>
            <Row style={{ justifyContent: 'center' }}>
              {r.challengers.map((id, i) => (
                <PopIn key={id} delay={i * 150}>
                  <AnimalAvatar avatar={playerById(state, id)?.avatar ?? { animal: 'dog' }} size={100} mood="nervous" />
                </PopIn>
              ))}
            </Row>
            <Slam text={'🤝 ' + t('ph.itsDraw')} size={44} delay={200} />
          </>
        )}
      </View>

      {/* Your own result FIRST (everyone sees their reward/punishment right away): unmistakably green (right) or red (wrong) */}
      {mine && (
        <PopIn delay={winner ? 900 : 500} from={0.4}>
          <Shake trigger={kind === 'win' ? 0 : 1} strength={kind === 'win' ? 0 : 10}>
            <View style={[styles.youCard, kind === 'win' ? styles.youWin : kind === 'neutral' ? styles.youNeutral : styles.youLose]}>
              {me && (
                <Wobble deg={kind === 'drink' ? 10 : 4} duration={kind === 'drink' ? 300 : 700}>
                  <AnimalAvatar avatar={me.avatar} size={112} mood={kind === 'win' ? 'happy' : kind === 'neutral' ? 'neutral' : 'sad'} />
                </Wobble>
              )}
              <View style={{ alignItems: 'center', gap: 4 }}>
                <Text style={styles.youLabel}>
                  {kind === 'win'
                    ? mine.result === 'challengerWin'
                      ? t('ph.wonFaceoff')
                      : t('ph.correctCall')
                    : mine.result === 'noVote'
                      ? '🙈 ' + t('ph.noVoteCaps')
                      : mine.result === 'draw'
                        ? '🤝 ' + t('ph.drawCaps')
                        : mine.result === 'challengerLoss'
                          ? t('ph.lostFaceoff')
                          : t('ph.wrongCall')}
                </Text>
                <Text style={styles.youBig}>
                  {kind === 'win'
                    ? t(mine.points === 1 ? 'ph.plusPoint' : 'ph.plusPoints', { n: mine.points })
                    : party && mine.shot
                      ? t('ph.takeShot')
                      : party && mine.sips > 0
                        ? t(mine.sips === 1 ? 'ph.drinkSip' : 'ph.drinkSips', { n: mine.sips })
                        : t('ph.zeroPoints')}
                </Text>
                {sub ? <Text style={styles.youSub}>{sub}</Text> : null}
                {(state.totals[myId]?.streak ?? 0) >= 3 && kind === 'win' && (
                  <Row style={{ justifyContent: 'center', gap: 4 }}>
                    <StreakFlame n={state.totals[myId].streak} size={18} />
                    <Text style={styles.youSub}>{t('ph.onFire')}</Text>
                  </Row>
                )}
              </View>
            </View>
          </Shake>
        </PopIn>
      )}

      {score.multiplier > 1 && winner && <UnderdogVictory name={winner.name} mode={state.settings.mode} final={isFinalRound(state)} />}

      {/* 2. Everyone who backed the winner, one by one, then 3. their +points */}
      {winner && (
        <SlideIn from="bottom" delay={SUP_START - 250}>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>{t('ph.calledItPanel')}</Text>
            {supporters.length === 0 ? (
              <Dim>{t('ph.nobodySaw')}</Dim>
            ) : (
              <View style={styles.supGrid}>
                {supporters.map((p, i) => (
                  <PopIn key={p.id} delay={SUP_START + i * SUP_STEP} from={0.2} style={styles.supCell}>
                    <View style={styles.supporterRow}>
                      <Sway>
                        <AnimalAvatar avatar={p.avatar} size={34} mood="happy" />
                      </Sway>
                      <Text style={styles.supporterName} numberOfLines={1}>
                        {p.id === myId ? t('ph.you') : p.name}
                      </Text>
                      <PlusPoints points={score.perPlayer[p.id].points} delay={plusAt + i * 160} />
                    </View>
                  </PopIn>
                ))}
              </View>
            )}
          </View>
        </SlideIn>
      )}

      {party && (
        <SlideIn from="bottom" delay={winner ? youAt + 300 : 600}>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>{t('ph.drinkUp')}</Text>
            <Row style={{ flexWrap: 'wrap', gap: 8 }}>
              {state.players
                .filter((p) => (score.perPlayer[p.id]?.sips ?? 0) > 0 || score.perPlayer[p.id]?.shot)
                .map((p, i) => (
                  <PopIn key={p.id} delay={600 + i * 90}>
                    <View style={styles.drinkChip}>
                      <AnimalAvatar avatar={p.avatar} size={28} mood="drink" />
                      <Text style={styles.drinkText}>
                        {p.name} {score.perPlayer[p.id].shot ? t('ph.shotSmall') : `×${score.perPlayer[p.id].sips}`}
                      </Text>
                    </View>
                  </PopIn>
                ))}
            </Row>
          </View>
        </SlideIn>
      )}

      <Standings state={state} delay={winner ? youAt + 500 : 800} />

      {isHost ? (
        <Button
          variant="green"
          icon={isFinalRound(state) ? 'trophy' : undefined}
          label={isFinalRound(state) ? t('ph.finalResults') : t('ph.nextRoundBtn', { n: left })}
          onPress={() => dispatch({ type: 'next', now: Date.now() })}
        />
      ) : (
        <Dim style={{ textAlign: 'center' }}>{t('ph.nextRoundIn', { n: left })}</Dim>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  revealCard: { position: 'absolute', top: 0, alignItems: 'center', justifyContent: 'center' },
  codePill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(20,4,40,0.55)', borderRadius: 99, paddingHorizontal: 10, paddingVertical: 3, borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)' },
  codeLabel: { color: colors.dim, fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 1 },
  codeText: { color: colors.gold, fontFamily: fonts.display, fontSize: 15, letterSpacing: 2 },
  catPill: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: 99, paddingLeft: 4, paddingRight: 12, paddingVertical: 3 },
  catPillText: { color: colors.ink, fontFamily: fonts.display, fontSize: 14 },
  stage: { gap: 16, flexGrow: 1, justifyContent: 'center' },
  subHead: { color: colors.dim, fontFamily: fonts.display, fontSize: 18, textAlign: 'center' },
  faceoff: { flexDirection: 'row', alignItems: 'center' },
  fighter: {
    alignItems: 'center',
    borderRadius: 26,
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderBottomWidth: 7,
    borderBottomColor: 'rgba(0,0,0,0.25)',
  },
  fighterName: { color: colors.white, fontFamily: fonts.display, fontSize: 22, textShadowColor: 'rgba(0,0,0,0.3)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 },
  vsWrap: { width: 0, alignItems: 'center', zIndex: 3 },
  vs: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.gold,
    borderWidth: 4,
    borderColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vsText: { color: colors.ink, fontFamily: fonts.display, fontSize: 28 },
  doubleWrap: {
    alignItems: 'center',
    backgroundColor: colors.gold,
    borderRadius: 26,
    borderWidth: 4,
    borderColor: colors.ink,
    borderBottomWidth: 9,
    paddingHorizontal: 26,
    paddingVertical: 4,
    marginTop: 10,
    transform: [{ rotate: '-4deg' }],
    shadowColor: colors.gold,
    shadowOpacity: 0.9,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 0 },
  },
  double: { color: colors.ink, fontFamily: fonts.display, fontSize: 84, lineHeight: 90 },
  doubleLabel: { color: colors.ink, fontFamily: fonts.display, fontSize: 22, marginTop: -6, letterSpacing: 1 },
  finalSub: { color: colors.white, fontFamily: fonts.display, fontSize: 18, textAlign: 'center', marginTop: 10 },
  leaderPill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(0,0,0,0.35)', borderRadius: 99, paddingHorizontal: 12, paddingVertical: 4, marginTop: 8 },
  leaderText: { color: colors.gold, fontFamily: fonts.display, fontSize: 15 },
  youreUp: { color: colors.gold, fontFamily: fonts.display, fontSize: 34, textAlign: 'center', textShadowColor: 'rgba(0,0,0,0.35)', textShadowOffset: { width: 0, height: 3 }, textShadowRadius: 8 },
  spinTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 24, textAlign: 'center' },
  callIt: { color: colors.white, fontFamily: fonts.display, fontSize: 28, textAlign: 'center' },
  pickLip: { borderRadius: 26, paddingBottom: 7 },
  pickFace: { borderRadius: 26, alignItems: 'center', paddingVertical: 16, paddingHorizontal: 6, overflow: 'hidden' },
  pickName: { color: colors.white, fontFamily: fonts.display, fontSize: 24, textShadowColor: 'rgba(0,0,0,0.3)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 },
  stampWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  stamp: {
    color: colors.white,
    backgroundColor: colors.green,
    fontFamily: fonts.display,
    fontSize: 24,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: colors.ink,
    overflow: 'hidden',
    transform: [{ rotate: '-12deg' }],
  },
  changeHint: { color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 13, textAlign: 'center', marginTop: -6 },
  dogHint: { color: colors.gold, fontFamily: fonts.bodyBold, fontSize: 14, textAlign: 'center' },
  votedLabel: { color: colors.dim, fontFamily: fonts.display, fontSize: 15, letterSpacing: 1 },
  pct: { fontSize: 44, fontFamily: fonts.display },
  calloutWrap: { position: 'absolute', top: -4, left: -26, right: -26, bottom: -18, alignItems: 'center', justifyContent: 'center' },
  calloutRing: { width: 132, height: 76, borderRadius: 38, borderWidth: 5, borderColor: colors.gold, backgroundColor: 'rgba(255,201,60,0.18)' },
  under33: { color: colors.gold, fontFamily: fonts.display, fontSize: 15, textAlign: 'center', letterSpacing: 0.3 },
  noBackers: { color: colors.dim, fontFamily: fonts.display, fontSize: 15 },
  stack: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4 },
  backerName: { color: colors.white, fontFamily: fonts.bodySemi, fontSize: 11, textAlign: 'center', maxWidth: 52 },
  rule: {
    backgroundColor: 'rgba(20,4,40,0.55)',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255,201,60,0.55)',
    paddingVertical: 11,
    paddingHorizontal: 16,
    gap: 3,
  },
  ruleLabel: { color: colors.gold, fontFamily: fonts.display, fontSize: 14, letterSpacing: 2 },
  ruleText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 18, lineHeight: 24 },
  ruleBig: { paddingVertical: 16, borderWidth: 2.5, borderColor: colors.gold },
  ruleTextBig: { fontSize: 21, lineHeight: 28 },
  listenCard: {
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 24,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.25)',
    paddingVertical: 22,
    paddingHorizontal: 18,
    alignItems: 'center',
    gap: 6,
  },
  listenEmoji: { fontSize: 54 },
  listenText: { color: colors.gold, fontFamily: fonts.display, fontSize: 34, textAlign: 'center' },
  listenSub: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 18, textAlign: 'center' },
  qCard: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 22,
    gap: 8,
    borderBottomWidth: 8,
    borderBottomColor: '#C9B8F0',
  },
  question: { color: colors.ink, fontSize: 26, fontFamily: fonts.display, lineHeight: 32, textAlign: 'center' },
  qHint: { color: '#6B5A99', fontSize: 15, fontFamily: fonts.bodySemi, textAlign: 'center' },
  answerCard: { backgroundColor: colors.green, borderRadius: 20, padding: 14, alignItems: 'center', borderBottomWidth: 6, borderBottomColor: colors.greenLip },
  answerLabel: { color: colors.ink, fontFamily: fonts.display, fontSize: 14, letterSpacing: 2, opacity: 0.7 },
  answer: { color: colors.ink, fontSize: 28, fontFamily: fonts.display, textAlign: 'center' },
  panel: { backgroundColor: 'rgba(20,4,40,0.55)', borderRadius: 24, padding: 16, gap: 10, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.15)' },
  panelTitle: { color: colors.white, fontFamily: fonts.display, fontSize: 22 },
  panelBody: { color: colors.white, fontFamily: fonts.bodySemi, fontSize: 16 },
  whoWon: { color: colors.gold, fontFamily: fonts.display, fontSize: 18, letterSpacing: 1.5, textAlign: 'center' },
  hostPill: {
    backgroundColor: 'rgba(20,4,40,0.55)',
    borderRadius: 99,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    maxWidth: 220,
  },
  hostPillMe: { backgroundColor: colors.gold, borderColor: colors.goldLip },
  hostPillText: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 12 },
  standIn: { alignSelf: 'center', backgroundColor: 'rgba(20,4,40,0.55)', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 7, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.25)' },
  standInMe: { backgroundColor: colors.gold, borderColor: colors.goldLip },
  standInText: { color: colors.white, fontFamily: fonts.bodySemi, fontSize: 14, textAlign: 'center' },
  waitText: { color: colors.white, fontFamily: fonts.display, fontSize: 20, textAlign: 'center' },
  input: { backgroundColor: colors.white, color: colors.ink, fontSize: 18, fontFamily: fonts.bodySemi, padding: 12, borderRadius: 12 },
  resultSub: { color: colors.white, fontSize: 20, fontFamily: fonts.display, textAlign: 'center' },
  supGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  supCell: { width: '48.5%' },
  supporterRow: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 14, paddingVertical: 3, paddingHorizontal: 6 },
  supporterName: { color: colors.white, fontFamily: fonts.display, fontSize: 15, flex: 1 },
  plus: { backgroundColor: colors.green, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 2, borderWidth: 2.5, borderColor: colors.ink },
  plusBig: { backgroundColor: colors.gold },
  plusText: { color: colors.ink, fontFamily: fonts.display, fontSize: 16 },
  youCard: { alignItems: 'center', gap: 8, borderRadius: 28, paddingVertical: 22, paddingHorizontal: 16, borderWidth: 4, borderBottomWidth: 10 },
  youLose: { backgroundColor: '#E8324A', borderColor: '#8E0F22' },
  youNeutral: { backgroundColor: 'rgba(20,4,40,0.6)', borderColor: 'rgba(255,255,255,0.25)' },
  youLabel: { color: colors.white, fontFamily: fonts.display, fontSize: 19, letterSpacing: 0.5, opacity: 0.95, textAlign: 'center' },
  youBig: { textAlign: 'center', color: colors.white, fontFamily: fonts.display, fontSize: 40, textShadowColor: 'rgba(0,0,0,0.25)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 },
  youStrip: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: 'rgba(20,4,40,0.6)', borderRadius: 20, padding: 10, borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)' },
  youWin: { backgroundColor: '#1FB866', borderColor: '#0B6B39' },
  youDrink: { borderColor: colors.red, backgroundColor: 'rgba(255,71,87,0.25)' },
  youHead: { color: colors.white, fontFamily: fonts.display, fontSize: 22 },
  youSub: { color: colors.white, fontFamily: fonts.bodySemi, fontSize: 16, opacity: 0.9, textAlign: 'center' },
  winnerBanner: { backgroundColor: colors.gold, borderRadius: 18, paddingVertical: 10, alignItems: 'center', borderBottomWidth: 5, borderBottomColor: colors.goldLip },
  winnerText: { color: colors.ink, fontFamily: fonts.display, fontSize: 20 },
  drinkChip: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,71,87,0.3)', borderRadius: 99, paddingRight: 10, paddingLeft: 3, paddingVertical: 2 },
  drinkText: { color: colors.white, fontFamily: fonts.display, fontSize: 15 },
  standRow: { gap: 8, paddingVertical: 6, paddingHorizontal: 8, borderRadius: 14 },
  standRowLead: {
    backgroundColor: colors.gold,
    shadowColor: colors.gold,
    shadowOpacity: 0.45,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
  },
  rankNum: { color: colors.gold, fontFamily: fonts.display, fontSize: 20, width: 20, textAlign: 'center' },
  rowName: { color: colors.white, fontSize: 16, fontFamily: fonts.display, flexShrink: 1 },
  rowVal: { color: colors.dim, fontSize: 15, fontFamily: fonts.display },
});
