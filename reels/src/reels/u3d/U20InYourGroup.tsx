// U20 · "Who would you bet on?" in 22 seconds (28 Dec 2026).
// Format copy of the 182K-view NextRound compressed explainer (RANKED_BACKLOG #22, ig_nextround.official_DhGS2kvBOEg):
// rules first in 7 s, 👀 on the table under a spotlight cone, the real app screen, "You definitely have someone in mind",
// the result, a sheepish reaction beat ("Ben just looks at the table"), a full-screen yellow card, "What about you?" 👉.
// Ours: the underdog rule in the first 7 s, a real Party prompt word for word, Priya the underdog wins ×3.
import React, { useMemo } from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U20 from '../uU20_timeline.json';
import { Bubble, CamRig, Card, Confetti, Cup, Flash, Glowy, Halo, L, OneWord, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { 'Challenge': 'challenge?', 'triple,': 'triple.', 'result,': 'result?', 'only': 'Only', 'Underdog,': 'Underdog.' };
const raw = TL_U20 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U20_ID = 'U20-InYourGroup';
export const U20_TOTAL = t.total;
const v = t.vo;

const K = {
  face: v.d1, secret: wAt(t, 'd1', 'Everyone'),
  rule: v.d2, triple: wAt(t, 'd2', 'triple.'), sips: wAt(t, 'd2', 'sips.'),
  q: v.d3, card: v.d4,
  know: v.d5,
  result: v.d6, only: wAt(t, 'd6', 'Only'),
  spot: v.d7, stares: wAt(t, 'd7', 'Leo'),
  pay: v.d8, drinks: wAt(t, 'd8', 'drinks.'),
  ask: v.d9,
  cta: v.d10,
};
const END = K.cta - 2;
const WIN = K.spot;

const R = 2.2;
const ANG: Partial<Record<Who, number>> = { priya: 145, leo: -145, kai: -95, sam: 95, ava: -50, maya: 50 };
const SEATS: Who[] = ['priya', 'leo', 'kai', 'sam', 'ava', 'maya'];
const seat = (w: Who) => { const a = ((ANG[w] ?? 0) * Math.PI) / 180; return V(Math.sin(a) * R, 0, Math.cos(a) * R * 0.8); };
const BACK: Partial<Record<Who, 'leo' | 'priya'>> = { kai: 'leo', ava: 'leo', maya: 'leo', sam: 'priya' };

const W = { p: V(0, 5.6, 7.6), t: V(0, 1.1, -0.4) };
const camKeys = (): Key[] => [
  [0, W.p.clone().add(V(0, 0.6, 0.6)), W.t, 46],
  [K.rule, W.p, W.t, 46],
  [K.stares - 1, W.p, W.t, 46],
  [K.stares, V(-0.2, 3.3, 3.4), V(-1.1, 1.7, -1.5), 44], // Leo just stares at his drink
  [K.pay - 1, V(-0.25, 3.25, 3.1), V(-1.1, 1.7, -1.5), 44],
  [K.pay, W.p, W.t, 46],
  [t.total, W.p.clone().add(V(0, 0.3, 0.5)), W.t, 46],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const won = f >= WIN;
  const eyesOf = (w: Who): Eyes => {
    if (won) return w === 'priya' || w === 'sam' ? 'happy' : w === 'leo' ? (f >= K.stares ? 'closed' : 'wide') : 'wide';
    if (f >= K.secret && f < K.q) return 'narrow';
    if (f >= K.know && f < K.result) return 'narrow';
    return 'open';
  };
  const center = V(0, 0, 0);
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.35} shake={(x) => (x >= WIN && x < WIN + 8 ? 0.15 : 0)} />
      <color attach="background" args={['#301267']} />
      <ambientLight intensity={0.7} color="#e6dcff" />
      <hemisphereLight args={['#c9b8ff', '#1a0a3a', 0.55]} />
      <directionalLight position={[2, 12, 6]} intensity={0.9} color="#f2ecff" />
      {/* the soft spotlight cone from the top */}
      <spotLight position={[0, 8, 0.5]} angle={0.5} penumbra={0.8} intensity={60} distance={14} color="#fff4e0" />
      <mesh position={[0, 4.6, 0]}><coneGeometry args={[2.6, 7, 48, 1, true]} /><meshBasicMaterial color="#fff4e0" transparent opacity={0.07} side={THREE.DoubleSide} depthWrite={false} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[40, 64]} /><meshStandardMaterial color="#26104f" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><circleGeometry args={[3.4, 64]} /><meshStandardMaterial color="#3d2176" roughness={1} /></mesh>
      <mesh position={[0, 1.0, 0]} scale={[1, 1, 0.8]}><cylinderGeometry args={[1.5, 1.5, 0.14, 64]} /><meshStandardMaterial color="#b07a4a" roughness={0.6} /></mesh>
      <mesh position={[0, 0.48, 0]}><cylinderGeometry args={[0.22, 0.35, 0.96, 24]} /><meshStandardMaterial color="#5a3a22" /></mesh>
      {SEATS.map((w, i) => {
        const pop = sp(-14 + i * 2.6, 10, 160, 0.7);
        const p = seat(w);
        const ry = Math.atan2(center.x - p.x, center.z - p.z);
        const cheer = won && f < K.stares ? Math.abs(Math.sin(f / 5 + i)) * (w === 'priya' || w === 'sam' ? 0.45 : 0.1) : f >= K.pay ? Math.abs(Math.sin(f / 5 + i)) * (w === 'priya' || w === 'sam' ? 0.35 : 0) : 0;
        const gold = won && (w === 'priya' || w === 'sam') ? L(f, WIN, WIN + 8) : 0;
        const dim = won && w === 'leo' ? 0.6 : 0;
        return (
          <group key={w}>
            <mesh position={[p.x, 0.25, p.z]} scale={Math.min(1, pop)}><cylinderGeometry args={[0.55, 0.6, 0.5, 24]} /><meshStandardMaterial color="#1e0b40" /></mesh>
            <Glowy who={w} pos={p.clone()} rotY={ry} pop={Math.min(1, pop)} hop={cheer} eyes={eyesOf(w)} lean={w === 'leo' && f >= K.stares ? 0.3 : 0}
              gaze={w === 'leo' && f >= K.stares ? [0, -0.9] : [Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seated seed={w} dim={dim} gold={gold} />
          </group>
        );
      })}
      {/* everyone's drink on the table in front of them */}
      {SEATS.map((w) => { const p = seat(w).multiplyScalar(0.58); return <Cup key={w} pos={V(p.x, 1.07, p.z)} s={sp(K.card - 6, 8) * 0.9} />; })}
      {/* 👀 in the middle of the table */}
      {f >= 30 && f < K.q && <Bubble text="👀" bg="transparent" pos={V(Math.sin(f / 6) * 0.15, 1.5, 0)} s={sp(30, 9)} scale={1.3} px={170} tail={false} w={260} />}
      {/* "•••" secret bets */}
      {f >= K.secret + 4 && f < K.q && (Object.keys(BACK) as Who[]).map((w, i) => <Bubble key={w} text="•••" bg="#ffffff" fg="#170530" pos={seat(w).add(V(0, 2.75, 0))} s={sp(K.secret + 4 + i * 4, 8)} scale={0.6} px={110} w={240} />)}
      {/* the guesses */}
      {f >= K.know && f < K.pay && <Bubble text="5 SIPS?" bg="#ffffff" fg="#170530" pos={seat('leo').add(V(0, 2.8, 0))} s={sp(K.know, 9)} scale={1.1} px={90} w={440} />}
      {f >= K.know + 10 && f < K.pay && <Bubble text={f >= WIN ? '3 ✅' : '3!'} bg={f >= WIN ? '#5FD38A' : '#ffffff'} fg="#170530" pos={seat('priya').add(V(0, 2.8, 0))} s={sp(K.know + 10, 9)} scale={1.1} px={96} w={300} />}
      {f >= K.stares + 4 && f < K.pay + 10 && <Bubble text="🥺" bg="transparent" pos={seat('leo').multiplyScalar(0.75).add(V(0.35, 1.45, 0.3))} s={sp(K.stares + 4, 9)} scale={1.0} px={150} tail={false} w={200} />}
      {/* the bets, revealed */}
      {f >= K.only && (Object.keys(BACK) as Who[]).map((w, i) => {
        const pick = BACK[w]!;
        const lose = won && pick === 'leo';
        return <Bubble key={w + 'p'} text={pick === 'leo' ? 'LEO' : 'PRIYA'} bg={lose ? '#ff4d6d' : pick === 'leo' ? colors.cyan : '#FFC23D'} fg={lose ? '#fff' : '#170530'} pos={seat(w).add(V(0, 2.75, 0))} s={sp(K.only + i * 4, 8) * L(f, K.ask - 6, K.ask, 1, 0)} scale={0.9} px={100} w={350} />;
      })}
      {f >= K.ask + 4 && <Bubble text="👉" bg="transparent" pos={V(0, 1.55, 0.6)} s={sp(K.ask + 4, 9)} scale={1.3} px={170} tail={false} w={220} />}
      {won && <Halo pos={seat('priya').add(V(0, 2.0, 0))} color="#FFC23D" size={3.6 * sp(WIN, 10)} o={0.7} />}
      <Confetti at={K.pay} until={K.ask} top={6} spread={5} center={V(0, 0, 0)} />
    </>
  );
};

