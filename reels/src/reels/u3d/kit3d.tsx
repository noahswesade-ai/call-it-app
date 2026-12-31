// Shared 3D + overlay kit for the competitor-replica reels U1–U4 (24 Dec 2026).
// Spec: research/competitors/deep-2026-12/TOP4_UNDERDOG_REPLICAS.md. Everything is drawn in code (free).
// Cast look (all four reels, so the series reads as one): near-black pear bodies, glowing spherical heads in the
// cast colour, two white almond eyes, no mouth. Our own shapes and colours, not any competitor's characters.
import React, { useLayoutEffect, useMemo } from 'react';
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { Audio } from '@remotion/media';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { AppPhone, lin } from '../kit';
import { colors, fonts } from '../../brand/theme';

export type TL = { vo: Record<string, number>; dur: Record<string, number>; words: { line: string; w: string; s: number; e: number }[]; end: number; total: number };

export const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const L = (f: number, a: number, b: number, c = 0, d = 1, e = ease) => interpolate(f, [a, b], [c, d], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e });
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const useSp = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (d: number, damping = 11, stiffness = 150, mass = 0.7) => spring({ frame: f - d, fps, config: { damping, stiffness, mass } });
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
/** Frame where word `w` (n-th match) starts inside VO line `line`. Falls back to the line start. */
export const wAt = (t: TL, line: string, w: string, n = 0) => {
  const m = t.words.filter((x) => x.line === line && norm(x.w).startsWith(norm(w)));
  return (m[n] ?? m[m.length - 1])?.s ?? t.vo[line];
};
export const wEnd = (t: TL, line: string, w: string, n = 0) => {
  const m = t.words.filter((x) => x.line === line && norm(x.w).startsWith(norm(w)));
  return (m[n] ?? m[m.length - 1])?.e ?? t.vo[line] + t.dur[line];
};
export const lEnd = (t: TL, line: string) => t.vo[line] + t.dur[line];

// ---------- cast ----------
export type Who = 'leo' | 'maya' | 'sam' | 'jordan' | 'ava' | 'priya' | 'kai' | 'zoe';
export const COL: Record<Who, string> = { leo: '#FF6B2C', maya: '#5FD38A', sam: '#B58CFF', jordan: '#FFC93C', ava: '#FF4FA3', priya: '#46D9C8', kai: '#4CC9F0', zoe: '#FF5D5D' };

// ---------- camera ----------
export type Key = [number, THREE.Vector3, THREE.Vector3, number?];
/** Keyframed camera. Keys: [frame, position, look-at, fov?]. Optional shake amount per frame. */
export const CamRig: React.FC<{ keys: Key[]; shake?: (f: number) => number; drift?: number }> = ({ keys, shake, drift = 1 }) => {
  const f = useCurrentFrame();
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    let i = 0;
    while (i < keys.length - 2 && f >= keys[i + 1][0]) i++;
    const [fa, pa, la, fova] = keys[i];
    const [fb, pb, lb, fovb] = keys[i + 1];
    const k = L(f, fa, fb);
    const p = pa.clone().lerp(pb, k);
    const l = la.clone().lerp(lb, k);
    p.x += Math.sin(f / 37) * 0.05 * drift; p.y += Math.sin(f / 29) * 0.035 * drift;
    const sh = shake?.(f) ?? 0;
    if (sh) { p.x += (random(`shx${f}`) - 0.5) * sh; p.y += (random(`shy${f}`) - 0.5) * sh; }
    camera.position.copy(p);
    camera.lookAt(l);
    const fa2 = fova ?? 50, fb2 = fovb ?? fova ?? 50;
    camera.fov = fa2 + (fb2 - fa2) * k;
    camera.updateProjectionMatrix();
  }, [f, camera, keys, shake, drift]);
  return null;
};

