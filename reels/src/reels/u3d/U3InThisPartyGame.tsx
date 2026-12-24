// U3 · "In this party game, everyone bets on their friends" (24 Dec 2026).
// Format copy of the 951K / 899× "In this party game, everyone gets a secret mission" explainer
// (TOP4_UNDERDOG_REPLICAS.md, Spec 3): night living room + full-bleed colour punch cards on hard cuts, one absurd
// repeatable example ("toy boat"), the twist "everyone bets… so every cheer comes with a bet: put your money (or your drink) where your mouth is", a share CTA to the host.
// Our own cast, set, colours and sound. 3D per the owner's type-B rule. Real app screens on the phone.
import React from 'react';
import { AbsoluteFill, Easing, useCurrentFrame, useVideoConfig, staticFile } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import { Rays } from '../../components/UnderdogBurst';
import TL_U3 from '../uU3_timeline.json';
import { Armchair, BetBar, Bubble, Card, Chunks, COL, Coin, Confetti, Cup, Flash, Garland, Glowy, Halo, L, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type TL, type Who } from './kit3d';

const t = TL_U3 as TL;
export const U3_ID = 'U3-InThisPartyGame';
export const U3_TOTAL = t.total;

const v = t.vo;
const S = {
  phone1: v.u2,
  toy: wAt(t, 'u2', 'toy'),
  phones: v.u3,
  duel: wAt(t, 'u3', 'but'),
  dog: v.u4 - 2,
  upset: v.u5,
  x3: wAt(t, 'u5', 'triple'),
  drink: v.u6,
  room1: v.u7,
  cyan: v.u9,
  green: wAt(t, 'u9', 'every', 1),
  lav: wAt(t, 'u9', 'every', 2),
  sus: wAt(t, 'u9', 'comes'),
  nobody: v.u10,
  room2: v.u11,
  end: v.u12 - 8,
};
const PUT = [wAt(t, 'u10', 'money'), wAt(t, 'u10', 'drink'), wAt(t, 'u10', 'where'), wAt(t, 'u10', 'mouth')];
type Mode = 'room' | 'phone1' | 'toy' | 'phones' | 'duel' | 'dog' | 'upset' | 'x3' | 'drink' | 'cyan' | 'green' | 'lav' | 'nobody';
const SEGS: [number, Mode][] = [
  [0, 'room'], [S.phone1, 'phone1'], [S.toy, 'toy'], [S.phones, 'phones'], [S.duel, 'duel'], [S.dog, 'dog'], [S.upset, 'upset'], [S.x3, 'x3'],
  [S.drink, 'drink'], [S.room1, 'room'], [S.cyan, 'cyan'], [S.green, 'green'], [S.lav, 'lav'], [S.sus, 'room'], [S.nobody, 'nobody'], [S.room2, 'room'],
];
const modeAt = (f: number) => { let m: [number, Mode] = SEGS[0]; for (const s of SEGS) if (f >= s[0]) m = s; return m; };
const BG: Partial<Record<Mode, string>> = { toy: '#FFC23D', dog: '#4CC9F0', x3: '#FFC23D', drink: '#FF5D5D', cyan: '#4CC9F0', green: '#3DDC97', lav: '#B58CFF', nobody: '#E04FB0', duel: '#1a0a36' };

// sofa seats, left → right (Jordan in the middle = the host)
const SOFA: Who[] = ['ava', 'leo', 'jordan', 'maya', 'sam'];
const seatX = (w: Who) => (SOFA.indexOf(w) - 2) * 1.02;

