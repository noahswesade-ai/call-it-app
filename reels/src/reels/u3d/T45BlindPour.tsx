// Test 45 · "Blindfolded pour" (31 Dec 2026, New Year's Eve). Type B, 3D cast. One idea, three openers.
// Built to the 30 Dec strategy reset (reel-research/STRATEGY_RESET_2026-12-30.md): ~25–29 s, premise first, ONE rule
// (back the underdog = triple) said only at the payoff, payoff at ~55 %, one overlay at a time, a send line, a cast that
// emotes (mouths + blindfolds, new in kit3d). Real Party prompt, word for word: party-1qhcwt9.
// Owner, 31 Dec: yesterday's B and C weren't pushed because they were too similar to A. So every variation is re-staged:
// its own room, palette, camera, subtitle style, music bed, narrator and end question. The story beats are the same.
//   A · odd action first ("We blindfolded the bartender…"), warm living room, low side camera, af_heart, party_bed
//   B · you are the lone backer (POV from your seat, your phone in hand), neon pink room, am_michael, straight_bed
//   C · the ending first (overflow vs perfect pour, then "one minute earlier"), black + gold, high camera, af_bella, t20_bed
import React, { useMemo } from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { EndCard, Fx } from '../kit';
import { colors } from '../../brand/theme';
import TL_A from '../uT45A_timeline.json';
import TL_B from '../uT45B_timeline.json';
import TL_C from '../uT45C_timeline.json';
import { Bubble, CamRig, Card, Chunks, COL, Confetti, Dashes, Flash, Garland, Glowy, Halo, L, OneWord, Phone, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type Mouth, type TL, type Who } from './kit3d';

type Cut = 'A' | 'B' | 'C';
const FIX: Record<string, string> = { 'pour,': 'pour:', 'back': 'backed', 'Underdog,': 'Underdog.', 'wins,': 'wins.' };
const fixT = (raw: TL): TL => ({ ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) });
const TLS: Record<Cut, TL> = { A: fixT(TL_A as TL), B: fixT(TL_B as TL), C: fixT(TL_C as TL) };
export const T45_IDS: Record<string, Cut> = { 'T45A-BlindPour': 'A', 'T45B-BlindPourYou': 'B', 'T45C-BlindPourEnding': 'C' };
export const T45_TOTAL = (id: string) => TLS[T45_IDS[id]].total;

const keysOf = (t: TL) => {
  const v = t.vo;
  return {
    o1: v.o1, clumsy: wAt(t, 'o1', 'clumsy'), o2: v.o2, b1: v.b1, b2: v.b2, b3: v.b3, b3b: v.b3b, b4: v.b4, b4b: v.b4b,
    win: v.b5, under: wAt(t, 'b5', 'underdog'), triple: wAt(t, 'b5', 'triple'), b6: v.b6, b7: v.b7, cta: v.b8,
  };
};
type KK = ReturnType<typeof keysOf>;

// ---------- the set ----------
const JC = V(-0.8, 0.92, -0.35); // Jordan's cup
const KC = V(0.8, 0.92, -0.35); // Kai's cup
const H = 0.62; // glass height
const JORDAN = V(-0.8, 0, -1.05), KAI = V(0.8, 0, -1.05);
const BETTORS: Who[] = ['maya', 'sam', 'ava', 'priya', 'zoe'];
const BPOS: Record<string, THREE.Vector3> = { maya: V(-1.95, 0, -1.0), sam: V(-1.65, 0, -2.15), ava: V(-0.7, 0, -2.5), priya: V(1.65, 0, -2.15), zoe: V(1.95, 0, -1.0) };
const YOU_AC = V(0.7, 0, -2.5); // back row, centre right: the only one on Kai
const LOOK = V(0, 0, -0.5);

