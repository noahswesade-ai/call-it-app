// U9 · "By round five" (26 Dec 2026).
// Format copy of the 328K-view One-of-Us explainer (RANKED_BACKLOG #9, ig_oneofusapp_Db9R-Z0MgIY):
// absurd cold open → "Then the game begins" → deadpan rules in a moody dark-teal world with cream "pictogram" people
// (only the players in colour) under a big screen → "Here's the catch" → anecdote punchline
// ("by round five… He wasn't, to be fair") → name + both stores. Ours: Leo keeps betting against his girlfriend.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors } from '../../brand/theme';
import TL_U9 from '../uU9_timeline.json';
import { BetBar, Bubble, CamRig, Card, COL, Coin, Confetti, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { '5,': 'five,', '3': 'three', 'round': 'round,', 'off,': 'off.', 'like': 'Like:', 'Win': 'Win,', 'fine,': 'fine.', 'probably.': 'Probably.' };
const raw = TL_U9 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U9_ID = 'U9-ByRoundFive';
export const U9_TOTAL = t.total;
const v = t.vo;

const R = 3.0;
// front gap toward the camera; the couple sits side by side at the back
const ANG: Partial<Record<Who, number>> = { maya: 160, leo: -160, kai: 108, sam: -108, ava: 76, priya: -76 };
const ALL: Who[] = ['maya', 'leo', 'kai', 'sam', 'ava', 'priya'];
const BETTORS: Who[] = ['leo', 'sam', 'ava', 'priya'];
const DOUBTERS: Who[] = ['leo', 'ava', 'priya'];
const CREAM = '#EDE3CC';
const seat = (w: Who, r = R) => { const a = ((ANG[w] ?? 0) * Math.PI) / 180; return V(Math.sin(a) * r * 0.62, 0, Math.cos(a) * r); };
const DUEL = { kai: V(-1.05, 0, 2.3), maya: V(1.05, 0, 2.3) };

const K = {
  swear: wAt(t, 'i1', 'swears'), win0: wAt(t, 'i1', 'win'),
  begins: v.i2, bet: wAt(t, 'i3', 'bet'), friends: wAt(t, 'i3', 'friends'), points: wAt(t, 'i3', 'points'), sips: wAt(t, 'i3', 'sips.'),
  catch: v.i4, fewer: v.i5, more: wAt(t, 'i5', 'more'),
  round: v.i6, face: wAt(t, 'i6', 'face'), thumb: wAt(t, 'i6', 'thumb'),
  secret: v.i7, phone: wAt(t, 'i7', 'phone.'),
  third: v.i8, underdog: wAt(t, 'i8', 'underdog.'),
  win: v.i9, triple: wAt(t, 'i9', 'triple.'), doubted: wAt(t, 'i9', 'Everyone'), drinks: wAt(t, 'i9', 'drinks.'),
  r5: v.i10, leoW: wAt(t, 'i10', 'Leo'), against: wAt(t, 'i10', 'against'), gf: wAt(t, 'i10', 'girlfriend'), times: wAt(t, 'i10', 'times.'),
  won: v.i11, all: wAt(t, 'i11', 'three.'),
  fine: v.i12, prob: wAt(t, 'i12', 'probably.'),
  cta: v.i13,
};
const END = K.cta - 2;
const BG = '#0B2E30', FLOOR = '#0F3B3C';

const W = V(0, 5.4, 8.6), WT = V(0, 1.7, 0);
const camKeys = (): Key[] => [
  [0, V(0, 5.0, 7.8), WT, 46],
  [K.begins, W, WT, 48],
  [K.round, W, WT, 48],
  [K.face + 16, V(0, 4.0, 9.8), V(0, 2.0, 1.4), 44],
  [K.secret - 2, V(0, 4.0, 9.8), V(0, 2.0, 1.4), 44],
  [K.secret + 2, W, WT, 48],
  [K.win + 4, W, WT, 48],
  [K.win + 12, V(1.4, 3.8, 8.4), V(0.9, 2.1, 1.8), 44],
  [K.doubted - 2, V(1.4, 3.8, 8.4), V(0.9, 2.1, 1.8), 44],
  [K.doubted + 6, W, WT, 48],
  [K.r5, W, WT, 48],
  [K.leoW + 4, V(0, 4.0, 3.0), V(0, 2.0, -2.8), 44], // the couple, from over the table
  [K.won - 2, V(0, 4.0, 3.0), V(0, 2.0, -2.8), 44],
  [K.fine + 4, V(0, 3.6, 2.8), V(0, 2.1, -2.8), 40],
  [t.total, V(0, 3.6, 2.7), V(0, 2.1, -2.8), 40],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const duelK = f < K.r5 ? L(f, K.face - 4, K.face + 14, 0, 1, Easing.out(Easing.back(1.4))) : L(f, K.r5, K.r5 + 10, 1, 0);
  const isDuel = (w: Who) => w === 'kai' || w === 'maya';
  const pos = (w: Who) => (isDuel(w) ? seat(w).clone().lerp(DUEL[w as 'kai' | 'maya'], Math.min(1, Math.max(0, duelK))) : seat(w));
  const won = f >= K.win && f < K.r5;
  const eyesOf = (w: Who): Eyes => {
    if (f < K.begins) return 'happy'; // smug
    if (f >= K.prob) return w === 'leo' ? 'wide' : w === 'maya' ? 'narrow' : 'closed';
    if (f >= K.fine) return w === 'maya' ? 'narrow' : 'open';
    if (f >= K.won) return w === 'maya' ? 'happy' : w === 'leo' ? 'closed' : 'open';
    if (won) {
      if (w === 'maya' || w === 'sam') return 'happy';
      if (w === 'kai') return 'closed';
      if (DOUBTERS.includes(w)) return f >= K.doubted ? 'wide' : 'open';
    }
    if (f >= K.secret && f < K.win && !isDuel(w)) return 'narrow';
    return 'open';
  };
  const tint = (w: Who) => (w === 'ava' || w === 'priya' ? CREAM : undefined);
  const handAt = (w: Who) => seat(w, R * 0.74).add(V(0, 1.5, 0));
  const cupAt = (w: Who) => seat(w, R * 0.8).add(V(0, 1.42, 0));
  const facing = (w: Who) => (w === 'kai' ? V(1, 0, 2.3) : V(-1, 0, 2.3));
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.4} shake={(x) => (x >= K.win && x < K.win + 8 ? 0.15 : 0)} />
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 14, 30]} />
      <ambientLight intensity={0.6} color="#d8fff8" />
      <hemisphereLight args={['#bff6ee', '#06201f', 0.5]} />
      <directionalLight position={[2, 12, 5]} intensity={1.2} color="#fff1dc" />
      <pointLight position={[0, 4.2, 0]} intensity={18} distance={10} color="#ffe2b0" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[60, 64]} /><meshStandardMaterial color={FLOOR} roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><ringGeometry args={[3.9, 4.05, 96]} /><meshBasicMaterial color="#1f6a68" /></mesh>
      {/* round cream table + a hanging lamp */}
      <mesh position={[0, 1.0, 0]}><cylinderGeometry args={[1.4, 1.4, 0.14, 64]} /><meshStandardMaterial color="#F2E6C9" roughness={0.7} /></mesh>
      <mesh position={[0, 0.48, 0]}><cylinderGeometry args={[0.22, 0.35, 0.96, 24]} /><meshStandardMaterial color="#cdb68f" /></mesh>
      {f < K.r5 && <mesh position={[0, 5.6, 0]}><cylinderGeometry args={[0.01, 0.01, 3, 6]} /><meshBasicMaterial color="#0a1f20" /></mesh>}
      {f < K.r5 && <mesh position={[0, 4.1, 0]}><coneGeometry args={[0.55, 0.45, 32, 1, true]} /><meshStandardMaterial color="#F2E6C9" side={2} emissive="#ffcf7a" emissiveIntensity={0.25} /></mesh>}
      {ALL.map((w, i) => {
        const k = sp(-14 + i * 2.6, 10, 160, 0.7);
        const s = seat(w);
        const ry = Math.atan2(-s.x, -s.z);
        const charP = isDuel(w) && duelK > 0 ? pos(w) : s;
        const hop = isDuel(w) && duelK > 0 && duelK < 1 ? Math.sin(Math.min(1, duelK) * Math.PI) * 0.8 : 0;
        const brag = f < K.begins ? Math.abs(Math.sin((f - i * 7) / 6)) * 0.22 * L(f, K.swear - 4 + i * 2, K.swear + 4 + i * 2) : 0;
        const winHop = (w === 'maya' || w === 'sam') && f >= K.triple && f < K.r5 ? Math.abs(Math.sin(f / 5 + i)) * 0.3 : 0;
        const winHop2 = w === 'maya' && f >= K.all && f < K.fine ? Math.abs(Math.sin(f / 5)) * 0.25 : 0;
        const standing = isDuel(w) && duelK > 0.5;
        const gold = (w === 'maya' || w === 'sam') && won ? L(f, K.triple, K.triple + 8) : w === 'maya' && f >= K.all && f < K.fine ? L(f, K.all, K.all + 8) : 0;
        const dim = w === 'kai' && won ? L(f, K.win, K.win + 10) * 0.8 : w === 'leo' && f >= K.all && f < K.fine ? L(f, K.all, K.all + 8) * 0.6 : 0;
        const lookAtMaya = w === 'leo' && f >= K.fine;
        return (
          <group key={w}>
            <mesh position={[s.x, 0.25, s.z]} scale={Math.min(1, k)}><cylinderGeometry args={[0.55, 0.6, 0.5, 24]} /><meshStandardMaterial color="#123f40" /></mesh>
            <Glowy who={w} tint={tint(w)} pos={charP.clone()} rotY={standing ? Math.atan2(facing(w).x - charP.x, facing(w).z - charP.z) : ry}
              pop={Math.min(1, k) * (standing ? 1.2 : 1)} hop={hop + brag + winHop + winHop2} eyes={eyesOf(w)}
              gaze={lookAtMaya ? [-0.8, 0] : w === 'maya' && f >= K.fine ? [0.8, 0] : [Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seated={!standing} seed={w}
              dim={dim} gold={gold} glow={L(f, -4 + i * 2, 10 + i * 2, 0.45, 1)} shakeHead={w === 'kai' && won && f < K.win + 30 ? L(f, K.win, K.win + 30) : 0} />
          </group>
        );
      })}
      {/* i1: everyone brags */}
      {f < K.begins + 4 && ALL.map((w, i) => <Bubble key={w} text={['EASY 😎', 'ME. 💪', "I'D WIN", 'OBVIOUSLY', 'TOO EASY', 'ME!'][i]} bg="#ffffff" fg="#170530" pos={V(seat(w).x * 0.55, 3.0, seat(w).z)} s={sp(K.swear - 4 + i * 3, 9) * L(f, K.begins - 2, K.begins + 4, 1, 0)} scale={0.95} px={84} w={520} />)}
      {/* i2–i3: phones out, coins to the friends you back */}
      {f >= K.begins && f < K.catch && ALL.map((w, i) => <Phone key={w} pos={handAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.9} s={sp(K.begins + i * 1.5, 9) * 1.3} screen="#FFC23D" />)}
      {f >= K.begins + 6 && f < K.points && ALL.map((w, i) => <Coin key={w} color={COL[w]} pos={seat(w).add(V(0, 3.0 + Math.sin(f / 8 + i) * 0.06, 0))} spin={f / 6 + i} s={sp(K.begins + 6 + i * 1.5, 9)} />)}
      {f >= K.sips - 4 && f < K.r5 + 6 && BETTORS.map((w, i) => {
        const drinking = DOUBTERS.includes(w) && f >= K.drinks && f < K.r5;
        const cyc = (f - K.drinks - i * 3) / 16;
        const tilt = drinking && cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) * 1.0 : 0;
        return <Cup key={w} pos={cupAt(w).add(V(0, tilt * 0.3, 0))} tilt={-tilt} s={sp(K.sips - 4 + i, 9) * 1.1} />;
      })}
      {/* i6: face-off */}
      {duelK > 0.05 && f < K.r5 && (['kai', 'maya'] as Who[]).map((w) => (
        <mesh key={w} rotation={[-Math.PI / 2, 0, 0]} position={[DUEL[w as 'kai' | 'maya'].x, 0.02, DUEL[w as 'kai' | 'maya'].z]}><ringGeometry args={[0.55, 0.75, 48]} /><meshBasicMaterial color={w === 'kai' ? colors.pink : colors.cyan} transparent opacity={Math.min(1, duelK)} /></mesh>
      ))}
      <Bubble text="KAI" bg={colors.pink} fg="#ffffff" pos={DUEL.kai.clone().add(V(0, 0.15, 0.95))} s={sp(K.face + 6, 9) * L(f, K.secret + 6, K.secret + 12, 1, 0)} scale={0.8} />
      <Bubble text="MAYA" bg={colors.cyan} fg="#170530" pos={DUEL.maya.clone().add(V(0, 0.15, 0.95))} s={sp(K.face + 10, 9) * L(f, K.secret + 6, K.secret + 12, 1, 0)} scale={0.8} />
      {/* i7: secret bets */}
      {f >= K.secret && f < K.win && BETTORS.map((w, i) => <Phone key={w} pos={handAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.8} s={sp(K.secret + i, 9) * 1.3} />)}
      {f >= K.secret + 6 && f < K.third && BETTORS.map((w, i) => <Bubble key={w} text="🤫" bg="transparent" pos={seat(w).add(V(0.6, 2.8, 0))} s={sp(K.secret + 6 + i, 9)} scale={1.2} px={150} tail={false} w={256} />)}
      {f >= K.third && f < K.r5 && DOUBTERS.map((w, i) => (
        <Dashes key={w} a={handAt(w).add(V(0, 0.3, 0))} b={DUEL.kai.clone().add(V(0, 2.4, 0))} k={L(f, K.third + i * 3, K.third + 14 + i * 3) * L(f, K.win, K.win + 8, 1, 0)} color="#FFC23D" n={14} arc={0.9} />
      ))}
      {f >= K.third + 8 && f < K.r5 && <Dashes a={handAt('sam').add(V(0, 0.3, 0))} b={DUEL.maya.clone().add(V(0, 2.4, 0))} k={L(f, K.third + 8, K.third + 22)} color="#B58CFF" n={14} arc={0.9} r={0.06} pulse={1} />}
      {/* i9: she wins */}
      {won && <Halo pos={DUEL.maya.clone().add(V(0, 2.3, -0.4))} color="#FFC23D" size={4.2 * sp(K.win, 10)} o={0.75} />}
      {f >= K.triple && f < K.r5 && (['maya', 'sam'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? DUEL.maya.clone() : seat('sam')).add(V(0, 3.4, 0))} s={sp(K.triple + i * 4, 8)} scale={1.05} px={170} />)}
      <Confetti at={K.triple} until={K.r5} top={6} spread={5} center={V(1.0, 0, 1.6)} />
      {f >= K.drinks && f < K.r5 && DOUBTERS.map((w, i) => <Bubble key={w} text="DRINK" bg="#ffffff" fg="#170530" pos={seat(w).add(V(0, 3.2, 0))} s={sp(K.drinks + i * 2, 9)} scale={0.8} px={110} />)}
      {/* i10–i12: the couple */}
      {f >= K.gf && f < K.won && <Bubble text="❤️" bg="transparent" pos={V(0, 3.4, -2.8)} s={sp(K.gf, 8)} scale={1.1} px={150} tail={false} w={256} />}
      {f >= K.fine + 4 && <Bubble text="we're fine 🙂" bg="#ffffff" fg="#170530" pos={seat('maya').add(V(-0.05, 2.95, 0.2))} s={sp(K.fine + 4, 9)} scale={0.48} px={86} w={620} />}
      {f >= K.prob + 2 && <Bubble text="😬" bg="transparent" pos={seat('leo').add(V(0.05, 2.95, 0.2))} s={sp(K.prob + 2, 9)} scale={1.0} px={150} tail={false} w={256} />}
    </>
  );
};

