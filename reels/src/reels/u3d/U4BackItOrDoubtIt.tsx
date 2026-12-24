// U4 · "Back it or doubt it" (24 Dec 2026).
// Format copy of the 983K-play / 6.5 %-share "do it or double it" explainer (TOP4_UNDERDOG_REPLICAS.md, Spec 4):
// warm cosy circle, an easy → spicy → brutal challenge ladder, two choices, a worked example with both branches,
// a numeral crescendo (1 → 3 → ×2 → ×6!), "Six friends. One question." and the app name withheld to the end.
// Our own cast, game rules, colours and sound; the recording twist and "only for iPhone" of the original are dropped.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig, staticFile } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx, lin } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U4 from '../uU4_timeline.json';
import { Armchair, BetBar, Bubble, CamRig, Card, COL, Coin, Confetti, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

// subtitle spelling fixes (Whisper writes numerals / US spelling; "one… three" comes out as "1" "-3.")
const FIX: Record<string, string> = { '1': 'One…', '-3.': 'three…', '6.': 'six.', 'favorite': 'favourite' };
const raw = TL_U4 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (w.line === 'd13' && w.w === '-3.' ? { ...w, w: FIX[w.w], s: raw.vo.d13 + 9 } : FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U4_ID = 'U4-BackItOrDoubtIt';
export const U4_TOTAL = t.total;
const v = t.vo;

const R = 3.15;
const ANG: Record<Who, number> = { zoe: 32, maya: 74, priya: 116, sam: 158, kai: -158, jordan: -116, leo: -74, ava: -32 };
const CREAM = '#F3D9BC';
const ALL: Who[] = ['kai', 'zoe', 'maya', 'priya', 'sam', 'jordan', 'leo', 'ava'];
const DOUBTERS: Who[] = ['jordan', 'ava', 'priya', 'kai', 'zoe'];
const seat = (w: Who, r = R) => { const a = (ANG[w] * Math.PI) / 180; return V(Math.sin(a) * r, 0, Math.cos(a) * r); };
const DUEL = { leo: V(-1.05, 0, -0.2), maya: V(1.05, 0, -0.2) };

const K = {
  phones: wAt(t, 'd1', 'phones'), bet: wAt(t, 'd1', 'bet'), points: wAt(t, 'd1', 'points'), sips: wAt(t, 'd1', 'sips'),
  two: v.d2, face: wAt(t, 'd2', 'face'), leo: wAt(t, 'd2', 'leo'), maya: wAt(t, 'd2', 'maya'),
  easy: v.d3, spicy: v.d4, brutal: v.d5,
  options: v.d6, fav: v.d7, dog: v.d8, three: wAt(t, 'd8', 'three'),
  five: v.d9, only: wAt(t, 'd9', 'only'),
  ifLeo: v.d10, one: wAt(t, 'd10', 'one'),
  but: v.d11, wins: wAt(t, 'd11', 'wins'), underdog: wAt(t, 'd11', 'underdog'), sam: wAt(t, 'd11', 'sam'), triple: wAt(t, 'd11', 'triple'),
  doubters: wAt(t, 'd11', 'doubters'), drink: wAt(t, 'd11', 'drink'), sips3: wAt(t, 'd11', 'sips'), lose: wAt(t, 'd11', 'lose'),
  climb: v.d12,
  n1: v.d13, final: wAt(t, 'd13', 'final'), double: wAt(t, 'd13', 'double'), six: wAt(t, 'd13', 'six'),
  upset: v.d14, times: wAt(t, 'd14', 'times'),
  sixF: v.d15, question: wAt(t, 'd15', 'question'), back: wAt(t, 'd15', 'back'), doubt: wAt(t, 'd15', 'doubt'),
  cta: v.d16, free: wAt(t, 'd16', 'free'),
};
const N3 = K.n1 + 9; // "three" onset in the audio (Whisper merges "one… three")
const END = Math.min(K.free - 4, t.total - 60);

const camKeys = (): Key[] => [
  [0, V(0, 10.4, 12.4), V(0, 0.8, 0), 52],
  [36, V(0, 9.2, 11.2), V(0, 0.9, 0), 52],
  [K.two + 10, V(0, 8.8, 10.8), V(0, 0.9, 0), 52],
  [K.face + 24, V(0, 4.6, 7.6), V(0, 1.6, -0.2), 46],
  [K.brutal + 60, V(0, 4.4, 7.2), V(0, 1.6, -0.2), 46],
  [K.options + 10, V(0, 4.0, 8.2), V(0, 1.1, -0.2), 46],
  [K.five - 2, V(0, 4.2, 8.4), V(0, 1.1, -0.2), 46],
  [K.five + 18, V(0, 9.6, 11.4), V(0, 0.9, 0), 52],
  [K.but, V(0, 9.4, 11.2), V(0, 0.9, 0), 52],
  [K.wins + 4, V(1.6, 5.4, 5.8), V(1.05, 1.9, -0.2), 46],
  [K.triple + 6, V(1.4, 5.8, 6.4), V(1.1, 1.7, -0.9), 48],
  [K.doubters + 8, V(0, 9.4, 11.4), V(0, 0.9, 0), 52],
  [K.climb, V(0, 9.8, 11.8), V(0, 0.9, 0), 52],
  [K.six, V(0, 9.0, 11.0), V(0, 1.2, 0), 50],
  [K.upset + 10, V(1.3, 5.6, 6.2), V(1.1, 1.7, -1.0), 48],
  [K.sixF + 6, V(0, 9.6, 11.6), V(0, 0.9, 0), 52],
  [t.total, V(0.6, 10.2, 12.0), V(0, 0.9, 0), 52],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const duelK = L(f, K.face - 4, K.face + 16, 0, 1, Easing.out(Easing.back(1.4)));
  const isDuel = (w: Who) => w === 'leo' || w === 'maya';
  const pos = (w: Who) => (isDuel(w) ? seat(w).clone().lerp(DUEL[w as 'leo' | 'maya'], Math.min(1, duelK)) : seat(w));
  const ghost = f >= K.ifLeo && f < K.but; // branch A: Leo wins
  const real = f >= K.wins; // branch B: Maya wins
  const eyesOf = (w: Who): Eyes => {
    if (f >= K.doubt && f < K.cta) return 'narrow';
    if (f >= K.sixF && f < K.doubt) return 'open';
    if (isDuel(w) && f >= K.easy && f < K.spicy) return 'wide';
    if (isDuel(w) && f >= K.spicy && f < K.brutal) return 'happy';
    if (isDuel(w) && f >= K.brutal && f < K.options) return 'wide';
    if (ghost) return w === 'leo' || DOUBTERS.includes(w) ? 'happy' : w === 'maya' ? 'closed' : 'open';
    if (real && f < K.climb) {
      if (w === 'maya' || w === 'sam') return 'happy';
      if (w === 'leo') return 'closed';
      if (DOUBTERS.includes(w) && f >= K.doubters) return 'wide';
    }
    if (f >= K.upset && f < K.sixF) return w === 'maya' || w === 'sam' ? 'happy' : 'wide';
    if (DOUBTERS.includes(w) && f >= K.five && f < K.ifLeo) return 'narrow';
    return 'open';
  };
  const gazeOf = (w: Who, i: number): [number, number] => {
    if (f >= K.doubt && f < K.cta) return [Math.sin(f / 7 + i * 2) > 0 ? 1 : -1, 0];
    if (f < 40) return [Math.sin(f / 5 + i), 0];
    return [Math.sin(f / 40 + i * 1.3) * 0.5, 0];
  };
  const lookOf = (w: Who) => (w === 'leo' ? V(1, 0, 2.2) : V(-1, 0, 2.2));
  const phoneAt = (w: Who) => seat(w, R * 0.78).add(V(0, 1.55, 0));
  const cupAt = (w: Who) => seat(w, R * 0.8).add(V(0, 1.45, 0));
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} shake={(x) => (x >= K.six && x < K.six + 8 ? 0.2 : x >= K.wins && x < K.wins + 6 ? 0.12 : 0)} />
      <color attach="background" args={['#1e0a36']} />
      <fog attach="fog" args={['#1e0a36', 16, 34]} />
      <ambientLight intensity={0.55} color="#ffe6d0" />
      <hemisphereLight args={['#ffd9b8', '#2a0f40', 0.6]} />
      <directionalLight position={[4, 10, 6]} intensity={1.5} color="#FFD9B8" />
      <pointLight position={[0, 3.6, 0]} intensity={22} distance={11} color="#ffb36b" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[40, 64]} />
        <meshStandardMaterial color="#22093e" roughness={1} />
      </mesh>
      {/* warm rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <circleGeometry args={[4.9, 64]} />
        <meshStandardMaterial color="#5a2a5e" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}>
        <ringGeometry args={[4.6, 4.75, 64]} />
        <meshStandardMaterial color="#e8b37a" roughness={1} />
      </mesh>
      {duelK > 0.05 && f < K.climb && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[DUEL.leo.x, 0.02, DUEL.leo.z]}><ringGeometry args={[0.55, 0.75, 48]} /><meshBasicMaterial color={colors.pink} transparent opacity={Math.min(1, duelK)} /></mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[DUEL.maya.x, 0.02, DUEL.maya.z]}><ringGeometry args={[0.55, 0.75, 48]} /><meshBasicMaterial color={colors.cyan} transparent opacity={Math.min(1, duelK)} /></mesh>
        </>
      )}
      {/* cast pops in on cream chairs */}
      {ALL.map((w, i) => {
        const k = sp(-12 + i * 2.2, 10, 160, 0.7);
        const s = seat(w);
        const ry = Math.atan2(-s.x, -s.z);
        const charP = isDuel(w) && duelK > 0 ? pos(w) : s;
        const hop = isDuel(w) && duelK > 0 && duelK < 1 ? Math.sin(Math.min(1, duelK) * Math.PI) * 0.8 : 0;
        const winHop = ((w === 'maya' || w === 'sam') && ((f >= K.triple && f < K.climb) || (f >= K.times && f < K.sixF))) || (ghost && (w === 'leo' || DOUBTERS.includes(w)))
          ? Math.abs(Math.sin(f / 5 + i)) * 0.3 : 0;
        const standing = isDuel(w) && duelK > 0.5;
        const gold = (w === 'maya' || w === 'sam') ? Math.max(L(f, K.triple, K.triple + 8) * L(f, K.climb, K.climb + 8, 1, 0), L(f, K.times, K.times + 8) * L(f, K.sixF, K.sixF + 8, 1, 0)) : 0;
        const dim = w === 'leo' ? Math.max(L(f, K.wins, K.wins + 10) * L(f, K.climb, K.climb + 8, 1, 0), L(f, K.upset, K.upset + 8) * L(f, K.sixF, K.sixF + 8, 1, 0)) * 0.85
          : w === 'maya' && ghost ? 0.6 : 0;
        return (
          <group key={w}>
            <Armchair pos={s} rotY={ry} color={CREAM} s={Math.min(1, k)} />
            <Glowy who={w} pos={charP.clone().add(V(0, standing ? 0 : 0.06, 0))} rotY={standing ? Math.atan2(lookOf(w).x - charP.x, lookOf(w).z - charP.z) : ry}
              pop={Math.min(1, k) * (standing ? 1.25 : 1)} hop={hop + winHop} eyes={eyesOf(w)} gaze={gazeOf(w, i)} seated={!standing} seed={w}
              dim={dim} glow={L(f, -4 + i * 2, 10 + i * 2, 0.35, 1)} gold={gold} shakeHead={w === 'leo' && f >= K.wins && f < K.wins + 30 ? L(f, K.wins, K.wins + 30) : 0} />
          </group>
        );
      })}
      {/* d1: phones out (bet), coins (points), plain cups (sips) */}
      {f >= K.phones - 2 && f < K.face && ALL.map((w, i) => <Phone key={w} pos={phoneAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.6 + (f >= K.bet ? 0.4 : 0)} s={sp(K.phones - 2 + i, 9) * 1.4} />)}
      {f >= K.points - 2 && f < K.sips + 8 && ALL.map((w, i) => <Coin key={w} color={COL[w]} pos={seat(w).add(V(0, 3.3 + Math.sin(f / 8 + i) * 0.06, 0))} spin={f / 6 + i} s={sp(K.points - 2 + i, 9) * L(f, K.sips - 2, K.sips + 6, 1.2, 0)} />)}
      {f >= K.sips - 2 && ALL.filter((w) => !(isDuel(w) && duelK > 0.3)).map((w, i) => {
        const drinking = DOUBTERS.includes(w) && f >= K.drink && f < K.climb;
        const cyc = (f - K.drink - i * 3) / 16;
        const tilt = drinking && cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) * 1.0 : 0;
        const big = f < K.face ? sp(K.sips - 2 + i, 9) * 1.5 : 1.15;
        return <Cup key={w} pos={cupAt(w).add(V(0, tilt * 0.3 + (f < K.face ? 1.6 : 0), 0))} tilt={-tilt} s={big} />;
      })}
      {/* d2: who's up */}
      {f >= K.two && f < K.face + 4 && <Bubble text="▼" bg="transparent" fg="#FFC23D" pos={seat(f < K.two + 14 ? 'leo' : 'maya').add(V(0, 3.4 + Math.abs(Math.sin(f / 4)) * 0.2, 0))} s={1} scale={0.8} px={190} tail={false} w={256} />}
      <Bubble text="LEO" bg={colors.pink} fg="#ffffff" pos={DUEL.leo.clone().add(V(0, 3.45, 0))} s={sp(K.leo, 9) * L(f, K.options - 6, K.options, 1, 0)} scale={0.8} />
      <Bubble text="MAYA" bg={colors.cyan} fg="#170530" pos={DUEL.maya.clone().add(V(0, 3.45, 0))} s={sp(K.maya, 9) * L(f, K.options - 6, K.options, 1, 0)} scale={0.8} />
      {/* d9: the bets — five gold lines to Leo, Sam's lavender line to Maya */}
      {f >= K.five && f < K.climb && DOUBTERS.map((w, i) => (
        <Dashes key={w} a={phoneAt(w).add(V(0, 0.3, 0))} b={DUEL.leo.clone().add(V(0, 2.4, 0))} k={L(f, K.five + i * 3, K.five + 14 + i * 3) * L(f, K.wins, K.wins + 8, 1, 0)} color="#FFC23D" n={16} arc={0.9} />
      ))}
      {f >= K.only && f < K.climb && <Dashes a={phoneAt('sam').add(V(0, 0.3, 0))} b={DUEL.maya.clone().add(V(0, 2.4, 0))} k={L(f, K.only, K.only + 14)} color="#B58CFF" n={16} arc={0.9} r={0.06} pulse={1} />}
      {/* d10: ghost branch — Leo wins, +1 each (rewinds on "but") */}
      {ghost && <Halo pos={DUEL.leo.clone().add(V(0, 2.3, -0.4))} color="#FF8a5c" size={3.6 * sp(K.ifLeo, 10)} o={0.6} />}
      {ghost && DOUBTERS.map((w, i) => <Bubble key={w} text="+1" bg="#ffffff" fg="#170530" pos={seat(w).add(V(0, 3.45, 0))} s={sp(K.one + i * 2, 9)} scale={0.8} px={150} />)}
      {/* d11: the upset */}
      {real && f < K.climb && <Halo pos={DUEL.maya.clone().add(V(0, 2.3, -0.4))} color="#FFC23D" size={4.5 * sp(K.wins, 10)} o={0.75} />}
      {f >= K.wins && f < K.climb && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[DUEL.maya.x, 0.03, DUEL.maya.z]}>
          <ringGeometry args={[0.8 + ((f - K.wins) % 20) / 20 * 0.6, 0.95 + ((f - K.wins) % 20) / 20 * 0.6, 48]} />
          <meshBasicMaterial color="#3DDC97" transparent opacity={1 - ((f - K.wins) % 20) / 20} />
        </mesh>
      )}
      {f >= K.triple && f < K.climb && <Bubble text="×3" bg="#FFC23D" fg="#170530" pos={seat('sam').add(V(0, 3.5, 0))} s={sp(K.triple, 8)} scale={1.1} px={170} />}
      <Confetti at={K.triple} until={K.climb} top={6} spread={6} center={V(0.8, 0, -0.8)} />
      {f >= K.sips3 && f < K.climb && DOUBTERS.map((w, i) => (
        <Bubble key={w} text="3 SIPS" bg="#FFC23D" fg="#170530" pos={seat(w).add(V(0, 3.5, 0))} s={sp(K.sips3 + i * 2, 9) * L(f, K.climb - 6, K.climb, 1, 0)} scale={0.85} px={100} />
      ))}
      {/* d12: it keeps climbing */}
      {f >= K.climb && f < K.n1 + 4 && (['jordan', 'zoe', 'priya'] as Who[]).map((w, i) => <Bubble key={w} text="?!" bg="#ffffff" fg="#170530" pos={seat(w).add(V(0, 3.4, 0))} s={sp(K.climb + i * 3, 9)} scale={0.8} px={150} />)}
      {/* d14: the final-round upset */}
      {f >= K.times && f < K.sixF && (['maya', 'sam'] as Who[]).map((w, i) => (
        <Bubble key={w} text="×6" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? DUEL.maya.clone() : seat('sam')).add(V(0, 3.55, 0))} s={sp(K.times + i * 3, 8)} scale={1.15} px={170} />
      ))}
      {f >= K.upset && f < K.sixF && <Halo pos={DUEL.maya.clone().add(V(0, 2.3, -0.4))} color="#FFC23D" size={4.5 * sp(K.upset, 10)} o={0.7} />}
      <Confetti at={K.times} until={K.sixF} top={6} spread={6} center={V(0.8, 0, -0.8)} />
    </>
  );
};