// ---------- textures ----------
const haloTex = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t) return t;
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d')!;
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    t = new THREE.CanvasTexture(c);
    return t;
  };
})();
export const Halo: React.FC<{ pos: THREE.Vector3 | [number, number, number]; color: string; size: number; o?: number }> = ({ pos, color, size, o = 1 }) => (
  o <= 0.001 ? null : (
    <sprite position={pos as any} scale={[size, size, 1]}>
      <spriteMaterial map={haloTex()} color={color} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} />
    </sprite>
  )
);

/** A canvas-texture label (speech bubble, tag, "?"), used as a camera-facing sprite. */
export const useLabel = (text: string, bg: string, fg = '#fff', o: { w?: number; h?: number; px?: number; tail?: boolean; outline?: string; font?: string } = {}) => {
  const { w = 512, h = 256, px = 110, tail = true, outline = '#170530', font = 'Bricolage' } = o;
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d')!;
    const th = tail ? 34 : 0;
    if (bg !== 'transparent') {
      g.fillStyle = bg; g.strokeStyle = outline; g.lineWidth = 10;
      g.beginPath(); g.roundRect(10, 10, w - 20, h - 20 - th, (h - th) * 0.36);
      if (tail) { g.moveTo(w * 0.44, h - th - 12); g.lineTo(w * 0.5, h - 6); g.lineTo(w * 0.58, h - th - 12); }
      g.fill(); g.stroke();
      g.fillStyle = bg; g.beginPath(); g.roundRect(16, 16, w - 32, h - 32 - th, (h - th) * 0.33); g.fill();
      if (tail) { g.beginPath(); g.moveTo(w * 0.45, h - th - 20); g.lineTo(w * 0.5, h - 18); g.lineTo(w * 0.57, h - th - 20); g.fill(); }
    }
    g.font = `800 ${px}px ${font}, Arial Rounded MT Bold, sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (bg === 'transparent') { g.lineWidth = 14; g.strokeStyle = outline; g.lineJoin = 'round'; g.strokeText(text, w / 2, (h - th) / 2 + 6); }
    g.fillStyle = fg;
    g.fillText(text, w / 2, (h - th) / 2 + 6);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [text, bg, fg, w, h, px, tail, outline, font]);
};
export const Bubble: React.FC<{ text: string; bg: string; fg?: string; pos: THREE.Vector3; s: number; scale?: number; tail?: boolean; px?: number; w?: number }> = ({ text, bg, fg, pos, s, scale = 1, tail = true, px, w = 512 }) => {
  const tex = useLabel(text, bg, fg, { tail, px, w });
  if (s <= 0.001) return null;
  return (
    <sprite position={pos} scale={[0.95 * s * scale * (w / 512), 0.475 * s * scale, 1]} renderOrder={10}>
      <spriteMaterial map={tex} transparent depthTest={false} />
    </sprite>
  );
};

// ---------- props ----------
export const Coin: React.FC<{ pos: THREE.Vector3; color: string; spin?: number; s?: number }> = ({ pos, color, spin = 0, s = 1 }) => (
  s <= 0.001 ? null : (
    <group position={pos} rotation={[Math.PI / 2 - 0.25, spin, 0]} scale={s}>
      <mesh>
        <cylinderGeometry args={[0.26, 0.26, 0.08, 40]} />
        <meshStandardMaterial color="#FFC23D" metalness={0.55} roughness={0.25} emissive="#7a4a00" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0, 0.045, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.01, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
);

/** Plain white cup (rule: no logos, no beer foam). */
export const Cup: React.FC<{ pos: THREE.Vector3; tilt?: number; s?: number; color?: string }> = ({ pos, tilt = 0, s = 1, color = '#f4f0ff' }) => (
  s <= 0.001 ? null : (
    <group position={pos} rotation={[tilt, 0, 0]} scale={s}>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.16, 0.12, 0.34, 24, 1, true]} />
        <meshStandardMaterial color={color} side={THREE.DoubleSide} roughness={0.45} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.12, 24]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  )
);

export const Phone: React.FC<{ pos: THREE.Vector3; rotY?: number; rotX?: number; glow?: number; s: number; screen?: string }> = ({ pos, rotY = 0, rotX = -0.5, glow = 0.4, s, screen = '#4aa8ff' }) => (
  s <= 0.001 ? null : (
    <group position={pos} rotation={[rotX, rotY, 0]} scale={s}>
      <mesh>
        <boxGeometry args={[0.3, 0.58, 0.05]} />
        <meshStandardMaterial color="#111" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.026]}>
        <planeGeometry args={[0.27, 0.53]} />
        <meshBasicMaterial color={new THREE.Color(screen).multiplyScalar(0.55 + glow)} />
      </mesh>
    </group>
  )
);

/** Mismatched cartoon armchair. Faces +z in its own space. */
export const Armchair: React.FC<{ pos: THREE.Vector3; rotY: number; color: string; s?: number; wide?: number }> = ({ pos, rotY, color, s = 1, wide = 1 }) => {
  const dark = useMemo(() => new THREE.Color(color).multiplyScalar(0.72).getStyle(), [color]);
  if (s <= 0.001) return null;
  return (
    <group position={pos} rotation={[0, rotY, 0]} scale={s}>
      <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.95 * wide, 32]} />
        <meshBasicMaterial color="#000" transparent opacity={0.3} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.3, 0.05]}>
        <boxGeometry args={[1.25 * wide, 0.42, 1.05]} />
        <meshStandardMaterial color={color} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.56, 0.12]}>
        <boxGeometry args={[1.0 * wide, 0.14, 0.85]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.95, -0.42]}>
        <boxGeometry args={[1.25 * wide, 1.05, 0.26]} />
        <meshStandardMaterial color={dark} roughness={0.85} />
      </mesh>
      {[-1, 1].map((sx) => (
        <mesh key={sx} position={[sx * 0.58 * wide, 0.68, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <capsuleGeometry args={[0.14, 0.8, 6, 12]} />
          <meshStandardMaterial color={dark} roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
};

export type Eyes = 'open' | 'narrow' | 'wide' | 'closed' | 'happy';
export type Mouth = 'smile' | 'grin' | 'o' | 'flat' | 'frown';
/**
 * The cast character: near-black pear body, glowing head, two white almond eyes.
 * gaze = pupil offset (-1..1, -1..1). dim fades the head glow to grey (the loser).
 */
export const Glowy: React.FC<{
  who: Who; pos: THREE.Vector3; rotY?: number; look?: THREE.Vector3; pop: number; hop?: number; eyes?: Eyes; gaze?: [number, number];
  dim?: number; glow?: number; seed?: string; seated?: boolean; scale?: number; lean?: number; shakeHead?: number; gold?: number; tint?: string;
  /** Optional mouth (added 31 Dec 2026 for Test 45; strategy reset rule 7: a more expressive cast). Default: none, as before. */
  mouth?: Mouth;
  /** Blindfold amount 0..1 (scales the band in/out; eyes hidden while it is on). */
  blind?: number; blindColor?: string;
}> = ({ who, pos, rotY, look, pop, hop = 0, eyes = 'open', gaze = [0, 0], dim = 0, glow = 1, seed = who, seated = true, scale = 1, lean = 0, shakeHead = 0, gold = 0, tint, mouth, blind = 0, blindColor = '#C21E3A' }) => {
  const f = useCurrentFrame();
  const base = tint ?? COL[who];
  const c = useMemo(() => new THREE.Color(base).lerp(new THREE.Color('#6d6680'), dim).lerp(new THREE.Color('#FFC23D'), gold), [base, dim, gold]);
  const ry = rotY ?? (look ? Math.atan2(look.x - pos.x, look.z - pos.z) : 0);
  if (pop <= 0.001) return null;
  // blink every ~3–4 s, own phase per character
  const per = 96 + Math.floor(random(`bl${seed}`) * 40);
  const ph = (f + Math.floor(random(`bp${seed}`) * per)) % per;
  const blink = ph < 4 ? 0.12 : 1;
  const eyeY = { open: 1, narrow: 0.38, wide: 1.3, closed: 0.08, happy: 0.45 }[eyes] * (eyes === 'closed' ? 1 : blink);
  const y0 = seated ? 0.52 : 0;
  const hy = y0 + 1.55;
  return (
    <group position={[pos.x, pos.y + hop, pos.z]} rotation={[0, ry, 0]} scale={pop * scale}>
      {!seated && (
        <mesh position={[0, 0.012 - hop, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.6, 32]} />
          <meshBasicMaterial color="#000" transparent opacity={0.3} depthWrite={false} />
        </mesh>
      )}
      <group rotation={[lean, 0, 0]} position={[0, y0, 0]} scale={[0.8, 0.92, 0.8]}>
        {/* pear body */}
        <mesh position={[0, 0.48, 0]} scale={[1, 1, 0.86]}>
          <sphereGeometry args={[0.5, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
          <meshStandardMaterial color="#1d1036" roughness={0.45} emissive="#2a1450" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0, 0.48, 0]} scale={[1, 0.55, 0.86]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry args={[0.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#1d1036" roughness={0.45} emissive="#2a1450" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0, 0.88, 0]}>
          <cylinderGeometry args={[0.2, 0.34, 0.32, 24]} />
          <meshStandardMaterial color="#1d1036" roughness={0.45} emissive="#2a1450" emissiveIntensity={0.35} />
        </mesh>
      </group>
      {/* glowing head */}
      <group position={[0, hy - y0 + y0, 0]} rotation={[0, Math.sin(shakeHead * Math.PI * 6) * 0.35 * Math.min(1, shakeHead * 4), 0]}>
        <mesh>
          <sphereGeometry args={[0.46, 40, 32]} />
          <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.55 * glow} roughness={0.35} />
        </mesh>
        <Halo pos={[0, 0, -0.05]} color={c.getStyle()} size={2.2} o={0.55 * glow * (1 - dim * 0.8)} />
        {mouth && (
          <group position={[0, -0.18, 0.425]} rotation={[0.4, 0, 0]}>
            {mouth === 'smile' && <mesh rotation={[0, 0, Math.PI]}><torusGeometry args={[0.1, 0.026, 10, 24, Math.PI]} /><meshBasicMaterial color="#120a24" /></mesh>}
            {mouth === 'frown' && <mesh position={[0, -0.07, 0]}><torusGeometry args={[0.09, 0.024, 10, 24, Math.PI]} /><meshBasicMaterial color="#120a24" /></mesh>}
            {mouth === 'grin' && <mesh position={[0, 0.03, 0.005]}><circleGeometry args={[0.13, 28, Math.PI, Math.PI]} /><meshBasicMaterial color="#120a24" side={THREE.DoubleSide} /></mesh>}
            {mouth === 'o' && <mesh scale={[0.75, 1, 0.3]}><sphereGeometry args={[0.085, 18, 14]} /><meshBasicMaterial color="#120a24" /></mesh>}
            {mouth === 'flat' && <mesh><boxGeometry args={[0.16, 0.035, 0.02]} /><meshBasicMaterial color="#120a24" /></mesh>}
          </group>
        )}
        {blind > 0.01 && (
          <group scale={[blind, 1, blind]}>
            <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.445, 0.065, 12, 48]} /><meshStandardMaterial color={blindColor} roughness={0.7} /></mesh>
            <mesh position={[0, 0.06, -0.48]}><sphereGeometry args={[0.08, 12, 10]} /><meshStandardMaterial color={blindColor} roughness={0.7} /></mesh>
          </group>
        )}
        {blind < 0.5 && [-1, 1].map((sx) => (
          <group key={sx} position={[0.165 * sx, 0.04, 0.4]} rotation={[0, 0.32 * sx, sx * (eyes === 'narrow' ? -0.38 : 0.12)]}>
            {eyes === 'happy' ? (
              <mesh position={[0, -0.03, 0.02]}>
                <torusGeometry args={[0.085, 0.028, 10, 24, Math.PI]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            ) : (
            <mesh scale={[1, 0.62 * eyeY, 0.4]}>
              <sphereGeometry args={[0.12, 24, 16]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            )}
            {eyeY > 0.2 && eyes !== 'happy' && (
              <mesh position={[gaze[0] * 0.045, gaze[1] * 0.025 * eyeY, 0.045]} scale={[1, Math.min(1, eyeY), 0.5]}>
                <sphereGeometry args={[0.05, 16, 12]} />
                <meshBasicMaterial color="#120a24" />
              </mesh>
            )}
          </group>
        ))}
      </group>
    </group>
  );
};

/** Confetti burst (deterministic). */
export const Confetti: React.FC<{ at: number; until: number; center?: THREE.Vector3; spread?: number; n?: number; top?: number }> = ({ at, until, center = V(0, 0, 0), spread = 7, n = 90, top = 6 }) => {
  const f = useCurrentFrame();
  const bits = useMemo(() => new Array(n).fill(0).map((_, i) => ({
    x: (random(`ux${i}`) - 0.5) * spread, z: (random(`uz${i}`) - 0.5) * spread * 0.8, d: random(`ud${i}`) * 20, sp: 0.6 + random(`us${i}`) * 0.8,
    c: ['#FFC23D', '#FF4FA3', '#5FD38A', '#B58CFF', '#46D9C8', '#FF6B2C'][i % 6], r: random(`ur${i}`) * 6,
  })), [n, spread]);
  if (f < at || f > until) return null;
  return (
    <group position={center}>
      {bits.map((c, i) => {
        const tt = (f - at - c.d) / 30;
        if (tt < 0) return null;
        return (
          <mesh key={i} position={[c.x, top - tt * 2.6 * c.sp, c.z]} rotation={[tt * c.r, tt * 2, tt * c.r * 0.5]}>
            <planeGeometry args={[0.12, 0.2]} />
            <meshBasicMaterial color={c.c} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Dashed line between two points (bets, gaze line). k = draw progress. */
export const Dashes: React.FC<{ a: THREE.Vector3; b: THREE.Vector3; k: number; color: string; n?: number; r?: number; arc?: number; pulse?: number }> = ({ a, b, k, color, n = 16, r = 0.045, arc = 0.8, pulse = 0 }) => {
  const f = useCurrentFrame();
  if (k <= 0.001) return null;
  return (
    <>
      {new Array(n).fill(0).map((_, i) => {
        const u = i / (n - 1);
        if (u > k) return null;
        const p = a.clone().lerp(b, u);
        p.y += Math.sin(u * Math.PI) * arc;
        const pr = r * (1 + pulse * 0.35 * Math.sin(f / 4 - i * 0.7));
        return (
          <mesh key={i} position={p}>
            <sphereGeometry args={[pr, 10, 8]} />
            <meshBasicMaterial color={color} />
          </mesh>
        );
      })}
    </>
  );
};

/** Fairy-light garland that sags between posts. */
export const Garland: React.FC<{ from: THREE.Vector3; to: THREE.Vector3; n?: number; sag?: number; seed?: string }> = ({ from, to, n = 16, sag = 0.5, seed = 'g' }) => {
  const f = useCurrentFrame();
  const cols = ['#FFC23D', '#FF4FA3', '#4CC9F0', '#5FD38A', '#B58CFF'];
  return (
    <>
      {new Array(n).fill(0).map((_, i) => {
        const u = i / (n - 1);
        const p = from.clone().lerp(to, u);
        p.y -= Math.sin(u * Math.PI) * sag;
        const tw = 0.55 + 0.45 * Math.sin(f / 7 + random(`${seed}${i}`) * 9);
        const c = cols[i % cols.length];
        return (
          <group key={i}>
            <mesh position={p}>
              <sphereGeometry args={[0.06, 10, 8]} />
              <meshBasicMaterial color={new THREE.Color(c).multiplyScalar(0.6 + tw * 0.6)} />
            </mesh>
            <Halo pos={p} color={c} size={0.55} o={0.5 * tw} />
          </group>
        );
      })}
    </>
  );
};

// ---------- 2D overlays ----------
const SHADOW = '0 3px 0 rgba(0,0,0,0.5), 0 0 16px rgba(0,0,0,0.6), 0 2px 3px rgba(0,0,0,0.85)';
const clean = (w: string) => w.replace(/favor/gi, (m) => (m[0] === 'F' ? 'Favour' : 'favour')).replace(/^["“”'‘]+|["“”'‘.,:;!?…]+$/g, '').replace(/[“”]/g, '"');

/** Insight/SGB style: one word at a time, ALL CAPS, white, soft shadow, no box. */
export const OneWord: React.FC<{ t: TL; y: (f: number) => number; until: number; size?: number; gold?: string[] }> = ({ t, y, until, size = 70, gold = [] }) => {
  const f = useCurrentFrame();
  if (f >= until) return null;
  const i = t.words.findIndex((w, k) => f >= w.s - 1 && f < (t.words[k + 1] && t.words[k + 1].s - w.e < 10 ? t.words[k + 1].s - 1 : w.e + 6));
  if (i < 0) return null;
  const w = t.words[i];
  const txt = clean(w.w).toUpperCase();
  if (!txt) return null;
  const pop = interpolate(f - w.s, [-1, 2], [0.8, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const isGold = gold.includes(norm(w.w));
  return (
    <div style={{ position: 'absolute', left: 70, width: 860, top: y(f), textAlign: 'center', transform: `scale(${pop})` }}>
      <span style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: size, letterSpacing: '0.01em', color: isGold ? colors.gold : '#fff', textShadow: SHADOW }}>{txt}</span>
    </div>
  );
};

/** Shotgun / Double-it style: 1–3 words, active word gold. caps=false → lower-case karaoke. */
export const Chunks: React.FC<{ t: TL; y: (f: number) => number; until: number; caps?: boolean; size?: number; outline?: boolean; gold?: string[] }> = ({ t, y, until, caps = false, size = 72, outline = true, gold = [] }) => {
  const f = useCurrentFrame();
  const chunks = useMemo(() => {
    const out: { words: TL['words']; s: number; e: number }[] = [];
    let cur: TL['words'] = [];
    t.words.forEach((w, i) => {
      cur.push(w);
      const next = t.words[i + 1];
      const brk = /[.,?!…:"”]$/.test(w.w) || cur.length >= 3 || !next || next.line !== w.line || next.s - w.e > 8;
      if (brk) { out.push({ words: cur, s: cur[0].s, e: w.e }); cur = []; }
    });
    return out.map((c, i) => ({ ...c, e: Math.min(out[i + 1]?.s ?? c.e + 12, c.e + 14) }));
  }, [t]);
  if (f >= until) return null;
  const c = chunks.find((x) => f >= x.s - 1 && f < x.e);
  if (!c) return null;
  const pop = interpolate(f - c.s, [-1, 3], [0.86, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', left: 70, width: 860, top: y(f), textAlign: 'center', transform: `scale(${pop})` }}>
      {c.words.map((w, i) => {
        const on = f >= w.s - 1 && f < w.e + 2;
        const word = clean(w.w);
        const key = gold.includes(norm(w.w));
        return (
          <span key={i} style={{
            fontFamily: fonts.body, fontWeight: 800, fontSize: size, lineHeight: 1.12, margin: '0 9px', display: 'inline-block',
            color: on || key ? colors.gold : '#fff', textTransform: caps ? 'uppercase' : 'lowercase', textShadow: SHADOW,
            ...(outline ? { WebkitTextStroke: `3px ${colors.ink}`, paintOrder: 'stroke fill' } : {}),
          }}>{word}</span>
        );
      })}
    </div>
  );
};

/** A challenge / rule card that springs in tilted and flies out. Bank text word for word. */
export const Card: React.FC<{ from: number; to: number; tag?: string; text: string; sub?: string; bg: string; edge?: string; y: number; tilt?: number; size?: number; w?: number; outDir?: number; fg?: string }> = ({ from, to, tag, text, sub, bg, edge = '#170530', y, tilt = -3, size = 56, w = 860, outDir = -1, fg = '#fff' }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: { damping: 10, stiffness: 170, mass: 0.6 } });
  const out = L(f, to - 7, to, 0, 1, Easing.in(Easing.quad));
  const rot = interpolate(s, [0, 1], [tilt - 22, tilt]) + out * 18 * outDir;
  return (
    <div style={{ position: 'absolute', left: (1080 - w) / 2, top: y, width: w, perspective: 1200, transform: `translateX(${out * 1100 * outDir}px)` }}>
      <div style={{ transform: `scale(${s}) rotateX(10deg) rotateZ(${rot}deg) translateY(${Math.sin(f / 11) * 4}px)`, background: bg, borderRadius: 34, padding: '22px 34px 28px', boxShadow: `0 16px 0 ${edge}, 0 0 50px rgba(0,0,0,0.45)`, border: `6px solid ${edge}` }}>
        {tag && <div style={{ display: 'inline-block', fontFamily: fonts.body, fontWeight: 900, fontSize: 32, letterSpacing: '0.12em', color: colors.ink, background: '#fff', borderRadius: 999, padding: '4px 18px', marginBottom: 10 }}>{tag}</div>}
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: size, lineHeight: 1.08, color: fg }}>{text}</div>
        {sub && <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: size * 0.66, color: '#fff3c4', marginTop: 8 }}>{sub}</div>}
      </div>
    </div>
  );
};

/** A slammed stamp / headline (UNDERDOG, ×3, DRINK., SUSPICIOUS…). */
export const Stamp: React.FC<{ from: number; to: number; text: React.ReactNode; bg?: string; fg?: string; y: number; x?: number; size?: number; rot?: number; pad?: string; glow?: string; edge?: string }> = ({ from, to, text, bg = colors.gold, fg = colors.ink, y, x = 540, size = 96, rot = -6, pad = '14px 34px', glow = 'rgba(255,194,61,0.7)', edge = '#8a5a00' }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: { damping: 8, stiffness: 220, mass: 0.55 } });
  const sc = interpolate(s, [0, 1], [2.4, 1]);
  const o = Math.min(1, (f - from) / 3) * lin(f, to - 6, to, 1, 0);
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${sc}) rotate(${rot}deg)`, opacity: o }}>
      <div style={{ whiteSpace: 'nowrap', background: bg, borderRadius: 28, padding: pad, boxShadow: bg === 'transparent' ? 'none' : `0 12px 0 ${edge}, 0 0 70px ${glow}`, fontFamily: fonts.display, fontWeight: 800, fontSize: size, lineHeight: 1, color: fg, ...(bg === 'transparent' ? { WebkitTextStroke: `10px ${colors.ink}`, paintOrder: 'stroke fill', textShadow: `0 0 60px ${glow}` } : {}) }}>{text}</div>
    </div>
  );
};