/** The big screen over the table (the original's "space window"): a calm starfield that carries the stakes. */
const Screen: React.FC = () => {
  const f = useCurrentFrame();
  const o = L(f, K.begins - 6, K.begins + 4) * L(f, END - 6, END + 4, 1, 0) * (f >= K.leoW + 2 && f < END ? L(f, K.leoW + 2, K.leoW + 10, 1, 0) : 1);
  if (o <= 0.01) return null;
  const stars = Array.from({ length: 28 }, (_, i) => [((i * 137) % 860) + 20, ((i * 71) % 360) + 20, (i % 3) + 2] as const);
  return (
    <div style={{ position: 'absolute', left: 90, top: 200, width: 900, height: 440, borderRadius: 40, background: 'radial-gradient(circle at 70% 60%, #134e52, #061a1c 70%)', border: '10px solid #EDE3CC', boxShadow: '0 16px 0 rgba(0,0,0,0.35), inset 0 0 80px rgba(80,220,200,0.15)', opacity: o, overflow: 'hidden' }}>
      {stars.map(([x, y, r], i) => <div key={i} style={{ position: 'absolute', left: x + Math.sin(f / 50 + i) * 4, top: y, width: r * 2, height: r * 2, borderRadius: r, background: '#EDE3CC', opacity: 0.35 + 0.35 * Math.sin(f / 12 + i) }} />)}
    </div>
  );
};