/** BACK THE FAVOURITE / BACK THE UNDERDOG buttons (2D, slide up, pulse on their line). */
const Choice: React.FC<{ from: number; to: number; y: number; label: string; tag: string; bg: string; fg: string; pulseAt: number; dir: number; delay?: number }> = ({ from, to, y, label, tag, bg, fg, pulseAt, dir, delay = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from + delay || f >= to) return null;
  const s = spring({ frame: f - from - delay, fps, config: { damping: 11, stiffness: 160, mass: 0.7 } });
  const on = f >= pulseAt;
  const pulse = on ? 1 + 0.06 * Math.abs(Math.sin((f - pulseAt) / 5)) : 1;
  const ps = on ? spring({ frame: f - pulseAt, fps, config: { damping: 9, stiffness: 200, mass: 0.5 } }) : 0;
  const o = lin(f, to - 6, to, 1, 0);
  return (
    <div style={{ position: 'absolute', left: 540, top: y, transform: `translate(-50%, -50%) translateY(${(1 - s) * 400}px) rotate(${dir * 2}deg) scale(${pulse})`, opacity: o * (on ? 1 : 0.92) }}>
      <div style={{ width: 820, textAlign: 'center', background: bg, borderRadius: 34, padding: '20px 30px 18px', boxShadow: `0 12px 0 rgba(0,0,0,0.45), 0 0 ${on ? 80 : 0}px ${bg}`, fontFamily: fonts.display, fontWeight: 800, lineHeight: 1, color: fg }}>
        <div style={{ fontSize: 58 }}>{label}</div>
        <div style={{ height: on ? 52 * ps : 0, overflow: 'hidden' }}>
          <div style={{ display: 'inline-block', marginTop: 12, background: '#ffffff', color: '#170530', borderRadius: 999, padding: '6px 24px', fontSize: 34, transform: `scale(${ps})` }}>{tag}</div>
        </div>
      </div>
    </div>
  );
};

