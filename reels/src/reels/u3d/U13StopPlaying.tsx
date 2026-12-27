// U13 · "Stop playing it with no stakes" (27 Dec 2026).
// Format copy of the 377K-view Night Claw hot-take listicle (RANKED_BACKLOG #14, ig_night_claw_werewolf_DgKtCHRMLEC):
// contrarian hook about a game everyone knows ("…it's boring") over a sleeping circle → "here are three…" →
// three cards flip one by one, each with its own twist → "too many rules? the app runs it all" → stores.
// Ours: three real bank rounds (Party, Spicy, Physical) with Underdog's betting twists. Night palette, magenta boxes.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U13 from '../uU13_timeline.json';
import { BetBar, Bubble, CamRig, Card, COL, Coin, Confetti, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { '1,': 'one.', 'Cup.': 'cup.', 'Cup': 'cup', '2.': 'two.', '3,': 'three.', 'Wrestling': 'wrestling,', 'Best': 'best', '3.': 'three.', '4': 'Four', '5': 'five', '-only': 'only', 'rules.': 'rules?', 'Underdog,': 'Underdog.', 'refuse,': 'refuse…' };
const raw = TL_U13 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U13_ID = 'U13-StopPlaying';
export const U13_TOTAL = t.total;
const v = t.vo;
const MAG = '#E91C57';

const R = 3.0;
const ANG: Partial<Record<Who, number>> = { maya: 160, leo: -160, kai: 108, sam: -108, ava: 76, priya: -76 };
const ALL: Who[] = ['maya', 'leo', 'kai', 'sam', 'ava', 'priya'];
const seat = (w: Who, r = R) => { const a = ((ANG[w] ?? 0) * Math.PI) / 180; return V(Math.sin(a) * r * 0.62, 0, Math.cos(a) * r); };
const LEFT = V(-1.05, 0, 2.3), RIGHT = V(1.05, 0, 2.3);

const K = {
  stop: v.o1, boring: wAt(t, 'o1', 'boring.'),
  bet: v.o2, friends: wAt(t, 'o2', 'friends'), points: wAt(t, 'o2', 'points'), sips: wAt(t, 'o2', 'sips.'),
  three: v.o3, argue: wAt(t, 'o3', 'argue.'),
  r1: v.o4, flip: wAt(t, 'o4', 'Flip'),
  back: v.o5, underdog: wAt(t, 'o5', 'underdog.'),
  win1: v.o6, triple: wAt(t, 'o6', 'triple'),
  r2: v.o7, flirty: wAt(t, 'o7', 'flirty'), refusing: wAt(t, 'o7', 'Refusing'),
  refuse: v.o8, loses: wAt(t, 'o8', 'loses'),
  r3: v.o9, arm: wAt(t, 'o9', 'Arm'),
  final: v.o10, doubled: wAt(t, 'o10', 'doubled.'), six: wAt(t, 'o10', 'six.'),
  rules: v.o11, runs: wAt(t, 'o11', 'runs'), host: wAt(t, 'o11', 'phone'), join: wAt(t, 'o11', 'join'),
  cta: v.o12,
};
const END = K.cta - 2;
const BG = '#170C1C';

// who faces off in each round: [favourite, underdog]
const PAIRS: [Who, Who][] = [['leo', 'maya'], ['kai', 'ava'], ['sam', 'priya']];
const ROUND_AT = [K.r1, K.r2, K.r3];
const ROUND_END = [K.r2, K.r3, K.rules];
const roundOf = (f: number) => (f >= K.r3 && f < K.rules ? 2 : f >= K.r2 ? (f < K.r3 ? 1 : -1) : f >= K.r1 ? 0 : -1);

const W = V(0, 5.4, 8.6), WT = V(0, 1.7, 0);
const camKeys = (): Key[] => [
  [0, V(0, 7.6, 11.2), V(0, 3.2, 0), 44], // looking down on the sleeping circle
  [K.bet - 4, V(0, 7.2, 10.6), V(0, 3.0, 0), 44],
  [K.bet + 8, V(0, 6.0, 9.6), V(0, 2.4, 0), 46],
  [K.three, W, WT, 48],
  [K.flip + 10, V(0, 4.3, 10.6), V(0, 2.1, 1.2), 46],
  [K.win1 - 2, V(0, 4.3, 10.6), V(0, 2.1, 1.2), 46],
  [K.win1 + 8, V(1.0, 4.0, 10.0), V(0.6, 2.1, 1.4), 44],
  [K.r2 - 2, V(1.0, 4.0, 10.0), V(0.6, 2.1, 1.4), 44],
  [K.r2 + 10, V(0, 4.3, 10.6), V(0, 2.1, 1.2), 46],
  [K.r3 - 2, V(0, 4.3, 10.6), V(0, 2.1, 1.2), 46],
  [K.r3 + 10, V(0, 4.0, 10.0), V(0, 2.1, 1.4), 44],
  [K.rules - 2, V(0, 4.0, 10.0), V(0, 2.1, 1.4), 44],
  [K.rules + 10, W, WT, 48],
  [t.total, V(0, 5.8, 9.2), WT, 48],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const asleep = f < K.bet;
  const rd = roundOf(f);
  const duelK = (r: number) => (r < 0 ? 0 : Math.min(L(f, ROUND_AT[r] - 2, ROUND_AT[r] + 14, 0, 1, Easing.out(Easing.back(1.4))), L(f, ROUND_END[r] - 8, ROUND_END[r] + 2, 1, 0)));
  const k = duelK(rd);
  const pair = rd >= 0 ? PAIRS[rd] : null;
  const inDuel = (w: Who) => !!pair && pair.includes(w);
  const pos = (w: Who) => (inDuel(w) ? seat(w).clone().lerp(w === pair![0] ? LEFT : RIGHT, k) : seat(w));
  const win1 = f >= K.win1 && f < K.r2;
  const refused = f >= K.refuse && f < K.r3;
  const win3 = f >= K.six && f < K.rules;
  const eyesOf = (w: Who): Eyes => {
    if (asleep) return 'closed';
    if (f < K.bet + 6) return 'wide';
    if (win1) return w === 'maya' || w === 'sam' ? 'happy' : w === 'leo' ? 'closed' : 'wide';
    if (refused) return w === 'kai' ? 'narrow' : ['leo', 'priya'].includes(w) ? 'wide' : 'open';
    if (win3) return w === 'priya' || w === 'kai' ? 'happy' : w === 'sam' ? 'closed' : 'open';
    if (f >= K.rules && f < K.runs) return 'narrow';
    if (f >= K.runs) return 'happy';
    return 'open';
  };
  const handAt = (w: Who) => seat(w, R * 0.74).add(V(0, 1.5, 0));
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.4} shake={(x) => (x >= K.win1 && x < K.win1 + 8 ? 0.15 : 0)} />
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 13, 30]} />
      <ambientLight intensity={asleep ? 0.35 : 0.6} color="#ffd8ee" />
      <hemisphereLight args={['#ffc2df', '#0b1430', 0.5]} />
      <directionalLight position={[2, 12, 5]} intensity={1.1} color="#ffe6d0" />
      <pointLight position={[0, 4.2, 0]} intensity={16} distance={10} color="#ffb0c8" />
      {/* night sky: big orange moon + bokeh */}
      <mesh position={[5.5, 9.5, -14]}><sphereGeometry args={[2.2, 48, 48]} /><meshBasicMaterial color="#E8703A" /></mesh>
      <Halo pos={[5.5, 9.5, -14.5]} color="#ff7a45" size={9} o={0.35} />
      {[...Array(14)].map((_, i) => <Halo key={i} pos={[((i * 53) % 22) - 11, 3 + ((i * 37) % 9), -10 - (i % 4) * 2]} color={i % 2 ? '#c2185b' : '#7b1fa2'} size={1.4 + (i % 3)} o={0.18 + 0.08 * Math.sin(f / 30 + i)} />)}
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[60, 64]} /><meshStandardMaterial color="#1d1230" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><ringGeometry args={[3.9, 4.05, 96]} /><meshBasicMaterial color={MAG} transparent opacity={0.45} /></mesh>
      <mesh position={[0, 1.0, 0]}><cylinderGeometry args={[1.4, 1.4, 0.14, 64]} /><meshStandardMaterial color="#2a1a3a" roughness={0.6} /></mesh>
      <mesh position={[0, 0.48, 0]}><cylinderGeometry args={[0.22, 0.35, 0.96, 24]} /><meshStandardMaterial color="#120a1a" /></mesh>
      {/* the host phone in the middle of the table (glows when "the app runs it all") */}
      <Phone pos={V(0, 1.12, 0.2)} rotX={-Math.PI / 2} glow={f >= K.runs ? 1 : 0.15} s={1.4} screen={f >= K.runs ? '#FFC23D' : '#2a1a3a'} />
      {ALL.map((w, i) => {
        const pop = sp(-14 + i * 2.6, 10, 160, 0.7);
        const s = seat(w);
        const p = pos(w);
        const standing = inDuel(w) && k > 0.5;
        const other = pair ? (w === pair[0] ? RIGHT : LEFT) : V(0, 0, 0);
        const ry = standing ? Math.atan2(other.x - p.x, other.z - p.z) : Math.atan2(-s.x, -s.z);
        const hop = inDuel(w) && k > 0 && k < 1 ? Math.sin(k * Math.PI) * 0.7 : 0;
        const wake = !asleep && f < K.bet + 10 ? Math.abs(Math.sin((f - K.bet) / 3)) * 0.25 : 0;
        const cheer = (win1 && (w === 'maya' || w === 'sam')) || (win3 && (w === 'priya' || w === 'kai')) ? Math.abs(Math.sin(f / 5 + i)) * 0.3 : 0;
        const gold = win1 && (w === 'maya' || w === 'sam') ? L(f, K.win1, K.win1 + 8) : win3 && (w === 'priya' || w === 'kai') ? L(f, K.six, K.six + 8) : 0;
        const dim = (win1 && w === 'leo') || (win3 && w === 'sam') ? 0.7 : refused && ['kai', 'leo', 'priya'].includes(w) ? L(f, K.loses, K.loses + 8) * 0.7 : 0;
        // arm wrestling: the pair leans in and rocks
        const lean = rd === 2 && standing && f < K.six ? 0.25 + Math.sin(f / 4) * 0.12 * (w === 'sam' ? 1 : -1) : 0;
        return (
          <group key={w}>
            <mesh position={[s.x, 0.25, s.z]} scale={Math.min(1, pop)}><cylinderGeometry args={[0.55, 0.6, 0.5, 24]} /><meshStandardMaterial color="#2b1838" /></mesh>
            <Glowy who={w} pos={p.clone()} rotY={ry} pop={Math.min(1, pop) * (standing ? 1.2 : 1)} hop={hop + wake + cheer} eyes={eyesOf(w)} lean={lean}
              gaze={[Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seated={!standing} seed={w} dim={dim} gold={gold} glow={asleep ? 0.45 : 1}
              shakeHead={w === 'kai' && refused && f < K.refuse + 30 ? L(f, K.refuse, K.refuse + 30) : 0} />
          </group>
        );
      })}
      {/* hook: asleep */}
      {f < K.bet + 2 && ALL.map((w, i) => <Bubble key={w} text="z z" bg="transparent" fg="#ffffff" pos={seat(w).add(V(0.5, 3.25 + Math.sin(f / 10 + i) * 0.08, 0))} s={sp(4 + i * 3, 9) * L(f, K.bet - 2, K.bet + 2, 1, 0)} scale={1.4} px={90} tail={false} w={300} />)}
      {/* o2: phones out, coins to the friends you back */}
      {f >= K.bet && f < K.three && ALL.map((w, i) => <Phone key={w} pos={handAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.9} s={sp(K.bet + i * 1.5, 9) * 1.3} screen="#FFC23D" />)}
      {f >= K.friends && f < K.three + 6 && ALL.map((w, i) => <Coin key={w} color={COL[w]} pos={seat(w).add(V(0, 3.0 + Math.sin(f / 8 + i) * 0.06, 0))} spin={f / 6 + i} s={sp(K.friends + i * 1.5, 9)} />)}
      {f >= K.sips - 2 && f < K.three + 6 && ALL.map((w, i) => <Cup key={w} pos={seat(w, R * 0.8).add(V(0, 1.42, 0))} s={sp(K.sips - 2 + i, 9) * 1.1} />)}
      {/* round 1: flip cup — cups on the table edge, everyone bets on Leo */}
      {rd === 0 && (['leo', 'maya'] as Who[]).map((w) => {
        const p = w === 'leo' ? LEFT : RIGHT;
        const flipped = w === 'maya' ? f >= K.win1 - 4 : f >= K.win1 + 10;
        return <Cup key={w} pos={p.clone().add(V(w === 'leo' ? 0.55 : -0.55, 1.6, -0.2))} tilt={flipped ? 0 : Math.PI * (0.5 + 0.5 * Math.sin(f / 6))} s={sp(K.flip, 9) * 1.2} />;
      })}
      {rd === 0 && f >= K.back && f < K.win1 && (['kai', 'sam', 'ava', 'priya'] as Who[]).map((w, i) => (
        <Dashes key={w} a={handAt(w).add(V(0, 0.3, 0))} b={(w === 'sam' ? RIGHT : LEFT).clone().add(V(0, 2.5, 0))} k={L(f, K.back + i * 3, K.back + 14 + i * 3)} color={w === 'sam' ? '#B58CFF' : '#FFC23D'} n={14} arc={0.9} />
      ))}
      {win1 && <Halo pos={RIGHT.clone().add(V(0, 2.3, -0.4))} color="#FFC23D" size={4 * sp(K.win1, 10)} o={0.75} />}
      {f >= K.triple && f < K.r2 && (['maya', 'sam'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? RIGHT.clone() : seat('sam')).add(V(0, 3.4, 0))} s={sp(K.triple + i * 4, 8)} scale={1.05} px={170} />)}
      <Confetti at={K.triple} until={K.r2} top={6} spread={5} center={V(1.0, 0, 1.6)} />
      {/* round 2: phones in the duellists' hands; Kai refuses → his backers lose with him */}
      {rd === 1 && (['kai', 'ava'] as Who[]).map((w) => <Phone key={w} pos={(w === 'kai' ? LEFT : RIGHT).clone().add(V(w === 'kai' ? 0.35 : -0.35, 2.0, 0.35))} rotX={-0.4} glow={1} s={sp(K.flirty, 9) * 0.95} screen={w === 'kai' && refused ? '#555' : '#ff5fa2'} />)}
      {f >= K.flirty + 10 && f < K.refuse && <Bubble text="😏🔥💋" bg="#ffffff" fg="#170530" pos={RIGHT.clone().add(V(0, 3.4, 0))} s={sp(K.flirty + 10, 9)} scale={0.8} px={90} w={420} />}
      {refused && <Bubble text="NOPE 🙅" bg="#ffffff" fg="#170530" pos={LEFT.clone().add(V(0, 3.4, 0))} s={sp(K.refuse + 2, 9)} scale={0.8} px={90} w={420} />}
      {refused && (['leo', 'priya'] as Who[]).map((w, i) => (
        <Dashes key={w} a={handAt(w).add(V(0, 0.3, 0))} b={LEFT.clone().add(V(0, 2.5, 0))} k={L(f, K.refuse + 4 + i * 3, K.refuse + 16 + i * 3)} color={f >= K.loses ? '#ff4d6d' : '#FFC23D'} n={14} arc={0.9} />
      ))}
      {f >= K.loses + 2 && f < K.r3 && (['leo', 'priya'] as Who[]).map((w, i) => <Bubble key={w} text="−" bg="#ff4d6d" fg="#ffffff" pos={seat(w).add(V(0, 3.1, 0))} s={sp(K.loses + 2 + i * 3, 9)} scale={0.8} px={130} />)}
      {/* round 3: arm wrestling at the table edge */}
      {win3 && <Halo pos={RIGHT.clone().add(V(0, 2.3, -0.4))} color="#FFC23D" size={4 * sp(K.six, 10)} o={0.75} />}
      {f >= K.six && f < K.rules && (['priya', 'kai'] as Who[]).map((w, i) => <Bubble key={w} text="×6" bg="#FFC23D" fg="#170530" pos={(w === 'priya' ? RIGHT.clone() : seat('kai')).add(V(0, 3.4, 0))} s={sp(K.six + i * 4, 8)} scale={1.05} px={170} />)}
      <Confetti at={K.six} until={K.rules} top={6} spread={5} center={V(1.0, 0, 1.6)} />
      {/* o11: "too many rules?" → the app runs it */}
      {f >= K.rules && f < K.runs + 4 && ALL.map((w, i) => <Bubble key={w} text="…?" bg="#ffffff" fg="#170530" pos={seat(w).add(V(0, 2.9, 0))} s={sp(K.rules + i * 2, 9) * L(f, K.runs, K.runs + 4, 1, 0)} scale={0.6} px={90} w={260} />)}
    </>
  );
};

