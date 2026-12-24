// U2 · "Here, it's Sam" (24 Dec 2026).
// Format copy of the 6.6M / 1,304× "Nina" wink-murder explainer (TOP4_UNDERDOG_REPLICAS.md, Spec 2): high camera on
// a silent ring of seats, three short suspense beats ("Most… One… Here, it's Sam."), dramatic irony with a named
// character, rules in second person, the funny bad outcome (WTF?!, the doubters drink) gets the most screen time,
// a gaze line between the two players (the original's top comment came from one). Our own cast, colours and sound.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig, staticFile } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors } from '../../brand/theme';
import TL_U2 from '../uU2_timeline.json';
import { Armchair, BetBar, Bubble, CamRig, Card, COL, Coin, Confetti, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const t = TL_U2 as TL;
export const U2_ID = 'U2-HereItsSam';
export const U2_TOTAL = t.total;
const v = t.vo;

const R = 3.2;
// sofa (Kai + Priya) at the back, an open gap at the front so nobody blocks the duel
const ANG: Record<Who, number> = { priya: 162, kai: -162, sam: 118, jordan: -118, maya: 72, leo: -72, zoe: 30, ava: -30 };
const CHAIR: Record<Who, string> = { sam: '#e86a5a', jordan: '#2bb3a6', zoe: '#d9a21b', maya: '#3a8fd9', priya: '#7a3fc4', kai: '#7a3fc4', leo: '#f08a3c', ava: '#6fcf97' };
const ALL: Who[] = ['sam', 'jordan', 'zoe', 'maya', 'kai', 'priya', 'leo', 'ava'];
const DOUBTERS: Who[] = ['jordan', 'zoe', 'kai', 'priya', 'ava'];
const seat = (w: Who, r = R) => { const a = (ANG[w] * Math.PI) / 180; return V(Math.sin(a) * r, 0, Math.cos(a) * r); };
const DUEL = { leo: V(-0.95, 0, 0.2), maya: V(0.95, 0, 0.2) };
/** camera in front of Sam (between him and the centre), d units away, h high */
const SAMCAM = (d: number, h: number) => { const s = seat('sam'); const dir = s.clone().multiplyScalar(-1).normalize(); return s.clone().add(dir.multiplyScalar(d)).add(V(0, h, 0)); };

const K = {
  silence: wAt(t, 'c1', 'silence'), bets: wAt(t, 'c2', 'bets'), points: wAt(t, 'c2', 'points'), sips: wAt(t, 'c2', 'sips'),
  most: v.c3, one: v.c4, here: v.c5, sam: wAt(t, 'c5', 'sam'),
  challenge: v.c6, vs: v.c7, ifYou: v.c8, cracks: wAt(t, 'c8', 'cracks'), safe: wAt(t, 'c8', 'safe'),
  doesnt: v.c9, laughs: v.c10, wins: v.c11, only: v.c12, third: wAt(t, 'c12', 'third'), underdog: wAt(t, 'c12', 'underdog'),
  triple: v.c13, tripleW: wAt(t, 'c13', 'triple'), else: v.c14, drink: v.c15, three: wAt(t, 'c15', 'three'), lose: wAt(t, 'c15', 'lose'),
  cta: v.c16, free: wAt(t, 'c16', 'free'),
};
const END = Math.min(K.free + 2, t.total - 54);

const camKeys = (): Key[] => [
  [0, V(0, 18, 3.0), V(0, 0, 0.2), 50],
  [K.most, V(0, 12.5, 7.0), V(0, 0.4, 0.2), 50],
  [K.here, V(0, 12.0, 6.8), V(0, 0.4, 0.2), 50],
  [K.here + 14, SAMCAM(3.6, 3.3), seat('sam').add(V(0, 1.9, 0)), 44],
  [K.challenge - 4, SAMCAM(3.3, 3.2), seat('sam').add(V(0, 1.9, 0)), 44],
  [K.challenge + 14, V(0, 9.4, 8.6), V(0, 0.9, 0.2), 48],
  [K.ifYou, V(0, 8.6, 8.0), V(0, 1.0, 0.2), 48],
  [K.ifYou + 20, V(-2.6, 7.4, 7.6), V(0, 1.4, 0.2), 48],
  [K.doesnt, V(-2.2, 7.0, 7.2), V(0, 1.5, 0.2), 48],
  [K.doesnt + 16, V(0, 6.2, 7.4), V(0, 1.7, 0.2), 46],
  [K.only, V(0, 6.4, 7.6), V(0, 1.7, 0.2), 46],
  [K.underdog, V(-0.6, 6.0, 6.0), V(0.95, 1.9, 0.2), 44],
  [K.else, V(-0.2, 7.2, 7.8), V(0.4, 1.4, 0.2), 46],
  [K.else + 14, V(0, 10.5, 8.6), V(0, 0.6, 0.2), 50],
  [t.total, V(0, 11.0, 9.0), V(0, 0.6, 0.2), 50],
];

const Arrow: React.FC<{ from: import('three').Vector3; to: import('three').Vector3; k: number; color: string }> = ({ from, to, k, color }) => (
  <Dashes a={from} b={to} k={k} color={color} n={10} r={0.045} arc={0.5} />
);

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const duelK = L(f, K.challenge + 6, K.challenge + 26, 0, 1, Easing.out(Easing.back(1.3)));
  const isDuel = (w: Who) => w === 'leo' || w === 'maya';
  const camOnSam = f >= K.here && f < K.challenge;
  const lostK = L(f, K.laughs + 6, K.laughs + 18);
  const eyesOf = (w: Who): Eyes => {
    if (w === 'maya') return f >= K.wins ? 'happy' : f >= K.doesnt ? 'narrow' : f >= K.cracks ? 'wide' : 'open';
    if (w === 'leo') return f >= K.laughs && f < K.wins ? 'happy' : f >= K.wins ? 'wide' : 'open';
    if (w === 'sam') return f >= K.tripleW || (camOnSam && f > K.sam) ? 'happy' : 'open';
    if (DOUBTERS.includes(w)) return f >= K.else ? 'wide' : f >= K.ifYou && f < K.doesnt ? 'narrow' : 'open';
    return 'open';
  };
  const gaze = (w: Who, i: number): [number, number] => {
    if (w === 'maya' && f >= K.cracks && f < K.doesnt) return [Math.sin(f / 2.5) * 0.9, 0];
    if (isDuel(w) && duelK > 0.5) return [0, 0];
    return [Math.sin(f / 45 + i) * 0.5, 0];
  };
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} />
      <color attach="background" args={['#1b0740']} />
      <ambientLight intensity={0.75} />
      <hemisphereLight args={['#e6dcff', '#2a0f3a', 0.7]} />
      <directionalLight position={[2, 12, 4]} intensity={1.2} />
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[40, 64]} />
        <meshStandardMaterial color="#1f0a48" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[4.55, 4.65, 96]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.35} />
      </mesh>
      {duelK > 0.05 && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[DUEL.leo.x, 0.02, DUEL.leo.z]}><ringGeometry args={[0.5, 0.68, 48]} /><meshBasicMaterial color={colors.pink} transparent opacity={Math.min(1, duelK)} /></mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[DUEL.maya.x, 0.02, DUEL.maya.z]}><ringGeometry args={[0.5, 0.68, 48]} /><meshBasicMaterial color={colors.cyan} transparent opacity={Math.min(1, duelK)} /></mesh>
        </>
      )}
      {/* sofa for Kai + Priya, armchairs for the rest */}
      {(() => { const p = seat('kai').clone().lerp(seat('priya'), 0.5).multiplyScalar(1.03); return <Armchair pos={p} rotY={Math.atan2(-p.x, -p.z)} color="#7a3fc4" wide={1.9} s={sp(-20, 12)} />; })()}
      {ALL.filter((w) => w !== 'kai' && w !== 'priya').map((w, i) => { const s = seat(w); return <Armchair key={w} pos={s} rotY={Math.atan2(-s.x, -s.z)} color={CHAIR[w]} s={sp(-20 + i, 12)} />; })}
      {ALL.map((w, i) => {
        const s = seat(w);
        const drop = sp(-14 + i * 2.6, 10, 140, 0.8);
        const standing = isDuel(w) && duelK > 0.5;
        const p = isDuel(w) && duelK > 0 ? s.clone().lerp(DUEL[w as 'leo' | 'maya'], Math.min(1, duelK)) : s.clone();
        const fallY = (1 - Math.min(1, drop)) * 6;
        const look = isDuel(w) && duelK > 0.5 ? (w === 'leo' ? DUEL.maya : DUEL.leo) : V(0, 0, 0);
        const dimSam = camOnSam ? 0 : 0;
        const others = camOnSam && w !== 'sam' ? 0.6 : 0;
        const gold = (w === 'maya' || w === 'sam') ? L(f, K.tripleW, K.tripleW + 8) * L(f, K.cta, K.cta + 8, 1, 0) : 0;
        const doubterGrey = DOUBTERS.includes(w) ? L(f, K.drink, K.drink + 10) * 0.75 : 0;
        const hop = (w === 'maya' || w === 'sam') && f >= K.tripleW && f < K.else ? Math.abs(Math.sin((f - K.tripleW) / 5)) * 0.3 : 0;
        return (
          <Glowy key={w} who={w} pos={p.clone().add(V(0, fallY + (standing ? 0 : 0.06), 0))} rotY={Math.atan2(look.x - p.x, look.z - p.z)} pop={Math.min(1, drop) * (standing ? 1.15 : 1)}
            eyes={eyesOf(w)} gaze={gaze(w, i)} seated={!standing} seed={w} hop={hop + dimSam} dim={Math.max(others, w === 'leo' ? lostK * 0.85 * L(f, K.cta, K.cta + 6, 1, 0) : 0, doubterGrey)}
            gold={gold} shakeHead={w === 'leo' && f >= K.laughs && f < K.laughs + 34 ? L(f, K.laughs, K.laughs + 34) : 0} />
        );
      })}
      {/* shh */}
      <Bubble text="shh…" bg="#ffffff" fg="#170530" pos={seat('sam').add(V(0, 3.3, 0.3))} s={sp(K.silence, 9) * L(f, K.bets - 4, K.bets + 2, 1, 0)} scale={1.0} px={110} />
      {/* phones in every pair of hands; points / sips */}
      {f >= K.bets - 2 && f < K.challenge && ALL.filter((w) => !(camOnSam && w === 'sam')).map((w, i) => {
        const s = seat(w, R * 0.8);
        return <Phone key={w} pos={s.add(V(0, 1.5, 0))} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-1.0} glow={0.7} s={sp(K.bets - 2 + i, 9) * 1.5} />;
      })}
      {f >= K.points - 2 && f < K.most && ALL.map((w, i) => <Coin key={w} color={COL[w]} pos={seat(w).add(V(0, 3.2, 0))} spin={f / 6 + i} s={sp(K.points - 2 + i, 9) * L(f, K.sips - 3, K.sips + 2, 1.3, 0)} />)}
      {f >= K.sips - 2 && f < K.most + 4 && ALL.map((w, i) => <Cup key={w} pos={seat(w).add(V(0, 2.9, 0))} s={sp(K.sips - 2 + i, 9) * 1.6 * L(f, K.most, K.most + 4, 1, 0)} />)}
      {/* "Here, it's Sam" */}
      <Bubble text="SAM !!" bg="#B58CFF" fg="#ffffff" pos={seat('sam').add(V(0, 3.05, 0))} s={sp(K.sam, 8) * L(f, K.challenge - 4, K.challenge + 2, 1, 0)} scale={0.9} px={120} />
      {camOnSam && <Halo pos={seat('sam').add(V(0, 2.1, -0.4))} color="#B58CFF" size={4} o={0.6 * L(f, K.here + 6, K.here + 16)} />}
      {/* gaze line between the two challengers */}
      {duelK > 0.9 && f < K.laughs && <Dashes a={DUEL.leo.clone().add(V(0.35, 2.15, 0.1))} b={DUEL.maya.clone().add(V(-0.35, 2.15, 0.1))} k={L(f, K.challenge + 26, K.challenge + 40)} color="#ffffff" n={14} r={0.035} arc={0} pulse={1} />}
      {/* "If you backed Leo": five gold arrows to Leo, turning red when he loses */}
      {f >= K.ifYou && f < K.cta && DOUBTERS.map((w, i) => (
        <Arrow key={w} from={seat(w).add(V(0, 2.4, 0))} to={DUEL.leo.clone().add(V(0, 2.6, 0))} k={L(f, K.ifYou + 4 + i * 3, K.ifYou + 18 + i * 3)} color={f >= K.else ? '#FF5D5D' : '#FFC23D'} />
      ))}
      {f >= K.only && f < K.cta && <Arrow from={seat('sam').add(V(0, 2.4, 0))} to={DUEL.maya.clone().add(V(0, 2.6, 0))} k={L(f, K.only + 4, K.only + 18)} color="#B58CFF" />}
      {/* Leo laughs */}
      <Bubble text="HA HA 😂" bg="#ffffff" fg="#170530" pos={DUEL.leo.clone().add(V(-0.2, 3.25, 0.2))} s={sp(K.laughs, 8) * L(f, K.wins + 6, K.wins + 12, 1, 0)} scale={0.95} px={92} />
      {f >= K.underdog && f < K.cta && <Halo pos={DUEL.maya.clone().add(V(0, 2.2, -0.4))} color="#FFC23D" size={4.4 * sp(K.underdog, 10)} o={0.7} />}
      <Confetti at={K.tripleW} until={K.drink + 10} top={6} spread={6} />
      {/* the funny bad case */}
      <Bubble text="WTF?!" bg="#ffffff" fg="#170530" pos={DUEL.leo.clone().add(V(-0.1, 3.3, 0.2))} s={sp(K.else, 7) * L(f, K.cta - 4, K.cta + 2, 1, 0)} scale={1.0} px={120} />
      <Bubble text="#!&%" bg="#ffffff" fg="#FF5D5D" pos={seat('jordan').add(V(0, 3.4, 0))} s={sp(K.else + 6, 7) * L(f, K.cta - 4, K.cta + 2, 1, 0)} scale={0.9} px={120} />
      {f >= K.drink && f < K.cta && DOUBTERS.map((w, i) => {
        const cyc = (f - K.three - i * 3) / 18;
        const tilt = cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) * 1.0 : 0;
        const s = sp(K.drink + i * 2, 9);
        return (
          <group key={w}>
            <Cup pos={seat(w, R * 0.82).add(V(0, 1.75 + tilt * 0.3, 0))} tilt={-tilt} s={s * 1.4} />
            {f >= K.three && <Bubble text="3 SIPS" bg="#FF4FA3" pos={seat(w).add(V(0, 3.5, 0))} s={sp(K.three + i * 2, 9)} scale={0.85} px={100} />}
          </group>
        );
      })}
    </>
  );
};