const OrDisc: React.FC<{ from: number; to: number; y: number; size?: number }> = ({ from, to, y, size = 110 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: { damping: 10, stiffness: 200, mass: 0.6 } });
  return (
    <div style={{ position: 'absolute', left: 540 - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: lin(f, to - 6, to, 1, 0), fontFamily: fonts.display, fontWeight: 800, fontSize: size * 0.36, color: '#170530', boxShadow: '0 8px 0 rgba(0,0,0,0.4)' }}>OR</div>
  );
};

/** A row of plain white cups (2D), for the numeral crescendo. */
const CupRow: React.FC<{ from: number; to: number; n: number; y: number; perRow?: number; gold?: boolean }> = ({ from, to, n, y, perRow = 6, gold }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const rows = Math.ceil(n / perRow);
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} style={{ display: 'flex', gap: 26 }}>
          {Array.from({ length: Math.min(perRow, n - r * perRow) }).map((__, i) => {
            const s = spring({ frame: f - from - (r * perRow + i) * 1.5, fps, config: { damping: 9, stiffness: 220, mass: 0.5 } });
            return (
              <div key={i} style={{ width: 92, height: 120, transform: `scale(${s}) rotate(${(i % 2 ? 1 : -1) * 4}deg)`, clipPath: 'polygon(0 0, 100% 0, 86% 100%, 14% 100%)', background: gold ? 'linear-gradient(#fff7e0,#ffe2a0)' : 'linear-gradient(#ffffff,#e9e4f5)', borderTop: '10px solid #d8d0ec', boxShadow: '0 6px 0 rgba(0,0,0,0.3)' }} />
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Big numeral with burst lines (2D). */
const Numeral: React.FC<{ from: number; to: number; text: string; y?: number; size?: number; fg?: string; rot?: number }> = ({ from, to, text, y = 760, size = 330, fg = '#ffffff', rot = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: { damping: 8, stiffness: 240, mass: 0.5 } });
  const sc = interpolate(s, [0, 1], [2.2, 1]);
  return (
    <div style={{ position: 'absolute', left: 540, top: y, transform: `translate(-50%, -50%) scale(${sc}) rotate(${rot}deg)`, opacity: Math.min(1, (f - from) / 2) }}>
      <svg width={760} height={760} viewBox="-380 -380 760 760" style={{ position: 'absolute', left: -380, top: -380, opacity: 0.5 }}>
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return <line key={i} x1={Math.cos(a) * 200} y1={Math.sin(a) * 200} x2={Math.cos(a) * 340} y2={Math.sin(a) * 340} stroke={fg} strokeWidth={10} strokeLinecap="round" />;
        })}
      </svg>
      <div style={{ position: 'relative', whiteSpace: 'nowrap', fontFamily: fonts.display, fontWeight: 800, fontSize: size, lineHeight: 1, color: fg, WebkitTextStroke: `14px ${colors.ink}`, paintOrder: 'stroke fill', textShadow: '0 14px 0 rgba(0,0,0,0.45)' }}>{text}</div>
    </div>
  );
};

