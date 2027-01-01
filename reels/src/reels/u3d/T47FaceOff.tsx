// Test 47 · "Who cracks first" (1 Jan 2027). Type B, 3D cast, party. ONE broad concept, TWO reels that share nothing else.
// Owner, 1 Jan: Test 45's B and C were held back as too similar to A (same cast, set, props, body lines, card and app screen).
// So these two share NO character in the same role, NO set, NO sentence, NO bank prompt, NO voice, NO music, NO app screen.
//   A · T47A-BreathHold   "Who can hold their breath the longest?" (Physical). Night rooftop, skyline, low close camera,
//       bm_george, blink_bed, lower-case chunks. Sam (the talker) beats Maya (the swimmer). ONE long build, one result.
//   B · T47B-SourSip      "Who can take a sip of something sour…" (Party). Bright mint kitchen, high camera, af_sky,
//       snack_bed, one word at a time. Jordan (drama king) beats Zoe (poker face). SMALL RESULTS on the way (6 s, 9 s, 12 s).
// The tested difference: one long build (A) vs small results on the way (B), the same question as Test 46, in a party setting.
import React, { useMemo } from 'react';
import { AbsoluteFill, random, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { EndCard, Fx } from '../kit';
import TL_A from '../uT47A_timeline.json';
import TL_B from '../uT47B_timeline.json';
import { BetBar, Bubble, CamRig, Card, Chunks, Coin, COL, Confetti, Glowy, Halo, L, OneWord, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type Mouth, type TL, type Who } from './kit3d';

type Cut = 'A' | 'B';
const FIX: Record<string, string> = { 'Underdog,': 'Underdog.', 'swimmers': "swimmer's", '30': 'Thirty', '60.': 'Sixty.', '70': 'Seventy' };
const fixT = (raw: TL): TL => ({ ...raw, words: raw.words.map((w) => (w.line === 'b1' && w.w === 'You' ? { ...w, w: 'Who' } : FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) });
const TLS: Record<Cut, TL> = { A: fixT(TL_A as TL), B: fixT(TL_B as TL) };
export const T47_IDS: Record<string, Cut> = { 'T47A-BreathHold': 'A', 'T47B-SourSip': 'B' };
export const T47_TOTAL = (id: string) => TLS[T47_IDS[id]].total;

const mix = (a: string, b: string, k: number) => new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, k))).getStyle();

// =====================================================================================================
// A · breath hold on a night rooftop
// =====================================================================================================
const keysA = (t: TL) => {
  const v = t.vo;
  return {
    o1: v.o1, swimmer: wAt(t, 'o1', 'swimmer'), b1: v.b1, b2: v.b2, talker: wAt(t, 'b2', 'talker'), b3: v.b3, b3b: v.b3b,
    b4: v.b4, purple: wAt(t, 'b4', 'purple'), gasp: v.b4b, b5: v.b5, b6: v.b6, triple: wAt(t, 'b6', 'triple'), drinks: wAt(t, 'b6', 'drinks'), b7: v.b7, cta: v.b8,
  };
};
type KA = ReturnType<typeof keysA>;
const MAYA = V(-0.72, 0, -0.5), SAM = V(0.72, 0, -0.5);
const A_BET: Who[] = ['jordan', 'ava', 'kai', 'zoe', 'leo'];
const A_POS: THREE.Vector3[] = [V(-2.5, 0, -1.6), V(-1.5, 0, -2.5), V(-0.35, 0, -2.9), V(1.6, 0, -2.5), V(-2.9, 0, -0.5)];
const A_YOU = V(2.55, 0, -1.55);

/** Puffed cheeks, placed in the same space as the Glowy head. */
const Cheeks: React.FC<{ pos: THREE.Vector3; ry: number; scale: number; puff: number; color: string }> = ({ pos, ry, scale, puff, color }) =>
  puff < 0.02 ? null : (
    <group position={pos} rotation={[0, ry, 0]} scale={scale}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.27 * s, 1.93, 0.3]} scale={[puff, puff, puff]}>
          <sphereGeometry args={[0.17, 24, 16]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );

const holdStart = (K: KA) => K.b3 - 36;
const secsA = (f: number, K: KA) => Math.floor(L(f, holdStart(K), K.b3, 0, 30, (x) => x) + L(f, K.b3, K.b3b, 0, 30, (x) => x) + L(f, K.b3b, K.gasp, 0, 10, (x) => x));

