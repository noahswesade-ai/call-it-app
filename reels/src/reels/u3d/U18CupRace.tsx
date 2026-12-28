// U18 · "The pre-party game we can't stop playing" (28 Dec 2026).
// Format copy of the 9M-view Picoboom colour-hunt race (RANKED_BACKLOG #20, ig_picoboom.app_Dc0H9fBRR9z):
// POV with the host's phone in frame as the referee, a hook claim in lowercase with one orange phrase,
// a race against an on-screen timer cut in quick jump cuts, then "and the winner is…" → name + confetti.
// Ours: the wheel lands on a real Physical challenge (cup pyramid, word for word), the room bets first,
// the favourite's pyramid collapses, the underdog wins ×3. Our research swaps "best … ever" for "we can't stop playing".
import React, { useMemo } from 'react';
import { AbsoluteFill, random, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U18 from '../uU18_timeline.json';
import { BetBar, Bubble, CamRig, Card, Confetti, Crack, Cup, Flash, Glowy, Halo, L, OneWord, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { '-party': 'party', 'is...': 'is…', 'Ava,': 'Ava!', 'underdog,': 'underdog', 'Underdog,': 'Underdog.' };
const raw = TL_U18 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U18_ID = 'U18-CupRace';
export const U18_TOTAL = t.total;
const v = t.vo;

const K = {
  hook: v.t1,
  face: v.t2, sips: wAt(t, 't2', 'sips.'),
  spin: v.t3,
  card: v.t4,
  bets: v.t5, underdog: wAt(t, 't5', 'underdog.'),
  go: v.t6,
  winner: v.t7,
  ava: v.t8, triple: wAt(t, 't8', 'triple'), drinks: wAt(t, 't8', 'drinks.'),
  cta: v.t9,
};
const END = K.cta - 2;
const RACE0 = K.go + 8; // pyramids knocked down, the rebuild starts
const KAI_TOPPLE = RACE0 + 64;
const KAI_RATE = 11, AVA_RATE = 17;
const AVA_DONE = RACE0 + AVA_RATE * 6;
const WALL = '#EFE4D4', FLOOR = '#C79C72';

const PLAYERS = { kai: V(-0.85, 0, -0.25), ava: V(0.85, 0, -0.25) };
const CROWD: Partial<Record<Who, THREE.Vector3>> = { leo: V(-1.45, 0, 2.3), maya: V(1.45, 0, 2.3), sam: V(-1.6, 0, -1.3), zoe: V(1.6, 0, -1.3), priya: V(0, 0, -1.7) };
const BACK: Partial<Record<Who, 'kai' | 'ava'>> = { leo: 'kai', sam: 'kai', maya: 'kai', zoe: 'kai', priya: 'ava' };
const CROWD_W = Object.keys(CROWD) as Who[];
const TABLE_Y = 1.06, TABLE_Z = 0.55;

// pyramid slots (upside-down cups): 3 / 2 / 1
const SLOTS: [number, number][] = [[-0.34, 0], [0, 0], [0.34, 0], [-0.17, 1], [0.17, 1], [0, 2]];
const slotPos = (cx: number, j: number) => V(cx + SLOTS[j][0], TABLE_Y + SLOTS[j][1] * 0.33, TABLE_Z);
const scatterPos = (cx: number, j: number, seed: string) => V(cx + (random(`${seed}x${j}`) - 0.5) * 1.3, TABLE_Y, TABLE_Z + (random(`${seed}z${j}`) - 0.5) * 0.7);

/** How many cups stand (fractional = the next one is moving into place). */
const progress = (who: 'kai' | 'ava', f: number) => {
  if (f < RACE0) return 6;
  if (who === 'ava') return Math.min(6, (f - RACE0) / AVA_RATE);
  if (f < KAI_TOPPLE) return Math.min(6, (f - RACE0) / KAI_RATE);
  if (f < KAI_TOPPLE + 14) return 0;
  return Math.min(4, (f - KAI_TOPPLE - 14) / KAI_RATE);
};

const W = { p: V(0, 3.4, 8.8), t: V(0, 1.55, 0.2) };
const HOOK = { p: V(0, 2.7, 9.0), t: V(0, 1.7, 0) };
const CU = (x: number) => ({ p: V(x * 0.7, 2.7, 5.4), t: V(x, 1.6, 0.3) });
const camKeys = (): Key[] => {
  const k: Key[] = [[0, HOOK.p, HOOK.t, 50], [K.card - 1, HOOK.p.clone().add(V(0, 0, -0.4)), HOOK.t, 50], [K.card, W.p, W.t, 50], [K.go - 1, W.p.clone().add(V(0, 0, -0.3)), W.t, 50]];
  const cuts: [number, number | null][] = [[K.go, null], [K.go + 22, -0.85], [K.go + 44, 0.85], [KAI_TOPPLE - 8, -0.85], [KAI_TOPPLE + 22, 0.85], [AVA_DONE - 4, null]];
  cuts.forEach(([at, x], i) => {
    const next = i + 1 < cuts.length ? cuts[i + 1][0] - 1 : K.winner - 1;
    const c = x === null ? W : CU(x);
    k.push([at, c.p, c.t, x === null ? 50 : 44], [next, c.p.clone().add(V(0, 0, -0.15)), c.t, x === null ? 50 : 44]);
  });
  k.push([K.winner, W.p, W.t, 50], [t.total, W.p.clone().add(V(0, 0.2, 0.6)), W.t, 50]);
  return k;
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const cupsOn = f >= K.card + 6;
  const won = f >= K.ava;
  const racing = f >= K.go && f < K.winner;
  const eyesOf = (w: Who): Eyes => {
    if (won) return w === 'ava' || w === 'priya' ? 'happy' : w === 'kai' ? 'closed' : 'wide';
    if (racing) {
      if (w === 'kai') return f >= KAI_TOPPLE && f < KAI_TOPPLE + 30 ? 'wide' : 'narrow';
      if (w === 'ava') return 'narrow';
      return f >= KAI_TOPPLE && f < KAI_TOPPLE + 30 ? 'wide' : 'open';
    }
    if (f >= K.winner) return 'wide';
    return 'open';
  };
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.5} shake={(x) => (x >= KAI_TOPPLE && x < KAI_TOPPLE + 8 ? 0.18 : x >= K.go && x < K.winner ? 0.04 : 0)} />
      <color attach="background" args={[WALL]} />
      <ambientLight intensity={0.95} color="#fff6ea" />
      <hemisphereLight args={['#ffffff', '#a07850', 0.5]} />
      <directionalLight position={[2, 10, 7]} intensity={1.0} color="#fff4e0" />
      {/* the bare ceiling bulb of their tiny apartment */}
      <mesh position={[0.4, 4.3, 0.6]}><sphereGeometry args={[0.16, 20, 14]} /><meshStandardMaterial color="#fff" emissive="#ffdca0" emissiveIntensity={2.4} /></mesh>
      <pointLight position={[0.4, 4.1, 0.6]} intensity={12} distance={9} color="#ffd59a" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[30, 30]} /><meshStandardMaterial color={FLOOR} roughness={0.8} /></mesh>
      <mesh position={[0, 4, -2.6]}><planeGeometry args={[30, 8]} /><meshStandardMaterial color={WALL} roughness={1} /></mesh>
      {/* wardrobe + fridge, like their room */}
      <mesh position={[-3.2, 1.4, -2.2]}><boxGeometry args={[1.4, 2.8, 0.6]} /><meshStandardMaterial color="#8a5a3c" roughness={0.7} /></mesh>
      <mesh position={[3.2, 1.2, -2.2]}><boxGeometry args={[1.0, 2.4, 0.7]} /><meshStandardMaterial color="#f4f4f4" roughness={0.4} /></mesh>
      {[...Array(6)].map((_, i) => <mesh key={i} position={[2.9 + (i % 3) * 0.22, 1.3 + Math.floor(i / 3) * 0.3, -1.84]}><boxGeometry args={[0.12, 0.12, 0.02]} /><meshStandardMaterial color={['#ff6b6b', '#4aa8ff', '#ffc23d', '#5fd38a', '#b45cff', '#ff8a3d'][i]} /></mesh>)}
      {/* the table */}
      <mesh position={[0, 0.98, TABLE_Z]}><boxGeometry args={[3.4, 0.12, 1.1]} /><meshStandardMaterial color="#e9dcc8" roughness={0.6} /></mesh>
      {[[-1.55, -0.0], [1.55, -0.0], [-1.55, 1.0], [1.55, 1.0]].map(([x, z], i) => <mesh key={i} position={[x, 0.46, z + 0.05]}><boxGeometry args={[0.1, 0.92, 0.1]} /><meshStandardMaterial color="#b89a78" /></mesh>)}
      {/* the two racers behind the table */}
      {(['kai', 'ava'] as const).map((w, i) => {
        const p = PLAYERS[w];
        const busy = racing && progress(w, f) < 6;
        const bob = busy ? Math.abs(Math.sin(f / (w === 'kai' ? 2.4 : 3.6))) * 0.06 : 0;
        const cheer = won && w === 'ava' ? Math.abs(Math.sin(f / 5)) * 0.45 : 0;
        return <Glowy key={w} who={w} pos={p.clone()} rotY={0} pop={sp(-12 + i * 3, 10)} hop={bob + cheer} eyes={eyesOf(w)} seated={false} seed={w} scale={1.05}
          lean={busy ? 0.22 : 0} gold={won && w === 'ava' ? L(f, K.ava, K.ava + 8) : 0} dim={won && w === 'kai' ? 0.7 : 0} gaze={[0, -0.6]} />;
      })}
      {CROWD_W.map((w, i) => {
        const p = CROWD[w]!;
        const cheer = won ? Math.abs(Math.sin(f / 5 + i)) * (w === 'priya' ? 0.45 : 0.08) : racing ? Math.abs(Math.sin(f / 4 + i)) * 0.12 : 0;
        const ry = Math.atan2(0 - p.x, TABLE_Z - p.z);
        return <Glowy key={w} who={w} pos={p.clone()} rotY={ry} pop={sp(-6 + i * 2, 10)} hop={cheer} eyes={eyesOf(w)} seated={false} seed={w} scale={0.95}
          gold={won && w === 'priya' ? L(f, K.ava, K.ava + 8) : 0} dim={won && w !== 'priya' ? 0.45 : 0} />;
      })}
      {/* the cups: a full pyramid each, knocked down at "Go!", then rebuilt */}
      {cupsOn && (['kai', 'ava'] as const).map((w) => {
        const cx = PLAYERS[w].x;
        const pr = progress(w, f);
        const knock = f >= K.go && f < RACE0 ? L(f, K.go, RACE0) : f >= KAI_TOPPLE && f < KAI_TOPPLE + 14 && w === 'kai' ? L(f, KAI_TOPPLE, KAI_TOPPLE + 10) : -1;
        return SLOTS.map((_, j) => {
          const sc = scatterPos(cx, j, w + (f >= KAI_TOPPLE && w === 'kai' ? 'b' : 'a'));
          let p: THREE.Vector3; let tilt = Math.PI;
          if (knock >= 0) {
            p = slotPos(cx, j).lerp(sc, knock); p.y += Math.sin(knock * Math.PI) * 0.6; tilt = Math.PI + knock * (j % 2 ? 1.6 : -1.6);
          } else if (j < Math.floor(pr)) p = slotPos(cx, j);
          else if (j === Math.floor(pr)) { const k = pr - j; p = sc.clone().lerp(slotPos(cx, j), k); p.y += Math.sin(k * Math.PI) * 0.35; tilt = Math.PI * (0.5 + k * 0.5); }
          else { p = sc; tilt = Math.PI / 2; }
          return <Cup key={w + j} pos={p.clone().add(V(0, tilt > 2 ? 0.34 : 0.1, 0))} tilt={tilt} s={sp(K.card + 6 + j, 8) * 0.95} color={w === 'kai' ? '#ff5a5a' : '#ff5a5a'} />;
        });
      })}
      {f >= KAI_TOPPLE + 2 && f < KAI_TOPPLE + 40 && <Bubble text="NOOO 😱" bg="#ffffff" fg="#170530" pos={PLAYERS.kai.clone().add(V(-0.2, 2.45, 0.5))} s={sp(KAI_TOPPLE + 2, 9)} scale={0.95} px={96} w={460} />}
      {f >= AVA_DONE && f < K.winner && <Bubble text="DONE ✅" bg="#5FD38A" fg="#170530" pos={PLAYERS.ava.clone().add(V(0.1, 2.75, 0.2))} s={sp(AVA_DONE, 9)} scale={1.0} px={96} w={420} />}
      {/* bet chips */}
      {CROWD_W.map((w, i) => {
        const show = (f >= K.bets && f < K.go) || (f >= K.ava && f < K.cta);
        if (!show) return null;
        const pick = BACK[w]!;
        const lose = won && pick === 'kai';
        const at = f >= K.ava ? K.ava + i * 3 : K.bets + i * 4;
        return <Bubble key={w + (won ? 'b' : 'a')} text={pick === 'kai' ? 'KAI' : 'AVA'} bg={lose ? '#ff4d6d' : pick === 'kai' ? colors.cyan : colors.pink} fg={lose || pick === 'ava' ? '#ffffff' : '#170530'} pos={CROWD[w]!.clone().add(V(0, 2.75, 0))} s={sp(at, 8)} scale={0.95} px={100} w={340} />;
      })}
      {won && <Halo pos={PLAYERS.ava.clone().add(V(0, 1.9, -0.3))} color="#FFC23D" size={4 * sp(K.ava, 10)} o={0.7} />}
      {f >= K.triple && (['ava', 'priya'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'ava' ? PLAYERS.ava.clone() : CROWD.priya!.clone()).add(V(0, 3.4, 0))} s={sp(K.triple + i * 4, 8)} scale={0.9} px={170} />)}
      <Confetti at={K.ava} until={t.total} top={6} spread={5} center={V(0.6, 0, 0.6)} />
    </>
  );
};