type Look = { bg: string; floor: string; wall: string; table: string; amb: number; key: string; rim: string; blind: string; music: string; voice: string; end: string; glow: string };
const LOOKS: Record<Cut, Look> = {
  A: { bg: '#160f2e', floor: '#2a1d4d', wall: '#1d1440', table: '#7a4a2a', amb: 0.75, key: '#ffd9a0', rim: '#ff9a4d', blind: '#C21E3A', music: 'music/party_bed.wav', voice: 'vo/u_T45A.wav', end: "Who's the underdog at YOUR party tonight? 👇", glow: '#5a1a9e' },
  B: { bg: '#22061f', floor: '#2e0a2c', wall: '#2b0a2a', table: '#1a1a24', amb: 0.6, key: '#ff7ad9', rim: '#3ef2e0', blind: '#111111', music: 'music/straight_bed.wav', voice: 'vo/u_T45B.wav', end: 'Who would YOU bet on tonight? 👇', glow: '#a3127a' },
  C: { bg: '#0a0a0a', floor: '#15110a', wall: '#0f0d09', table: '#e9e4d8', amb: 0.7, key: '#ffe2a0', rim: '#FFC23D', blind: '#FFC23D', music: 'music/t20_bed.wav', voice: 'vo/u_T45C.wav', end: "Who's the clumsy one in YOUR group? 👇", glow: '#8a6a10' },
};

// story clock: C opens on the final state (the ending first), then rewinds at b1
const storyF = (cut: Cut, f: number, K: KK) => (cut === 'C' && f < K.b1 ? K.b6 + 24 : f);

const levels = (sf: number, K: KK) => ({
  j: L(sf, K.b3 + 4, K.b3b - 2, 0, 1),
  spill: L(sf, K.b3b - 8, K.b3b + 26, 0, 1),
  k: L(sf, K.b4 + 2, K.b4b + 4, 0, 0.5, (x) => 1 - Math.pow(1 - x, 2.2)),
  kHit: sf >= K.b4b + 4,
});

const Glass: React.FC<{ pos: THREE.Vector3; level: number; hit?: boolean; foam?: number; spill?: number; liquid?: string }> = ({ pos, level, hit, foam = 0, spill = 0, liquid = '#F4D35E' }) => {
  const f = useCurrentFrame();
  const lv = Math.min(1, level);
  return (
    <group position={pos}>
      <mesh position={[0, H / 2, 0]}>
        <cylinderGeometry args={[0.22, 0.19, H, 32, 1, true]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.22} side={THREE.DoubleSide} depthWrite={false} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.012, 0]}><cylinderGeometry args={[0.19, 0.19, 0.024, 32]} /><meshStandardMaterial color="#ffffff" transparent opacity={0.35} /></mesh>
      {lv > 0.01 && (
        <mesh position={[0, 0.024 + (H - 0.03) * lv / 2, 0]}>
          <cylinderGeometry args={[0.19 + 0.03 * lv, 0.185, (H - 0.03) * lv, 32]} />
          <meshStandardMaterial color={liquid} emissive={liquid} emissiveIntensity={0.35} transparent opacity={0.9} />
        </mesh>
      )}
      {/* the halfway line */}
      <mesh position={[0, H / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.212, 0.014, 8, 40]} />
        <meshBasicMaterial color={hit ? (Math.floor(f / 4) % 2 ? '#5FD38A' : '#b9ffd0') : '#ffffff'} />
      </mesh>
      {hit && <Halo pos={[0, H / 2, 0.1]} color="#5FD38A" size={1.4} o={0.7} />}
      {foam > 0.01 && (
        <mesh position={[0, H + 0.02, 0]} scale={[1, 0.5 * foam, 1]}><sphereGeometry args={[0.24, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#fff8e0" /></mesh>
      )}
      {spill > 0.01 && (
        <>
          <mesh position={[0, 0.006, 0.05]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.25 + 0.42 * spill, 40]} /><meshStandardMaterial color={liquid} emissive={liquid} emissiveIntensity={0.25} transparent opacity={0.85} /></mesh>
          {[0, 1, 2].map((i) => <mesh key={i} position={[(i - 1) * 0.12, H * (1 - ((f / 10 + i * 0.33) % 1)), 0.21]}><sphereGeometry args={[0.03, 8, 6]} /><meshBasicMaterial color={liquid} /></mesh>)}
        </>
      )}
    </group>
  );
};

