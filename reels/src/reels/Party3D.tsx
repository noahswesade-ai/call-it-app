// Test 35 (23 Dec 2026): type B "In this party game…" as a real 3D animation (owner: like the saved 3D TikToks,
// betting in the first 5 s, subtitle-style captions with no thick box). Built in code with three.js (free).
// Example round = the owner-picked real Spicy card "Text your last ex "hey" — whoever gets a reply first wins."
// Same colour-coded cast as carousel C1: orange = cocky favourite, green = shy underdog, lavender = the lone believer.
import React, { useLayoutEffect, useMemo } from 'react';
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EndCard, Fx, lin, AppPhone } from './kit';
import { colors, fonts } from '../brand/theme';
import TL_B3 from './t35B3_timeline.json';

type TL = { vo: Record<string, number>; dur: Record<string, number>; words: { line: string; w: string; s: number; e: number }[]; end: number; total: number };
export const P3D_IDS: Record<string, TL> = { 'T35B-BetOnYou3D': TL_B3 as TL };
export const P3D_TOTALS: Record<string, number> = Object.fromEntries(Object.entries(P3D_IDS).map(([k, v]) => [k, v.total]));

const ease = Easing.bezier(0.45, 0, 0.25, 1);
const L = (f: number, a: number, b: number, c = 0, d = 1, e = ease) => interpolate(f, [a, b], [c, d], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e });
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ---------- cast ----------
type Who = 'orange' | 'green' | 'lav' | 'yellow' | 'pink' | 'mint';
const COL: Record<Who, string> = { orange: '#FF6B2C', green: '#5FD38A', lav: '#B58CFF', yellow: '#FFC93C', pink: '#FF4FA3', mint: '#46D9C8' };
const R = 3.3;
const seat = (deg: number) => { const a = (deg * Math.PI) / 180; return V(Math.sin(a) * R, 0, Math.cos(a) * R); };
const SEAT: Record<Who, THREE.Vector3> = { orange: seat(-38), green: seat(38), mint: seat(102), yellow: seat(160), pink: seat(-160), lav: seat(-102) };
const DUEL: Record<'orange' | 'green', THREE.Vector3> = { orange: V(-0.95, 0, 1.75), green: V(0.95, 0, 1.75) };
const DOUBTERS: Who[] = ['yellow', 'pink', 'mint'];

// ---------- camera ----------
type Key = [number, THREE.Vector3, THREE.Vector3];
const camKeys = (t: TL): Key[] => {
  const v = t.vo;
  return [
    [0, V(0, 19, 1.5), V(0, 0, 0)],
    [56, V(0, 9.0, 11.5), V(0, 0.8, 0)],
    [v.b3 + 10, V(0, 8.8, 11.2), V(0, 0.9, 0)],
    [v.b3 + 50, V(0, 4.3, 7.4), V(0, 1.45, 1.5)],
    [v.b5 - 4, V(0, 4.2, 7.1), V(0, 1.45, 1.5)],
    [v.b5 + 30, V(0.4, 10.2, 11.2), V(0, 0.6, 0.4)],
    [v.b6 + 70, V(-0.4, 9.6, 10.6), V(0, 0.6, 0.4)],
    [v.b7 + 20, V(2.4, 3.4, 5.6), V(0.95, 1.75, 1.75)],
    [v.b7 + 110, V(2.0, 3.2, 5.0), V(0.95, 1.8, 1.75)],
    [v.b8 + 10, V(0, 3.3, 6.6), V(0, 1.8, 1.7)],
    [v.b9 + 2, V(0, 3.1, 5.8), V(0, 1.85, 1.75)],
    [v.b10 + 6, V(-4.6, 6.2, 9.4), V(0, 1.0, 0.8)],
    [v.b10 + 110, V(4.6, 6.2, 9.4), V(0, 1.0, 0.8)],
    [v.b11 + 10, V(0, 6.4, 8.4), V(0, 1.3, -1.0)],
    [v.b11 + 80, V(0, 6.0, 7.6), V(0, 1.4, -1.3)],
    [v.b12 + 12, V(0, 4.8, 10.0), V(0, 3.0, 0)],
    [t.total, V(0, 5.0, 10.8), V(0, 3.0, 0)],
  ];
};
const CamRig: React.FC<{ t: TL }> = ({ t }) => {
  const f = useCurrentFrame();
  const camera = useThree((s) => s.camera);
  const keys = useMemo(() => camKeys(t), [t]);
  useLayoutEffect(() => {
    let i = 0;
    while (i < keys.length - 2 && f >= keys[i + 1][0]) i++;
    const [fa, pa, la] = keys[i];
    const [fb, pb, lb] = keys[i + 1];
    const k = L(f, fa, fb);
    const p = pa.clone().lerp(pb, k);
    const l = la.clone().lerp(lb, k);
    // a tiny hand-held drift keeps every shot alive
    p.x += Math.sin(f / 37) * 0.06; p.y += Math.sin(f / 29) * 0.04;
    camera.position.copy(p);
    camera.lookAt(l);
    camera.updateProjectionMatrix();
  }, [f, camera, keys]);
  return null;
};