export const U4BackItOrDoubtIt: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cardUp = f >= K.easy && f < K.options;
  const choices = f >= K.options && f < K.five;
  const numerals = f >= K.n1 && f < K.upset;
  const subY = (x: number) => (x >= K.cta ? 290 : x >= K.back && x < K.cta ? 1470 : choices ? 290 : numerals ? 1360 : cardUp ? 1330 : 1290);
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.09);
  const backDoubtEnd = K.cta - 2;
  return (
    <AbsoluteFill style={{ background: '#1e0a36' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 52, position: [0, 10.4, 12.4], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.55} />
      {/* numerals sit on a darker veil so they read */}
      {numerals && <AbsoluteFill style={{ background: '#12052a', opacity: 0.55 * L(f, K.n1, K.n1 + 4) * L(f, K.upset - 6, K.upset, 1, 0) }} />}

      {/* d3–d5: the challenge ladder (bank prompts word for word) */}
      <Card from={K.easy} to={K.spicy - 1} tag="😌 EASY" text="Staring contest — first to blink loses!" bg="#2A8FB3" edge="#0d3d52" y={300} size={56} w={860} tilt={-3} outDir={-1} />
      <Card from={K.spicy} to={K.brutal - 1} tag="🌶️ SPICY" text="Make the other person blush first — compliments only." bg="linear-gradient(160deg,#ff7a9a,#ff2f7a)" edge="#6b0f3a" y={300} size={56} w={860} tilt={3} outDir={1} />
      <Card from={K.brutal} to={K.options} tag="😈 BRUTAL" text="Who has kissed more people? Both reveal — higher number wins." bg="#3a1466" edge="#FFC23D" y={300} size={56} w={860} tilt={-3} outDir={-1} />

      {/* d6–d8: the two choices */}
      <Choice from={K.options} to={K.five} y={1060} label="BACK THE FAVOURITE" tag="WIN ×1 · SAFE" bg={colors.pink} fg="#ffffff" pulseAt={K.fav} dir={-1} />
      <OrDisc from={K.options + 4} to={K.five} y={1225} size={96} />
      <Choice from={K.options} to={K.five} y={1390} label="BACK THE UNDERDOG 🐶" tag="WIN ×3 · RISKY" bg="#FFC23D" fg="#170530" pulseAt={K.dog} dir={1} delay={4} />

      {/* d9–d11: the worked example */}
      <BetBar from={K.five + 6} to={K.wins + 30} y={270} a={['LEO', 83]} b={['MAYA', 17]} tag="≤ 33%" tagAt={K.only + 10} />
      <Flash at={K.but} len={6} max={0.5} color="#ffffff" />
      <Stamp from={K.but} to={K.but + 10} text="⏪" bg="transparent" fg="#ffffff" y={760} size={200} rot={0} glow="rgba(255,255,255,0.4)" />
      <Stamp from={K.underdog} to={K.triple + 4} text="🐶 UNDERDOG" y={480} size={96} rot={-6} />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.lose} to={K.climb} text="or lose the points" bg="#ffffff" fg="#170530" y={1150} size={46} rot={-2} pad="10px 26px" glow="rgba(0,0,0,0.3)" edge="#000" />

      {/* d13: the crescendo */}
      <Numeral from={K.n1} to={N3} text="1" />
      <CupRow from={K.n1} to={N3} n={1} y={1000} />
      <Numeral from={N3} to={K.double} text="3" fg="#FFC23D" />
      <CupRow from={N3} to={K.double} n={3} y={1000} />
      <Stamp from={K.final} to={K.six} text="FINAL ROUND" bg="#ffffff" fg={colors.ink} y={430} size={70} rot={-3} glow="rgba(255,255,255,0.4)" edge="#9d93b5" />
      <Numeral from={K.double} to={K.six} text="×2" />
      <Stamp from={K.six} to={K.upset} text="×6!" y={700} size={260} rot={-6} pad="10px 60px" />
      <CupRow from={K.six + 4} to={K.upset} n={6} perRow={3} y={930} gold />
      <Flash at={K.six} len={8} max={0.6} color="#FFC23D" />

      {/* d15: the question */}
      <Numeral from={K.sixF} to={K.question} text="6" y={720} size={300} />
      <Numeral from={K.question} to={K.back} text="???" y={720} size={220} fg="#FFC23D" />
      <Stamp from={K.back} to={backDoubtEnd} text="BACK IT" y={640} size={110} rot={-5} />
      <OrDisc from={K.back + 6} to={backDoubtEnd} y={800} size={110} />
      <Stamp from={K.doubt} to={backDoubtEnd} text="DOUBT IT" bg={colors.pink} fg="#ffffff" y={960} size={110} rot={4} glow="rgba(255,79,163,0.6)" edge="#7a0f45" />

      {/* d16: the real app, then the end card */}
      <RealPhone screen="f1_bet-on-your-friends" from={K.cta} to={END + 4} k={0.95} y={420} flip />
      <OneWord t={t} y={subY} until={END} size={76} gold={['bet', 'sips', 'brutal', 'underdog', 'three', 'triple', 'drink', 'six', '6', 'double', 'underdog.', 'doubt', 'underdog,']} />
      <EndCard at={END} question="Would you back it… or doubt it? 🤔" seed="u4-end" glow="#6a2a5e" audience="dual" qpx={62} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {/* sound */}
      {ALL.map((_, i) => <Sx key={i} n="pop" at={2 + i * 2.2} v={0.25} />)}
      {ALL.map((_, i) => <Sx key={i} n="tick" at={K.phones - 2 + i} v={0.18} />)}
      <Sx n="coin" at={K.points} v={0.35} />
      <Fx n="thunk" at={K.sips} v={0.35} />
      <Fx n="tick2" at={K.two} v={0.3} />
      <Fx n="tick2" at={K.two + 14} v={0.3} />
      <Sx n="whoosh" at={K.face - 4} v={0.45} />
      <Fx n="beep_hi" at={K.maya + 2} v={0.3} />
      <Fx n="thunk" at={K.easy} v={0.45} />
      <Sx n="whoosh" at={K.spicy - 4} v={0.35} />
      <Fx n="thunk" at={K.spicy} v={0.45} />
      <Fx n="thunk" at={K.brutal} v={0.5} />
      <Fx n="scratch" at={K.brutal + 6} v={0.4} />
      <Fx n="swoosh2" at={K.options} v={0.45} />
      <Fx n="beep_lo" at={K.fav} v={0.4} />
      <Fx n="beep_hi" at={K.dog} v={0.4} />
      {[0, 1, 2, 3, 4].map((i) => <Fx key={i} n="tick2" at={K.five + i * 3} v={0.3} />)}
      <Sx n="ding" at={K.only + 4} v={0.35} />
      <Sx n="ding" at={K.one} v={0.4} />
      <Fx n="scratch" at={K.but} v={0.55} />
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Sx n="jackpot" at={K.triple} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drink + 4 + i * 16} v={0.45} />)}
      <Sx n="whoosh" at={K.climb} v={0.4} />
      <Fx n="beep_lo" at={K.n1} v={0.45} />
      <Fx n="beep_hi" at={N3} v={0.45} />
      <Sx n="riser" at={K.final} v={0.45} />
      <Fx n="boom" at={K.six} v={0.65} />
      <Sx n="jackpot" at={K.six + 2} v={0.4} />
      <Sx n="fanfare" at={K.times} v={0.25} />
      <Sx n="pop" at={K.sixF} v={0.4} />
      <Sx n="pop" at={K.question} v={0.4} />
      <Fx n="thunk" at={K.back} v={0.5} />
      <Fx n="thunk" at={K.doubt} v={0.5} />
      <Fx n="swoosh2" at={K.cta - 2} v={0.45} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U4.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
