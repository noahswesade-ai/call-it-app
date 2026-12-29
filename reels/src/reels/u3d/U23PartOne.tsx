// U23 · "Party games to play with friends · Part 1: Underdog" (29 Dec 2026).
// Format copy of the 9M-view What's That Game top-down table explainer (RANKED_BACKLOG #29, ig_whatsthatgame__DhIf3_JT4kK):
// off-white page, one round table seen from above with the players around it, cold open on the juiciest rule, a
// handwritten series title card ("… Part 1"), then one sentence per caption in dark-red condensed caps = the voice
// word for word, a red dashed line for the face-off, a rubber-stamp at the payoff. Ours: the underdog ×3 rule is the
// cold open, a real Party prompt word for word (bottle-cap shuffleboard, perfect from above), Ava the underdog wins.
import React, { useMemo } from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U23 from '../uU23_timeline.json';
import { Bubble, CamRig, COL, Confetti, Dashes, Glowy, Halo, L, Phone, RealPhone, Stamp, Sx, useSp, V, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const raw = TL_U23 as TL;
const t: TL = raw;
export const U23_ID = 'U23-PartOne';
export const U23_TOTAL = t.total;
const v = t.vo;

const K = {
  cold: v.h1, win0: wAt(t, 'h1', 'win'), triple0: wAt(t, 'h1', 'triple.'),
  title: v.h2, part: wAt(t, 'h2', 'Part'),
  mission: v.h3, face: v.h4, bets: v.h5, sips: wAt(t, 'h5', 'sips.'),
  card: v.h6, flick: wAt(t, 'h6', 'Flick'),
  only: v.h7, under: wAt(t, 'h7', 'underdog.'),
  win: v.h8, drinks: wAt(t, 'h8', 'drinks'),
  final: v.h9, six: wAt(t, 'h9', 'six.'),
  cta: v.h10,
};
const END = K.cta - 2;
const TITLE_END = K.mission;

// one caption per line, exactly the voice (their dark-red caps on top)
const CAP: Record<string, string> = {
  h1: 'IF ⅓ OF THE ROOM OR LESS BACKS YOU… AND YOU WIN… YOU ALL GET ×3!',
  h3: 'YOUR MISSION: BACK THE WINNER!',
  h4: 'TWO PLAYERS FACE OFF.',
  h5: 'EVERYONE ELSE BETS ON THEIR PHONE. POINTS… OR SIPS.',
  h6: 'BOTTLE-CAP SHUFFLEBOARD: FLICK A CAP ALONG THE TABLE. CLOSEST TO THE EDGE WITHOUT FALLING OFF WINS.',
  h7: 'ONLY 2 OF 6 BACKED AVA. SHE\'S THE UNDERDOG!',
  h8: 'AVA WINS: ×3 FOR HER AND HER BACKERS. EVERYONE WHO DOUBTED DRINKS 3 SIPS.',
  h9: 'FINAL ROUND? IT COUNTS DOUBLE. THAT\'S ×6!',
};

const ALL: Who[] = ['ava', 'leo', 'kai', 'maya', 'sam', 'priya', 'jordan', 'zoe'];
const ANG: Record<string, number> = { ava: 90, leo: -90, kai: -40, maya: 40, sam: 140, priya: -140, jordan: 180, zoe: 0 };
const R = 2.45;
const seat = (w: Who, r = R) => { const a = (ANG[w] * Math.PI) / 180; return V(Math.sin(a) * r, 0, -Math.cos(a) * r); };
const BACK: Partial<Record<Who, 'ava' | 'leo'>> = { kai: 'leo', maya: 'ava', sam: 'leo', priya: 'ava', jordan: 'leo', zoe: 'leo' };

const TOP = { p: V(0, 14.5, 2.2), t: V(0, 0, -0.9) };
const camKeys = (): Key[] => [
  [0, TOP.p, TOP.t, 42],
  [K.card - 1, TOP.p, TOP.t, 42],
  [K.flick, V(0, 11.0, 1.8), V(0, 0, -1.2), 42], // lean in on the caps
  [K.only - 1, V(0, 10.8, 1.8), V(0, 0, -1.25), 42],
  [K.only, TOP.p, TOP.t, 42],
  [t.total, TOP.p, TOP.t, 42],
];

// two caps slide from each player's side towards the far edge (z = -1.55): Leo's flies off, Ava's stops at the edge
const capPos = (who: 'ava' | 'leo', f: number) => {
  const s0 = K.flick + (who === 'leo' ? 6 : 30);
  const k = L(f, s0, s0 + 22, 0, 1, (x) => 1 - (1 - x) * (1 - x));
  const x = who === 'leo' ? -0.45 : 0.45;
  const zEnd = who === 'leo' ? -1.95 : -1.45;
  const z = 1.2 + (zEnd - 1.2) * k;
  const fall = who === 'leo' ? L(f, s0 + 16, s0 + 30, 0, 1) : 0;
  return V(x, 0.92 - fall * 0.9, z - fall * 0.3);
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const won = f >= K.win;
  const eyesOf = (w: Who): Eyes => {
    if (won) return w === 'ava' || BACK[w] === 'ava' ? 'happy' : w === 'leo' ? 'closed' : 'wide';
    if (f >= K.flick && f < K.only) return 'wide';
    return 'open';
  };
  const faceOn = f >= K.face || f < K.title;
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.15} shake={(x) => (x >= K.win && x < K.win + 6 ? 0.08 : 0)} />
      <color attach="background" args={['#F8F6F0']} />
      <ambientLight intensity={1.15} />
      <directionalLight position={[2, 12, 4]} intensity={0.6} />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[60, 60]} /><meshBasicMaterial color="#F8F6F0" /></mesh>
      {/* the round table: white top, thick black outline (their doodle look) */}
      <mesh position={[0, 0.85, 0]}><cylinderGeometry args={[1.6, 1.6, 0.1, 72]} /><meshBasicMaterial color="#ffffff" /></mesh>
      <mesh position={[0, 0.91, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[1.56, 1.66, 96]} /><meshBasicMaterial color="#111111" side={THREE.DoubleSide} /></mesh>
      {ALL.map((w, i) => {
        const pop = sp(-14 + i * 2, 10, 160, 0.7);
        const p = seat(w);
        const ry = Math.atan2(-p.x, -p.z);
        const cheer = won ? Math.abs(Math.sin(f / 5 + i)) * (w === 'ava' || BACK[w] === 'ava' ? 0.4 : 0) : 0;
        const gold = won && (w === 'ava' || BACK[w] === 'ava') ? L(f, K.win, K.win + 8) : 0;
        return <Glowy key={w} who={w} pos={p} rotY={ry} pop={Math.min(1, pop)} hop={cheer} eyes={eyesOf(w)} gaze={[0, -0.6]} seated seed={w} gold={gold} dim={won && BACK[w] === 'leo' ? 0.5 : won && w === 'leo' ? 0.6 : 0} />;
      })}
      {/* the face-off line */}
      {faceOn && <Dashes a={seat('leo', 1.5).add(V(0, 0.95, 0))} b={seat('ava', 1.5).add(V(0, 0.95, 0))} k={L(f, f < K.title ? 6 : K.face, (f < K.title ? 6 : K.face) + 14)} color="#B82028" n={18} r={0.06} arc={0} />}
      {/* each bettor's phone on the table edge */}
      {f >= K.bets && (Object.keys(BACK) as Who[]).map((w, i) => { const p = seat(w, 1.25); return <Phone key={w} pos={p.add(V(0, 0.95, 0))} rotY={Math.atan2(-p.x, -p.z)} rotX={-1.5} s={sp(K.bets + i * 3, 8) * 0.9} screen={f >= K.only ? COL[BACK[w]!] : '#4aa8ff'} />; })}
      {/* the caps + the edge target */}
      {f >= K.card && <mesh position={[0, 0.915, -1.5]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.0, 0.06, 3]} /><meshBasicMaterial color="#B82028" /></mesh>}
      {f >= K.card && (['leo', 'ava'] as const).map((w) => { const p = capPos(w, f); return <mesh key={w} position={p} rotation={[0, f / 3, 0]}><cylinderGeometry args={[0.16, 0.16, 0.06, 20]} /><meshStandardMaterial color={COL[w]} metalness={0.5} roughness={0.3} /></mesh>; })}
      {f >= K.flick + 30 && f < K.only && <Bubble text="💨 OFF!" bg="#ffffff" fg="#B82028" pos={V(-0.6, 1.6, -1.8)} s={sp(K.flick + 30, 8)} scale={1.2} px={84} w={300} />}
      {f >= K.flick + 52 && f < K.only && <Bubble text="📏 EDGE!" bg="#ffffff" fg="#1b1446" pos={V(0.7, 1.6, -1.6)} s={sp(K.flick + 52, 8)} scale={1.2} px={84} w={330} />}
      {/* the bets revealed */}
      {f >= K.only && (Object.keys(BACK) as Who[]).map((w, i) => {
        const pick = BACK[w]!;
        const lose = won && pick === 'leo';
        return <Bubble key={w} text={won ? (lose ? '🥤🥤🥤' : '×3') : pick.toUpperCase()} bg={lose ? '#ff4d6d' : won ? '#FFC23D' : COL[pick]} fg={lose ? '#fff' : '#170530'} pos={seat(w, R + 0.1).add(V(0, 2.6, 0))} s={sp(K.only + i * 3, 8)} scale={1.35} px={96} w={340} />;
      })}
      {(won || (f >= K.win0 && f < K.title)) && <Halo pos={seat('ava').add(V(0, 2.0, 0))} color="#FFC23D" size={3.2 * sp(won ? K.win : K.win0, 10)} o={0.7} />}
      <Confetti at={K.final} until={END} top={7} spread={4} center={V(0, 0, 0)} />
    </>
  );
};

