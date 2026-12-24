// U1 · "Circle of Doubters" (24 Dec 2026).
// Format copy of the 29.3M / 2,950× "everyone sits in a circle" explainer and its 8.6M 3D remake
// (TOP4_UNDERDOG_REPLICAS.md, Spec 1): calm narrator, a ring of mismatched armchairs in a dark void, glowing-head
// cast, one shock card at ~10 s, secret bets, a reveal, the "drama among friends" close. Our own cast, colours,
// props and sound; the original's secret question → secret bets, the coin flip → the bet reveal.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig, staticFile } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { EndCard, Fx } from '../kit';
import { colors } from '../../brand/theme';
import TL_U1 from '../uU1_timeline.json';
import { Armchair, BetBar, Bubble, CamRig, Card, COL, Coin, Confetti, Crack, Cup, Dashes, Flash, Glowy, Halo, L, lEnd, OneWord, Phone, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const t = TL_U1 as TL;
export const U1_ID = 'U1-CircleOfDoubters';
export const U1_TOTAL = t.total;
const v = t.vo;

const R = 3.15;
// a gap in the ring at the front (toward the camera) so nobody blocks the centre
const ANG: Record<Who, number> = { zoe: 32, maya: 74, priya: 116, sam: 158, kai: -158, jordan: -116, leo: -74, ava: -32 };
const CHAIR: Record<Who, string> = { kai: '#2bb3a6', zoe: '#d9a21b', maya: '#3a8fd9', priya: '#6fcf97', sam: '#e86a5a', jordan: '#f08a3c', leo: '#8d6bd8', ava: '#d1508f' };
const ALL: Who[] = ['kai', 'zoe', 'maya', 'priya', 'sam', 'jordan', 'leo', 'ava'];
const DOUBTERS: Who[] = ['jordan', 'ava', 'priya', 'kai', 'zoe'];
const seat = (w: Who, r = R) => { const a = (ANG[w] * Math.PI) / 180; return V(Math.sin(a) * r, 0, Math.cos(a) * r); };
const DUEL = { leo: V(-1.05, 0, -0.2), maya: V(1.05, 0, -0.2) };

// key frames from the voice-over
const K = {
  bets: wAt(t, 'a1', 'bets'), points: wAt(t, 'a1', 'points'), sips: wAt(t, 'a1', 'sips'),
  pick: v.a2, face: wAt(t, 'a2', 'face'),
  challenge: wAt(t, 'a3', 'challenge'), easy: wAt(t, 'a3', 'easy'), brutal: wAt(t, 'a3', 'brutal'),
  shock: v.a4, ex: wAt(t, 'a4', 'ex'), card2: v.a5,
  secret: v.a6, leoQ: wAt(t, 'a6', 'leo'), mayaQ: wAt(t, 'a6', 'maya'),
  backs: wAt(t, 'a7', 'backs'), mayaIdea: wAt(t, 'a7', 'maya'),
  crack: v.a8, revealed: wAt(t, 'a8', 'revealed'),
  one: wAt(t, 'a9', 'one'), underdog: wAt(t, 'a9', 'underdog'),
  wins: wAt(t, 'a10', 'wins'), triple: wAt(t, 'a10', 'triple'), doubted: wAt(t, 'a10', 'doubted'), three: wAt(t, 'a10', 'three'), playPts: wAt(t, 'a10', 'play'),
  prepared: v.a11,
  fav: v.a12, final: wAt(t, 'a13', 'final'), double: wAt(t, 'a13', 'double'), six: wAt(t, 'a13', 'six'),
  drama: v.a14, cta: v.a15, free: wAt(t, 'a15', 'free'),
};
const END = Math.min(K.free - 4, t.total - 60);

const camKeys = (): Key[] => [
  [0, V(0, 10.6, 12.6), V(0, 0.7, 0), 52],
  [30, V(0, 9.2, 11.2), V(0, 0.9, 0), 52],
  [K.pick + 20, V(0, 8.8, 10.8), V(0, 0.9, 0), 52],
  [K.face + 26, V(0, 5.6, 8.4), V(0, 1.3, 0.3), 48],
  [K.card2 + 40, V(0, 5.3, 8.0), V(0, 1.3, 0.3), 48],
  [K.secret + 24, V(0, 9.6, 11.4), V(0, 0.9, 0), 52],
  [K.mayaIdea - 6, V(0.6, 9.2, 10.8), V(0, 0.9, 0), 52],
  [K.mayaIdea + 30, V(1.6, 5.4, 5.6), V(1.05, 1.9, -0.2), 46],
  [K.crack, V(1.4, 5.6, 5.9), V(1.05, 1.9, -0.2), 46],
  [K.revealed + 6, V(0, 7.6, 10.2), V(0, 1.1, 0), 52],
  [K.underdog, V(0.3, 7.4, 9.8), V(0, 1.1, 0), 52],
  [K.underdog + 24, V(1.6, 5.2, 5.4), V(1.05, 1.9, -0.2), 46],
  [K.triple + 10, V(1.0, 6.0, 7.4), V(0.4, 1.6, -0.2), 48],
  [K.doubted + 4, V(0, 9.4, 11.4), V(0, 0.9, 0), 52],
  [K.fav, V(0, 9.8, 11.8), V(0, 0.9, 0), 52],
  [K.final, V(0, 8.6, 10.6), V(0, 1.4, 0), 50],
  [K.drama, V(-0.6, 9.4, 11.0), V(0, 0.9, 0), 52],
  [t.total, V(0.6, 9.8, 11.6), V(0, 0.9, 0), 52],
];

const Cursor: React.FC<{ f: number }> = ({ f }) => {
  // hops seat to seat, lands on Leo, then on Maya
  const hops: Who[] = ['kai', 'priya', 'jordan', 'leo', 'zoe', 'sam', 'maya'];
  const span = Math.max(14, K.face - K.pick);
  if (f < K.pick || f > K.face + 10) return null;
  const k = L(f, K.pick, K.pick + span * 0.95) * (hops.length - 1);
  const i = Math.min(hops.length - 2, Math.floor(k));
  const u = k - i;
  const a = seat(hops[i], R).add(V(0, 3.3, 0)), b = seat(hops[i + 1], R).add(V(0, 3.3, 0));
  const p = a.clone().lerp(b, u); p.y += Math.sin(u * Math.PI) * 0.6;
  return (
    <group position={p} rotation={[0, 0, 0.5]}>
      <mesh rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.22, 0.5, 3]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const duelK = L(f, K.face - 4, K.face + 16, 0, 1, Easing.out(Easing.back(1.4)));
  const loseK = L(f, K.wins, K.wins + 12);
  const isDuel = (w: Who) => w === 'leo' || w === 'maya';
  const pos = (w: Who) => (isDuel(w) ? seat(w).clone().lerp(DUEL[w as 'leo' | 'maya'], Math.min(1, duelK)) : seat(w));
  const flyIn = (w: Who, i: number) => {
    const k = sp(-16 + i * 2.6, 13, 120, 0.8);
    const s = seat(w);
    const from = V(s.x * 0.2, 6 + i * 0.3, -22);
    return { p: from.clone().lerp(s, Math.min(1, k)), k, spin: (1 - Math.min(1, k)) * 2.2 };
  };
  const eyesOf = (w: Who): Eyes => {
    if (f >= K.drama && f < K.cta) return 'narrow';
    if (f >= K.prepared && f < K.fav) return DOUBTERS.includes(w) ? 'narrow' : w === 'leo' ? 'closed' : 'happy';
    if (w === 'maya') return f >= K.wins ? 'happy' : f >= K.shock && f < K.card2 + 30 ? 'wide' : 'open';
    if (w === 'sam') return f >= K.triple ? 'happy' : 'open';
    if (w === 'leo') return f >= K.wins ? 'wide' : f >= K.shock ? 'narrow' : 'open';
    if (DOUBTERS.includes(w) && f >= K.doubted) return 'wide';
    if (DOUBTERS.includes(w) && f >= K.backs && f < K.crack) return 'narrow';
    return 'open';
  };
  const gazeOf = (w: Who, i: number): [number, number] => {
    if (f >= K.drama && f < K.cta) return [Math.sin(f / 7 + i * 2) > 0 ? 1 : -1, 0];
    if (w === 'maya' && f >= K.mayaIdea && f < K.crack) return [Math.sin(f / 6) > 0 ? 1 : -1, 0];
    if (f < 40) return [Math.sin(f / 5 + i) , 0];
    return [Math.sin(f / 40 + i * 1.3) * 0.5, 0];
  };
  const lookOf = (w: Who) => (isDuel(w) && duelK > 0.5 ? (w === 'leo' ? V(1, 0, 2.2) : V(-1, 0, 2.2)) : V(0, 0, 0));
  const shakeHead = (w: Who) => (w === 'leo' && f >= K.wins && f < K.wins + 30 ? L(f, K.wins, K.wins + 30) : 0);
  const phoneUp = f >= K.secret && f < K.crack + 10;
  const phoneAt = (w: Who) => seat(w, R * 0.78).add(V(0, 1.55, 0));
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} shake={(x) => (x >= K.prepared && x < K.prepared + 10 ? 0.25 : x >= K.six && x < K.six + 8 ? 0.18 : 0)} />
      <color attach="background" args={['#170632']} />
      <fog attach="fog" args={['#170632', 16, 34]} />
      <ambientLight intensity={0.5} />
      <hemisphereLight args={['#d6c6ff', '#250a40', 0.55]} />
      <directionalLight position={[3, 10, 6]} intensity={1.3} />
      <pointLight position={[0, 3.5, 0]} intensity={16} distance={10} color="#ffb36b" />
      {/* the void floor: a soft glow pool, no texture */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[40, 64]} />
        <meshStandardMaterial color="#1a0838" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <circleGeometry args={[5.2, 64]} />
        <meshStandardMaterial color="#2a0f55" roughness={1} />
      </mesh>
      {/* duel rings */}
      {duelK > 0.05 && f < K.prepared && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[DUEL.leo.x, 0.02, DUEL.leo.z]}><ringGeometry args={[0.55, 0.75, 48]} /><meshBasicMaterial color={colors.pink} transparent opacity={Math.min(1, duelK)} /></mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[DUEL.maya.x, 0.02, DUEL.maya.z]}><ringGeometry args={[0.55, 0.75, 48]} /><meshBasicMaterial color={colors.cyan} transparent opacity={Math.min(1, duelK)} /></mesh>
        </>
      )}
      {f >= K.wins && f < K.fav && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[DUEL.maya.x, 0.03, DUEL.maya.z]}>
          <ringGeometry args={[0.8 + ((f - K.wins) % 20) / 20 * 0.6, 0.95 + ((f - K.wins) % 20) / 20 * 0.6, 48]} />
          <meshBasicMaterial color="#3DDC97" transparent opacity={1 - ((f - K.wins) % 20) / 20} />
        </mesh>
      )}
      {/* chairs + cast fly in */}
      {ALL.map((w, i) => {
        const fi = flyIn(w, i);
        const s = seat(w);
        const ry = Math.atan2(-s.x, -s.z);
        const chairP = f < 50 ? fi.p : s;
        const charP = isDuel(w) && duelK > 0 ? pos(w) : chairP;
        const hop = isDuel(w) && duelK > 0 && duelK < 1 ? Math.sin(Math.min(1, duelK) * Math.PI) * 0.8 : 0;
        const winHop = (w === 'maya' || w === 'sam') && f >= K.triple && f < K.doubted ? Math.abs(Math.sin((f - K.triple) / 5)) * 0.35 : 0;
        const standing = isDuel(w) && duelK > 0.5;
        const gold = (w === 'maya' || w === 'sam') ? L(f, K.triple, K.triple + 8) * L(f, K.prepared, K.prepared + 10, 1, 0) : 0;
        return (
          <group key={w}>
            <Armchair pos={chairP} rotY={ry + (f < 50 ? fi.spin : 0)} color={CHAIR[w]} s={Math.min(1, fi.k)} />
            <Glowy who={w} pos={charP.clone().add(V(0, standing ? 0 : 0.06, 0))} rotY={standing ? Math.atan2(lookOf(w).x - charP.x, lookOf(w).z - charP.z) : ry + (f < 50 ? fi.spin : 0)}
              pop={Math.min(1, fi.k) * (standing ? 1.25 : 1)} hop={hop + winHop} eyes={eyesOf(w)} gaze={gazeOf(w, i)} seated={!standing} seed={w}
              dim={w === 'leo' ? loseK * L(f, K.prepared, K.fav, 1, 1) * (f < K.final ? 1 : 0) * 0.85 : 0} glow={L(f, -4 + i * 2, 10 + i * 2, 0.35, 1)} gold={gold} shakeHead={shakeHead(w)} />
          </group>
        );
      })}
      <Cursor f={f} />
      {/* a1: phones, coins (points), cups (sips) */}
      {f >= K.bets - 2 && f < K.pick && ALL.map((w, i) => <Phone key={w} pos={phoneAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.6} s={sp(K.bets - 2 + i, 9) * 1.4} />)}
      {f >= K.points - 2 && f < K.pick && ALL.map((w, i) => <Coin key={w} color={COL[w]} pos={seat(w).add(V(0, 3.3 + Math.sin(f / 8 + i) * 0.06, 0))} spin={f / 6 + i} s={sp(K.points - 2 + i, 9) * L(f, K.sips - 4, K.sips + 2, 1.2, 0)} />)}
      {f >= K.sips - 2 && f < K.pick + 6 && ALL.map((w, i) => <Cup key={w} pos={seat(w).add(V(0, 3.0, 0))} s={sp(K.sips - 2 + i, 9) * 1.5 * L(f, K.pick, K.pick + 6, 1, 0)} />)}
      {/* a6: bettors raise phones; LEO? / MAYA? */}
      {phoneUp && ALL.filter((w) => !isDuel(w)).map((w, i) => (
        <group key={w}>
          <Phone pos={phoneAt(w).add(V(0, 0.25, 0))} rotY={Math.atan2(-seat(w).x, -seat(w).z) + (w === 'sam' ? Math.PI : 0)} rotX={-0.3} glow={0.8} s={sp(K.secret + i * 2, 9) * 1.6} />
          {f < K.backs && <Bubble text="?" bg="transparent" pos={seat(w).add(V(0, 3.4, 0))} s={sp(K.secret + 6 + i * 2, 9)} scale={0.7} px={170} tail={false} w={256} />}
        </group>
      ))}
      <Bubble text="LEO?" bg="#ffffff" fg={COL.leo} pos={DUEL.leo.clone().add(V(0, 3.35, 0))} s={sp(K.leoQ, 9) * L(f, K.backs - 6, K.backs, 1, 0)} scale={0.9} />
      <Bubble text="MAYA?" bg="#ffffff" fg="#22A06B" pos={DUEL.maya.clone().add(V(0, 3.35, 0))} s={sp(K.mayaQ, 9) * L(f, K.backs - 6, K.backs, 1, 0)} scale={0.9} />
      {/* a7: dashed bet lines to Leo; Sam's stays hidden */}
      {f >= K.backs - 4 && f < K.wins && DOUBTERS.map((w, i) => (
        <Dashes key={w} a={phoneAt(w).add(V(0, 0.3, 0))} b={DUEL.leo.clone().add(V(0, 2.4, 0))} k={L(f, K.backs - 4 + i * 4, K.backs + 12 + i * 4)} color="#FFC23D" n={18} arc={0.9} />
      ))}
      {f >= K.one && f < K.wins && <Dashes a={phoneAt('sam').add(V(0, 0.3, 0))} b={DUEL.maya.clone().add(V(0, 2.4, 0))} k={L(f, K.one, K.one + 14)} color="#B58CFF" n={18} arc={0.9} r={0.06} pulse={1} />}
      {f >= K.mayaIdea && f < K.crack && [0, 1].map((i) => (
        <Bubble key={i} text="?" bg="transparent" pos={DUEL.maya.clone().add(V(0.75 - i * 1.5, 3.0 + Math.sin(f / 7 + i * 2) * 0.12, 0.3))} s={sp(K.mayaIdea + i * 5, 9)} scale={0.8} px={170} tail={false} w={256} />
      ))}
      {/* a9: underdog glow */}
      {f >= K.underdog && f < K.prepared && <Halo pos={DUEL.maya.clone().add(V(0, 2.3, -0.4))} color="#FFC23D" size={4.5 * sp(K.underdog, 10)} o={0.75} />}
      <Confetti at={K.triple} until={K.three + 20} top={6} spread={6} center={V(0.6, 0, 0.3)} />
      {/* a10: doubters drink */}
      {f >= K.doubted && f < K.fav && DOUBTERS.map((w, i) => {
        const cyc = (f - K.three - i * 3) / 18;
        const tilt = cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) * 1.0 : 0;
        const s = sp(K.doubted + i * 2, 9) * L(f, K.fav - 6, K.fav, 1, 0);
        return (
          <group key={w}>
            <Cup pos={seat(w, R * 0.82).add(V(0, 1.75 + tilt * 0.3, 0))} tilt={-tilt} s={s * 1.4} />
            {f >= K.three && <Bubble text="3 SIPS" bg="#FF4FA3" pos={seat(w).add(V(0, 3.55, 0))} s={sp(K.three + i * 2, 9) * L(f, K.fav - 6, K.fav, 1, 0)} scale={0.85} px={100} />}
          </group>
        );
      })}
      <Bubble text="@!#?" bg="#ffffff" fg="#170530" pos={V(-1.6, 3.4, -1.2)} s={sp(K.prepared, 7) * L(f, K.fav - 4, K.fav + 2, 1, 0)} scale={1.3} px={130} />
    </>
  );
};