const camA = (K: KA): Key[] => {
  const two = { p: V(0, 2.45, 3.6), t: V(0, 2.1, -0.6) };
  const wide = { p: V(0, 3.0, 7.2), t: V(0, 1.7, -1.2) };
  const cu = (x: number, d = 2.9) => ({ p: V(x + 0.35 * Math.sign(x), 2.4, -0.5 + d), t: V(x, 2.25, -0.5) });
  return [
    [0, cu(0.72).p, cu(0.72).t, 40],
    [K.swimmer - 3, cu(0.72, 2.8).p, cu(0.72).t, 40],
    [K.swimmer + 5, cu(-0.72).p, cu(-0.72).t, 40],
    [K.b1 - 2, cu(-0.72, 3.0).p, cu(-0.72).t, 40],
    [K.b1 + 14, wide.p, wide.t, 48],
    [K.b3 - 30, V(0, 2.9, 6.6), wide.t, 48],
    [K.b3 - 6, two.p, two.t, 44],
    [K.b3b, V(0, 2.4, 3.2), two.t, 44],
    [K.b4 - 4, V(0, 2.4, 3.0), two.t, 44],
    [K.purple, cu(-0.72, 2.6).p, cu(-0.72).t, 40],
    [K.gasp - 2, cu(-0.72, 2.5).p, cu(-0.72).t, 40],
    [K.gasp + 10, cu(0.72, 2.8).p, cu(0.72).t, 40],
    [K.b5 + 12, V(0.5, 2.6, 3.6), V(0.4, 2.0, -0.7), 44],
    [K.b6 + 6, wide.p, wide.t, 48],
    [K.cta, V(0, 3.2, 7.6), wide.t, 48],
  ];
};

const Skyline: React.FC = () => {
  const blocks = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ x: -16 + i * 1.5 + random(`sx${i}`) * 0.6, h: 2 + random(`sh${i}`) * 6, w: 0.9 + random(`sw${i}`) * 0.8 })), []);
  const wins = useMemo(() => blocks.flatMap((b, i) => Array.from({ length: Math.floor(b.h * 2.2) }, (_, j) => ({ x: b.x + (random(`wx${i}-${j}`) - 0.5) * b.w * 0.7, y: 0.4 + random(`wy${i}-${j}`) * (b.h - 0.6), on: random(`wo${i}-${j}`) > 0.35 }))), [blocks]);
  return (
    <group position={[0, -1.4, -13]}>
      {blocks.map((b, i) => <mesh key={i} position={[b.x, b.h / 2, 0]}><boxGeometry args={[b.w, b.h, 0.6]} /><meshStandardMaterial color="#0d1433" roughness={0.9} /></mesh>)}
      {wins.filter((w) => w.on).map((w, i) => <mesh key={i} position={[w.x, w.y, 0.32]}><planeGeometry args={[0.14, 0.2]} /><meshBasicMaterial color={i % 5 === 0 ? '#9fd8ff' : '#ffd27a'} /></mesh>)}
    </group>
  );
};