const Cam: React.FC<{ mode: Mode; lt: number; kick: number }> = ({ mode, lt, kick }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const f = useCurrentFrame();
  React.useLayoutEffect(() => {
    let p = V(0, 2.9, 9.6), l = V(0, 1.55, -0.6), fov = 52;
    if (mode === 'room') { p = V(Math.sin(f / 90) * 0.25, 2.9 - lt * 0.002, 9.6 - Math.min(lt, 120) * 0.006); }
    else if (mode === 'duel') { p = V(0, 2.2, 8.4 - lt * 0.012); l = V(0, 1.35, 0); fov = 46; }
    else if (mode === 'nobody') { p = V(0, 2.2, 11.2 - lt * 0.01); l = V(0, 1.15, 0); fov = 46; }
    else { p = V(0, 2.1, 8.6 - Math.min(lt, 60) * 0.01); l = V(0, 1.45, 0); fov = 46; }
    p.x += Math.sin(f / 37) * 0.04; p.y += Math.sin(f / 29) * 0.03;
    camera.position.copy(p); camera.lookAt(l);
    camera.fov = fov - kick * 6; camera.updateProjectionMatrix();
  }, [mode, lt, kick, camera, f]);
  return null;
};

const ToyBoat: React.FC<{ pos: THREE.Vector3; s: number }> = ({ pos, s }) => {
  const f = useCurrentFrame();
  if (s <= 0.001) return null;
  return (
    <group position={pos} rotation={[0, 0.5, Math.sin(f / 6) * 0.12]} scale={s}>
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI]} scale={[1.4, 0.5, 0.6]}>
        <cylinderGeometry args={[0.5, 0.3, 0.6, 4]} />
        <meshStandardMaterial color="#FF5D5D" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 1.0, 8]} />
        <meshStandardMaterial color="#5a3a1a" />
      </mesh>
      <mesh position={[0.22, 0.7, 0]} scale={[0.9, 1, 0.08]}>
        <coneGeometry args={[0.4, 0.8, 3]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
};

const Crown: React.FC<{ pos: THREE.Vector3; s: number }> = ({ pos, s }) => (
  s <= 0.001 ? null : (
    <group position={pos} scale={s}>
      <mesh>
        <cylinderGeometry args={[0.3, 0.3, 0.18, 24, 1, true]} />
        <meshStandardMaterial color="#FFC23D" metalness={0.6} roughness={0.25} emissive="#7a4a00" emissiveIntensity={0.5} side={THREE.DoubleSide} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.sin(a) * 0.3, 0.17, Math.cos(a) * 0.3]}>
            <coneGeometry args={[0.07, 0.18, 8]} />
            <meshStandardMaterial color="#FFC23D" metalness={0.6} roughness={0.25} emissive="#7a4a00" emissiveIntensity={0.5} />
          </mesh>
        );
      })}
    </group>
  )
);