// ---------- canvas textures ----------
const useLabel = (text: string, bg: string, fg = '#fff', w = 512, h = 256, px = 120) =>
  useMemo(() => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d')!;
    g.fillStyle = bg;
    const r = h * 0.38;
    g.beginPath(); g.roundRect(8, 8, w - 16, h - 16 - (bg === 'transparent' ? 0 : 30), r); g.fill();
    if (bg !== 'transparent') { g.beginPath(); g.moveTo(w * 0.42, h - 40); g.lineTo(w * 0.5, h - 4); g.lineTo(w * 0.58, h - 40); g.fill(); }
    g.fillStyle = fg; g.font = `800 ${px}px Bricolage, Arial Rounded MT Bold, sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, (h - (bg === 'transparent' ? 0 : 30)) / 2 + 4);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [text, bg, fg, w, h, px]);

const Bubble: React.FC<{ text: string; bg: string; fg?: string; pos: THREE.Vector3; s: number; scale?: number }> = ({ text, bg, fg, pos, s, scale = 1 }) => {
  const tex = useLabel(text, bg, fg);
  if (s <= 0.001) return null;
  return (
    <sprite position={pos} scale={[0.95 * s * scale, 0.475 * s * scale, 1]}>
      <spriteMaterial map={tex} transparent depthTest={false} />
    </sprite>
  );
};

// ---------- props ----------
const Coin: React.FC<{ pos: THREE.Vector3; color: string; spin?: number; s?: number }> = ({ pos, color, spin = 0, s = 1 }) => (
  <group position={pos} rotation={[Math.PI / 2 - 0.25, spin, 0]} scale={s}>
    <mesh>
      <cylinderGeometry args={[0.26, 0.26, 0.08, 40]} />
      <meshStandardMaterial color="#FFC23D" metalness={0.55} roughness={0.25} emissive="#7a4a00" emissiveIntensity={0.35} />
    </mesh>
    <mesh position={[0, 0.045, 0]}>
      <cylinderGeometry args={[0.15, 0.15, 0.01, 32]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
    </mesh>
  </group>
);

const Cup: React.FC<{ pos: THREE.Vector3; color: string; tilt?: number; s?: number }> = ({ pos, color, tilt = 0, s = 1 }) => (
  <group position={pos} rotation={[tilt, 0, 0]} scale={s}>
    <mesh position={[0, 0.17, 0]}>
      <cylinderGeometry args={[0.16, 0.12, 0.34, 24, 1, true]} />
      <meshStandardMaterial color={color} side={THREE.DoubleSide} roughness={0.5} />
    </mesh>
    <mesh position={[0, 0.0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.12, 24]} />
      <meshStandardMaterial color={color} />
    </mesh>
  </group>
);

const Phone: React.FC<{ pos: THREE.Vector3; rotY: number; glow: number; s: number }> = ({ pos, rotY, glow, s }) => (
  <group position={pos} rotation={[-0.5, rotY, 0]} scale={s}>
    <mesh>
      <boxGeometry args={[0.3, 0.58, 0.05]} />
      <meshStandardMaterial color="#111" roughness={0.3} />
    </mesh>
    <mesh position={[0, 0, 0.022]}>
      <planeGeometry args={[0.28, 0.54]} />
      <meshStandardMaterial color="#1e2a55" emissive="#4aa8ff" emissiveIntensity={0.35 + glow * 2.6} />
    </mesh>
  </group>
);

type Face = 'smile' | 'smug' | 'nervous' | 'shock' | 'sad' | 'joy';
const Person: React.FC<{ who: Who; pos: THREE.Vector3; look: THREE.Vector3; face: Face; pop: number; hop?: number; glow?: number; sweat?: number }> = ({ who, pos, look, face, pop, hop = 0, glow = 0, sweat = 0 }) => {
  const c = COL[who];
  const head = useMemo(() => new THREE.Color(c).lerp(new THREE.Color('#ffffff'), 0.18).getStyle(), [c]);
  const body = useMemo(() => new THREE.Color(c).multiplyScalar(0.62).getStyle(), [c]);
  const rotY = Math.atan2(look.x - pos.x, look.z - pos.z);
  const brow = face === 'nervous' || face === 'sad' ? -0.3 : face === 'smug' ? 0.12 : 0;
  const browY = face === 'shock' || face === 'joy' ? 0.2 : 0.14;
  if (pop <= 0.001) return null;
  return (
    <group position={[pos.x, pos.y + hop, pos.z]} rotation={[0, rotY, 0]} scale={pop}>
      <mesh position={[0, 0.012 - hop, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.85, 32]} />
        <meshBasicMaterial color="#000" transparent opacity={0.28} />
      </mesh>
      {/* pouf */}
      <mesh position={[0, 0.22 - hop, 0]}>
        <cylinderGeometry args={[0.55, 0.6, 0.44, 32]} />
        <meshStandardMaterial color="#2c1a5c" roughness={0.9} />
      </mesh>
      {/* glow ring when in the spotlight */}
      {glow > 0 && (
        <mesh position={[0, 0.02 - hop, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.7, 0.95, 48]} />
          <meshBasicMaterial color={c} transparent opacity={0.85 * glow} />
        </mesh>
      )}
      {/* body */}
      <mesh position={[0, 0.95, 0]}>
        <capsuleGeometry args={[0.42, 0.55, 8, 24]} />
        <meshStandardMaterial color={body} roughness={0.55} />
      </mesh>
      {/* head */}
      <group position={[0, 1.95, 0]}>
        <mesh>
          <sphereGeometry args={[0.46, 40, 40]} />
          <meshStandardMaterial color={head} roughness={0.45} emissive={c} emissiveIntensity={0.22} />
        </mesh>
        {[-1, 1].map((sx) => (
          <group key={sx} position={[0.16 * sx, 0.02, 0.41]}>
            <mesh scale={face === 'shock' || face === 'joy' ? [1, 1.25, 1] : face === 'smug' ? [1, 0.6, 1] : [1, 1, 1]}>
              <sphereGeometry args={[0.105, 20, 20]} />
              <meshStandardMaterial color="#fff" />
            </mesh>
            <mesh position={[0, face === 'smug' ? -0.02 : 0, 0.075]}>
              <sphereGeometry args={[0.058, 16, 16]} />
              <meshStandardMaterial color="#120a24" />
            </mesh>
            <mesh position={[0, browY, 0.04]} rotation={[0, 0, brow * sx]}>
              <boxGeometry args={[0.17, 0.035, 0.03]} />
              <meshStandardMaterial color="#2a1636" />
            </mesh>
          </group>
        ))}
        {[-1, 1].map((sx) => (
          <mesh key={`ch${sx}`} position={[0.27 * sx, -0.1, 0.36]} scale={[1, 0.6, 0.3]}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
          </mesh>
        ))}
        {/* mouth */}
        {face === 'shock' || face === 'joy' ? (
          <mesh position={[0, -0.2, 0.41]} scale={[1, face === 'joy' ? 0.8 : 1.2, 0.5]}>
            <sphereGeometry args={[0.09, 20, 20]} />
            <meshStandardMaterial color="#3a0f24" />
          </mesh>
        ) : (
          <mesh position={[face === 'smug' ? 0.05 : 0, -0.17, 0.42]} rotation={[0, 0, face === 'sad' || face === 'nervous' ? Math.PI : 0]}>
            <torusGeometry args={[0.1, 0.022, 8, 20, face === 'nervous' ? Math.PI * 0.6 : Math.PI]} />
            <meshStandardMaterial color="#3a0f24" />
          </mesh>
        )}
        {sweat > 0 && (
          <mesh position={[0.36, 0.12 - sweat * 0.25, 0.25]} scale={[0.7, 1, 0.7]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color="#7fd3ff" emissive="#3fa0ff" emissiveIntensity={0.5} />
          </mesh>
        )}
      </group>
    </group>
  );
};

// ---------- the 3D scene ----------
const Scene: React.FC<{ t: TL }> = ({ t }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = t.vo;
  const sp = (d: number, damping = 12) => spring({ frame: f - d, fps, config: { damping, stiffness: 140, mass: 0.7 } });

  // when the two challengers step into the middle
  const duelK = L(f, v.b3 + 10, v.b3 + 46);
  const pos = (w: Who) => (w === 'orange' || w === 'green' ? SEAT[w].clone().lerp(DUEL[w], duelK) : SEAT[w]);
  const center = V(0, 0, 0);
  const lookOf = (w: Who) => {
    if ((w === 'orange' || w === 'green') && duelK > 0.5) return w === 'orange' ? V(0.7, 0, 5.2) : V(-0.7, 0, 5.2);
    if (f > v.b3 + 20) return V(0, 0, 1.75);
    return center;
  };

  const winF = v.b9 + 6; // the reply lands
  const jump = f > v.b10 ? Math.abs(Math.sin(((f - v.b10) / 14) * Math.PI)) * 0.55 * L(f, v.b10 + 90, v.b10 + 110, 1, 0) : 0;
  const faceOf = (w: Who): Face => {
    if (w === 'green') return f >= winF ? 'joy' : f > v.b5 ? 'nervous' : 'smile';
    if (w === 'orange') return f >= winF ? 'shock' : f > v.b4 ? 'smug' : 'smile';
    if (w === 'lav') return f >= winF ? 'joy' : 'smile';
    if (f >= winF && f < v.b11 + 4) return 'shock';
    if (f >= v.b11) return 'sad';
    return f > v.b6 ? 'smug' : 'smile';
  };

  // bets: [bettor, target, departure frame]
  const bets: [Who, 'orange' | 'green', number][] = [
    ['yellow', 'orange', v.b6 + 4], ['pink', 'orange', v.b6 + 14], ['mint', 'orange', v.b6 + 24], ['lav', 'green', v.b6 + 52],
  ];
  const stackBase = { orange: V(-1.85, 0.05, 1.05), green: V(1.85, 0.05, 1.05) };
  const tripleK = L(f, v.b10 + 30, v.b10 + 70);

  const cast: Who[] = ['orange', 'green', 'lav', 'yellow', 'pink', 'mint'];
  const confetti = useMemo(() => new Array(90).fill(0).map((_, i) => ({
    x: (random(`cx${i}`) - 0.5) * 7, z: (random(`cz${i}`) - 0.5) * 6 + 0.8, d: random(`cd${i}`) * 25, sp: 0.6 + random(`cs${i}`) * 0.8,
    c: ['#FFC23D', '#FF4FA3', '#5FD38A', '#B58CFF', '#46D9C8', '#FF6B2C'][i % 6], r: random(`cr${i}`) * 6,
  })), []);

  // the wheel above the table
  const wheelK = sp(v.b12 + 6, 14) * L(f, t.end - 8, t.end + 4, 1, 0);
  const wheelSpin = f > v.b12 ? (1 - Math.exp(-(f - v.b12) / 30)) * 14 : 0;

  return (
    <>
      <CamRig t={t} />
      <color attach="background" args={['#160c30']} />
      <fog attach="fog" args={['#160c30', 9, 22]} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#c9b6ff', '#2a0f3a', 0.65]} />
      <directionalLight position={[3, 9, 6]} intensity={1.6} />
      <pointLight position={[0, 3.2, 0]} intensity={18} distance={9} color="#ffb36b" />
      {f >= winF && <pointLight position={[DUEL.green.x, 3, DUEL.green.z]} intensity={30 * L(f, winF, winF + 8, 0, 1) * L(f, v.b11, v.b11 + 20, 1, 0.3)} distance={7} color="#7dffb0" />}

      {/* rug + floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[30, 64]} />
        <meshStandardMaterial color="#21124a" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[4.3, 4.55, 96]} />
        <meshBasicMaterial color="#FFC23D" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}>
        <circleGeometry args={[4.3, 96]} />
        <meshStandardMaterial color="#3a1f7a" roughness={1} />
      </mesh>

      {/* fairy lights ring */}
      {new Array(28).fill(0).map((_, i) => {
        const a = (i / 28) * Math.PI * 2;
        const tw = 0.6 + 0.4 * Math.sin(f / 9 + i * 1.7);
        return (
          <mesh key={i} position={[Math.sin(a) * 6.2, 3.4 + Math.sin(a * 3) * 0.25, Math.cos(a) * 6.2 - 0.5]}>
            <sphereGeometry args={[0.07, 10, 10]} />
            <meshBasicMaterial color={new THREE.Color('#ffd27a').multiplyScalar(tw)} />
          </mesh>
        );
      })}

      {/* low table with plain cups */}
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.85, 0.85, 0.1, 40]} />
        <meshStandardMaterial color="#b3622b" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.12, 0.16, 0.3, 16]} />
        <meshStandardMaterial color="#8a4a20" />
      </mesh>
      {f < v.b2 + 20 && ['#FFC93C', '#5FD38A', '#FF4FA3', '#FF6B2C'].map((c, i) => (
        <Cup key={c} color={c} pos={V(Math.sin(i * 1.57 + 0.6) * 0.45, 0.37, Math.cos(i * 1.57 + 0.6) * 0.45)} />
      ))}

      {/* the cast */}
      {cast.map((w, i) => {
        const p = pos(w);
        const pop = sp(4 + i * 5, 10);
        const glow = w === 'orange' || w === 'green' ? L(f, v.b3 + 4, v.b3 + 18) * (f > v.b13 ? 0 : 1) : 0;
        const hop = (w === 'green' || w === 'lav') ? jump : 0;
        const sweat = w === 'green' && f > v.b5 && f < winF ? ((f - v.b5) % 30) / 30 : 0;
        return <Person key={w} who={w} pos={p} look={lookOf(w)} face={faceOf(w)} pop={pop} hop={hop} glow={glow} sweat={sweat} />;
      })}

      {/* b1: a coin hovers over every head ("you bet on your friends") */}
      {f < v.b3 + 6 && cast.map((w, i) => {
        const s = sp(18 + i * 4, 9) * L(f, v.b3 - 6, v.b3 + 6, 1, 0);
        return <Coin key={w} color={COL[w]} pos={SEAT[w].clone().add(V(0, 3.0 + Math.sin(f / 8 + i) * 0.08, 0))} spin={f / 6 + i} s={s} />;
      })}
      {/* b2: "or for sips": a plain cup pops into every hand */}
      {f >= v.b2 + 18 && f < v.b3 + 8 && cast.map((w, i) => (
        <Cup key={w} color="#f4f0ff" pos={SEAT[w].clone().multiplyScalar(0.8).add(V(0, 1.15, 0))} s={sp(v.b2 + 18 + i * 3, 9) * L(f, v.b3, v.b3 + 8, 1, 0)} />
      ))}

      {/* b4: phones + "hey" sent */}
      {(['orange', 'green'] as const).map((w) => {
        const s = sp(v.b4 + 30, 11) * L(f, v.b10 + 60, v.b10 + 80, 1, 0);
        const p = DUEL[w].clone().add(V(w === 'orange' ? 0.35 : -0.35, 1.35, 0.35));
        const glow = w === 'green' ? L(f, winF - 2, winF + 4) * L(f, winF + 30, winF + 60, 1, 0.3) : 0;
        return <Phone key={w} pos={p} rotY={w === 'orange' ? 0.6 : -0.6} glow={glow} s={s} />;
      })}
      {/* "hey" bubbles: orange sends first, green a beat later */}
      <Bubble text="hey" bg="#2d8cff" pos={DUEL.orange.clone().add(V(0.1, 2.85, 0.2))} s={sp(v.b4 + 52, 9) * L(f, v.b5 + 10, v.b5 + 20, 1, 0)} />
      <Bubble text="hey" bg="#2d8cff" pos={DUEL.green.clone().add(V(-0.1, 2.85, 0.2))} s={sp(v.b4 + 70, 9) * L(f, v.b5 + 10, v.b5 + 20, 1, 0)} />

      {/* b5–b6: bets fly */}
      {bets.map(([from, to, d], i) => {
        const k = L(f, d, d + 22, 0, 1, Easing.inOut(Easing.quad));
        if (f < d - 6) return null;
        const startP = SEAT[from].clone().add(V(0, 2.9, 0));
        const n = bets.filter((b, j) => b[1] === to && j < i).length;
        const endP = stackBase[to].clone().add(V(0, 0.1 + n * 0.1, 0));
        const p = startP.clone().lerp(endP, k);
        p.y += Math.sin(k * Math.PI) * 1.6;
        const s = sp(d - 6, 10);
        return <Coin key={i} color={COL[from]} pos={p} spin={k < 1 ? f / 3 : 0} s={s} />;
      })}
      {/* b10: the green stack triples (lav's chip ×3 + green's own winnings) */}
      {f > v.b10 + 26 && [1, 2, 3, 4, 5].map((n) => (
        <Coin key={`g${n}`} color={n % 2 ? COL.lav : COL.green} pos={stackBase.green.clone().add(V(0, 0.1 + n * 0.1, 0))} s={tripleK > n / 6 ? sp(v.b10 + 26 + n * 6, 8) : 0} />
      ))}
      {/* the orange stack (all doubters' chips) slides away when he loses */}
      {/* bettors' name chips over the two stacks */}

      {/* b8: typing dots over both phones */}
      {f > v.b8 && f < winF && (['orange', 'green'] as const).map((w) => (
        <Bubble key={w} text={'• • •'.slice(0, 1 + 2 * (Math.floor(f / 8) % 3))} bg="#3a3355" pos={DUEL[w].clone().add(V(0, 3.0, 0.2))} s={sp(v.b8 + 4, 10)} scale={0.8} />
      ))}
      {/* b9: green's ex replies first */}
      <Bubble text="hey :) ❤️" bg="#ffffff" fg="#170530" pos={DUEL.green.clone().add(V(-0.45, 2.8, 0.5))} s={sp(winF, 7) * L(f, v.b10 + 50, v.b10 + 62, 1, 0)} scale={1.15} />
      <Bubble text="…" bg="#3a3355" pos={DUEL.orange.clone().add(V(0, 3.0, 0.2))} s={f >= winF ? sp(winF + 6, 10) * L(f, v.b10 + 50, v.b10 + 62, 1, 0) : 0} scale={0.7} />

      {/* b10: confetti */}
      {f > v.b10 - 4 && f < v.b11 + 40 && confetti.map((c, i) => {
        const tt = (f - v.b10 + 4 - c.d) / 30;
        if (tt < 0) return null;
        return (
          <mesh key={i} position={[c.x, 5.5 - tt * 2.6 * c.sp, c.z]} rotation={[tt * c.r, tt * 2, tt * c.r * 0.5]}>
            <planeGeometry args={[0.12, 0.2]} />
            <meshBasicMaterial color={c.c} side={THREE.DoubleSide} />
          </mesh>
        );
      })}

      {/* b11: the doubters drink, three times */}
      {f >= v.b11 + 6 && DOUBTERS.map((w, i) => {
        const p = SEAT[w].clone().multiplyScalar(0.82).add(V(0, 1.35, 0));
        const cyc = (f - v.b11 - 14 - i * 4) / 22;
        const tilt = cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) * 1.1 : 0;
        const s = sp(v.b11 + 6 + i * 3, 9) * L(f, v.b12 + 6, v.b12 + 16, 1, 0);
        return (
          <group key={w}>
            <Cup color="#f4f0ff" pos={p.clone().add(V(0, tilt * 0.35, 0))} tilt={-tilt} s={s} />
            <Bubble text={`${Math.min(3, Math.max(1, Math.ceil(cyc)))}/3 🥤`} bg="#FF4FA3" pos={SEAT[w].clone().add(V(0, 3.05, 0))} s={s} scale={1.25} />
          </group>
        );
      })}

      {/* b12: the wheel rises over the table */}
      {wheelK > 0.001 && (
        <group position={[0, 3.1, 0.2]} scale={wheelK * 1.25}>
          <group rotation={[0, 0, wheelSpin]}>
            {['#3BA7FF', '#FF5FA2', '#2ED18B', '#FFC83D', '#8B6CFF', '#FF4D4D', '#FF8A3D', '#00C2C7'].map((c, i) => (
              <mesh key={c}>
                <circleGeometry args={[1.25, 24, (i / 8) * Math.PI * 2, Math.PI / 4]} />
                <meshStandardMaterial color={c} side={THREE.DoubleSide} emissive={c} emissiveIntensity={0.25} />
              </mesh>
            ))}
          </group>
          <mesh position={[0, 0, 0.02]}>
            <ringGeometry args={[1.25, 1.42, 64]} />
            <meshStandardMaterial color="#FFC23D" metalness={0.5} roughness={0.3} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <circleGeometry args={[0.22, 32]} />
            <meshStandardMaterial color="#170530" />
          </mesh>
          <mesh position={[0, 1.5, 0.05]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.16, 0.36, 3]} />
            <meshStandardMaterial color="#fff" />
          </mesh>
        </group>
      )}
    </>
  );
};

// ---------- 2D overlays ----------
/** Subtitle-style captions (owner, 23 Dec): plain white words with a soft shadow, no box. 1–3 words at a time, the spoken word in gold. */
const Subtitles: React.FC<{ t: TL; hideFrom: number; topAt?: (f: number) => boolean }> = ({ t, hideFrom, topAt }) => {
  const f = useCurrentFrame();
  const chunks = useMemo(() => {
    const out: { words: typeof t.words; s: number; e: number }[] = [];
    let cur: typeof t.words = [];
    t.words.forEach((w, i) => {
      cur.push(w);
      const next = t.words[i + 1];
      const brk = /[.,?!…:]$/.test(w.w) || cur.length >= 3 || !next || next.line !== w.line || next.s - w.e > 8;
      if (brk) { out.push({ words: cur, s: cur[0].s, e: w.e }); cur = []; }
    });
    return out.map((c, i) => ({ ...c, e: Math.min(out[i + 1]?.s ?? c.e + 12, c.e + 14) }));
  }, [t]);
  if (f >= hideFrom) return null;
  const c = chunks.find((x) => f >= x.s - 1 && f < x.e);
  if (!c) return null;
  const pop = interpolate(f - c.s, [-1, 3], [0.86, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', left: 90, width: 820, top: topAt?.(f) ? 250 : 1180, textAlign: 'center', transform: `scale(${pop})` }}>
      {c.words.map((w, i) => {
        const on = f >= w.s - 1;
        const word = w.w.replace(/^10$/, 'Ten').replace(/[.,]$/, '');
        return (
          <span key={i} style={{
            fontFamily: fonts.display, fontWeight: 800, fontSize: 74, lineHeight: 1.12, margin: '0 10px', display: 'inline-block',
            color: on && f < w.e + 2 ? colors.gold : '#fff', textTransform: 'uppercase',
            textShadow: '0 4px 0 rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.65), 0 2px 2px rgba(0,0,0,0.9)',
          }}>{word}</span>
        );
      })}
    </div>
  );
};

/** The real Spicy card, word for word, as a tilted 3D-looking card (like the saved TikToks' question signs). */
const SpicyCard: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: { damping: 9, stiffness: 160, mass: 0.6 } });
  const out = lin(f, to - 8, to, 1, 0);
  const rot = interpolate(s, [0, 1], [-28, -4]);
  return (
    <div style={{ position: 'absolute', left: 110, top: 250, width: 780, perspective: 1200, opacity: out }}>
      <div style={{ transform: `scale(${s}) rotateX(14deg) rotateZ(${rot}deg) translateY(${Math.sin(f / 10) * 4}px)`, background: 'linear-gradient(160deg,#ff6a3d,#ff2f7a)', borderRadius: 34, padding: '22px 34px 28px', boxShadow: '0 18px 0 #6b0f3a, 0 0 60px rgba(255,79,163,0.75)', border: '6px solid #ffd1e4' }}>
        <div style={{ fontFamily: fonts.body, fontWeight: 900, fontSize: 36, letterSpacing: '0.14em', color: '#fff3c4' }}>🌶️ SPICY CHALLENGE</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 54, lineHeight: 1.06, color: '#fff', marginTop: 6 }}>Text your last ex “hey” — whoever gets a reply first wins.</div>
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 36, color: '#fff3c4', marginTop: 8 }}>Refusing = loss.</div>
      </div>
    </div>
  );
};

/** UNDERDOG ×3 sign. */
const DogSign: React.FC<{ from: number; to: number; x3At: number }> = ({ from, to, x3At }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: { damping: 8, stiffness: 170, mass: 0.6 } });
  const s3 = spring({ frame: f - x3At, fps, config: { damping: 7, stiffness: 200, mass: 0.5 } });
  const out = lin(f, to - 8, to, 1, 0);
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 330, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, opacity: out, perspective: 1000 }}>
      <div style={{ transform: `scale(${s}) rotateY(-12deg) rotateZ(-5deg)`, background: 'linear-gradient(180deg,#FFD45A,#FFAA1F)', borderRadius: 30, padding: '16px 34px', boxShadow: '0 14px 0 #8a5a00, 0 0 70px rgba(255,194,61,0.8)', fontFamily: fonts.display, fontWeight: 800, fontSize: 92, color: colors.ink }}>🐶 UNDERDOG</div>
      {f >= x3At && <div style={{ transform: `scale(${s3}) rotateZ(8deg)`, background: '#5FD38A', borderRadius: 999, width: 190, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 0 #1d6b3f, 0 0 60px rgba(95,211,138,0.9)', fontFamily: fonts.display, fontWeight: 800, fontSize: 92, color: colors.ink }}>×3</div>}
    </div>
  );
};

/** Real app screens (owner rule: never drawn). */
const RealPhone: React.FC<{ screen: string; from: number; to: number; x: number; tilt: number; k?: number }> = ({ screen, from, to, x, tilt, k = 1.0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: { damping: 12, stiffness: 120, mass: 0.8 } });
  const out = lin(f, to - 8, to, 1, 0);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out, transform: `translate(${x}px, ${interpolate(s, [0, 1], [900, 0])}px) rotate(${tilt}deg)` }}>
      <AppPhone screen={screen} k={k} x0={540 - 512 * k} y0={220} />
    </div>
  );
};

export const Party3D: React.FC<{ variant: string }> = ({ variant }) => {
  const t = P3D_IDS[variant];
  const v = t.vo;
  const { width, height } = useVideoConfig();
  const f = useCurrentFrame();
  const endAt = v.b13 + 34;
  const duck = (x: number) => (t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.11);
  return (
    <AbsoluteFill style={{ background: '#160c30' }}>
      {f < endAt + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 58, position: [0, 19, 1.5], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene t={t} />
        </ThreeCanvas>
      )}
      <SpicyCard from={v.b4 + 4} to={v.b5 + 4} />
      <DogSign from={v.b7 + 44} to={v.b8 - 2} x3At={v.b7 + 92} />
      <RealPhone screen="f2_the-upset" from={v.b10 + 64} to={v.b11 + 4} x={0} tilt={-3} k={0.95} />
      <RealPhone screen="f3_the-wheel" from={v.b12 + 56} to={endAt} x={-190} tilt={-6} k={0.75} />
      <RealPhone screen="f5b_your-own-questions" from={v.b12 + 74} to={endAt} x={200} tilt={6} k={0.75} />
      <Subtitles t={t} hideFrom={endAt} topAt={(x) => (x >= v.b10 + 64 && x < v.b11 + 4) || x >= v.b12 + 56} />
      <EndCard at={endAt} question="Who would you NEVER bet on? 👇" seed="t35-end" glow="#5a1a9e" audience="dual" qpx={70} />

      {/* sound */}
      <Fx n="swoosh2" at={0} v={0.5} />
      <Fx n="thunk" at={v.b2 + 18} v={0.5} />
      <Fx n="swoosh2" at={v.b3 + 8} v={0.5} />
      <Fx n="boing" at={v.b4 + 4} v={0.45} />
      <Fx n="beep_lo" at={v.b4 + 52} v={0.5} />
      <Fx n="beep_lo" at={v.b4 + 70} v={0.5} />
      {[v.b6 + 26, v.b6 + 36, v.b6 + 46, v.b6 + 74].map((a, i) => <Fx key={i} n="clatter" at={a} v={0.45} />)}
      <Fx n="boom" at={v.b7 + 44} v={0.6} />
      <Fx n="rimshot" at={v.b7 + 92} v={0.45} />
      <Fx n="tick2" at={v.b8 + 4} v={0.4} />
      <Fx n="beep_hi" at={v.b9 + 6} v={0.75} />
      <Fx n="boom" at={v.b10} v={0.55} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={v.b11 + 20 + i * 22} v={0.5} />)}
      <Fx n="wheelticks" at={v.b12 + 6} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile(`vo/t35_B3.wav`)} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