export const U9ByRoundFive: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1380;
  // music cuts for the deadpan punchline, back for the end card
  const duck = (x: number) => (x >= K.fine - 2 && x < K.cta ? 0 : x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.09);
  return (
    <AbsoluteFill style={{ background: BG }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 46, position: [0, 5.0, 7.8], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.5} />
      <Screen />
      <Stamp from={K.begins + 8} to={K.catch} text="🎲 BET ON YOUR FRIENDS" bg="#ffffff" fg={colors.ink} y={360} size={66} rot={-3} glow="rgba(255,255,255,0.35)" edge="#000" />
      <Stamp from={K.points} to={K.catch} text="POINTS… or SIPS 🥤" bg="#FFC23D" fg={colors.ink} y={520} size={64} rot={2} edge="#000" />
      <Stamp from={K.catch} to={K.fewer} text="HERE'S THE CATCH 👀" bg="#EDE3CC" fg={colors.ink} y={420} size={78} rot={-4} edge="#000" />
      <Stamp from={K.fewer + 4} to={K.round} text="FEWER BACKERS" bg="#ffffff" fg={colors.ink} y={360} size={70} rot={-2} edge="#000" />
      <Stamp from={K.more - 2} to={K.round} text="= MORE POINTS 🏆" bg="#FFC23D" fg={colors.ink} y={500} size={74} rot={3} edge="#000" />
      <Card from={K.thumb - 6} to={K.secret} tag="💪 PHYSICAL" text="Thumb war — best of 3!" bg="linear-gradient(160deg,#3da9ff,#2a6bff)" edge="#0d2d6b" y={300} size={72} w={780} tilt={-3} outDir={-1} />
      <Stamp from={K.secret + 4} to={K.third} text="🤫 SECRET BETS" bg="#0C0C0F" fg="#ffffff" y={420} size={78} rot={-3} edge="#000" />
      <BetBar from={K.third + 2} to={K.win + 4} y={300} a={['KAI', 75]} b={['MAYA', 25]} tag="≤ 33%" tagAt={K.third + 30} />
      <Stamp from={K.underdog} to={K.win + 2} text="🐶 UNDERDOG" y={520} size={100} rot={-6} edge="#000" />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.triple} to={K.r5} text="×3 FOR MAYA + SAM" bg="#FFC23D" fg={colors.ink} y={360} size={70} rot={-3} edge="#000" />
      <Stamp from={K.r5} to={K.leoW + 2} text="ROUND 5" bg="#EDE3CC" fg={colors.ink} y={420} size={110} rot={-4} edge="#000" />
      {f >= K.against && f < K.fine && (
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 300, textAlign: 'center', fontFamily: 'inherit' }}>
          <Stamp from={K.against} to={K.fine} text="LEO'S BETS vs HIS GIRLFRIEND" bg="#ffffff" fg={colors.ink} y={0} x={540} size={50} rot={-2} edge="#000" />
          {[0, 1, 2].map((i) => {
            const at = K.times - 14 + i * 6;
            const flip = f >= K.all + i * 4;
            return <Stamp key={i} from={at} to={K.fine} text={flip ? '🏆' : '❌'} bg={flip ? '#FFC23D' : '#0C0C0F'} fg="#fff" y={150} x={360 + i * 180} size={90} rot={(i - 1) * 6} pad="10px 22px" edge="#000" />;
          })}
        </div>
      )}
      <OneWord t={t} y={subY} until={END} size={76} gold={['bet', 'sips.', 'catch.', 'more', 'underdog.', 'triple.', 'drinks.', 'girlfriend', 'three.', 'Probably.']} />
      <EndCard at={END} question="Who in your group would bet against their partner? 👀" seed="u9-end" glow="#1f6a68" audience="dual" qpx={58} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {ALL.map((_, i) => <Sx key={i} n="pop" at={K.swear - 4 + i * 3} v={0.22} />)}
      <Fx n="thunk" at={K.begins} v={0.5} />
      {ALL.map((_, i) => <Sx key={i} n="tick" at={K.begins + i * 1.5} v={0.16} />)}
      <Sx n="coin" at={K.begins + 8} v={0.4} />
      <Fx n="thunk" at={K.points} v={0.35} />
      <Sx n="whoosh" at={K.catch - 2} v={0.4} />
      <Fx n="thunk" at={K.more} v={0.4} />
      <Sx n="whoosh" at={K.face - 4} v={0.4} />
      <Fx n="thunk" at={K.thumb - 6} v={0.5} />
      {[0, 1, 2, 3].map((i) => <Sx key={i} n="tick" at={K.secret + i} v={0.18} />)}
      {[0, 1, 2].map((i) => <Fx key={i} n="tick2" at={K.third + i * 3} v={0.3} />)}
      <Sx n="ding" at={K.third + 10} v={0.4} />
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Fx n="boom" at={K.win} v={0.45} />
      <Sx n="jackpot" at={K.triple} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 16} v={0.45} />)}
      <Fx n="swoosh2" at={K.r5} v={0.4} />
      {[0, 1, 2].map((i) => <Fx key={i} n="tick2" at={K.times - 14 + i * 6} v={0.35} />)}
      {[0, 1, 2].map((i) => <Sx key={i} n="ding" at={K.all + i * 4} v={0.35} />)}
      <Fx n="rimshot" at={K.prob + 14} v={0.4} />
      <Fx n="swoosh2" at={K.cta - 2} v={0.45} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U9.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