/** The three round cards (Night Claw's flipping grid): face down after "three rounds", each flips on its round. */
const RoundCards: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < K.three + 6 || f >= K.rules) return null;
  const o = Math.min(1, (f - K.three - 6) / 6) * L(f, K.rules - 6, K.rules, 1, 0);
  const faces = [
    { tag: '🥤 PARTY', bg: 'linear-gradient(160deg,#ff9a3c,#ff5f2c)' },
    { tag: '🌶️ SPICY', bg: `linear-gradient(160deg,#ff5f9e,${MAG})` },
    { tag: '💪 PHYSICAL', bg: 'linear-gradient(160deg,#3da9ff,#2a6bff)' },
  ];
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 262, display: 'flex', justifyContent: 'center', gap: 26, opacity: o }}>
      {faces.map((c, i) => {
        const pop = spring({ frame: f - (K.three + 6 + i * 4), fps, config: { damping: 11, stiffness: 180, mass: 0.6 } });
        const fl = L(f, ROUND_AT[i] - 2, ROUND_AT[i] + 8);
        const sx = Math.abs(Math.cos(fl * Math.PI));
        const up = fl > 0.5;
        const active = roundOf(f) === i;
        return (
          <div key={i} style={{ width: 250, height: 118, borderRadius: 22, transform: `scale(${pop * (active ? 1.08 : 0.92)}) scaleX(${sx})`, background: up ? c.bg : '#2a1a3a', border: `5px solid ${active ? '#fff' : '#0c0614'}`, boxShadow: '0 10px 0 #0c0614', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: up ? 38 : 64, color: '#fff', opacity: up && !active ? 0.6 : 1 }}>
            {up ? c.tag : i + 1}
          </div>
        );
      })}
    </div>
  );
};