const PaperPlane: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0 || k >= 1) return null;
  const x = -5 + k * 10, y = 3.4 + Math.sin(k * Math.PI) * 0.9, z = 1.5;
  return (
    <group position={[x, y, z]} rotation={[0.2, 0, -Math.PI / 2 + Math.cos(k * Math.PI) * 0.3]} scale={0.9}>
      <mesh scale={[1, 1, 0.12]}>
        <coneGeometry args={[0.32, 1.0, 3]} />
        <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

const Room: React.FC<{ f: number }> = ({ f }) => {
  const sp = useSp();
  const susK = f >= S.sus && f < S.nobody;
  const eyesOf = (w: Who): Eyes => {
    if (susK) return 'happy';
    if (f >= S.room2 && w === 'jordan' && f > wAt(t, 'u11', 'hosting')) return 'happy';
    if (f >= S.room1 && f < S.cyan && f > wAt(t, 'u8', 'everyone')) return 'open';
    return 'open';
  };
  const gazeOf = (w: Who, i: number): [number, number] => {
    if (susK || (f >= S.room1 && f < S.cyan)) return [Math.sin(f / 30 + i * 2) * 0.5, -0.2];
    if (f < 40) return [0, 0];
    return [Math.sin(f / 31 + i * 1.7) * 0.8, 0.2];
  };
  const betsAt = wAt(t, 'u1', 'bets');
  const sipsAt = wAt(t, 'u1b', 'sips');
  const everyoneAt = wAt(t, 'u8', 'everyone');
  const hostAt = wAt(t, 'u11', 'hosting');
  return (
    <>
      <color attach="background" args={['#1a0838']} />
      <ambientLight intensity={0.5} />
      <hemisphereLight args={['#c9b6ff', '#2a0f3a', 0.6]} />
      <directionalLight position={[2, 7, 8]} intensity={1.3} />
      <pointLight position={[-2.5, 3.8, 1]} intensity={14} distance={9} color="#ff9a5c" />
      <pointLight position={[2.5, 3.8, 1]} intensity={12} distance={9} color="#ff6bd0" />
      {/* back wall + floor */}
      <mesh position={[0, 4, -2.3]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#2A0B4E" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#160530" roughness={1} />
      </mesh>
      {/* rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 1.4]} scale={[1.6, 0.8, 1]}>
        <circleGeometry args={[2.6, 64]} />
        <meshStandardMaterial color="#3a1466" roughness={1} />
      </mesh>
      {/* window: moon + skyline */}
      <group position={[2.6, 3.9, -2.28]}>
        <mesh><planeGeometry args={[2.2, 2.0]} /><meshBasicMaterial color="#0b1a4a" /></mesh>
        <mesh position={[0.45, 0.45, 0.01]}><circleGeometry args={[0.3, 32]} /><meshBasicMaterial color="#fff6d6" /></mesh>
        <Halo pos={[0.45, 0.45, 0.02]} color="#fff6d6" size={1.4} o={0.4} />
        {[[-0.8, 0.5], [-0.45, 0.8], [-0.1, 0.4], [0.25, 0.65], [0.65, 0.35]].map(([x, h], i) => (
          <mesh key={i} position={[x, -1 + h / 2, 0.015]}><planeGeometry args={[0.32, h]} /><meshBasicMaterial color="#060d2a" /></mesh>
        ))}
        <mesh position={[0, 0, -0.01]}><planeGeometry args={[2.4, 2.2]} /><meshStandardMaterial color="#4a1f8a" /></mesh>
      </group>
      <Garland from={V(-4.2, 4.9, -2.1)} to={V(4.2, 4.9, -2.1)} n={18} sag={0.7} />
      {/* sofa + table + plain cups + bowl */}
      <Armchair pos={V(0, 0, -1.2)} rotY={0} color="#6a2fc0" wide={4.4} />
      <mesh position={[0, 0.38, 1.0]}><boxGeometry args={[2.6, 0.12, 1.0]} /><meshStandardMaterial color="#b3622b" roughness={0.6} /></mesh>
      {[-1.1, 1.1].map((x) => <mesh key={x} position={[x, 0.17, 1.0]}><boxGeometry args={[0.12, 0.34, 0.8]} /><meshStandardMaterial color="#8a4a20" /></mesh>)}
      {f < sipsAt && [-0.8, -0.3, 0.3, 0.8].map((x) => <Cup key={x} pos={V(x, 0.44, 1.05 + (x > 0 ? 0.15 : -0.1))} />)}
      <mesh position={[0, 0.52, 0.95]}><sphereGeometry args={[0.28, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /><meshStandardMaterial color="#FF8A3D" side={THREE.DoubleSide} /></mesh>
      {/* cast on the sofa */}
      {SOFA.map((w, i) => {
        const p = V(seatX(w), 0.1, -1.05);
        const pop = f < 40 ? sp(2 + i * 4, 9) : 1;
        return <Glowy key={w} who={w} pos={p} rotY={0} pop={pop} eyes={eyesOf(w)} gaze={gazeOf(w, i)} hop={f < 40 ? 0 : 0} seed={w} />;
      })}
      {/* the bets: a coin over every head, then plain cups into hands for "sips" */}
      {f >= betsAt - 4 && f < S.phone1 && SOFA.map((w, i) => (
        <Coin key={w} color={COL[w]} pos={V(seatX(w), 3.35 + Math.sin(f / 8 + i) * 0.07, -1.0)} spin={f / 6 + i} s={sp(betsAt - 4 + i * 3, 9) * 1.2} />
      ))}
      {f >= sipsAt - 2 && f < S.phone1 && SOFA.map((w, i) => (
        <Cup key={w} pos={V(seatX(w) + 0.32, 1.25, -0.55)} s={sp(sipsAt - 2 + i * 2, 9) * 1.1} />
      ))}
      {f >= S.room1 && f < S.cyan && SOFA.map((w, i) => (
        <Coin key={w} color={COL[w]} pos={V(seatX(w), 3.35 + Math.sin(f / 8 + i) * 0.07, -1.0)} spin={f / 6 + i} s={sp(everyoneAt + i * 3, 9) * 1.2} />
      ))}
      {susK && SOFA.map((w, i) => (
        <Coin key={w} color={COL[w]} pos={V(seatX(w), 3.35 + Math.sin(f / 8 + i) * 0.07, -1.0)} spin={f / 5 + i} s={sp(S.sus + 2 + i * 2, 8) * 1.3} />
      ))}
      {f >= S.room2 && <PaperPlane k={L(f, S.room2 + 4, wAt(t, 'u11', 'hosting') + 2, 0, 1, Easing.inOut(Easing.quad))} />}
      {f >= S.room2 && <Crown pos={V(seatX('jordan'), 2.72 + (1 - sp(hostAt, 9)) * 1.5, -1.05)} s={sp(hostAt, 9) * 1.1} />}
      {f >= S.room2 && f >= hostAt && <Halo pos={V(seatX('jordan'), 2.4, -0.9)} color="#FFC23D" size={3} o={0.35} />}
    </>
  );
};

/** Punch-card studios: flat colour background, the people of that beat standing big in the middle. */
const Studio: React.FC<{ mode: Mode; f: number }> = ({ mode, f }) => {
  const sp = useSp();
  const bg = BG[mode] ?? '#1a0838';
  const lt = f - modeAt(f)[0];
  const cast: { who: Who; x: number; eyes?: Eyes; gaze?: [number, number]; dim?: number; hop?: number; lean?: number; shake?: number; rotY?: number }[] =
    mode === 'toy' ? [{ who: 'maya', x: 0, eyes: 'wide', shake: L(lt, 4, 40) }]
    : mode === 'duel' ? [{ who: 'leo', x: -0.92, gaze: [0.8, 0], rotY: 0.35 }, { who: 'maya', x: 0.92, gaze: [-0.8, 0], rotY: -0.35, eyes: 'wide' }]
    : mode === 'dog' ? [{ who: 'maya', x: 0, eyes: 'wide', hop: Math.abs(Math.sin(lt / 6)) * 0.12 }]
    : mode === 'x3' ? [{ who: 'maya', x: -0.85, eyes: 'happy', hop: Math.abs(Math.sin(lt / 5)) * 0.35 }, { who: 'sam', x: 0.85, eyes: 'happy', hop: Math.abs(Math.sin(lt / 5 + 1)) * 0.35 }]
    : mode === 'drink' ? [{ who: 'ava', x: -0.85, eyes: 'narrow', gaze: [0, -1] }, { who: 'jordan', x: 0.85, eyes: 'narrow', gaze: [0, -1] }]
    : mode === 'cyan' ? [{ who: 'ava', x: -0.9, eyes: 'happy', rotY: 0.4 }, { who: 'maya', x: 0.9, gaze: [-0.8, 0], rotY: -0.4 }]
    : mode === 'green' ? [{ who: 'sam', x: -0.9, eyes: 'happy', rotY: 0.4 }, { who: 'leo', x: 0.9, gaze: [-0.8, 0], rotY: -0.4 }]
    : mode === 'lav' ? [{ who: 'leo', x: -0.95 + L(lt, 4, 12, 0, 0.42) - L(lt, 14, 24, 0, 0.42), eyes: 'happy', rotY: 0.6 }, { who: 'maya', x: 0.95 - L(lt, 4, 12, 0, 0.42) + L(lt, 14, 24, 0, 0.42), eyes: 'happy', rotY: -0.6 }]
    : mode === 'nobody' ? (['ava', 'leo', 'jordan', 'maya', 'sam'] as Who[]).map((w, i) => ({ who: w, x: (i - 2) * 0.95, eyes: 'happy' as Eyes, hop: Math.abs(Math.sin(lt / 6 + i)) * 0.15 }))
    : [];
  const sc = mode === 'nobody' ? 1.0 : mode === 'duel' ? 1.05 : 1.2;
  const yBase = 0;
  return (
    <>
      <color attach="background" args={[bg]} />
      <ambientLight intensity={0.75} />
      <hemisphereLight args={['#ffffff', '#3a1466', 0.6]} />
      <directionalLight position={[2, 6, 6]} intensity={1.4} />
      {mode === 'duel' && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><circleGeometry args={[3.2, 64]} /><meshStandardMaterial color="#2a1250" /></mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.92, 0.01, 0]}><ringGeometry args={[0.55, 0.72, 48]} /><meshBasicMaterial color={colors.pink} /></mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.92, 0.01, 0]}><ringGeometry args={[0.55, 0.72, 48]} /><meshBasicMaterial color={colors.cyan} /></mesh>
          <spotLight position={[0, 7, 2]} angle={0.5} penumbra={0.6} intensity={60} color="#fff2d6" />
        </>
      )}
      {cast.map((c, i) => (
        <Glowy key={c.who} who={c.who} pos={V(c.x, yBase + (c.hop ?? 0), 0)} rotY={c.rotY ?? 0} pop={sp(modeAt(f)[0] + (mode === 'nobody' ? 0 : i * 2), 10) * sc} eyes={c.eyes} gaze={c.gaze} seated={false} seed={c.who} shakeHead={c.shake ?? 0} dim={c.dim} />
      ))}
      {mode === 'toy' && <ToyBoat pos={V(1.05, 1.05 + Math.sin(f / 7) * 0.08, 0.4)} s={sp(S.toy + 4, 9) * 0.9} />}
      {mode === 'toy' && <Cup pos={V(-0.7, 0.9, 0.5)} s={sp(S.toy + 6, 9) * 1.4} />}
      {mode === 'duel' && (
        <>
          <Bubble text="LEO" bg={COL.leo} pos={V(-0.92, 2.78, 0)} s={sp(S.duel + 4, 9)} scale={0.8} tail={false} px={120} />
          <Bubble text="MAYA" bg={COL.maya} fg="#170530" pos={V(0.92, 2.78, 0)} s={sp(S.duel + 8, 9)} scale={0.8} tail={false} px={120} />
        </>
      )}
      {mode === 'drink' && (['ava', 'jordan'] as Who[]).map((w, i) => {
        const cyc = (lt - 6 - i * 4) / 18;
        const tilt = cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) * 1.0 : 0;
        return <Cup key={w} pos={V((i ? 0.85 : -0.85) * 1.2 + (i ? -0.55 : 0.55), 1.65 + tilt * 0.3, 0.55)} tilt={-tilt} s={sp(S.drink + 2 + i * 2, 9) * 1.4} />;
      })}
      {mode === 'cyan' && (
        <>
          <Bubble text="You got this!" bg="#ffffff" fg="#170530" pos={V(-0.4, 3.35, 0.3)} s={sp(S.cyan + 6, 9)} scale={1.05} px={80} w={640} />
          <Bubble text="her bet: MAYA ✓" bg={COL.maya} fg="#170530" pos={V(-0.45, 0.35, 1.2)} s={sp(S.cyan + 14, 9)} scale={0.75} tail={false} px={60} w={640} />
        </>
      )}
      {mode === 'green' && (
        <>
          <Bubble text="I believe in you!" bg="#ffffff" fg="#170530" pos={V(-0.3, 3.35, 0.3)} s={sp(S.green + 6, 9)} scale={1.05} px={70} w={720} />
          <Bubble text="his bet: LEO ✓" bg={COL.leo} pos={V(-0.45, 0.35, 1.2)} s={sp(S.green + 14, 9)} scale={0.75} tail={false} px={60} w={640} />
        </>
      )}
      {mode === 'lav' && lt >= 12 && <Bubble text="✋ ✋" bg="transparent" pos={V(0, 2.9, 0.5)} s={sp(S.lav + 12, 7)} scale={1.2} tail={false} px={120} />}
      {mode === 'dog' && <Halo pos={[0, 2.0, -0.6]} color="#FFC23D" size={5 * sp(S.dog, 10)} o={0.8} />}
      {mode === 'x3' && <Confetti at={S.x3} until={S.drink} top={5} spread={6} />}
    </>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const [start, mode] = modeAt(f);
  const lt = f - start;
  const kick = L(lt, 0, 6, 1, 0);
  return (
    <>
      <Cam mode={mode} lt={lt} kick={kick} />
      {mode === 'room' ? <Room f={f} /> : <Studio mode={mode} f={f} />}
    </>
  );
};