const SceneA: React.FC<{ K: KA }> = ({ K }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const keys = useMemo(() => camA(K), [K]);
  const hs = holdStart(K);
  const holding = f >= hs && f < K.gasp;
  const won = f >= K.gasp;
  const drink = f >= K.drinks;
  const mayaPurple = L(f, K.b3b, K.purple + 10);
  const samRed = L(f, K.b3, K.gasp, 0, 0.35);
  const mayaCol = mix(COL.maya, '#8d4dff', mayaPurple);
  const samCol = mix(COL.sam, '#ff5f8f', samRed * (won ? 0 : 1));
  const inh = L(f, hs - 10, hs + 4);
  const mPuff = holding ? inh * (1 + 0.06 * Math.sin(f / 5)) : won ? 1 - L(f, K.gasp, K.gasp + 6) : 0;
  const sPuff = holding ? inh * (1 + 0.06 * Math.sin(f / 6 + 1)) : won ? 1 - L(f, K.b5 - 6, K.b5 + 4) : 0;
  const yap = f < K.b1 && Math.floor(f / 4) % 2 === 0;
  const mayaM: Mouth | undefined = won ? 'o' : holding ? undefined : 'smile';
  const samM: Mouth | undefined = f < K.b1 ? (yap ? 'o' : 'grin') : holding || (won && f < K.b5) ? undefined : won ? 'grin' : 'smile';
  const mRy = Math.atan2(0.3, 1), sRy = Math.atan2(-0.3, 1);
  const shake = (x: number) => (x >= K.gasp && x < K.gasp + 8 ? 0.07 : holding && x > K.b4 ? 0.012 : 0);
  const coinK = (i: number) => L(f, K.b2 + 6 + i * 5, K.b2 + 20 + i * 5);
  const youCoin = L(f, K.talker, K.talker + 14);
  return (
    <>
      <CamRig keys={keys} drift={0.3} shake={shake} />
      <color attach="background" args={['#050920']} />
      <fog attach="fog" args={['#050920', 9, 26]} />
      <ambientLight intensity={0.55} />
      <pointLight position={[0, 3.6, 2.4]} intensity={24} color="#cfe0ff" distance={12} />
      <pointLight position={[-3, 2.2, 1]} intensity={12} color="#ff9a4d" distance={9} />
      <pointLight position={[3, 2.2, 1]} intensity={12} color="#4cc9f0" distance={9} />
      <Halo pos={[6, 7.5, -20]} color="#fff2c4" size={5} o={0.9} />
      <Skyline />
      {/* rooftop deck + parapet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[30, 30]} /><meshStandardMaterial color="#1a1f3a" roughness={0.85} /></mesh>
      {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[-6.5 + i, 0.005, -1]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.04, 12]} /><meshBasicMaterial color="#262c4d" /></mesh>)}
      <mesh position={[0, 0.5, -4.2]}><boxGeometry args={[16, 1.0, 0.3]} /><meshStandardMaterial color="#2a3158" roughness={0.8} /></mesh>
      {/* the two stools */}
      {[MAYA, SAM].map((p, i) => <mesh key={i} position={[p.x, 0.25, p.z - 0.05]}><cylinderGeometry args={[0.36, 0.3, 0.5, 24]} /><meshStandardMaterial color={i ? '#3a2b63' : '#2b4a63'} /></mesh>)}
      {/* the duel */}
      <Glowy who="maya" tint={mayaCol} pos={MAYA} rotY={mRy} pop={1} seated scale={1.05} eyes={won ? 'wide' : holding && f > K.b4 ? 'wide' : holding ? 'narrow' : 'open'} mouth={mayaM} dim={f > K.gasp + 8 ? 0.35 : 0} shakeHead={won && f < K.gasp + 14 ? L(f, K.gasp, K.gasp + 14) : 0} seed="m47" />
      <Cheeks pos={MAYA} ry={mRy} scale={1.05} puff={mPuff} color={mayaCol} />
      <Glowy who="sam" tint={samCol} pos={SAM} rotY={sRy} pop={1} seated scale={1.05} eyes={f >= K.b5 ? 'happy' : holding || won ? 'narrow' : 'open'} mouth={samM} hop={f >= K.b5 ? Math.abs(Math.sin((f - K.b5) / 4)) * 0.3 : 0} gold={f >= K.b5 ? 0.25 : 0} seed="s47" />
      <Cheeks pos={SAM} ry={sRy} scale={1.05} puff={sPuff} color={samCol} />
      {f < K.b1 && <Bubble text="BLAH BLAH BLAH" bg="#ffffff" fg="#170530" pos={SAM.clone().add(V(0, 2.75, 0))} s={sp(2, 9)} scale={0.7} px={60} w={660} />}
      {/* the room: five coins on the swimmer, one on the talker */}
      {A_BET.map((w, i) => {
        const p = A_POS[i];
        const e: Eyes = won ? 'wide' : 'open';
        const m: Mouth = drink ? 'frown' : won ? 'o' : 'smile';
        const k = coinK(i);
        const from = p.clone().add(V(0, 1.6, 0));
        const to = V(-0.72 + (i % 2) * 0.12, 0.05 + i * 0.09, 0.35);
        const cp = from.clone().lerp(to, k).add(V(0, Math.sin(k * Math.PI) * 0.9, 0));
        return (
          <React.Fragment key={w}>
            <Glowy who={w} pos={p} look={V(0, 0, 0)} pop={1} seated={false} eyes={e} mouth={m} dim={won ? 0.45 : 0} seed={`a47${w}`} />
            {f >= K.b2 && <Coin pos={k >= 1 ? to : cp} color={COL[w]} spin={k >= 1 ? 1.32 : f / 4} s={sp(K.b2 + 6 + i * 5, 10) * 0.8} />}
            {drink && <Bubble text="DRINK" bg="#ff4d6d" fg="#fff" pos={p.clone().add(V(0, 2.35, 0))} s={sp(K.drinks + i * 3, 9)} scale={0.8} px={70} w={300} />}
          </React.Fragment>
        );
      })}
      <Glowy who="priya" pos={A_YOU} look={V(0, 0, 0)} pop={1} seated={false} eyes={f >= K.b5 ? 'happy' : 'open'} mouth={f >= K.b5 ? 'grin' : 'smile'} hop={f >= K.b5 ? Math.abs(Math.sin(f / 4)) * 0.3 : 0} seed="you47" />
      {f >= K.talker && <Bubble text="YOU" bg="#ffffff" fg="#170530" pos={A_YOU.clone().add(V(0, 2.3, 0))} s={sp(K.talker, 9)} scale={0.85} px={84} w={240} />}
      {f >= K.talker && <Coin pos={A_YOU.clone().add(V(0, 1.6, 0)).lerp(V(0.72, 0.05, 0.35), youCoin).add(V(0, Math.sin(youCoin * Math.PI) * 0.9, 0))} color={COL.priya} spin={youCoin >= 1 ? 1.32 : f / 4} s={0.8} />}
      {f >= K.talker + 16 && f < K.b3 - 8 && <Bubble text="UNDERDOG" bg={COL.sam} fg="#fff" pos={SAM.clone().add(V(0, 2.5, 0))} s={sp(K.talker + 16, 9)} scale={1.0} px={76} w={560} />}
      {f >= K.b5 && <Halo pos={SAM.clone().add(V(0, 2.0, 0))} color="#FFC23D" size={3.2 * sp(K.b5, 10)} o={0.6} />}
      <Confetti at={K.b5} until={K.cta + 10} top={5} spread={5} center={V(0.7, 0, -0.5)} />
    </>
  );
};

