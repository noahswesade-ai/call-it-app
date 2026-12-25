// U5 · "The one nobody bets on" (25 Dec 2026).
// Format copy of the 307K-view / 898×-share paradox-hook explainer (RANKED_BACKLOG #1, ig_headsorhush_DfnUBlnMwAq):
// a two-line paradox hook, rules in one breath with a pause after every sentence, one challenge card, one flip-reveal
// beat and the app name at the end. Our own cast, rules, colours and sound; the coin flip becomes "the bets flip".
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors } from '../../brand/theme';
import TL_U5 from '../uU5_timeline.json';
import { Armchair, BetBar, Bubble, CamRig, Card, COL, Coin, Confetti, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { '5': 'Five', '1': 'One', 'Friends': 'friends', 'Face': 'face', 'Off': 'off.', 'Like,': 'Like:' };
const raw = TL_U5 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U5_ID = 'U5-NobodyBetsOn';
export const U5_TOTAL = t.total;
const v = t.vo;

const R = 3.15;
const ANG: Record<Who, number> = { zoe: 32, maya: 74, priya: 116, sam: 158, kai: -158, jordan: -116, leo: -74, ava: -32 };
const CHAIR = '#BFE3F2';
const ALL: Who[] = ['kai', 'zoe', 'maya', 'priya', 'sam', 'jordan', 'leo', 'ava'];
const DOUBTERS: Who[] = ['jordan', 'ava', 'priya', 'kai', 'zoe'];
const seat = (w: Who, r = R) => { const a = (ANG[w] * Math.PI) / 180; return V(Math.sin(a) * r, 0, Math.cos(a) * r); };
const DUEL = { leo: V(-1.05, 0, -0.2), maya: V(1.05, 0, -0.2) };

const K = {
  bets: wAt(t, 'e1', 'bets'), friends: wAt(t, 'e1', 'friends'),
  nobody: v.e2, wins0: wAt(t, 'e2', 'wins'), most: wAt(t, 'e2', 'most'),
  two: v.e3, face: wAt(t, 'e3', 'face'), points: wAt(t, 'e3', 'points'), sips: wAt(t, 'e3', 'sips'),
  card: v.e4, laugh: wAt(t, 'e4', 'first'),
  phone: v.e5, phoneW: wAt(t, 'e5', 'phone'),
  flip: v.e6, flipW: wAt(t, 'e6', 'flip'),
  five: v.e7, one: wAt(t, 'e7', 'one'), maya: wAt(t, 'e7', 'maya'),
  third: v.e8, underdog: wAt(t, 'e8', 'underdog'),
  wins: v.e9, triple: wAt(t, 'e9', 'triple'), believer: wAt(t, 'e9', 'believer'),
  doubted: v.e10, drinks: wAt(t, 'e10', 'drinks'), lose: wAt(t, 'e10', 'loses'),
  cta: v.e11, free: wAt(t, 'e11', 'free'),
};
const END = Math.min(K.free - 4, t.total - 60);

const camKeys = (): Key[] => [
  [0, V(0, 10.6, 12.6), V(0, 0.8, 0), 52],
  [40, V(0, 9.4, 11.4), V(0, 0.9, 0), 52],
  [K.nobody + 6, V(0, 9.2, 11.2), V(0, 0.9, 0), 52],
  [K.nobody + 30, V(-1.4, 6.2, -0.8), V(3.0, 2.0, 0.9), 52],
  [K.most + 24, V(-1.0, 5.8, -0.6), V(3.0, 2.1, 0.9), 50],
  [K.two + 6, V(0, 8.8, 10.8), V(0, 0.9, 0), 52],
  [K.face + 26, V(0, 4.6, 7.6), V(0, 1.6, -0.2), 46],
  [K.phone - 2, V(0, 4.4, 7.4), V(0, 1.6, -0.2), 46],
  [K.phone + 20, V(0, 9.2, 11.2), V(0, 0.9, 0), 52],
  [K.five + 30, V(0, 9.8, 11.8), V(0, 0.9, 0), 52],
  [K.wins, V(0, 9.4, 11.2), V(0, 0.9, 0), 52],
  [K.wins + 8, V(-0.6, 5.2, 4.2), V(1.05, 1.9, -0.2), 46],
  [K.believer + 4, V(-0.4, 5.8, 4.8), V(1.0, 1.7, -0.6), 48],
  [K.doubted + 10, V(0, 9.4, 11.4), V(0, 0.9, 0), 52],
  [t.total, V(0.6, 10.2, 12.0), V(0, 0.9, 0), 52],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const duelK = L(f, K.face - 4, K.face + 16, 0, 1, Easing.out(Easing.back(1.4)));
  const isDuel = (w: Who) => w === 'leo' || w === 'maya';
  const pos = (w: Who) => (isDuel(w) ? seat(w).clone().lerp(DUEL[w as 'leo' | 'maya'], Math.min(1, duelK)) : seat(w));
  const teaser = f >= K.nobody && f < K.two; // e2: everyone bets on Leo, nobody on Maya… and Maya wins
  const real = f >= K.wins;
  const eyesOf = (w: Who): Eyes => {
    if (teaser) return w === 'maya' ? (f >= K.wins0 ? 'happy' : 'closed') : f >= K.wins0 ? 'wide' : 'narrow';
    if (isDuel(w) && f >= K.card && f < K.phone) return f >= K.laugh ? 'narrow' : 'wide';
    if (real) {
      if (w === 'maya' || w === 'sam') return 'happy';
      if (w === 'leo') return 'closed';
      if (DOUBTERS.includes(w)) return f >= K.doubted ? 'wide' : 'open';
    }
    if (f >= K.flip && f < K.wins && !isDuel(w)) return 'narrow';
    return 'open';
  };
  const gazeOf = (i: number): [number, number] => (f < 40 ? [Math.sin(f / 5 + i), 0] : [Math.sin(f / 40 + i * 1.3) * 0.5, 0]);
  const lookOf = (w: Who) => (w === 'leo' ? V(1, 0, 2.2) : V(-1, 0, 2.2));
  const phoneAt = (w: Who) => seat(w, R * 0.78).add(V(0, 1.55, 0));
  const cupAt = (w: Who) => seat(w, R * 0.8).add(V(0, 1.45, 0));
  const bettors = ALL.filter((w) => !isDuel(w));
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} shake={(x) => (x >= K.wins && x < K.wins + 6 ? 0.14 : x >= K.flipW && x < K.flipW + 5 ? 0.1 : 0)} />
      <color attach="background" args={['#160a3a']} />
      <fog attach="fog" args={['#160a3a', 16, 34]} />
      <ambientLight intensity={0.55} color="#e6e0ff" />
      <hemisphereLight args={['#d8d0ff', '#1a0f40', 0.6]} />
      <directionalLight position={[4, 10, 6]} intensity={1.5} color="#FFE4C8" />
      <pointLight position={[0, 3.6, 0]} intensity={20} distance={11} color="#ffc27a" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[40, 64]} /><meshStandardMaterial color="#1b0d42" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}><circleGeometry args={[4.9, 64]} /><meshStandardMaterial color="#2f2a6e" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}><ringGeometry args={[4.6, 4.75, 64]} /><meshStandardMaterial color="#FFC23D" roughness={1} /></mesh>
      {duelK > 0.05 && f < K.doubted && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[DUEL.leo.x, 0.02, DUEL.leo.z]}><ringGeometry args={[0.55, 0.75, 48]} /><meshBasicMaterial color={colors.pink} transparent opacity={Math.min(1, duelK)} /></mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[DUEL.maya.x, 0.02, DUEL.maya.z]}><ringGeometry args={[0.55, 0.75, 48]} /><meshBasicMaterial color={colors.cyan} transparent opacity={Math.min(1, duelK)} /></mesh>
        </>
      )}
      {ALL.map((w, i) => {
        const k = sp(-16 + i * 2.6, 10, 160, 0.7);
        const s = seat(w);
        const ry = Math.atan2(-s.x, -s.z);
        const charP = isDuel(w) && duelK > 0 ? pos(w) : s;
        const hop = isDuel(w) && duelK > 0 && duelK < 1 ? Math.sin(Math.min(1, duelK) * Math.PI) * 0.8 : 0;
        const winHop = ((w === 'maya' || w === 'sam') && f >= K.triple && f < K.doubted + 30) || (teaser && w === 'maya' && f >= K.wins0) ? Math.abs(Math.sin(f / 5 + i)) * 0.3 : 0;
        const standing = isDuel(w) && duelK > 0.5;
        const gold = (w === 'maya' || w === 'sam') && real ? L(f, K.triple, K.triple + 8) : w === 'maya' && teaser ? L(f, K.wins0, K.wins0 + 6) : 0;
        const dim = w === 'leo' && real ? L(f, K.wins, K.wins + 10) * 0.85 : w === 'maya' && teaser && f < K.wins0 ? 0.55 : 0;
        return (
          <group key={w}>
            <Armchair pos={s} rotY={ry} color={CHAIR} s={Math.min(1, k)} />
            <Glowy who={w} pos={charP.clone().add(V(0, standing ? 0 : 0.06, 0))} rotY={standing ? Math.atan2(lookOf(w).x - charP.x, lookOf(w).z - charP.z) : ry}
              pop={Math.min(1, k) * (standing ? 1.25 : 1)} hop={hop + winHop} eyes={eyesOf(w)} gaze={gazeOf(i)} seated={!standing} seed={w}
              dim={dim} glow={L(f, -4 + i * 2, 10 + i * 2, 0.35, 1)} gold={gold} shakeHead={w === 'leo' && f >= K.wins && f < K.wins + 30 ? L(f, K.wins, K.wins + 30) : 0} />
          </group>
        );
      })}
      {/* e1: everyone bets — coins over every head */}
      {f >= K.bets - 2 && f < K.nobody + 2 && ALL.map((w, i) => <Coin key={w} color={COL[w]} pos={seat(w).add(V(0, 3.3 + Math.sin(f / 8 + i) * 0.06, 0))} spin={f / 6 + i} s={sp(K.bets - 2 + i * 1.5, 9) * L(f, K.nobody - 4, K.nobody + 2, 1.2, 0)} />)}
      {/* e2: the teaser — seven lines to Leo, none to Maya… then Maya wins */}
      {teaser && ALL.filter((w) => w !== 'leo' && w !== 'maya').map((w, i) => (
        <Dashes key={w} a={seat(w).add(V(0, 2.6, 0))} b={seat('leo').add(V(0, 2.4, 0))} k={L(f, K.nobody + 2 + i * 2, K.nobody + 14 + i * 2) * L(f, K.wins0, K.wins0 + 6, 1, 0)} color="#FFC23D" n={14} arc={0.8} />
      ))}
      {teaser && f < K.wins0 && <Bubble text="0 BETS" bg="#ffffff" fg="#170530" pos={seat('maya').add(V(0, 3.5, 0))} s={sp(K.nobody + 10, 9)} scale={0.9} px={110} />}
      {teaser && f >= K.wins0 && <Bubble text="×3 🏆" bg="#FFC23D" fg="#170530" pos={seat('maya').add(V(0, 3.6, 0))} s={sp(K.wins0, 8)} scale={1.1} px={150} />}
      {teaser && f >= K.wins0 && <Halo pos={seat('maya').add(V(0, 2.2, 0))} color="#FFC23D" size={4 * sp(K.wins0, 10)} o={0.7} />}
      <Confetti at={K.wins0} until={K.two} top={6} spread={5} center={seat('maya')} />
      {/* e3: points or sips */}
      {f >= K.points - 2 && f < K.card + 10 && bettors.map((w, i) => <Coin key={w} color={COL[w]} pos={seat(w).add(V(0, 3.3 + Math.sin(f / 8 + i) * 0.06, 0))} spin={f / 6 + i} s={sp(K.points - 2 + i, 9) * L(f, K.sips - 2, K.sips + 6, 1.2, 0)} />)}
      {f >= K.sips - 2 && bettors.map((w, i) => {
        const drinking = DOUBTERS.includes(w) && f >= K.drinks && f < K.cta;
        const cyc = (f - K.drinks - i * 3) / 16;
        const tilt = drinking && cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) * 1.0 : 0;
        const big = f < K.card ? sp(K.sips - 2 + i, 9) * 1.5 : 1.15;
        return <Cup key={w} pos={cupAt(w).add(V(0, tilt * 0.3 + (f < K.card ? 1.6 : 0), 0))} tilt={-tilt} s={big} />;
      })}
      <Bubble text="LEO" bg={colors.pink} fg="#ffffff" pos={DUEL.leo.clone().add(V(0, 3.45, 0))} s={sp(K.face + 6, 9) * L(f, K.card - 6, K.card, 1, 0) + (f >= K.five && f < K.wins ? sp(K.five, 9) : 0)} scale={0.8} />
      <Bubble text="MAYA" bg={colors.cyan} fg="#170530" pos={DUEL.maya.clone().add(V(0, 3.45, 0))} s={sp(K.face + 10, 9) * L(f, K.card - 6, K.card, 1, 0) + (f >= K.maya && f < K.underdog ? sp(K.maya, 9) : 0)} scale={0.8} />
      {/* e5–e6: phones out, then they flip */}
      {f >= K.phone && f < K.five + 40 && bettors.map((w, i) => {
        const fl = L(f, K.flipW - 4 + i, K.flipW + 6 + i, 0, 1, Easing.inOut(Easing.cubic));
        return <Phone key={w} pos={phoneAt(w).add(V(0, fl * 0.4, 0))} rotY={Math.atan2(-seat(w).x, -seat(w).z) + fl * Math.PI * 2} rotX={-0.9 + fl * 0.5} glow={0.6 + fl * 0.4} s={sp(K.phone + i, 9) * 1.4} screen={fl > 0.5 ? (w === 'sam' ? '#4ee6ff' : '#ff5c9a') : '#4aa8ff'} />;
      })}
      {/* e7: the bets */}
      {f >= K.five && f < K.doubted && DOUBTERS.map((w, i) => (
        <Dashes key={w} a={phoneAt(w).add(V(0, 0.3, 0))} b={DUEL.leo.clone().add(V(0, 2.4, 0))} k={L(f, K.five + i * 3, K.five + 14 + i * 3) * L(f, K.wins, K.wins + 8, 1, 0)} color="#FFC23D" n={16} arc={0.9} />
      ))}
      {f >= K.one && f < K.doubted && <Dashes a={phoneAt('sam').add(V(0, 0.3, 0))} b={DUEL.maya.clone().add(V(0, 2.4, 0))} k={L(f, K.one, K.one + 14)} color="#B58CFF" n={16} arc={0.9} r={0.06} pulse={1} />}
      {/* e9: the upset */}
      {real && f < K.cta && <Halo pos={DUEL.maya.clone().add(V(0, 2.3, -0.4))} color="#FFC23D" size={4.5 * sp(K.wins, 10)} o={0.75} />}
      {f >= K.triple && f < K.cta && (['maya', 'sam'] as Who[]).map((w, i) => (
        <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? DUEL.maya.clone() : seat('sam')).add(V(0, 3.55, 0))} s={sp(K.triple + i * 4, 8)} scale={1.1} px={170} />
      ))}
      <Confetti at={K.triple} until={K.cta} top={6} spread={6} center={V(0.8, 0, -0.8)} />
      {f >= K.drinks && f < K.cta && DOUBTERS.map((w, i) => (
        <Bubble key={w} text="DRINK" bg="#ffffff" fg="#170530" pos={seat(w).add(V(0, 3.5, 0))} s={sp(K.drinks + i * 2, 9) * L(f, K.cta - 6, K.cta, 1, 0)} scale={0.8} px={110} />
      ))}
    </>
  );
};

