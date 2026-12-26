import { router, useLocalSearchParams } from 'expo-router';
import { t } from '@/i18n';
import { useEffect, useRef, useState } from 'react';
import Animated, { SlideInRight, FadeIn } from 'react-native-reanimated';
import { useRoom } from '@/net/RoomProvider';
import { useProfile } from '@/state/profile';
import { Lobby, SHORT } from '@/room/Lobby';
import { useScreenSize } from '@/ui/screenSize';
import { BetsReveal, Betting, Challenge, ChallengeIntro, introKeyOf, Matchup, Result, Spin, UnderdogOverlay, myResultTint } from '@/room/Phases';
import { UnderdogWin, useUnderdogWin } from '@/room/UnderdogWin';
import { Podium } from '@/room/Podium';
import type { ViewRef } from '@/room/RuleIntro';
import { TimerBar } from '@/room/TimerBar';
import { WinnerSpotlight } from '@/room/WinnerSpotlight';
import { ContinuePrompt, ContinueTapArea, waitsForHost } from '@/room/Continue';
import { actingHostId, host as hostOf, rankings } from '@/game/engine';
import { preloadSounds, setInRound } from '@/ui/sound';
import { GameMenu } from '@/room/GameMenu';
import { MidGameAdBreak } from '@/monetize/AdBreak';
import { SELLING } from '@/monetize/store';
import { WEB_GUEST } from '@/state/webGuest';

const playerName = (s: { players: { id: string; name: string }[] }, id: string) => s.players.find((p) => p.id === id)?.name ?? t('ph.theHost');
import { View, Text } from 'react-native';
import { Pulse } from '@/ui/motion';
import { colors, fonts } from '@/ui/theme';
import { canJoin, isFinalRound, phaseDuration } from '@/game/engine';
import { Body, Button, Dim, H1, Screen } from '@/ui/kit';
import { Bob } from '@/ui/motion';
import { Icon } from '@/ui/Icon';
import { Logo } from '@/ui/Logo';