const Timer: React.FC<{ K: KA }> = ({ K }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const hs = holdStart(K);
  if (f < hs || f >= K.b6) return null;
  const s = secsA(f, K);
  const stop = f >= K.gasp;
  const red = f >= K.b4;
  return (
    <div style={{ position: 'absolute', top: 230, left: 0, width: 1080, textAlign: 'center', transform: `scale(${sp(hs, 12)})` }}>
      <span style={{ fontFamily: 'monospace', fontWeight: 900, fontSize: 150, letterSpacing: '0.04em', color: stop ? '#FFC23D' : red ? '#ff5f8f' : '#ffffff', textShadow: '0 6px 0 #0a0f2a, 0 0 40px rgba(0,0,0,0.7)', padding: '6px 34px', borderRadius: 30, background: 'rgba(8,12,40,0.55)', border: '5px solid rgba(255,255,255,0.18)' }}>
        {`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`}
      </span>
    </div>
  );
};

const T47ACut: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = TLS.A;
  const K = useMemo(() => keysA(t), [t]);
  const END = K.cta - 2;
  const cardOn = f >= K.b1 && f < K.b2;
  const duck = (x: number) => (x >= END + 8 ? 0.16 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.07 : 0.12);
  const gold = ['talking', 'swimmer.', 'talker.', 'purple.', 'gasps.', 'seventy', 'triple.', 'drinks.', 'shuts'];
  const hs = holdStart(K);
  return (
    <AbsoluteFill style={{ background: '#050920' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 44, position: [0, 2, 5], near: 0.1, far: 90 }} gl={{ antialias: true }}>
          <SceneA K={K} />
        </ThreeCanvas>
      )}
      <Vignette o={0.55} />
      <Timer K={K} />
      {!cardOn && f < END && <Chunks t={t} y={() => 1250} until={END} size={74} gold={gold} />}
      <Card from={K.b1} to={K.b2} tag="PHYSICAL" text="Who can hold their breath the longest?" bg="linear-gradient(160deg,#2bd0c0,#0a6e7a)" edge="#00323a" y={330} size={74} w={860} tilt={3} outDir={1} />
      <RealPhone screen="f4b_call-it" from={K.b2 + 2} to={hs - 2} y={760} k={0.4} tilt={-5} x={-260} />
      <Stamp from={K.triple} to={K.b7} text="SAM WINS · ×3 POINTS" bg="#4cc9f0" fg="#07102e" y={330} size={76} rot={-4} edge="#0a4a6a" glow="rgba(76,201,240,0.6)" />
      <RealPhone screen="f8_champion" from={K.b7 - 4} to={END} y={300} k={0.42} tilt={-4} x={-250} />
      <EndCard at={END} question="Who's the talker in YOUR group? 👇" seed="t47a-end" glow="#0f3a7a" audience="dual" qpx={58} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {[0, 1, 2, 3].map((i) => <Fx key={i} n="boing" at={4 + i * 9} v={0.12} />)}
      <Fx n="swoosh2" at={K.swimmer} v={0.3} />
      <Fx n="thunk" at={K.b1} v={0.35} />
      {[0, 1, 2, 3, 4].map((i) => <Sx key={i} n="coin" at={K.b2 + 20 + i * 5} v={0.3} />)}
      <Sx n="coin" at={K.talker + 14} v={0.45} />
      <Sx n="underdog" at={K.talker + 16} v={0.4} />
      <Fx n="freeze" at={hs - 6} v={0.35} />
      {Array.from({ length: Math.max(0, Math.floor((K.gasp - hs) / 15)) }, (_, i) => <Fx key={i} n="tick2" at={hs + i * 15} v={0.18 + 0.2 * (i * 15 / (K.gasp - hs))} />)}
      <Audio src={staticFile('music/t19_heart.wav')} volume={(x) => (x >= K.b3b && x < K.gasp ? 0.5 : 0)} name="heartbeat" />
      <Fx n="boom" at={K.gasp} v={0.5} />
      <Fx n="buzzer" at={K.gasp + 4} v={0.3} />
      <Sx n="jackpot" at={K.b5} v={0.45} />
      <Sx n="fanfare" at={K.triple} v={0.3} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 8 + i * 10} v={0.35} />)}
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/blink_bed.wav')} volume={(x) => (x >= K.b3b && x < K.gasp ? 0.03 : duck(x))} name="score" />
      <Audio src={staticFile('vo/u_T47A.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};

// =====================================================================================================
// B · sour sip in a bright kitchen (small results on the way)
// =====================================================================================================
const keysB = (t: TL) => {
  const v = t.vo;
  return {
    o1: v.o1, dramatic: wAt(t, 'o1', 'dramatic'), b1: v.b1, b2: v.b2, drama: wAt(t, 'b2', 'drama'), b3: v.b3, zNothing: wAt(t, 'b3', 'nothing'),
    b4: v.b4, jNothing: wAt(t, 'b4', 'nothing'), b5: v.b5, twitch: wAt(t, 'b5', 'twitch'), b6: v.b6, triple: wAt(t, 'b6', 'triple'), b7: v.b7, b8: v.b8, cta: v.b9,
  };
};
type KB = ReturnType<typeof keysB>;
const ZOE = V(-0.85, 0, -1.15), JORDAN = V(0.85, 0, -1.15);
const ZG = V(-0.85, 0.98, -0.4), JG = V(0.85, 0.98, -0.4);
const B_BET: Who[] = ['maya', 'sam', 'kai', 'ava', 'leo'];
const B_POS: THREE.Vector3[] = [V(-2.6, 0, -2.4), V(-1.5, 0, -3.0), V(0, 0, -3.25), V(1.5, 0, -3.0), V(2.6, 0, -2.4)];

const ShotGlass: React.FC<{ pos: THREE.Vector3; level: number }> = ({ pos, level }) => (
  <group position={pos}>
    <mesh position={[0, 0.13, 0]}><cylinderGeometry args={[0.12, 0.1, 0.26, 24, 1, true]} /><meshStandardMaterial color="#ffffff" transparent opacity={0.3} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    {level > 0.02 && <mesh position={[0, 0.02 + 0.11 * level, 0]}><cylinderGeometry args={[0.105, 0.098, 0.22 * level, 24]} /><meshStandardMaterial color="#9bd34a" emissive="#5f8f1a" emissiveIntensity={0.35} transparent opacity={0.9} /></mesh>}
  </group>
);

const camB = (K: KB): Key[] => {
  const high = { p: V(0, 5.0, 4.8), t: V(0, 1.3, -1.2) };
  const cu = (x: number, d = 3.1) => ({ p: V(x + 0.3 * Math.sign(x), 2.15, -1.15 + d), t: V(x, 1.9, -1.15) });
  return [
    [0, cu(-0.85).p, cu(-0.85).t, 40],
    [K.dramatic - 4, cu(-0.85, 3.0).p, cu(-0.85).t, 40],
    [K.dramatic + 4, cu(0.85).p, cu(0.85).t, 40],
    [K.b1 - 2, cu(0.85, 3.2).p, cu(0.85).t, 40],
    [K.b1 + 12, high.p, high.t, 46],
    [K.b3 - 4, high.p, high.t, 46],
    [K.b3 + 8, cu(-0.85, 3.0).p, cu(-0.85).t, 40],
    [K.b4 - 4, cu(-0.85, 3.1).p, cu(-0.85).t, 40],
    [K.b4 + 8, cu(0.85, 3.0).p, cu(0.85).t, 40],
    [K.b5 - 4, cu(0.85, 3.1).p, cu(0.85).t, 40],
    [K.b5 + 6, cu(-0.85, 2.7).p, cu(-0.85).t, 38],
    [K.b6 - 2, cu(-0.85, 2.6).p, cu(-0.85).t, 38],
    [K.b6 + 10, V(0.4, 3.6, 3.8), V(0.4, 1.4, -1.3), 44],
    [K.cta, high.p, high.t, 48],
  ];
};

const SceneB: React.FC<{ K: KB }> = ({ K }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const keys = useMemo(() => camB(K), [K]);
  const won = f >= K.b6;
  const zSip = L(f, K.b3 - 4, K.b3 + 10) * (1 - L(f, K.zNothing - 2, K.zNothing + 8));
  const jSip = L(f, K.b4 - 6, K.b4 + 6) * (1 - L(f, K.jNothing - 2, K.jNothing + 8));
  const glassPos = (g: THREE.Vector3, who: THREE.Vector3, k: number) => g.clone().lerp(who.clone().add(V(0, 1.38, 0.42)), k);
  const zTw = f >= K.twitch && f < K.twitch + 22;
  const zEyes: Eyes = won ? 'closed' : zTw ? (Math.floor(f / 3) % 2 ? 'narrow' : 'closed') : 'open';
  const zMouth: Mouth = won ? 'o' : f >= K.twitch ? 'frown' : 'flat';
  const jStrain = f >= K.b4 && f < K.b5;
  const jEyes: Eyes = f >= K.b6 ? 'happy' : jStrain ? 'narrow' : 'open';
  const jMouth: Mouth = f >= K.b6 ? 'grin' : f >= K.b4 ? 'flat' : f < K.b1 ? 'o' : 'grin';
  const sour = L(f, K.twitch, K.twitch + 14);
  const zCol = mix(COL.zoe, '#ff2d55', sour * 0.5);
  const shake = (x: number) => (x >= K.twitch && x < K.twitch + 8 ? 0.05 : x >= K.b6 && x < K.b6 + 8 ? 0.06 : 0);
  const drink = f >= K.b7;
  return (
    <>
      <CamRig keys={keys} drift={0.6} shake={shake} />
      <color attach="background" args={['#bfeee0']} />
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 6, 4]} intensity={1.6} color="#fffaf0" />
      <pointLight position={[0, 3.5, 1.5]} intensity={16} color="#ffffff" distance={12} />
      {/* kitchen */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[30, 30]} /><meshStandardMaterial color="#f4efe4" roughness={0.6} /></mesh>
      {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[-4 + i, 0.004, -1]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.03, 14]} /><meshBasicMaterial color="#e2dccd" /></mesh>)}
      <mesh position={[0, 4, -4.0]}><planeGeometry args={[30, 10]} /><meshStandardMaterial color="#9fe3cf" roughness={0.9} /></mesh>
      {Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[-3 + i, 2.6, -3.98]}><planeGeometry args={[0.9, 0.9]} /><meshStandardMaterial color={i % 2 ? '#c9f3e6' : '#e6fbf4'} /></mesh>)}
      <mesh position={[0, 0.5, -3.75]}><boxGeometry args={[9, 1.0, 0.5]} /><meshStandardMaterial color="#ffffff" /></mesh>
      <mesh position={[2.9, 3.0, -3.9]}><circleGeometry args={[0.45, 32]} /><meshStandardMaterial color="#ffffff" /></mesh>
      <mesh position={[2.9, 3.0, -3.88]}><ringGeometry args={[0.42, 0.47, 32]} /><meshBasicMaterial color="#1b6e5c" /></mesh>
      {/* island */}
      <mesh position={[0, 0.9, -0.5]}><boxGeometry args={[3.4, 0.1, 1.2]} /><meshStandardMaterial color="#ffffff" roughness={0.3} /></mesh>
      <mesh position={[0, 0.44, -0.5]}><boxGeometry args={[3.2, 0.86, 1.05]} /><meshStandardMaterial color="#2f8f7a" roughness={0.6} /></mesh>
      {/* lemons + a pickle jar */}
      {[[-0.15, -0.2], [0.05, -0.35], [0.22, -0.15], [-0.02, -0.05]].map(([x, z], i) => <mesh key={i} position={[x, 1.04, z - 0.3]} scale={[1.25, 1, 1]}><sphereGeometry args={[0.1, 20, 14]} /><meshStandardMaterial color="#ffe14d" roughness={0.5} /></mesh>)}
      <group position={[0.0, 0.95, -0.85]}>
        <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.2, 0.2, 0.4, 24]} /><meshStandardMaterial color="#cfe9b0" transparent opacity={0.6} /></mesh>
        <mesh position={[0, 0.43, 0]}><cylinderGeometry args={[0.21, 0.21, 0.07, 24]} /><meshStandardMaterial color="#d23b3b" /></mesh>
        {[-0.08, 0.06].map((x, i) => <mesh key={i} position={[x, 0.18, 0]} rotation={[0, 0, 0.1 * (i ? 1 : -1)]}><capsuleGeometry args={[0.05, 0.2, 6, 10]} /><meshStandardMaterial color="#5f8f1a" /></mesh>)}
      </group>
      <ShotGlass pos={glassPos(ZG, ZOE, zSip)} level={f < K.zNothing ? 1 - L(f, K.b3 + 4, K.zNothing - 2) : 0} />
      <ShotGlass pos={glassPos(JG, JORDAN, jSip)} level={f < K.jNothing ? 1 - L(f, K.b4 + 2, K.jNothing - 2) : 0} />
      {/* the duel */}
      <Glowy who="zoe" tint={zCol} pos={ZOE} look={V(-0.85, 0, 3)} pop={1} seated={false} scale={1.1} eyes={zEyes} mouth={zMouth} dim={won ? 0.3 : 0} shakeHead={zTw ? 0.12 : 0} seed="z47" />
      <Glowy who="jordan" pos={JORDAN} look={V(0.85, 0, 3)} pop={1} seated={false} scale={1.1} eyes={jEyes} mouth={jMouth} hop={f >= K.b6 ? Math.abs(Math.sin((f - K.b6) / 4)) * 0.35 : 0} shakeHead={jStrain ? 0.04 : 0} gold={f >= K.b6 ? 0.2 : 0} seed="j47" />
      {f < K.b1 && <Bubble text="POKER FACE" bg="#ffffff" fg="#170530" pos={ZOE.clone().add(V(0, 2.55, 0))} s={sp(2, 9)} scale={0.75} px={62} w={460} />}
      {f >= K.dramatic && f < K.b1 && <Bubble text="DRAMA KING" bg="#FFC93C" fg="#170530" pos={JORDAN.clone().add(V(0, 2.55, 0))} s={sp(K.dramatic, 9)} scale={0.75} px={62} w={460} />}
      {/* small results on the way */}
      {f >= K.zNothing && f < K.twitch && <Bubble text="0 REACTION" bg="#ffffff" fg="#170530" pos={ZOE.clone().add(V(0, 2.5, 0))} s={sp(K.zNothing, 9)} scale={0.8} px={64} w={470} />}
      {f >= K.jNothing && f < K.b6 && <Bubble text="ALSO 0?!" bg="#ffffff" fg="#170530" pos={JORDAN.clone().add(V(0, 2.5, 0))} s={sp(K.jNothing, 9)} scale={0.8} px={64} w={400} />}
      {f >= K.twitch && f < K.b6 + 20 && <Bubble text="TWITCH" bg="#ff4d6d" fg="#ffffff" pos={ZOE.clone().add(V(0, 2.5, 0))} s={sp(K.twitch, 8)} scale={0.9} px={70} w={400} />}
      {/* the room */}
      {B_BET.map((w, i) => {
        const p = B_POS[i];
        const m: Mouth = drink ? 'frown' : won ? 'o' : f >= K.jNothing && f < K.b5 ? 'o' : 'smile';
        return (
          <React.Fragment key={w}>
            <Glowy who={w} pos={p} look={V(0, 0, 0.5)} pop={1} seated={false} scale={0.95} eyes={won ? 'wide' : 'open'} mouth={m} dim={won ? 0.4 : 0} seed={`bb47${w}`} hop={f >= K.zNothing && f < K.b4 ? Math.abs(Math.sin(f / 4 + i)) * 0.12 : 0} />
            {drink && <Bubble text="3 SIPS" bg="#ff4d6d" fg="#ffffff" pos={p.clone().add(V(0, 2.25, 0))} s={sp(K.b7 + i * 3, 9)} scale={0.8} px={68} w={320} />}
          </React.Fragment>
        );
      })}
      {f >= K.b6 && <Halo pos={JORDAN.clone().add(V(0, 1.7, 0))} color="#FFC23D" size={3.0 * sp(K.b6, 10)} o={0.6} />}
      <Confetti at={K.b6} until={K.cta + 10} top={5} spread={5} center={V(0.8, 0, -1.0)} />
    </>
  );
};