/** Dark stage behind the real phone screens. */
const PhoneStage: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, #3a1466 0%, #160530 70%)' }}>
      <Rays size={2000} opacity={0.08} />
    </AbsoluteFill>
  );
};

const PunchHead: React.FC<{ from: number; to: number; words: [string, string][]; y?: number; size?: number; stagger?: number[] }> = ({ from, to, words, y = 330, size = 130, stagger }) => (
  <>
    {words.map(([w, c], i) => (
      <Stamp key={i} from={stagger ? stagger[i] : from + i * 5} to={to} text={w} bg="transparent" fg={c} y={y + i * (size * 1.02)} size={size} rot={-3} glow="rgba(0,0,0,0.35)" />
    ))}
  </>
);

export const U3InThisPartyGame: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const mode = modeAt(f)[1];
  const isPhone = f >= S.phone1 && f < S.toy || f >= S.phones && f < S.duel || f >= S.upset && f < S.x3;
  const topPhone = f >= S.phones && f < S.duel || f >= S.upset && f < S.x3;
  const subY = () => (topPhone ? 290 : isPhone ? 1440 : mode === 'room' ? 1370 : 1390);
  const duck = (x: number) => (x >= S.end + 10 ? 0.22 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.07 : 0.13);
  const screens = ['f1_bet-on-your-friends', 'f3_the-wheel', 'f5a_know-your-friends', 'f6a_stunt'];
  const cycK = Math.max(1, Math.floor((S.duel - S.phones) / 4));
  return (
    <AbsoluteFill style={{ background: '#1a0838' }}>
      {f < S.end + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 52, position: [0, 2.9, 9.6], near: 0.1, far: 60 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={mode === 'room' ? 0.6 : 0.25} />

      {/* real app screens */}
      <PhoneStage from={S.phone1} to={S.toy} />
      <RealPhone screen="f4b_call-it" from={S.phone1} to={S.toy} k={0.7} y={520} />
      <Card from={S.phone1 + 2} to={S.toy} tag="PARTY CHALLENGE" text={'Who can say "Toy boat" 5 times fast after a sip of their drink?'} bg="#3a1466" edge="#170530" y={270} size={50} tilt={-2} />
      <PhoneStage from={S.phones} to={S.duel} />
      {screens.map((s, i) => <RealPhone key={s} screen={s} from={S.phones + i * cycK} to={i === 3 ? S.duel : S.phones + (i + 1) * cycK} k={1.0} y={150} tilt={i % 2 ? 2 : -2} />)}
      <PhoneStage from={S.upset} to={S.x3} />
      <RealPhone screen="f2_the-upset" from={S.upset} to={S.x3} k={1.0} y={150} flip />

      {/* punch-card headlines */}
      <PunchHead from={S.toy + 2} to={S.phones} words={[['TOY BOAT!', '#170530']]} y={420} size={150} />
      <BetBar from={S.duel + 10} to={S.dog} y={260} a={['LEO', 67]} b={['MAYA', 33]} tag="≤ 33%" tagAt={wAt(t, 'u3', 'third')} />
      <Stamp from={S.dog + 1} to={S.upset} text="UNDERDOG" bg="transparent" fg="#ffffff" y={420} size={150} rot={-5} glow="rgba(0,0,0,0.4)" />
      <Stamp from={S.x3 + 1} to={S.drink} text="×3" bg="transparent" fg="#ffffff" y={430} size={300} rot={-4} glow="rgba(0,0,0,0.3)" />
      <PunchHead from={wAt(t, 'u6', 'drinks') - 1} to={S.room1} words={[['DRINK.', '#ffffff']]} y={420} size={160} />
      <Stamp from={wAt(t, 'u6', 'loses') - 1} to={S.room1} text="or lose the points" bg="#170530" fg="#ffffff" y={1250} size={50} rot={-2} pad="12px 26px" glow="rgba(0,0,0,0.3)" edge="#000" />
      <Stamp from={S.sus + 1} to={S.nobody} text="BACKED WITH A BET ✓" y={420} size={84} rot={-5} />
      <PunchHead from={S.nobody} to={S.room2} words={[['MONEY…', '#ffffff'], ['OR DRINK…', colors.gold], ['WHERE YOUR', '#ffffff'], ['MOUTH IS.', colors.gold]]} y={300} size={104} stagger={PUT} />
      <Stamp from={wAt(t, 'u11', 'send')} to={S.end} text="📲 SEND THIS TO THE HOST" bg={colors.gold} fg={colors.ink} y={330} size={62} rot={-3} pad="14px 28px" />
      <Flash at={S.sus} len={7} max={0.6} />
      <Flash at={S.dog} len={6} max={0.5} />
      <Flash at={S.x3} len={6} max={0.5} />

      <Chunks t={t} y={subY} until={S.end} caps={false} size={74} />
      <EndCard at={S.end} question={'Say "toy boat" 5× fast. Go. 🚤'} seed="u3-end" glow="#7a1a8e" audience="dual" qpx={70} />

      {/* sound: one SFX per visual event */}
      {[0, 4, 8, 12, 16].map((d) => <Sx key={d} n="pop" at={2 + d} v={0.35} />)}
      {[0, 3, 6, 9, 12].map((d) => <Sx key={d} n="coin" at={wAt(t, 'u1', 'bets') - 4 + d} v={0.3} />)}
      <Fx n="thunk" at={wAt(t, 'u1b', 'sips') - 2} v={0.4} />
      <Sx n="whoosh" at={S.phone1} v={0.45} />
      <Fx n="thunk" at={S.toy + 1} v={0.55} />
      <Fx n="boing" at={S.toy + 8} v={0.45} />
      {[0, 1, 2, 3].map((i) => <Sx key={i} n="tick" at={S.phones + i * cycK} v={0.45} />)}
      <Sx n="drumroll" at={S.duel + 8} v={0.35} />
      <Sx n="underdog" at={S.dog} v={0.55} />
      <Sx n="reveal" at={S.upset} v={0.45} />
      <Sx n="jackpot" at={S.x3} v={0.5} />
      <Fx n="gulp" at={wAt(t, 'u6', 'drinks') + 2} v={0.55} />
      <Fx n="gulp" at={wAt(t, 'u6', 'drinks') + 22} v={0.45} />
      {[0, 3, 6, 9, 12].map((d) => <Sx key={d} n="coin" at={wAt(t, 'u8', 'everyone') + d} v={0.25} />)}
      <Sx n="pop" at={S.cyan + 6} v={0.45} />
      <Sx n="pop" at={S.green + 6} v={0.45} />
      <Fx n="clatter" at={S.lav + 12} v={0.5} />
      <Sx n="coin" at={S.sus} v={0.45} />
      <Sx n="ding" at={S.sus + 4} v={0.35} />
      {PUT.map((a, i) => <Fx key={i} n="thunk" at={a} v={0.5} />)}
      <Fx n="swoosh2" at={S.room2 + 4} v={0.5} />
      <Sx n="ding" at={wAt(t, 'u11', 'hosting')} v={0.5} />
      <Sx n="fanfare" at={S.end + 6} v={0.3} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U3.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