/** One screen for the whole game; each phase animates in as the host's state changes. */
export default function Room() {
  const { state, myId, leaveRoom, joinRoom, isHost, dispatch, hostAway } = useRoom();
  const win = useUnderdogWin(state);
  const short = useScreenSize().height < SHORT;
  const [waitedLong, setWaitedLong] = useState(false);
  // The room code lives in the address (…/room?code=ABCD), so a copied address works
  // as an invite and a reloaded page reconnects to the same room (a host who reloads
  // is recognised as host again).
  const params = useLocalSearchParams<{ code?: string }>();
  const code = (params.code ?? '').toUpperCase();
  const autoJoined = useRef(false);
  // The winner's spotlight at the end of the game (drawn here so it covers the whole screen).
  const [spot, setSpot] = useState<'off' | 'on' | 'done'>('off');
  // Every challenge starts with its instructions filling the screen, on every phone.
  const introKey = state ? introKeyOf(state) : '';
  const [introSeen, setIntroSeen] = useState('');
  const ruleRef = useRef<ViewRef>(null);
  const atPodium = state?.phase === 'podium';
  useEffect(() => {
    if (!atPodium) setSpot('off');
  }, [atPodium]);
  const { loaded, profile } = useProfile();
  // Ad breaks the host started for an extra question swap: one per bump, on this phone
  // only if this player isn't Premium. Breaks from before this phone joined don't count.
  const [adOpen, setAdOpen] = useState(false);
  const lastAdBreak = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!state) return;
    const n = state.adBreak ?? 0;
    if (lastAdBreak.current === undefined) {
      lastAdBreak.current = n;
      return;
    }
    if (n > lastAdBreak.current) {
      lastAdBreak.current = n;
      if (!profile.premium && !WEB_GUEST) setAdOpen(true);
    }
  }, [state?.adBreak, !!state, profile.premium]);
  useEffect(() => {
    // Wait for this phone's saved profile so we join as ourselves, not a temporary id.
    if (loaded && !state && /^[A-Z]{4}$/.test(code) && !autoJoined.current) {
      autoJoined.current = true;
      joinRoom(code);
    }
  }, [loaded, state, code, joinRoom]);

  useEffect(() => {
    if (state) preloadSounds();
  }, [!!state]);

  // Menu clicks only sound outside of a round.
  const playing = !!state && state.phase !== 'lobby' && state.phase !== 'podium';
  useEffect(() => {
    setInRound(playing);
    return () => setInRound(false);
  }, [playing]);

  useEffect(() => {
    const t = setTimeout(() => setWaitedLong(true), 6000);
    return () => clearTimeout(t);
  }, []);

  const back = () => {
    leaveRoom();
    router.replace('/');
  };

  if (!state) {
    return (
      <Screen style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Bob amount={10} duration={500}>
          <H1>{t('room.joining')}</H1>
        </Bob>
        {waitedLong && <Dim style={{ textAlign: 'center' }}>{t('room.notFound')}</Dim>}
        <Button label={t('join.back')} variant="ghost" onPress={back} />
      </Screen>
    );
  }

  if (state.kicked?.includes(myId)) {
    return (
      <Screen style={{ justifyContent: 'center' }}>
        <H1 style={{ textAlign: 'center' }}>{t('room.removed')}</H1>
        <Body style={{ textAlign: 'center' }}>{t('room.removedBody')}</Body>
        <Button label={t('room.backHome')} onPress={back} />
      </Screen>
    );
  }

  const inRoom = state.players.some((p) => p.id === myId);
  if (!inRoom && state.phase === 'lobby' && waitedLong && !canJoin(state)) {
    return (
      <Screen style={{ justifyContent: 'center' }}>
        <H1 style={{ textAlign: 'center' }}>{t('room.full')}</H1>
        <Body style={{ textAlign: 'center' }}>{t(SELLING ? 'room.fullBody' : 'room.fullBodyFree')}</Body>
        <Button label={t('join.back')} onPress={back} />
      </Screen>
    );
  }

  const content = (() => {
    switch (state.phase) {
      case 'lobby':
        return <Lobby state={state} />;
      case 'matchup':
        return <Matchup state={state} />;
      case 'spin':
        return <Spin state={state} />;
      case 'betting':
        return <Betting state={state} />;
      case 'betsReveal':
        return <BetsReveal state={state} />;
      case 'challenge':
        return <Challenge state={state} intro={introSeen !== introKey} ruleRef={ruleRef} />;
      case 'result':
        // The full-screen Underdog moment plays first; the results wait behind it.
        return win.showing ? null : <Result state={state} />;
      case 'podium':
        return <Podium state={state} spotlight={{ start: () => setSpot('on'), done: spot === 'done' }} />;
    }
  })();

  const tint =
    state.phase === 'matchup' && isFinalRound(state)
      ? 'fire'
      : state.phase === 'result'
      ? myResultTint(state, myId)
      : state.phase === 'lobby' || state.phase === 'podium'
        ? state.settings.mode === 'party'
          ? state.settings.spicy
            ? 'drinksSpicy'
            : 'drinks'
          : state.settings.spicy
            ? 'spicy'
            : undefined
        : undefined;
  const entering =
    state.phase === 'matchup' || state.phase === 'lobby' ? FadeIn.duration(300) : SlideInRight.duration(320);

  return (
    <Screen
      scroll
      style={[{ flexGrow: 1 }, state.phase === 'lobby' && (short ? { paddingVertical: 6, paddingHorizontal: 12 } : { paddingTop: 6, paddingBottom: 8, paddingHorizontal: 14 })]}
      tint={tint}
      stage={state.phase === 'matchup' && !isFinalRound(state) ? 'show' : undefined}
      overlay={
        <>
          {state.phase === 'betsReveal' && <UnderdogOverlay key={state.round?.number} state={state} />}
          {introKey !== '' && <ChallengeIntro key={introKey} state={state} target={ruleRef} onShrink={() => setIntroSeen(introKey)} />}
          {atPodium && spot === 'on' && <WinnerSpotlight winners={rankings(state).filter((r) => r.rank === 1).slice(0, 3).map((r) => r.player)} onDone={() => setSpot('done')} />}
          {win.showing && <UnderdogWin key={state.round?.number} state={state} onDone={win.done} />}
          {actingHostId(state) === myId && waitsForHost(state) && <ContinueTapArea state={state} onContinue={() => dispatch({ type: 'next', now: Date.now() })} />}
          {hostAway && <HostAway name={hostOf(state)?.name ?? t('ph.theHost')} />}
          {inRoom && <GameMenu state={state} />}
          {adOpen && <MidGameAdBreak hostName={hostOf(state)?.name ?? t('ph.theHostCap')} onDone={() => setAdOpen(false)} />}
        </>
      }
      footer={
        win.showing ? undefined : state.phaseEndsAt !== undefined && phaseDuration(state) ? (
          <TimerBar key={`${state.phase}-${state.round?.number}`} endsAt={state.phaseEndsAt} total={phaseDuration(state)!} />
        ) : waitsForHost(state) ? (
          <ContinuePrompt state={state} isHost={actingHostId(state) === myId} hostName={playerName(state, actingHostId(state))} />
        ) : undefined
      }
    >
      <Animated.View
        key={`${state.phase}-${state.round?.number ?? 0}`}
        entering={entering}
        style={{ flexGrow: 1 }}
      >
        {content}
      </Animated.View>
    </Screen>
  );
}

/** Shown on guests' phones while the host's phone is away: the game is paused. */
function HostAway({ name }: { name: string }) {
  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        backgroundColor: 'rgba(10,0,25,0.82)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 30,
        gap: 10,
      }}
    >
      <Pulse scale={1.1} duration={700}>
        <Text style={{ fontSize: 56 }}>⏸️</Text>
      </Pulse>
      <Text style={{ color: colors.white, fontFamily: fonts.display, fontSize: 30, textAlign: 'center' }}>{t('room.paused')}</Text>
      <Text style={{ color: colors.dim, fontFamily: fonts.bodySemi, fontSize: 17, textAlign: 'center' }}>
        {t('room.waitingFor', { name })}
      </Text>
      <Text style={{ color: colors.dim, fontFamily: fonts.body, fontSize: 14, textAlign: 'center', marginTop: 6 }}>
        {t('room.takeOver')}
      </Text>
    </View>
  );
}

/**
 * If a screen ever crashes, don't strand the player on a blank page: they stay in the
 * room (the connection lives above this screen) and one tap redraws the game.
 */
export function ErrorBoundary({ retry }: { error: Error; retry: () => Promise<void> }) {
  return (
    <Screen style={{ justifyContent: 'center', alignItems: 'center' }}>
      <Logo width={140} />
      <H1 style={{ textAlign: 'center' }}>{t('room.oops')}</H1>
      <Body style={{ textAlign: 'center' }}>{t('room.stillIn')}</Body>
      <Button icon="refresh" label={t('ad.backToGame')} onPress={() => void retry()} />
      <Button label={t('room.leaveHome')} variant="ghost" onPress={() => router.replace('/')} />
    </Screen>
  );
}