/** Their caption: dark-red condensed caps, top of frame, the full sentence the voice reads. */
const TopCap: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= END || (f >= K.title && f < TITLE_END)) return null;
  const ids = Object.keys(CAP).filter((id) => f >= v[id] - 2);
  const id = ids[ids.length - 1];
  if (!id) return null;
  const text = CAP[id];
  const size = text.length > 80 ? 60 : text.length > 50 ? 70 : 82;
  return (
    <div style={{ position: 'absolute', top: 230, left: 70, width: 940, textAlign: 'center', fontFamily: '"Bebas Neue", "Oswald", Impact, sans-serif', fontStretch: 'condensed', fontWeight: 800, fontSize: size, lineHeight: 1.05, color: '#B82028', letterSpacing: '0.01em' }}>{text}</div>
  );
};

/** The handwritten series title card, written on word by word. */
const TitleCard: React.FC = () => {
  const f = useCurrentFrame();
  if (f < K.title || f >= TITLE_END) return null;
  const words = ['Party', 'games', 'to play', 'with', 'FRIENDS!!!'];
  const k = f - K.title;
  const part = f >= K.part;
  return (
    <AbsoluteFill style={{ background: '#ffffff', alignItems: 'center', justifyContent: 'center' }}>
      {!part ? (
        <div style={{ fontFamily: '"Permanent Marker", "Marker Felt", "Comic Sans MS", cursive', fontSize: 130, lineHeight: 1.05, color: '#111', textAlign: 'center', transform: 'rotate(-4deg)' }}>
          {words.map((w, i) => <div key={w} style={{ opacity: k >= i * 7 ? 1 : 0, marginLeft: (i % 2) * 90 }}>{w}</div>)}
        </div>
      ) : (
        <div style={{ fontFamily: '"Permanent Marker", "Marker Felt", "Comic Sans MS", cursive', color: '#111', textAlign: 'center', transform: 'rotate(-3deg)' }}>
          <div style={{ fontSize: 120 }}>Part 1</div>
          <div style={{ fontSize: 170, color: '#5a1a9e', opacity: L(f, K.part + 14, K.part + 18) }}>Underdog</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const U23PartOne: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const duck = (x: number) => (x >= END + 8 ? 0.16 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.06 : 0.1);
  return (
    <AbsoluteFill style={{ background: '#F8F6F0' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 42, position: [0, 9.6, 1.6], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <TopCap />
      <TitleCard />
      <Stamp from={K.triple0} to={K.title} text="×3!" bg="#B82028" fg="#ffffff" y={1450} size={130} rot={-8} edge="#5a0a10" glow="rgba(184,32,40,0.35)" />
      <Stamp from={K.under} to={K.win} text="🐶 UNDERDOG" bg="transparent" fg="#B82028" y={1450} size={110} rot={-6} />
      <Stamp from={K.win} to={K.final} text="AVA WINS ×3" bg="#B82028" fg="#ffffff" y={1420} size={90} rot={-6} edge="#5a0a10" glow="rgba(184,32,40,0.35)" />
      <Stamp from={K.drinks} to={K.final} text="DOUBTERS DRINK 🥤🥤🥤" bg="#ffffff" fg="#B82028" y={1580} size={56} rot={3} edge="#B82028" glow="rgba(0,0,0,0)" />
      <Stamp from={K.six} to={END} text="FINAL ROUND ×2 → ×6" bg="#FFC23D" fg={colors.ink} y={1450} size={76} rot={-5} edge="#000" />
      <RealPhone screen="f2_the-upset" from={K.win + 20} to={K.final} y={760} k={0.36} tilt={5} x={300} />
      <EndCard at={END} question="Who's the underdog at YOUR table? 👇" seed="u23-end" glow="#5a1a9e" audience="dual" qpx={58} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      <Sx n="pop" at={K.win0} v={0.35} />
      <Fx n="thunk" at={K.triple0} v={0.5} />
      <Fx n="scratch" at={K.title} v={0.3} />
      <Sx n="ding" at={K.part} v={0.35} />
      {ALL.map((_, i) => <Sx key={i} n="pop" at={TITLE_END + i * 2} v={0.18} />)}
      <Fx n="swoosh2" at={K.face} v={0.35} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Sx key={i} n="tick" at={K.bets + i * 3} v={0.25} />)}
      <Fx n="tick2" at={K.flick + 6} v={0.5} />
      <Fx n="clatter" at={K.flick + 24} v={0.4} />
      <Fx n="tick2" at={K.flick + 30} v={0.5} />
      <Sx n="land" at={K.flick + 50} v={0.4} />
      <Sx n="underdog" at={K.under} v={0.45} />
      <Fx n="thunk" at={K.win} v={0.5} />
      <Sx n="jackpot" at={K.win + 2} v={0.45} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 6 + i * 10} v={0.4} />)}
      <Sx n="fanfare" at={K.six} v={0.35} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/blink_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U23.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
