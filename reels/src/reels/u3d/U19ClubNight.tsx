// U19 · "Club night" (28 Dec 2026).
// Format copy of the 184K-view NextRound club-night explainer (RANKED_BACKLOG #21, ig_nextround.official_Df7n95HEtbx):
// "You and your friends sit in a circle", a yellow label, secret picks with "•••" bubbles, the real app screen,
// "Think about it… who would it be in your group?", the reveal, a full-screen yellow card, a one-line joke epilogue,
// and a question CTA with 👉. Ours: a face-off + secret bets instead of a vote, the underdog rule, a real Party prompt.
import React, { useMemo } from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U19 from '../uU19_timeline.json';
import { Bubble, CamRig, Card, Confetti, Cup, Flash, Glowy, Halo, L, OneWord, Phone, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { 'Challenge': 'challenge?', 'bets,': 'bets…', 'reveal,': 'reveal.', 'four': 'Four', 'wins,': 'wins…', 'spilling.': 'spilling!', 'Underdog,': 'Underdog.' };
const raw = TL_U19 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U19_ID = 'U19-ClubNight';
export const U19_TOTAL = t.total;
const v = t.vo;

const K = {
  circle: v.c1,
  pops: v.c2, face: wAt(t, 'c2', 'Two'),
  secret: v.c3, sips: wAt(t, 'c3', 'sips.'), nobody: wAt(t, 'c3', 'Nobody'),
  q: v.c4, card: v.c5,
  think: v.c6,
  reveal: v.c7, four: wAt(t, 'c7', 'Four'),
  underdog: v.c8, triple: wAt(t, 'c8', 'triple.'),
  win: v.c9,
  pay: v.c10, drinks: wAt(t, 'c10', 'drinks.'),
  joke: v.c11, wedding: wAt(t, 'c11', 'At'),
  ask: v.c12,
  cta: v.c13,
};
const END = K.cta - 2;
const DANCE = K.underdog + 6; // Leo and Zoe dance through c8 and the gap before c9
const LEO_SPILL = DANCE + 48;

const R = 2.15;
const ANG: Partial<Record<Who, number>> = { zoe: 150, priya: -150, sam: 90, kai: -90, leo: 30, ava: -30 };
const SEATS: Who[] = ['zoe', 'kai', 'sam', 'leo', 'ava', 'priya'];
const seat = (w: Who) => { const a = ((ANG[w] ?? 0) * Math.PI) / 180; return V(Math.sin(a) * R, 0, Math.cos(a) * R * 0.85); };
const STAGE: Partial<Record<Who, THREE.Vector3>> = { leo: V(-0.95, 0, 2.9), zoe: V(0.95, 0, 2.9) };
const BACK: Partial<Record<Who, 'leo' | 'zoe'>> = { kai: 'leo', sam: 'leo', ava: 'leo', maya: 'leo', priya: 'zoe' };
// six seats around the table; Maya watches from the bar stool behind (the fifth bettor)
const MAYA = V(0, 0, -2.9);
const posOf = (w: Who) => (w === 'maya' ? MAYA : seat(w));
const STAGE_K = (f: number) => Math.min(L(f, DANCE - 10, DANCE + 4), L(f, K.pay - 4, K.pay + 8, 1, 0));

const W = { p: V(0, 9.4, 7.6), t: V(0, 0.6, 0.2) };
const camKeys = (): Key[] => [
  [0, W.p.clone().add(V(0, 0.6, 0.6)), W.t, 46],
  [K.pops, W.p, W.t, 46],
  [DANCE - 1, W.p, W.t, 46],
  [DANCE, V(0, 3.9, 10.6), V(0, 1.7, 1.8), 46], // the dance-off, from the front
  [K.win - 1, V(0, 3.8, 10.2), V(0, 1.7, 1.8), 46],
  [K.win, W.p, W.t, 46],
  [t.total, W.p.clone().add(V(0, 0.3, 0.5)), W.t, 46],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const dancing = f >= DANCE && f < K.pay;
  const won = f >= K.win;
  const eyesOf = (w: Who): Eyes => {
    if (won) return w === 'zoe' || w === 'priya' ? 'happy' : w === 'leo' ? 'closed' : 'wide';
    if (dancing) return w === 'leo' && f >= LEO_SPILL ? 'wide' : w === 'leo' || w === 'zoe' ? 'happy' : f >= LEO_SPILL ? 'happy' : 'open';
    if (f >= K.secret && f < K.q) return 'narrow';
    if (f >= K.think && f < K.reveal) return 'narrow';
    return 'open';
  };
  const center = V(0, 0, 0);
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.35} shake={(x) => (x >= K.win && x < K.win + 8 ? 0.15 : 0)} />
      <color attach="background" args={['#5a2a78']} />
      <ambientLight intensity={0.75} color="#ffd6f4" />
      <hemisphereLight args={['#f3b6ff', '#2a0f40', 0.55]} />
      <directionalLight position={[2, 12, 6]} intensity={0.9} color="#ffe8f6" />
      {/* warm club light top-left + the mirror ball */}
      <pointLight position={[-3.5, 5.5, -1]} intensity={22} distance={12} color="#ffa04d" />
      <pointLight position={[0, 4.6, 0]} intensity={14} distance={9} color="#ff7ad9" />
      <mesh position={[0, 5.2, -0.4]} rotation={[0, f / 30, 0]}><icosahedronGeometry args={[0.45, 1]} /><meshStandardMaterial color="#dfe6f2" metalness={0.9} roughness={0.15} flatShading /></mesh>
      {[...Array(18)].map((_, i) => <Halo key={i} pos={[Math.sin(i * 1.7 + f / 40) * 6, 2.4 + ((i * 37) % 6), -6 - (i % 3) * 2]} color={i % 2 ? '#ff7ad9' : '#7ad0ff'} size={0.9 + (i % 3) * 0.4} o={0.22 + 0.1 * Math.sin(f / 12 + i)} />)}
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[40, 64]} /><meshStandardMaterial color="#3b1a52" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><ringGeometry args={[3.5, 3.62, 96]} /><meshBasicMaterial color="#ECADF6" transparent opacity={0.5} /></mesh>
      {/* the wooden table */}
      <mesh position={[0, 1.0, 0]} scale={[1, 1, 0.8]}><cylinderGeometry args={[1.5, 1.5, 0.14, 64]} /><meshStandardMaterial color="#b07a4a" roughness={0.6} /></mesh>
      <mesh position={[0, 0.48, 0]}><cylinderGeometry args={[0.22, 0.35, 0.96, 24]} /><meshStandardMaterial color="#5a3a22" /></mesh>
      <Phone pos={V(0, 1.12, 0.2)} rotX={-Math.PI / 2} glow={f >= K.pops ? 0.9 : 0.15} s={1.3} screen={f >= K.pops ? '#FFC23D' : '#2a1a3a'} />
      {/* Maya's bar stool */}
      <mesh position={[MAYA.x, 0.4, MAYA.z]}><cylinderGeometry args={[0.35, 0.35, 0.8, 20]} /><meshStandardMaterial color="#2a1238" /></mesh>
      {[...SEATS, 'maya' as Who].map((w, i) => {
        const pop = sp(-14 + i * 2.6, 10, 160, 0.7);
        const duel = w === 'leo' || w === 'zoe';
        const sk = duel ? STAGE_K(f) : 0;
        const p = duel ? seat(w).lerp(STAGE[w]!, sk) : posOf(w);
        const standing = duel && sk > 0.5;
        const ry = standing ? 0 : Math.atan2(center.x - p.x, center.z - p.z);
        const sway = standing ? Math.sin(f / (w === 'zoe' ? 5 : 4)) * (w === 'zoe' ? 0.3 : 0.4) : 0;
        const hop = standing ? Math.abs(Math.sin(f / (w === 'zoe' ? 5 : 3.5))) * 0.22 : 0;
        const cheer = won ? Math.abs(Math.sin(f / 5 + i)) * (w === 'zoe' || w === 'priya' ? 0.45 : 0.1) : 0;
        const laugh = dancing && !duel && f >= LEO_SPILL ? Math.abs(Math.sin(f / 4 + i)) * 0.22 : 0;
        const gold = won && (w === 'zoe' || w === 'priya') ? L(f, K.win, K.win + 8) : 0;
        const dim = won && w === 'leo' ? 0.7 : 0;
        return (
          <group key={w}>
            {w !== 'maya' && <mesh position={[p.x, 0.25, p.z]} scale={Math.min(1, pop)}><cylinderGeometry args={[0.55, 0.6, 0.5, 24]} /><meshStandardMaterial color="#2a1238" /></mesh>}
            <Glowy who={w} pos={p.clone().add(V(0, w === 'maya' ? 0.3 : 0, 0))} rotY={ry} pop={Math.min(1, pop)} hop={hop + cheer + laugh} eyes={eyesOf(w)} lean={sway}
              gaze={[Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seated={!standing} seed={w} dim={dim} gold={gold} />
          </group>
        );
      })}
      {/* the drinks in hand for the dance-off */}
      {dancing && (['leo', 'zoe'] as Who[]).map((w) => {
        const p = STAGE[w]!.clone();
        const spill = w === 'leo' && f >= LEO_SPILL;
        const sw = Math.sin(f / (w === 'zoe' ? 5 : 4)) * (w === 'zoe' ? 0.3 : 0.5);
        return <Cup key={w} pos={p.clone().add(V(0.55 + sw * 0.4, 1.5 + Math.abs(sw) * 0.3, 0.3))} tilt={spill ? Math.min(2.2, (f - LEO_SPILL) * 0.2) : sw * 0.4} s={0.95} />;
      })}
      {f >= LEO_SPILL + 2 && f < K.win && <Bubble text="💦 SPILL" bg="#ffffff" fg="#170530" pos={STAGE.leo!.clone().add(V(0.2, 2.75, 0.3))} s={sp(LEO_SPILL + 2, 9)} scale={1.0} px={96} w={420} />}
      {/* foreshadow: the mirror ball next to Zoe */}
      {f >= 44 && f < K.pops + 20 && <Bubble text="🪩" bg="transparent" pos={seat('zoe').add(V(0.75, 2.7, 0))} s={sp(44, 9)} scale={1.1} px={150} tail={false} w={200} />}
      {/* secret picks: "•••" bubbles around the circle */}
      {f >= K.secret + 6 && f < K.q && (Object.keys(BACK) as Who[]).map((w, i) => <Bubble key={w} text="•••" bg="#ffffff" fg="#170530" pos={posOf(w).add(V(0, 2.75 + (w === 'maya' ? 0.3 : 0), 0))} s={sp(K.secret + 6 + i * 4, 8)} scale={0.6} px={110} w={240} />)}
      {/* the reveal: each pick over each head */}
      {f >= K.four && (Object.keys(BACK) as Who[]).map((w, i) => {
        const pick = BACK[w]!;
        const lose = won && pick === 'leo';
        return <Bubble key={w + 'p'} text={pick === 'leo' ? 'LEO' : 'ZOE'} bg={lose ? '#ff4d6d' : pick === 'leo' ? colors.cyan : '#FFC23D'} fg={lose ? '#fff' : '#170530'} pos={posOf(w).add(V(0, 2.75 + (w === 'maya' ? 0.3 : 0), 0))} s={sp(K.four + i * 4, 8) * L(f, K.joke - 6, K.joke, 1, 0)} scale={0.9} px={100} w={330} />;
      })}
      {f >= K.wedding && f < K.ask + 10 && <Bubble text="🪑💒" bg="transparent" pos={seat('zoe').add(V(0.4, 2.9, 0.3))} s={sp(K.wedding, 9)} scale={2.0} px={140} tail={false} w={360} />}
      {f >= K.ask + 4 && <Bubble text="👉" bg="transparent" pos={V(0, 1.55, 0.6)} s={sp(K.ask + 4, 9)} scale={1.3} px={170} tail={false} w={220} />}
      {won && <Halo pos={(f < K.pay ? STAGE.zoe!.clone() : seat('zoe')).add(V(0, 2.0, 0))} color="#FFC23D" size={3.6 * sp(K.win, 10)} o={0.7} />}
      <Confetti at={K.win} until={K.joke} top={6} spread={5} center={V(0, 0, 0)} />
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

export const U19ClubNight: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1420;
  const duck = (x: number) => (x >= END + 8 ? 0.18 : x >= DANCE && x < K.win ? 0.2 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.07 : 0.11);
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#ECADF6,#582574)' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 46, position: [0, 10.0, 8.2], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.3} />
      <Label from={0} to={K.pops - 2} text="YOU SIT IN A CIRCLE" />
      <RealPhone screen="f3_the-wheel" from={K.pops} to={K.secret} y={520} k={0.5} tilt={-4} />
      <Label from={K.face} to={K.secret} text="2 OF YOU FACE OFF" />
      <RealPhone screen="f4b_call-it" from={K.secret + 2} to={K.q} y={560} k={0.5} tilt={4} />
      <Stamp from={K.sips} to={K.q} text="POINTS… or SIPS 🥤 · 18+" bg="#FFC23D" fg={colors.ink} y={300} size={56} rot={-2} edge="#000" />
      <Stamp from={K.nobody} to={K.q} text="🤫 NOBODY KNOWS WHO BET ON WHO" bg="#0C0C0F" fg="#ffffff" y={430} size={46} rot={2} edge="#000" />
      <Label from={K.q} to={K.card} text="THE CHALLENGE:" />
      <Card from={K.card} to={K.reveal} tag="🥤 PARTY" text="Best dance move with a drink in hand (no spilling!) — the room votes." bg="linear-gradient(160deg,#ff5fa8,#c2185b)" edge="#5a0a2e" y={300} size={66} w={860} tilt={-3} />
      <Stamp from={K.think} to={K.reveal} text="🤔 WHO WOULD YOU BET ON?" bg="#ffffff" fg={colors.ink} y={760} size={58} rot={2} edge="#000" />
      <RealPhone screen="f2_the-upset" from={K.reveal + 2} to={K.underdog} y={560} k={0.5} tilt={-3} />
      <Stamp from={K.four} to={K.underdog} text="4 OF 5 BET ON LEO" bg="#4aa8ff" fg={colors.ink} y={330} size={54} rot={-3} edge="#000" />
      <Stamp from={K.underdog} to={K.win} text="🐶 ZOE = UNDERDOG" y={300} size={80} rot={-5} edge="#000" />
      <Stamp from={K.triple} to={K.win} text="UNDERDOG WINS = ×3" bg="#ffffff" fg={colors.ink} y={460} size={58} rot={3} edge="#000" />
      <BigCard at={K.win} len={14} text={'ZOE\nWINS ×3'} />
      <Flash at={K.win + 14} len={6} max={0.4} color="#FFC23D" />
      <Stamp from={K.pay} to={K.joke} text="×3 FOR ZOE + PRIYA" bg="#FFC23D" fg={colors.ink} y={320} size={64} rot={-3} edge="#000" />
      <Stamp from={K.drinks + 2} to={K.joke} text="DOUBTERS DRINK 🥤" bg="#ff4d6d" fg="#ffffff" y={470} size={60} rot={3} edge="#6b0a26" glow="rgba(255,60,90,0.5)" />
      <OneWord t={t} y={subY} until={END} size={72} gold={['circle.', 'secretly', 'sips.', 'challenge?', 'reveal.', 'Leo.', 'underdog.', 'triple.', 'wins.', 'drinks.', 'wedding.', 'group?']} />
      <EndCard at={END} question="Who's the underdog in your group? 👉 Tag them" seed="u19-end" glow="#582574" audience="dual" qpx={56} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {[0, 1, 2, 3, 4, 5].map((i) => <Sx key={i} n="pop" at={-12 + i * 2.6 + 12} v={0.22} />)}
      <Sx n="ding" at={44} v={0.3} />
      <Sx n="whoosh" at={K.pops} v={0.35} />
      {[0, 1, 2, 3, 4].map((i) => <Sx key={i} n="tick" at={K.secret + 6 + i * 4} v={0.2} />)}
      <Sx n="reveal" at={K.card} v={0.4} />
      <Sx n="riser" at={K.think} v={0.3} />
      {[0, 1, 2, 3, 4].map((i) => <Sx key={i} n="pop" at={K.four + i * 4} v={0.3} />)}
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Fx n="splash" at={LEO_SPILL} v={0.45} />
      <Fx n="boom" at={K.win} v={0.5} />
      <Sx n="jackpot" at={K.win + 2} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 14} v={0.4} />)}
      <Fx n="rimshot" at={K.wedding + 20} v={0.4} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/t19_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U19.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