/** The bet bar (like the app): favourite % in pink, underdog % in cyan, fills in. */
export const BetBar: React.FC<{ from: number; to: number; y: number; a: [string, number]; b: [string, number]; tag?: string; tagAt?: number }> = ({ from, to, y, a, b, tag, tagAt = 1e9 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: { damping: 12, stiffness: 160, mass: 0.6 } });
  const fill = L(f, from + 6, from + 30, 0, 1, Easing.out(Easing.cubic));
  const o = lin(f, to - 6, to, 1, 0);
  const pa = Math.round(a[1] * fill), pb = Math.round(b[1] * fill);
  const ts = spring({ frame: f - tagAt, fps, config: { damping: 8, stiffness: 220, mass: 0.5 } });
  return (
    <div style={{ position: 'absolute', left: 110, width: 860, top: y, transform: `scale(${s})`, opacity: o }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: fonts.body, fontWeight: 800, fontSize: 44, color: '#fff', textShadow: SHADOW, marginBottom: 10 }}>
        <span style={{ color: colors.pink }}>{a[0]} {pa}%</span><span style={{ color: colors.cyan }}>{b[0]} {pb}%</span>
      </div>
      <div style={{ height: 46, borderRadius: 999, background: '#2a1550', border: '5px solid #170530', overflow: 'hidden', display: 'flex', boxShadow: '0 8px 0 #0c0220' }}>
        <div style={{ width: `${a[1] * fill}%`, background: `linear-gradient(180deg, #ff86a0, ${colors.pink})` }} />
        <div style={{ flex: 1 }} />
        <div style={{ width: `${b[1] * fill}%`, background: `linear-gradient(180deg, #8fe3ff, ${colors.cyan})` }} />
      </div>
      {tag && f >= tagAt && (
        <div style={{ position: 'absolute', right: 300, top: -8, transform: `scale(${ts}) rotate(-4deg)`, background: colors.cyan, color: colors.ink, fontFamily: fonts.body, fontWeight: 900, fontSize: 40, padding: '6px 20px', borderRadius: 999, border: '4px solid #170530' }}>{tag}</div>
      )}
    </div>
  );
};