/** Their hook text: lowercase claim, one phrase in orange. */
const HookText: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= K.spin) return null;
  const o = Math.min(1, f / 4) * L(f, K.spin - 6, K.spin, 1, 0);
  const st: React.CSSProperties = { WebkitTextStroke: '3px #170530', paintOrder: 'stroke fill' };
  return (
    <div style={{ position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', opacity: o, fontFamily: fonts.display, fontWeight: 800, fontSize: 74, lineHeight: 1.1, color: '#fff', textShadow: '0 6px 0 rgba(23,5,48,0.6)', ...st }}>
      this is the<br /><span style={{ color: '#FD6E02' }}>pre party game</span><br />we can't stop playing
    </div>
  );
};

/** Their timer, compressed by jump cuts. */
const Timer: React.FC = () => {
  const f = useCurrentFrame();
  if (f < K.go || f >= K.winner) return null;
  const left = Math.max(0, Math.round(L(f, K.go, K.winner - 6, 30, 0)));
  const done = f >= AVA_DONE;
  return (
    <div style={{ position: 'absolute', top: 270, left: 540, transform: 'translateX(-50%)', background: done ? '#5FD38A' : '#0C0C0F', color: done ? colors.ink : '#fff', fontFamily: fonts.display, fontWeight: 800, fontSize: 84, padding: '10px 44px', borderRadius: 30, border: '6px solid #FD6E02' }}>
      ⏱ 0:{String(left).padStart(2, '0')}
    </div>
  );
};

export const U18CupRace: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1420;
  const duck = (x: number) => (x >= END + 8 ? 0.18 : x >= K.go && x < K.winner ? 0.2 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.07 : 0.11);
  return (
    <AbsoluteFill style={{ background: WALL }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 50, position: [0, 2.7, 9.0], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.2} />
      <HookText />
      <Stamp from={K.sips - 4} to={K.card} text="🎲 BET ON YOUR FRIENDS · POINTS… or SIPS 🥤" bg="#FFC23D" fg={colors.ink} y={560} size={44} rot={-2} edge="#000" />
      {/* the host's phone in frame, as their referee: the real wheel screen */}
      <RealPhone screen="f3_the-wheel" from={K.spin - 2} to={K.card + 4} y={640} k={0.55} tilt={-6} x={-180} />
      <Card from={K.card} to={K.bets + 4} tag="💪 PHYSICAL" text="Build a pyramid of 6 cups (or coasters), knock it down and rebuild it. Fastest wins." bg="linear-gradient(160deg,#ff8a3d,#FD6E02)" edge="#6b2a00" y={290} size={60} w={880} tilt={-2} />
      <BetBar from={K.bets + 2} to={K.go} y={300} a={['KAI', 80]} b={['AVA', 20]} tag="≤ 33%" tagAt={K.bets + 20} />
      <Stamp from={K.underdog} to={K.go} text="🐶 AVA = UNDERDOG" y={520} size={80} rot={-5} edge="#000" />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.go} to={K.go + 16} text="GO!" bg="#5FD38A" fg={colors.ink} y={700} size={160} rot={-4} edge="#145a2c" />
      <Timer />
      <Crack at={KAI_TOPPLE} len={10} />
      <Stamp from={K.winner} to={K.ava} text="and the winner is…" bg="#ffffff" fg={colors.ink} y={760} size={70} rot={-2} edge="#000" />
      <Flash at={K.ava} len={8} max={0.55} color="#FFC23D" />
      <Stamp from={K.ava} to={END} text="AVA! 🎉" y={320} size={130} rot={-5} edge="#000" />
      <Stamp from={K.ava + 10} to={END} text="🐶 THE UNDERDOG WINS ×3" bg="#ffffff" fg={colors.ink} y={500} size={54} rot={2} edge="#000" />
      <Stamp from={K.drinks + 2} to={END} text="DOUBTERS DRINK 🥤" bg="#ff4d6d" fg="#ffffff" y={640} size={60} rot={-3} edge="#6b0a26" glow="rgba(255,60,90,0.5)" />
      <OneWord t={t} y={subY} until={END} size={72} gold={['playing.', 'sips.', 'wheel.', 'wins.', 'underdog.', 'Go!', 'Ava!', 'drinks.']} />
      <EndCard at={END} question="Who in your group has the fastest hands? 👀" seed="u18-end" glow="#b8460a" audience="dual" qpx={56} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      <Sx n="whoosh" at={K.spin - 2} v={0.35} />
      {Array.from({ length: 10 }, (_, i) => <Sx key={i} n="tick" at={K.spin + 4 + i * 3} v={0.14} />)}
      <Sx n="ding" at={K.card} v={0.45} />
      {[0, 1, 2, 3, 4].map((i) => <Sx key={i} n="pop" at={K.bets + i * 4} v={0.3} />)}
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Fx n="buzzer" at={K.go} v={0.3} />
      {Array.from({ length: 24 }, (_, i) => <Fx key={i} n="tick2" at={RACE0 + i * 6} v={0.1} />)}
      <Fx n="clatter" at={K.go + 2} v={0.35} />
      <Fx n="clatter" at={KAI_TOPPLE} v={0.5} />
      <Sx n="ding" at={AVA_DONE} v={0.5} />
      <Sx n="drumroll" at={K.winner} v={0.4} />
      <Fx n="boom" at={K.ava} v={0.45} />
      <Sx n="jackpot" at={K.ava + 2} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 14} v={0.4} />)}
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/t20_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U18.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