export const U5NobodyBetsOn: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cardUp = f >= K.card && f < K.phone;
  const subY = (x: number) => (x >= K.cta ? 290 : x >= K.five && x < K.wins ? 1360 : cardUp ? 1330 : 1290);
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.09);
  return (
    <AbsoluteFill style={{ background: '#160a3a' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 52, position: [0, 10.6, 12.6], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.55} />
      {/* e4: the challenge (bank prompt word for word; real category) */}
      <Card from={K.card} to={K.phone} tag="🍻 PARTY" text="Hold a mouthful of your drink while the room tries to crack you — first to laugh loses." bg="linear-gradient(160deg,#ff9a3d,#ff5c3d)" edge="#6b220f" y={300} size={54} w={880} tilt={-3} outDir={-1} />
      <Flash at={K.flipW} len={7} max={0.55} />
      <Stamp from={K.flipW} to={K.five + 2} text="BETS REVEALED" bg="#ffffff" fg={colors.ink} y={520} size={74} rot={-4} glow="rgba(255,255,255,0.5)" edge="#9d93b5" />
      <BetBar from={K.five + 4} to={K.wins + 24} y={270} a={['LEO', 83]} b={['MAYA', 17]} tag="≤ 33%" tagAt={K.third + 4} />
      <Stamp from={K.underdog} to={K.wins + 2} text="🐶 UNDERDOG" y={560} size={100} rot={-6} />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.lose} to={K.cta} text="or lose the points" bg="#ffffff" fg="#170530" y={1150} size={46} rot={-2} pad="10px 26px" glow="rgba(0,0,0,0.3)" edge="#000" />
      <RealPhone screen="f2_the-upset" from={K.cta} to={END + 4} k={0.95} y={420} flip />
      <OneWord t={t} y={subY} until={END} size={76} gold={['bets', 'nobody', 'wins', 'sips.', 'underdog.', 'triple', 'drinks', 'underdog,']} />
      <EndCard at={END} question="Who in your group would nobody bet on? 👀" seed="u5-end" glow="#3a2a7e" audience="dual" qpx={62} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {ALL.map((_, i) => <Sx key={i} n="pop" at={2 + i * 2.6} v={0.25} />)}
      <Sx n="coin" at={K.bets} v={0.4} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Fx key={i} n="tick2" at={K.nobody + 2 + i * 2} v={0.25} />)}
      <Sx n="underdog" at={K.wins0} v={0.5} />
      <Sx n="jackpot" at={K.wins0 + 3} v={0.35} />
      <Sx n="whoosh" at={K.face - 4} v={0.45} />
      <Sx n="coin" at={K.points} v={0.35} />
      <Fx n="thunk" at={K.sips} v={0.35} />
      <Fx n="thunk" at={K.card} v={0.5} />
      <Fx n="gulp" at={K.card + 30} v={0.35} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Sx key={i} n="tick" at={K.phone + i} v={0.18} />)}
      <Sx n="drumroll" at={K.flip - 6} v={0.35} />
      <Sx n="reveal" at={K.flipW} v={0.5} />
      {[0, 1, 2, 3, 4].map((i) => <Fx key={i} n="tick2" at={K.five + i * 3} v={0.3} />)}
      <Sx n="ding" at={K.one + 4} v={0.4} />
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Fx n="boom" at={K.wins} v={0.5} />
      <Sx n="jackpot" at={K.triple} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 16} v={0.45} />)}
      <Fx n="swoosh2" at={K.cta - 2} v={0.45} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U5.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