export const U13StopPlaying: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1390;
  const duck = (x: number) => (x >= END + 8 ? 0.18 : x < K.bet ? 0.05 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.09);
  return (
    <AbsoluteFill style={{ background: BG }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 44, position: [0, 6.4, 6.2], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.55} />
      {/* hook: headline + magenta box (their exact rhythm) */}
      <Stamp from={K.stop} to={K.bet} text="STOP PLAYING" bg="transparent" fg="#FFFFF9" y={330} size={92} rot={0} glow="rgba(233,28,87,0.4)" />
      <Stamp from={K.stop + 6} to={K.bet} text="NEVER HAVE I EVER" bg="transparent" fg="#FFFFF9" y={445} size={84} rot={0} glow="rgba(233,28,87,0.4)" />
      <Stamp from={K.stop + 12} to={K.bet} text="WITH NO STAKES" bg="transparent" fg="#FFFFF9" y={555} size={84} rot={0} glow="rgba(233,28,87,0.4)" />
      <Stamp from={K.boring - 2} to={K.bet} text="IT'S BORING 😴" bg={MAG} fg="#ffffff" y={690} size={88} rot={-3} glow="rgba(233,28,87,0.6)" edge="#6b0a26" />
      <Stamp from={K.bet + 2} to={K.three} text="🎲 BET ON YOUR FRIENDS" bg="#ffffff" fg={colors.ink} y={360} size={66} rot={-3} edge="#000" />
      <Stamp from={K.points} to={K.three} text="POINTS… or SIPS 🥤 · 18+" bg={MAG} fg="#ffffff" y={500} size={58} rot={2} edge="#6b0a26" glow="rgba(233,28,87,0.5)" />
      <Stamp from={K.three} to={K.r1} text="3 ROUNDS THAT" bg="transparent" fg="#FFFFF9" y={470} size={84} rot={0} glow="rgba(233,28,87,0.4)" />
      <Stamp from={K.argue - 2} to={K.r1} text="START ARGUMENTS 🔥" bg={MAG} fg="#ffffff" y={590} size={74} rot={-2} edge="#6b0a26" glow="rgba(233,28,87,0.6)" />
      <RoundCards />
      {/* round 1 */}
      <Card from={K.flip - 4} to={K.back} tag="🥤 PARTY" text="Flip cup — first to flip their cup upright wins!" bg="linear-gradient(160deg,#ff9a3c,#ff5f2c)" edge="#6b2400" y={430} size={60} w={820} tilt={-3} />
      <BetBar from={K.back + 2} to={K.win1 + 4} y={440} a={['LEO', 80]} b={['MAYA', 20]} tag="≤ 33%" tagAt={K.back + 30} />
      <Stamp from={K.underdog} to={K.win1 + 2} text="🐶 UNDERDOG" y={620} size={96} rot={-6} edge="#000" />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.triple} to={K.r2} text="×3 FOR MAYA + HER BACKER" bg="#FFC23D" fg={colors.ink} y={470} size={58} rot={-3} edge="#000" />
      {/* round 2 */}
      <Card from={K.flirty - 6} to={K.refuse} tag="🌶️ SPICY" text="Send a flirty emoji-only text to the 3rd person in your chats. Refusing = loss." bg={`linear-gradient(160deg,#ff5f9e,${MAG})`} edge="#6b0a26" y={420} size={52} w={860} tilt={2} outDir={1} />
      <Stamp from={K.refuse + 2} to={K.r3} text="REFUSE? 🙅" bg="#ffffff" fg={colors.ink} y={440} size={74} rot={-3} edge="#000" />
      <Stamp from={K.loses - 2} to={K.r3} text="YOUR BACKERS LOSE TOO" bg={MAG} fg="#ffffff" y={570} size={60} rot={2} edge="#6b0a26" glow="rgba(233,28,87,0.6)" />
      {/* round 3 */}
      <Card from={K.arm - 4} to={K.final + 4} tag="💪 PHYSICAL" text="Arm wrestling — best of 3!" bg="linear-gradient(160deg,#3da9ff,#2a6bff)" edge="#0d2d6b" y={430} size={70} w={780} tilt={-3} />
      <Stamp from={K.final + 2} to={K.rules} text="FINAL ROUND = ×2" bg="#ffffff" fg={colors.ink} y={450} size={74} rot={-3} edge="#000" />
      <Stamp from={K.six - 2} to={K.rules} text="UNDERDOG WINS ×6 🏆" bg="#FFC23D" fg={colors.ink} y={590} size={70} rot={3} edge="#000" />
      {/* o11 */}
      <Stamp from={K.rules} to={K.cta} text="TOO MANY RULES?" bg="transparent" fg="#FFFFF9" y={330} size={84} rot={0} glow="rgba(233,28,87,0.4)" />
      <Stamp from={K.runs - 2} to={K.cta} text="THE APP RUNS IT ALL" bg={MAG} fg="#ffffff" y={445} size={66} rot={-2} edge="#6b0a26" glow="rgba(233,28,87,0.6)" />
      <RealPhone screen="f3_the-wheel" from={K.host - 6} to={K.join + 6} y={560} k={0.5} tilt={-4} />
      <RealPhone screen="f4b_call-it" from={K.join + 2} to={END + 4} y={560} k={0.5} tilt={4} flip />
      <OneWord t={t} y={subY} until={END} size={74} gold={['boring.', 'Bet', 'sips.', 'argue.', 'underdog.', 'triple', 'loses', 'doubled.', 'six.', 'all.']} />
      <EndCard at={END} question="Which round would start a fight in your group? 👀" seed="u13-end" glow="#6b0a26" audience="dual" qpx={58} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {ALL.map((_, i) => <Sx key={i} n="pop" at={4 + i * 3} v={0.12} />)}
      <Fx n="thunk" at={K.boring - 2} v={0.5} />
      <Fx n="boom" at={K.bet} v={0.35} />
      {ALL.map((_, i) => <Sx key={i} n="tick" at={K.bet + i * 1.5} v={0.16} />)}
      <Sx n="coin" at={K.friends} v={0.4} />
      <Fx n="thunk" at={K.points} v={0.35} />
      {[0, 1, 2].map((i) => <Sx key={i} n="pop" at={K.three + 6 + i * 4} v={0.3} />)}
      {[0, 1, 2].map((i) => <Sx key={i} n="whoosh" at={ROUND_AT[i] - 2} v={0.4} />)}
      {[0, 1, 2, 3].map((i) => <Fx key={i} n="tick2" at={K.back + i * 3} v={0.3} />)}
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Sx n="jackpot" at={K.triple} v={0.5} />
      <Fx n="thunk" at={K.refuse + 2} v={0.45} />
      <Fx n="rimshot" at={K.loses + 6} v={0.35} />
      <Fx n="thunk" at={K.final + 2} v={0.4} />
      <Sx n="jackpot" at={K.six} v={0.5} />
      <Fx n="swoosh2" at={K.rules} v={0.4} />
      <Sx n="ding" at={K.runs} v={0.45} />
      <Fx n="swoosh2" at={K.cta - 2} v={0.45} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U13.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