/** Champagne bottle; side = +1 sits right of the glass and pours leftwards. tilt 0..1. */
const Bottle: React.FC<{ cup: THREE.Vector3; side: 1 | -1; tilt: number; pour: boolean; surfY: number; wobble?: number }> = ({ cup, side, tilt, pour, surfY, wobble = 0 }) => {
  const f = useCurrentFrame();
  const th = side * (tilt * 2.05 + Math.sin(f / 3) * wobble);
  const lift = Math.min(1, tilt * 2.5);
  const c = V(cup.x + side * (0.5 - 0.16 * lift), cup.y + 0.23 + (H + 0.27) * lift, cup.z + 0.05);
  const mouth = V(c.x - Math.sin(th) * 0.46, c.y + Math.cos(th) * 0.46, c.z);
  return (
    <>
      <group position={c} rotation={[0, 0, th]}>
        <mesh><cylinderGeometry args={[0.11, 0.11, 0.42, 24]} /><meshStandardMaterial color="#1f5c3a" metalness={0.3} roughness={0.25} /></mesh>
        <mesh position={[0, 0.21, 0]}><sphereGeometry args={[0.11, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#1f5c3a" metalness={0.3} roughness={0.25} /></mesh>
        <mesh position={[0, 0.36, 0]}><cylinderGeometry args={[0.042, 0.05, 0.2, 16]} /><meshStandardMaterial color="#FFC23D" metalness={0.7} roughness={0.25} /></mesh>
        <mesh position={[0, -0.02, 0.105]}><planeGeometry args={[0.15, 0.13]} /><meshStandardMaterial color="#f4ead2" /></mesh>
      </group>
      {pour && mouth.y > surfY && (
        <mesh position={[mouth.x, (mouth.y + surfY) / 2, mouth.z]}>
          <cylinderGeometry args={[0.022, 0.03, mouth.y - surfY, 8]} />
          <meshStandardMaterial color="#F4D35E" emissive="#F4D35E" emissiveIntensity={0.5} transparent opacity={0.9} />
        </mesh>
      )}
    </>
  );
};

const camKeys = (cut: Cut, K: KK): Key[] => {
  if (cut === 'A') {
    const wide = { p: V(0.3, 3.3, 7.9), t: V(0, 1.75, -0.8) };
    return [
      [0, V(-0.75, 1.85, 1.5), V(-0.8, 1.7, -1.05), 40],
      [K.clumsy - 4, V(-0.6, 1.85, 1.6), V(-0.8, 1.7, -1.05), 40],
      [K.clumsy + 4, V(0.75, 1.85, 1.55), V(0.8, 1.7, -1.05), 40],
      [K.o2 + 6, V(0.6, 1.9, 1.7), V(0.8, 1.65, -1.05), 40],
      [K.o2 + 30, wide.p, wide.t, 46],
      [K.b3 - 4, wide.p, wide.t, 46],
      [K.b3 + 8, V(-1.5, 1.9, 3.4), V(-0.8, 1.35, -0.6), 42],
      [K.b4 - 4, V(-1.4, 1.9, 3.5), V(-0.8, 1.35, -0.6), 42],
      [K.b4 + 8, V(1.5, 1.9, 3.4), V(0.8, 1.35, -0.6), 42],
      [K.win - 2, V(1.4, 1.9, 3.5), V(0.8, 1.35, -0.6), 42],
      [K.win + 10, wide.p, wide.t, 46],
      [K.cta, V(-0.3, 3.5, 8.3), wide.t, 46],
    ];
  }
  if (cut === 'B') {
    const eye = V(0, 2.25, 5.6);
    return [
      [0, eye, V(-0.7, 1.85, -1.2), 50],
      [K.o2, eye, V(0.7, 1.85, -1.1), 50],
      [K.b1, eye, V(0, 1.8, -0.8), 54],
      [K.b3, eye, V(0, 1.8, -0.8), 54],
      [K.b3 + 10, V(-0.2, 2.1, 4.2), V(-0.8, 1.3, -0.5), 46],
      [K.b4 - 2, V(-0.2, 2.1, 4.2), V(-0.8, 1.3, -0.5), 46],
      [K.b4 + 10, V(0.2, 2.1, 4.2), V(0.8, 1.3, -0.5), 46],
      [K.win, V(0.2, 2.1, 4.2), V(0.8, 1.3, -0.5), 46],
      [K.win + 8, V(0, 2.5, 5.9), V(0, 1.85, -0.9), 56],
      [K.cta, V(0, 2.5, 6.0), V(0, 1.8, -0.9), 56],
    ];
  }
  const high = { p: V(0, 5.6, 7.6), t: V(0, 1.55, -0.8) };
  return [
    [0, V(0, 2.35, 5.2), V(0, 1.5, -0.6), 40],
    [K.o2 - 2, V(0, 2.3, 4.8), V(0, 1.5, -0.6), 40],
    [K.o2 + 2, V(1.2, 2.0, 2.6), V(0.8, 1.55, -0.9), 40],
    [K.b1 - 1, V(1.1, 2.0, 2.5), V(0.8, 1.55, -0.9), 40],
    [K.b1, high.p, high.t, 44],
    [K.b3 - 2, high.p, high.t, 44],
    [K.b3 + 10, V(-0.8, 3.4, 3.2), V(-0.8, 1.2, -0.5), 42],
    [K.b4 - 2, V(-0.8, 3.4, 3.2), V(-0.8, 1.2, -0.5), 42],
    [K.b4 + 10, V(0.8, 3.4, 3.2), V(0.8, 1.2, -0.5), 42],
    [K.win, V(0.8, 3.4, 3.2), V(0.8, 1.2, -0.5), 42],
    [K.win + 10, high.p, high.t, 46],
    [K.cta, V(0, 5.9, 8.0), high.t, 46],
  ];
};

const Scene: React.FC<{ cut: Cut; K: KK }> = ({ cut, K }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const lk = LOOKS[cut];
  const sf = storyF(cut, f, K);
  const lv = levels(sf, K);
  const won = sf >= K.win;
  const drink = sf >= K.b6;
  // blindfolds: A ties them on in the opener; B/C have them on from the start of the story
  const jOn = cut === 'A' ? sp(K.o1 + 8, 12) : 1;
  const kOn = cut === 'A' ? sp(K.clumsy, 12) : 1;
  const off = won ? 1 - L(sf, K.win, K.win + 8) : 1;
  const jMouth: Mouth = won ? 'frown' : sf >= K.b3b - 6 ? 'o' : 'smile';
  const kMouth: Mouth = won ? 'grin' : sf >= K.b4 ? 'flat' : 'o';
  const pre = (w: Who) => (cut !== 'C' || f >= K.b1 ? (w === 'jordan' ? jOn : kOn) : 0);
  const youPos = YOU_AC;
  const betK = L(sf, K.b2 + 4, K.b2 + 28);
  const camShake = (x: number) => (x >= K.win && x < K.win + 8 ? (cut === 'B' ? 0.12 : 0.06) : cut === 'B' ? 0.015 : 0);
  const keys = useMemo(() => camKeys(cut, K), [cut, K]);
  return (
    <>
      <CamRig keys={keys} drift={cut === 'B' ? 0.9 : 0.25} shake={camShake} />
      <color attach="background" args={[lk.bg]} />
      <ambientLight intensity={lk.amb} />
      <pointLight position={[0, 4.2, 2.2]} intensity={cut === 'C' ? 40 : 26} color={lk.key} distance={14} />
      <pointLight position={[-3.2, 2.4, -2.5]} intensity={18} color={lk.rim} distance={10} />
      <pointLight position={[3.2, 2.4, -2.5]} intensity={cut === 'B' ? 18 : 10} color={cut === 'B' ? '#ff4fd8' : lk.rim} distance={10} />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[40, 40]} /><meshStandardMaterial color={lk.floor} roughness={0.9} /></mesh>
      <mesh position={[0, 4, -4.2]}><planeGeometry args={[40, 12]} /><meshStandardMaterial color={lk.wall} roughness={0.95} /></mesh>
      {cut === 'A' && <Garland from={V(-4, 3.1, -4.0)} to={V(4, 3.1, -4.0)} n={22} sag={0.7} seed="t45a" />}
      {cut === 'B' && (
        <>
          <mesh position={[0, 3.0, -4.1]}><torusGeometry args={[1.25, 0.06, 12, 64]} /><meshBasicMaterial color="#ff4fd8" /></mesh>
          <Halo pos={[0, 3.0, -4.0]} color="#ff4fd8" size={4.5} o={0.35} />
          <mesh position={[0, 3.0, -4.1]}><torusGeometry args={[0.8, 0.05, 12, 64]} /><meshBasicMaterial color="#3ef2e0" /></mesh>
        </>
      )}
      {cut === 'C' && [-3, -1.5, 1.5, 3].map((x, i) => <Halo key={i} pos={[x, 3.2 + (i % 2) * 0.5, -4.0]} color="#FFC23D" size={1.6} o={0.35 + 0.2 * Math.sin(f / 9 + i)} />)}
      {/* the table */}
      <mesh position={[0, 0.88, -0.45]}><boxGeometry args={[3.0, 0.08, 1.25]} /><meshStandardMaterial color={lk.table} roughness={0.5} /></mesh>
      <mesh position={[0, 0.44, -0.45]}><boxGeometry args={[2.7, 0.84, 1.0]} /><meshStandardMaterial color={new THREE.Color(lk.table).multiplyScalar(0.55)} roughness={0.7} /></mesh>
      {/* the duel */}
      <Glowy who="jordan" pos={JORDAN} look={V(-0.8, 0, 1)} pop={1} seated={false} scale={1.12} eyes={won ? 'wide' : 'open'} mouth={jMouth} blind={pre('jordan') * off} blindColor={lk.blind} dim={won ? 0.45 : 0} seed="j45" />
      <Glowy who="kai" pos={KAI} look={V(0.8, 0, 1)} pop={1} seated={false} scale={1.12} eyes={won ? 'happy' : 'open'} mouth={kMouth} blind={pre('kai') * off} blindColor={lk.blind} hop={won ? Math.abs(Math.sin((sf - K.win) / 4)) * 0.35 : 0} seed="k45" />
      <Glass pos={JC} level={lv.j} foam={L(sf, K.b3b - 10, K.b3b)} spill={lv.spill} />
      <Glass pos={KC} level={lv.k} hit={lv.kHit} />
      <Bottle cup={JC} side={1} tilt={sf < K.b3b + 4 ? L(sf, K.b3 - 6, K.b3 + 4) : 1 - L(sf, K.b3b + 4, K.b3b + 14)} pour={sf > K.b3 + 2 && sf < K.b3b + 6} surfY={JC.y + 0.02 + (H - 0.03) * Math.min(1, lv.j)} />
      <Bottle cup={KC} side={-1} tilt={sf < K.b4b + 4 ? L(sf, K.b4 - 4, K.b4 + 4) * 0.85 : 0.85 - 0.85 * L(sf, K.b4b + 4, K.b4b + 14)} pour={sf > K.b4 + 2 && sf < K.b4b + 4} wobble={sf > K.b4 && sf < K.b4b ? 0.06 : 0} surfY={KC.y + 0.02 + (H - 0.03) * lv.k} />
      {/* the room: five bettors back the bartender */}
      {BETTORS.map((w, i) => {
        const p = BPOS[w];
        const e: Eyes = won ? 'wide' : 'open';
        const m: Mouth = drink ? 'frown' : won ? 'o' : sf >= K.b3b ? 'grin' : 'smile';
        return (
          <React.Fragment key={w}>
            <Glowy who={w} pos={p} look={LOOK} pop={Math.min(1, sp(-10 + i * 2, 12))} seated={false} eyes={e} mouth={m} dim={won ? 0.5 : 0} seed={`b45${w}`} hop={!won && sf >= K.b3b && sf < K.b4 ? Math.abs(Math.sin(sf / 4 + i)) * 0.15 : 0} />
            {sf >= K.b2 && sf < K.win && <Phone pos={p.clone().add(V(0, 1.15, 0.35))} rotY={Math.atan2(-p.x, -p.z)} rotX={-0.3} s={sp(K.b2 + i * 3, 9) * 0.75} screen={COL.jordan} />}
            <Dashes a={p.clone().add(V(0, 1.2, 0))} b={JORDAN.clone().add(V(0, 1.5, 0))} k={sf < K.win ? betK : 0} color={COL.jordan} n={12} arc={0.4} />
            {drink && <Bubble text="3 SIPS" bg="#ff4d6d" fg="#ffffff" pos={p.clone().add(V(0, 2.3, 0))} s={sp(K.b6 + i * 3, 9)} scale={0.9} px={72} w={330} />}
          </React.Fragment>
        );
      })}
      {/* you (A, C): the only one on Kai */}
      {cut !== 'B' && (
        <>
          <Glowy who="leo" pos={youPos} look={LOOK} pop={Math.min(1, sp(-4, 12))} seated={false} eyes={won ? 'happy' : 'open'} mouth={won ? 'grin' : sf >= K.b3b ? 'flat' : 'smile'} hop={won ? Math.abs(Math.sin(sf / 4)) * 0.3 : 0} seed="you45" />
          {sf >= K.b2 && <Bubble text="YOU" bg="#ffffff" fg="#170530" pos={youPos.clone().add(V(0, 2.25, 0))} s={sp(K.b2 + 20, 9)} scale={0.9} px={84} w={240} />}
          <Dashes a={youPos.clone().add(V(0, 1.2, 0))} b={KAI.clone().add(V(0, 1.5, 0))} k={sf < K.win ? L(sf, K.b2 + 20, K.b2 + 34) : 0} color={COL.kai} n={14} arc={0.5} pulse={1} />
        </>
      )}
      {/* B: your phone, in your hand, bottom right of your view */}
      {sf >= K.b2 + 34 && sf < K.win && <Bubble text="UNDERDOG" bg={COL.kai} fg="#170530" pos={KAI.clone().add(V(0, 2.5, 0))} s={sp(K.b2 + 34, 9)} scale={1.1} px={76} w={560} />}
      {won && <Halo pos={KAI.clone().add(V(0, 1.7, 0))} color="#FFC23D" size={3.0 * sp(K.win, 10)} o={0.6} />}
      <Confetti at={K.win} until={K.cta + 10} top={5} spread={5} center={V(0.6, 0, -0.6)} />
      {cut === 'C' && f < K.b1 && <Confetti at={0} until={K.b1} top={4} spread={4} center={V(0.6, 0, -0.6)} />}
    </>
  );
};

const subY = (cut: Cut) => () => (cut === 'A' ? 1210 : cut === 'B' ? 1260 : 1170);

const T45: React.FC<{ cut: Cut }> = ({ cut }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = TLS[cut];
  const K = useMemo(() => keysOf(t), [t]);
  const lk = LOOKS[cut];
  const END = K.cta - 2;
  const cardOn = f >= K.b1 && f < K.b2;
  const duck = (x: number) => (x >= END + 8 ? 0.16 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.06 : 0.11);
  const gold = ['bartender', 'bartender…', 'clumsy', 'spills', 'everything.', 'mistake.', 'much.', 'line.', 'triple', 'sips.', 'underdog:', 'friend.'];
  const Subs = cut === 'B' ? OneWord : Chunks;
  return (
    <AbsoluteFill style={{ background: lk.bg }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 46, position: [0, 2.5, 5], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene cut={cut} K={K} />
        </ThreeCanvas>
      )}
      <Vignette o={cut === 'B' ? 0.6 : 0.45} />
      {!cardOn && f < END && (cut === 'B'
        ? <OneWord t={t} y={subY(cut)} until={END} size={80} gold={gold} />
        : <Subs t={t} y={subY(cut)} until={END} caps={cut === 'C'} size={cut === 'C' ? 76 : 74} gold={gold} />)}
      {cut === 'A' && <Card from={K.b1} to={K.b2} tag="PARTY" text="Blindfolded pour: pour a drink to the halfway line with eyes closed. Closest wins." bg="linear-gradient(160deg,#ff4d6d,#b3123a)" edge="#4a0016" y={300} size={62} w={880} tilt={-3} />}
      {cut === 'B' && <Card from={K.b1} to={K.b2} tag="PARTY" text="Blindfolded pour: pour a drink to the halfway line with eyes closed. Closest wins." bg="linear-gradient(160deg,#ff4fd8,#7a0d6a)" edge="#2b0028" y={330} size={60} w={860} tilt={2} outDir={1} />}
      {cut === 'C' && <Card from={K.b1 + 24} to={K.b2} tag="PARTY" text="Blindfolded pour: pour a drink to the halfway line with eyes closed. Closest wins." bg="linear-gradient(160deg,#ffd45c,#c89400)" edge="#3a2a00" fg="#170530" y={280} size={60} w={880} tilt={-2} />}
      {cut === 'B' && <RealPhone screen="f1_bet-on-your-friends" from={K.o2} to={K.b1} y={820} k={0.42} tilt={-6} x={250} />}
      {cut === 'C' && <><Flash at={K.b1 - 4} len={10} /><Stamp from={K.b1} to={K.b1 + 24} text="⏪ ONE MINUTE EARLIER" bg="#111" fg="#FFC23D" y={380} size={64} rot={-3} edge="#FFC23D" glow="rgba(255,194,61,0.3)" /></>}
      <Stamp from={K.triple} to={K.b6} text="KAI WINS · ×3 🐶" bg={cut === 'B' ? '#3ef2e0' : colors.gold} fg={colors.ink} y={cut === 'C' ? 300 : 330} size={84} rot={-5} />
      <RealPhone screen="f2_the-upset" from={K.b7 - 4} to={END} y={300} k={0.42} tilt={4} x={cut === 'B' ? -250 : 250} />
      <EndCard at={END} question={lk.end} seed={`t45${cut}-end`} glow={lk.glow} audience="dual" qpx={58} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {cut === 'A' && <><Sx n="pop" at={K.o1 + 8} v={0.4} /><Sx n="pop" at={K.clumsy} v={0.4} /><Fx n="swoosh2" at={K.o2 + 6} v={0.3} /></>}
      {cut === 'B' && <><Sx n="coin" at={K.o2 + 10} v={0.4} /><Sx n="whoosh" at={K.b1 - 4} v={0.3} /></>}
      {cut === 'C' && <><Sx n="jackpot" at={2} v={0.3} /><Fx n="scratch" at={K.b1 - 6} v={0.45} /><Sx n="whoosh" at={K.b1} v={0.35} /></>}
      <Fx n="thunk" at={K.b1 + (cut === 'C' ? 24 : 0)} v={0.35} />
      {[0, 1, 2, 3, 4].map((i) => <Sx key={i} n="tick" at={K.b2 + 4 + i * 3} v={0.25} />)}
      <Sx n="underdog" at={K.b2 + 34} v={0.4} />
      <Fx n="slosh" at={K.b3 + 4} v={0.45} />
      <Fx n="splash" at={K.b3b - 6} v={0.5} />
      <Fx n="buzzer" at={K.b3b + 2} v={0.3} />
      <Fx n="drip" at={K.b4 + 2} v={0.4} />
      <Fx n="drip" at={K.b4 + 18} v={0.35} />
      <Sx n="ding" at={K.b4b + 4} v={0.5} />
      <Fx n="thunk" at={K.win} v={0.45} />
      <Sx n="jackpot" at={K.win + 2} v={0.45} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.b6 + 8 + i * 10} v={0.4} />)}
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile(lk.music)} volume={duck} name="score" />
      <Audio src={staticFile(lk.voice)} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};

export const T45A: React.FC = () => <T45 cut="A" />;
export const T45B: React.FC = () => <T45 cut="B" />;
export const T45C: React.FC = () => <T45 cut="C" />;
export const T45_COMPS = [
  { id: 'T45A-BlindPour', component: T45A },
  { id: 'T45B-BlindPourYou', component: T45B },
  { id: 'T45C-BlindPourEnding', component: T45C },
];