/** Their yellow label at the top. */
const Label: React.FC<{ from: number; to: number; text: string }> = ({ from, to, text }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const o = Math.min(1, (f - from) / 4) * L(f, to - 5, to, 1, 0);
  return <div style={{ position: 'absolute', top: 280, left: 540, transform: `translateX(-50%) scale(${0.85 + 0.15 * o})`, opacity: o, background: '#FFD43B', color: '#1b1446', fontFamily: fonts.display, fontWeight: 800, fontSize: 66, padding: '12px 40px', borderRadius: 24, whiteSpace: 'nowrap', boxShadow: '0 10px 0 rgba(27,20,70,0.35)' }}>{text}</div>;
};

/** Their full-screen yellow card, hard cut. */
const BigCard: React.FC<{ at: number; len: number; text: string }> = ({ at, len, text }) => {
  const f = useCurrentFrame();
  if (f < at || f >= at + len) return null;
  return (
    <AbsoluteFill style={{ background: '#FFD43B', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 150, color: '#1b1446', transform: 'rotate(-6deg)', textAlign: 'center', lineHeight: 1, whiteSpace: 'pre-line' }}>{text}</div>
    </AbsoluteFill>
  );
};

export const U20InYourGroup: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1420;
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.08 : 0.12);
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#A88FF7,#301267)' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 46, position: [0, 7.2, 8.0], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.3} />
      <Label from={0} to={K.rule} text="2 FRIENDS FACE OFF" />
      <Stamp from={K.secret} to={K.q} text="🤫 EVERYONE ELSE BETS IN SECRET" bg="#0C0C0F" fg="#ffffff" y={410} size={46} rot={2} edge="#000" />
      <Stamp from={K.rule} to={K.q} text="≤ 1/3 BACK YOU = 🐶 UNDERDOG → ×3" bg="#ffffff" fg={colors.ink} y={540} size={46} rot={-2} edge="#000" />
      <Stamp from={K.sips} to={K.q} text="POINTS… or SIPS 🥤 · 18+" bg="#FFC23D" fg={colors.ink} y={670} size={52} rot={2} edge="#000" />
      <Label from={K.q} to={K.card} text="THE CHALLENGE:" />
      <Card from={K.card} to={K.result} tag="🥤 PARTY" text="Who can guess the exact number of sips left in the other's drink? Closest guess wins." bg="linear-gradient(160deg,#7c5cff,#4a2bd6)" edge="#1b0e5a" y={300} size={62} w={880} tilt={-3} />
      <RealPhone screen="f2_the-upset" from={K.result + 2} to={K.spot} y={560} k={0.5} tilt={3} />
      <Stamp from={K.only} to={K.spot} text="ONLY SAM BACKED PRIYA" bg="#FFC23D" fg={colors.ink} y={330} size={50} rot={-3} edge="#000" />
      <BigCard at={WIN} len={14} text={'PRIYA\nWINS ×3'} />
      <Flash at={WIN + 14} len={6} max={0.4} color="#FFC23D" />
      <Stamp from={K.stares} to={K.pay} text="LEO JUST STARES AT HIS DRINK" bg="#ffffff" fg={colors.ink} y={330} size={50} rot={2} edge="#000" />
      <Stamp from={K.pay} to={END} text="×3 FOR PRIYA + SAM" bg="#FFC23D" fg={colors.ink} y={320} size={64} rot={-3} edge="#000" />
      <Stamp from={K.drinks + 2} to={END} text="DOUBTERS DRINK 🥤" bg="#ff4d6d" fg="#ffffff" y={470} size={60} rot={3} edge="#6b0a26" glow="rgba(255,60,90,0.5)" />
      <OneWord t={t} y={subY} until={END} size={72} gold={['secret.', 'triple.', 'sips.', 'challenge?', 'wins.', 'Priya.', 'on.', 'drink.', 'drinks.']} />
      <EndCard at={END} question="What about you? Who would you bet on? 👉" seed="u20-end" glow="#301267" audience="dual" qpx={56} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {[0, 1, 2, 3, 4, 5].map((i) => <Sx key={i} n="pop" at={i * 2.6} v={0.22} />)}
      <Fx n="boing" at={30} v={0.3} />
      {[0, 1, 2, 3].map((i) => <Sx key={i} n="tick" at={K.secret + 4 + i * 4} v={0.2} />)}
      <Sx n="underdog" at={K.triple} v={0.45} />
      <Sx n="reveal" at={K.card} v={0.4} />
      <Sx n="riser" at={K.know} v={0.3} />
      {[0, 1, 2, 3].map((i) => <Sx key={i} n="pop" at={K.only + i * 4} v={0.3} />)}
      <Fx n="boom" at={WIN} v={0.5} />
      <Sx n="jackpot" at={WIN + 2} v={0.5} />
      <Sx n="lose" at={K.stares + 4} v={0.35} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 12} v={0.4} />)}
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/t16_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U20.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