const T47BCut: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = TLS.B;
  const K = useMemo(() => keysB(t), [t]);
  const END = K.cta - 2;
  const cardOn = f >= K.b1 && f < K.b2;
  const barOn = f >= K.b2 && f < K.b3 - 2;
  const duck = (x: number) => (x >= END + 8 ? 0.16 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.06 : 0.11);
  const gold = ['poker', 'dramatic', 'drama', 'nothing.', 'nothing', 'twitches.', 'triple.', 'sips', 'underdog'];
  return (
    <AbsoluteFill style={{ background: '#bfeee0' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 46, position: [0, 3, 5], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <SceneB K={K} />
        </ThreeCanvas>
      )}
      <Vignette o={0.3} />
      {!cardOn && !barOn && f < END && <OneWord t={t} y={() => 1270} until={END} size={84} gold={gold} />}
      <Card from={K.b1} to={K.b2} tag="PARTY" text="Who can take a sip of something sour (lemon juice, pickle juice or any drink) with less of a reaction?" bg="linear-gradient(160deg,#ffe14d,#e0a800)" edge="#5a4100" fg="#170530" y={300} size={56} w={900} tilt={-2} />
      <BetBar from={K.b2} to={K.b3 - 2} y={380} a={['ZOE', 83]} b={['JORDAN', 17]} tag="YOU" tagAt={K.drama} />
      <Stamp from={K.triple} to={K.b8} text="JORDAN WINS ×3" bg="#FFC93C" fg="#170530" y={330} size={80} rot={5} edge="#8a5a00" />
      <RealPhone screen="f2_the-upset" from={K.b8 - 4} to={END} y={300} k={0.42} tilt={5} x={250} />
      <EndCard at={END} question="Who's the drama king in YOUR group? 👇" seed="t47b-end" glow="#1b6e5c" audience="dual" qpx={56} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      <Fx n="rimshot" at={K.dramatic + 6} v={0.35} />
      <Sx n="pop" at={K.b1} v={0.4} />
      <Sx n="whoosh" at={K.b2} v={0.3} />
      <Sx n="underdog" at={K.drama} v={0.4} />
      <Fx n="gulp" at={K.b3 + 6} v={0.45} />
      <Sx n="ding" at={K.zNothing} v={0.4} />
      <Fx n="gulp" at={K.b4 + 4} v={0.45} />
      <Fx n="scratch" at={K.jNothing} v={0.4} />
      <Sx n="riser" at={K.b5 - 10} v={0.3} />
      <Fx n="boing" at={K.twitch} v={0.5} />
      <Fx n="buzzer" at={K.twitch + 8} v={0.3} />
      <Sx n="jackpot" at={K.b6} v={0.45} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.b7 + 10 + i * 10} v={0.35} />)}
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/snack_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_T47B.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};

export const T47_COMPS = [
  { id: 'T47A-BreathHold', component: T47ACut },
  { id: 'T47B-SourSip', component: T47BCut },
];