export const U1CircleOfDoubters: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cardUp = (f >= K.challenge && f < K.secret);
  const subY = (x: number) => (x >= K.cta ? 290 : cardUp ? 1330 : 1290);
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.09);
  return (
    <AbsoluteFill style={{ background: '#170632' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 52, position: [0, 13, 14], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.6} />

      {/* a3–a5: the challenge cards (bank prompts word for word) */}
      <Card from={K.challenge} to={K.shock - 2} text="CHALLENGE" bg="#2A8FB3" edge="#170530" y={270} size={70} w={560} tilt={-4} outDir={-1} />
      <Card from={K.easy} to={K.shock - 2} text="EASY 😌" bg="#3DDC97" edge="#170530" y={560} size={72} w={460} tilt={6} outDir={-1} fg="#170530" />
      <Card from={K.brutal} to={K.shock - 2} text="BRUTAL 😬" bg="#FF5D5D" edge="#170530" y={820} size={72} w={520} tilt={-5} outDir={1} />
      <Card from={K.shock + 2} to={K.secret} tag="🌶️ SPICY" text={'Text your last ex "hey" — whoever gets a reply first wins.'} sub="Refusing = loss." bg="linear-gradient(160deg,#ff6a3d,#ff2f7a)" edge="#6b0f3a" y={270} size={54} tilt={-3} outDir={-1} />
      <Card from={K.card2} to={K.secret} tag="💪 PHYSICAL" text="Who can hold their breath the longest?" bg="#3DDC97" edge="#0f5a3a" y={760} size={54} w={800} tilt={3} outDir={1} fg="#170530" />

      {/* a8–a9: the reveal */}
      <Crack at={K.crack} len={9} />
      <Flash at={K.crack} len={6} max={0.35} color="#FFC23D" />
      <BetBar from={K.revealed - 2} to={K.wins} y={270} a={['LEO', 83]} b={['MAYA', 17]} tag="≤ 33%" tagAt={K.one + 8} />
      <Stamp from={K.underdog} to={K.wins + 10} text="🐶 UNDERDOG" y={520} size={96} rot={-6} />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.triple} to={K.doubted + 10} text="×3" bg="transparent" fg={colors.gold} y={460} size={250} rot={-4} />
      <Stamp from={K.playPts} to={K.prepared} text="or play for points" bg="#ffffff" fg="#170530" y={1180} size={44} rot={-2} pad="10px 24px" glow="rgba(0,0,0,0.3)" edge="#000" />
      {/* a12–a13: escalation */}
      <Stamp from={wAt(t, 'a12', 'favo') + 2} to={K.final - 2} text="×1" bg="transparent" fg="#9d93b5" y={430} size={170} rot={-3} glow="rgba(0,0,0,0.2)" />
      <Stamp from={K.final} to={K.six} text="FINAL ROUND" bg="#ffffff" fg={colors.ink} y={360} size={76} rot={-3} glow="rgba(255,255,255,0.4)" edge="#9d93b5" />
      <Stamp from={K.double} to={K.six} text="×2" bg="transparent" fg="#ffffff" y={560} size={200} rot={4} glow="rgba(255,255,255,0.4)" />
      <Stamp from={K.six} to={K.drama + 30} text="×6" bg="transparent" fg={colors.gold} y={500} size={320} rot={-5} />
      <Flash at={K.six} len={8} max={0.6} color="#FFC23D" />

      {/* a15: the real app, then the end card */}
      <RealPhone screen="f2_the-upset" from={K.cta} to={K.cta + Math.round((K.free - K.cta) / 2) + 4} k={0.95} y={420} flip />
      <RealPhone screen="f1_bet-on-your-friends" from={K.cta + Math.round((K.free - K.cta) / 2)} to={END + 4} k={0.95} y={420} flip />

      <OneWord t={t} y={subY} until={END} size={76} gold={['bets', 'brutal', 'secretly', 'underdog', 'triple', 'prepared', 'six', '6', 'double', 'drama', 'underdog,']} />
      <EndCard at={END} question="Favourite… or underdog? 👀" seed="u1-end" glow="#5a1a9e" audience="dual" qpx={64} />

      {/* sound */}
      <Sx n="whoosh" at={0} v={0.45} />
      {ALL.map((_, i) => <Sx key={i} n="pop" at={8 + i * 2.2} v={0.25} />)}
      <Sx n="land" at={22} v={0.35} />
      {ALL.map((_, i) => <Sx key={i} n="tick" at={K.bets - 2 + i} v={0.18} />)}
      <Sx n="coin" at={K.points} v={0.35} />
      <Fx n="thunk" at={K.sips} v={0.35} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Fx key={i} n="tick2" at={K.pick + i * Math.max(2, (K.face - K.pick) * 0.95 / 6)} v={0.3} />)}
      <Sx n="whoosh" at={K.face - 4} v={0.45} />
      <Fx n="boom" at={K.face + 6} v={0.35} />
      <Fx n="swoosh2" at={K.challenge} v={0.45} />
      <Sx n="pop" at={K.easy} v={0.4} />
      <Fx n="thunk" at={K.brutal} v={0.5} />
      <Sx n="whoosh" at={K.shock - 6} v={0.4} />
      <Fx n="scratch" at={K.ex} v={0.5} />
      <Sx n="pop" at={K.card2 + 2} v={0.4} />
      <Sx n="whoosh" at={K.secret - 6} v={0.4} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Sx key={i} n="tick" at={K.secret + i * 2} v={0.2} />)}
      <Sx n="pop" at={K.leoQ} v={0.4} />
      <Sx n="pop" at={K.mayaQ} v={0.4} />
      {DOUBTERS.map((_, i) => <Fx key={i} n="tick2" at={K.backs - 2 + i * 4} v={0.3} />)}
      <Fx n="boing" at={K.mayaIdea + 4} v={0.35} />
      <Fx n="crack" at={K.crack} v={0.6} />
      <Sx n="drumroll" at={K.revealed - 4} v={0.35} />
      <Sx n="reveal" at={K.one + 8} v={0.4} />
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Sx n="jackpot" at={K.triple} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.three + 4 + i * 18} v={0.45} />)}
      <Fx n="boom" at={K.prepared} v={0.55} />
      <Sx n="pop" at={K.prepared} v={0.4} />
      <Sx n="whoosh" at={K.fav} v={0.35} />
      <Fx n="wheelticks" at={K.final} v={0.35} />
      <Sx n="ding" at={K.double} v={0.45} />
      <Sx n="riser" at={K.double + 2} v={0.4} />
      <Fx n="boom" at={K.six} v={0.65} />
      <Sx n="whoosh" at={K.cta - 4} v={0.45} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Audio src={staticFile('music/straight_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U1.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