/** Real app screen in a phone (owner rule: never drawn). */
export const RealPhone: React.FC<{ screen: string; from: number; to: number; x?: number; y?: number; tilt?: number; k?: number; flip?: boolean }> = ({ screen, from, to, x = 0, y = 220, tilt = 0, k = 0.9, flip }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: { damping: 13, stiffness: 130, mass: 0.8 } });
  const out = lin(f, to - 7, to, 1, 0);
  const tr = flip ? `perspective(1400px) rotateY(${interpolate(s, [0, 1], [95, 0])}deg)` : `translateY(${interpolate(s, [0, 1], [900, 0])}px)`;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out, transform: `translateX(${x}px) ${tr} rotate(${tilt}deg)` }}>
      <AppPhone screen={screen} k={k} x0={540 - 512 * k} y0={y} />
    </div>
  );
};

/** Sound from public/sounds (kit's Fx covers public/reelsfx). */
export const Sx: React.FC<{ n: string; at: number; v?: number }> = ({ n, at, v = 0.6 }) => <Audio src={staticFile(`sounds/${n}.wav`)} from={Math.max(0, Math.round(at))} volume={v} name={`sx: ${n}`} />;

/** White flash. */
export const Flash: React.FC<{ at: number; len?: number; color?: string; max?: number }> = ({ at, len = 8, color = '#fff', max = 0.85 }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + len) return null;
  return <AbsoluteFill style={{ background: color, opacity: max * (1 - (f - at) / len), pointerEvents: 'none' }} />;
};

/** Lightning crack across the frame (the coin-flip beat). */
export const Crack: React.FC<{ at: number; len?: number }> = ({ at, len = 10 }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + len) return null;
  const o = 1 - (f - at) / len;
  const pts = '120,180 430,700 330,760 720,1180 600,1230 980,1760';
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, opacity: o }}>
      <polyline points={pts} fill="none" stroke="#FFC23D" strokeWidth={34} strokeLinejoin="miter" style={{ filter: 'blur(10px)' }} />
      <polyline points={pts} fill="none" stroke="#fff6d6" strokeWidth={12} strokeLinejoin="miter" />
    </svg>
  );
};

export const Vignette: React.FC<{ o?: number }> = ({ o = 0.55 }) => (
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(6,0,18,1) 100%)', opacity: o, pointerEvents: 'none' }} />
);

export { Img };