export const U2HereItsSam: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (x: number) => (x >= K.cta ? 290 : x >= K.here && x < K.challenge ? 1420 : 1330);
  const duck = (x: number) => (x >= END + 8 ? 0.2 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.06 : 0.1);
  return (
    <AbsoluteFill style={{ background: '#1b0740' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 50, position: [0, 18, 3], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.55} />
      {/* the three suspense beats */}
      <Stamp from={K.most} to={K.one} text="FAVOURITE" bg="#3a1466" fg="#ffffff" y={400} size={84} rot={-3} glow="rgba(58,20,102,0.8)" edge="#170530" />
      <Stamp from={K.one} to={K.here} text="🐶 UNDERDOG" y={400} size={84} rot={3} />
      {/* Sam's real phone: he backed the underdog */}
      <RealPhone screen="f4a_betting-on-you" from={K.sam - 2} to={K.challenge} k={0.55} y={700} x={300} tilt={6} />
      {/* the challenge, word for word */}
      <Card from={K.challenge + 2} to={K.vs} tag="🌶️ SPICY" text="Hold eye contact with the other challenger as seductively as possible — first to laugh loses." bg="linear-gradient(160deg,#ff86a0,#FF5C7A)" edge="#7a1730" y={270} size={50} tilt={-2} />
      <Stamp from={K.vs} to={K.laughs} text={<span><span style={{ color: colors.pink }}>LEO</span> vs <span style={{ color: colors.cyan }}>MAYA</span></span>} bg="transparent" fg="#ffffff" y={380} size={92} rot={-2} glow="rgba(0,0,0,0.4)" />
      <Stamp from={K.safe - 2} to={K.doesnt} text="you're safe 😌" bg="#ffffff" fg={colors.ink} y={560} size={56} rot={-3} pad="10px 26px" glow="rgba(255,255,255,0.3)" edge="#9d93b5" />
      <Stamp from={K.wins} to={K.only} text="MAYA WINS" bg="transparent" fg={colors.green} y={420} size={140} rot={-5} glow="rgba(61,220,151,0.5)" />
      <Flash at={K.wins} len={6} max={0.4} color="#3DDC97" />
      <BetBar from={K.only} to={K.triple + 4} y={270} a={['LEO', 83]} b={['MAYA', 17]} tag="≤ 33%" tagAt={K.third} />
      <Stamp from={K.underdog} to={K.else} text="🐶 UNDERDOG" y={560} size={96} rot={-6} />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.tripleW} to={K.else + 4} text="×3" bg="transparent" fg={colors.gold} y={330} size={230} rot={-4} />
      <Stamp from={K.lose} to={K.cta} text="or lose the points" bg="#ffffff" fg="#170530" y={560} size={46} rot={-2} pad="10px 24px" glow="rgba(0,0,0,0.3)" edge="#000" />
      <RealPhone screen="f2_the-upset" from={K.cta} to={END + 4} k={0.95} y={420} flip />
      <OneWord t={t} y={subY} until={END} size={76} gold={['silence', 'secretly', 'favourite', 'favorite', 'underdog', 'sam', 'laugh', 'safe', 'crack', 'triple', 'drink']} />
      <EndCard at={END} question="What if NOBODY backs Maya? 🤔" seed="u2-end" glow="#5a1a9e" audience="dual" qpx={70} />

      {/* sound */}
      <Sx n="whoosh" at={4} v={0.4} />
      {ALL.map((_, i) => <Sx key={i} n="pop" at={14 + i * 2.5} v={0.22} />)}
      <Sx n="pop" at={K.silence} v={0.35} />
      {ALL.map((_, i) => <Sx key={i} n="tick" at={K.bets - 2 + i} v={0.16} />)}
      <Sx n="coin" at={K.points} v={0.3} />
      <Fx n="thunk" at={K.sips} v={0.3} />
      <Sx n="pop" at={K.most} v={0.4} />
      <Fx n="thunk" at={K.one} v={0.45} />
      <Sx n="whoosh" at={K.here} v={0.45} />
      <Sx n="reveal" at={K.sam} v={0.45} />
      <Sx n="whoosh" at={K.challenge} v={0.4} />
      <Fx n="swoosh2" at={K.challenge + 2} v={0.4} />
      <Fx n="tick2" at={K.challenge + 28} v={0.3} />
      <Sx n="pop" at={K.vs} v={0.4} />
      {DOUBTERS.map((_, i) => <Fx key={i} n="tick2" at={K.ifYou + 4 + i * 3} v={0.25} />)}
      <Fx n="boing" at={K.cracks} v={0.35} />
      <Fx n="freeze" at={K.doesnt} v={0.4} />
      <Fx n="rimshot" at={K.laughs} v={0.5} />
      <Sx n="ding" at={K.wins} v={0.45} />
      <Sx n="drumroll" at={K.only} v={0.3} />
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Sx n="jackpot" at={K.tripleW} v={0.5} />
      <Fx n="buzzer" at={K.else} v={0.4} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.three + 4 + i * 18} v={0.45} />)}
      <Sx n="whoosh" at={K.cta} v={0.4} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Audio src={staticFile('music/stare_bed_M.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U2.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
