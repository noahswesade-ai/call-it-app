// U21 · "POV: you're playing the best betting party game" (29 Dec 2026).
// Format copy of the 554K-view Picoboom "pov you're playing the best imposter game" (RANKED_BACKLOG #24, tt_picoboom.app_7635963367647169814):
// small lower-case "pov" line on top, the phone passed hand to hand with a fast colour change per player (one cut every
// ~0.7 s), a tiny lower-case label per player (dramatic irony: the viewer sees every secret bet), a round reaction PiP
// top-right (the filmer's face), then the result screen and the grin. Ours: the secret labels are the bets, the PiP is
// Sam (Maya's one backer), a real Party prompt word for word, Maya the underdog wins ×3.
import React, { useMemo } from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U21 from '../uU21_timeline.json';
import { BetBar, Bubble, CamRig, Card, COL, Confetti, Cup, Flash, Glowy, Halo, L, OneWord, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { 'POV,': 'POV:', 'Challenge': 'challenge?', '4': 'four', 'backs,': 'backs', 'First,': 'First', 'wins,': 'wins.', 'backer,': 'backer.', 'less,': 'less…', 'secret,': 'secret.', 'game,': 'game.', 'challenge': 'challenge?', 'you,': 'you.', 'triple,': 'triple.', 'Underdog,': 'Underdog.' };
const raw = TL_U21 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U21_ID = 'U21-PovBest';
export const U21_TOTAL = t.total;
const v = t.vo;

const K = {
  pov: v.e1, rule: v.e2, sips: wAt(t, 'e2', 'sips.'),
  q: v.e3, card: v.e4,
  round: v.e5,
  only: v.e6, under: wAt(t, 'e6', 'underdog.'),
  tries: v.e7, lasts: v.e8, four: wAt(t, 'e8', 'four'),
  win: v.e9, drinks: wAt(t, 'e9', 'drinks.'),
  cta: v.e10,
};
const END = K.cta - 2;
// the phone goes round: one pass every 18 frames, starting on "round"
const PASS0 = K.round + 6;
const PASSES: { who: Who; pick: 'leo' | 'maya' }[] = [
  { who: 'kai', pick: 'leo' }, { who: 'ava', pick: 'leo' }, { who: 'priya', pick: 'leo' }, { who: 'jordan', pick: 'leo' }, { who: 'sam', pick: 'maya' },
];
const PASS_LEN = 18;
const PASS_END = PASS0 + PASSES.length * PASS_LEN;
const CRACK = K.four + 4; // Leo sprays his drink
const WIN = K.win;

const R = 2.3;
const ANG: Partial<Record<Who, number>> = { maya: 145, leo: -145, kai: -95, jordan: 95, ava: -45, priya: 45 };
const SEATS: Who[] = ['maya', 'leo', 'kai', 'jordan', 'ava', 'priya']; // Sam films (the PiP)
const seat = (w: Who) => { const a = ((ANG[w] ?? 0) * Math.PI) / 180; return V(Math.sin(a) * R, 0, Math.cos(a) * R * 0.8); };
const PICK: Partial<Record<Who, 'leo' | 'maya'>> = Object.fromEntries(PASSES.filter((p) => p.who !== 'sam').map((p) => [p.who, p.pick]));

const W = { p: V(0, 5.8, 8.2), t: V(0, 1.1, -0.4) };
const DUO = { p: V(0, 5.0, 6.6), t: V(0, 1.4, -0.9) };
const camKeys = (): Key[] => [
  [0, W.p.clone().add(V(0, -0.6, -1.4)), W.t, 40],
  [K.rule, W.p, W.t, 46],
  [K.tries - 1, W.p, W.t, 46],
  [K.tries + 10, DUO.p, DUO.t, 44], // the room tries to crack them
  [CRACK - 1, DUO.p.clone().add(V(0, -0.1, -0.3)), DUO.t, 42],
  [CRACK + 2, V(-0.5, 3.2, 3.2), seat('leo').add(V(0, 1.5, 0)), 42],
  [WIN - 1, V(-0.6, 3.1, 3.0), seat('leo').add(V(0, 1.5, 0)), 42],
  [WIN, W.p, W.t, 46],
  [t.total, W.p.clone().add(V(0, 0.3, 0.5)), W.t, 46],
];

const JOKES: { who: Who; text: string; at: number }[] = [
  { who: 'kai', text: '🐔 BAWK BAWK', at: 0 }, { who: 'ava', text: 'knock knock…', at: 8 }, { who: 'priya', text: '*fake sneeze*', at: 16 }, { who: 'jordan', text: '🤡', at: 24 },
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const won = f >= WIN;
  const holding = f >= K.tries && f < WIN;
  const eyesOf = (w: Who): Eyes => {
    if (won) return w === 'maya' ? 'happy' : w === 'leo' ? 'closed' : 'wide';
    if (w === 'leo' && f >= CRACK) return 'happy';
    if ((w === 'leo' || w === 'maya') && holding) return 'narrow';
    if (holding) return 'happy';
    return 'open';
  };
  const leoP = seat('leo');
  const spray = f >= CRACK && f < CRACK + 26;
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.4} shake={(x) => (x >= CRACK && x < CRACK + 8 ? 0.18 : x >= WIN && x < WIN + 8 ? 0.15 : 0)} />
      <color attach="background" args={['#3a1d10']} />
      <ambientLight intensity={0.75} color="#ffe6cc" />
      <hemisphereLight args={['#ffd9b0', '#2a1208', 0.5]} />
      <directionalLight position={[3, 10, 6]} intensity={0.95} color="#fff1dc" />
      <pointLight position={[-3, 3, -3]} intensity={18} distance={10} color="#ff9a4a" />
      {/* a warm living-room floor, a rug, the sofa behind them and a lamp */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[40, 64]} /><meshStandardMaterial color="#5b3a26" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={[1, 0.8, 1]}><circleGeometry args={[3.5, 64]} /><meshStandardMaterial color="#c9b49a" roughness={1} /></mesh>
      <mesh position={[0, 0.55, -4.4]}><boxGeometry args={[7, 1.1, 1.3]} /><meshStandardMaterial color="#6d7f99" roughness={0.9} /></mesh>
      <mesh position={[0, 1.35, -5.0]}><boxGeometry args={[7, 1.3, 0.4]} /><meshStandardMaterial color="#5d6e88" roughness={0.9} /></mesh>
      <mesh position={[0, 3, -5.4]}><planeGeometry args={[40, 8]} /><meshStandardMaterial color="#8a5a3c" roughness={1} /></mesh>
      <mesh position={[4.3, 1.6, -4.2]}><cylinderGeometry args={[0.05, 0.05, 3.2, 8]} /><meshStandardMaterial color="#2b1a10" /></mesh>
      <mesh position={[4.3, 3.2, -4.2]}><coneGeometry args={[0.5, 0.6, 24, 1, true]} /><meshStandardMaterial color="#ffd79a" emissive="#ffb35a" emissiveIntensity={0.9} side={THREE.DoubleSide} /></mesh>
      {SEATS.map((w, i) => {
        const pop = sp(-14 + i * 2.6, 10, 160, 0.7);
        const p = seat(w);
        const ry = Math.atan2(-p.x, -p.z);
        const laugh = holding && w !== 'leo' && w !== 'maya' ? Math.abs(Math.sin(f / 4 + i)) * 0.18 : 0;
        const cheer = won ? Math.abs(Math.sin(f / 5 + i)) * (w === 'maya' ? 0.45 : 0.05) : 0;
        const gold = won && w === 'maya' ? L(f, WIN, WIN + 8) : 0;
        const bend = w === 'leo' && f >= CRACK && f < WIN ? 0.45 * L(f, CRACK, CRACK + 5) : 0;
        return (
          <group key={w}>
            <mesh position={[p.x, 0.12, p.z]} scale={Math.min(1, pop)}><cylinderGeometry args={[0.6, 0.62, 0.24, 24]} /><meshStandardMaterial color={i % 2 ? '#e86a4a' : '#f2c14e'} /></mesh>
            <Glowy who={w} pos={p.clone().add(V(0, -0.28, 0))} rotY={ry} pop={Math.min(1, pop)} hop={laugh + cheer} eyes={eyesOf(w)} lean={bend}
              gaze={[Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seated seed={w} dim={won && w === 'leo' ? 0.6 : 0} gold={gold} />
          </group>
        );
      })}
      {/* drinks on the rug */}
      {SEATS.map((w) => { const p = seat(w).multiplyScalar(0.62); return <Cup key={w} pos={V(p.x, 0.02, p.z)} s={sp(K.card - 6, 8)} />; })}
      {/* puffed cheeks while holding the mouthful */}
      {holding && f < CRACK && (['leo', 'maya'] as Who[]).map((w) => <Bubble key={w} text="😗" bg="transparent" pos={seat(w).add(V(0, 2.75, 0))} s={sp(K.tries, 8)} scale={0.9} px={130} tail={false} w={200} />)}
      {holding && f >= CRACK && <Bubble text="😗" bg="transparent" pos={seat('maya').add(V(0, 2.75, 0))} s={1} scale={0.9} px={130} tail={false} w={200} />}
      {/* the room tries everything */}
      {f >= K.tries + 4 && f < CRACK + 10 && JOKES.map((j) => <Bubble key={j.who} text={j.text} bg="#ffffff" fg="#1b0e08" pos={seat(j.who).multiplyScalar(0.45).add(V(0, 3.0 + (JOKES.indexOf(j) % 2) * 0.55, 0))} s={sp(K.tries + 4 + j.at, 8)} scale={0.8} px={78} w={520} />)}
      {/* Leo sprays */}
      {spray && Array.from({ length: 34 }).map((_, i) => {
        const k = (f - CRACK) / 26;
        const a = (i / 34) * Math.PI - Math.PI / 2;
        const sp2 = 0.6 + ((i * 37) % 10) / 10;
        const o = V(leoP.x, 1.9, leoP.z);
        const dir = V(-leoP.x, 0, -leoP.z).normalize();
        const side = V(dir.z, 0, -dir.x);
        const pos = o.clone().add(dir.clone().multiplyScalar(k * 2.4 * sp2)).add(side.clone().multiplyScalar(Math.sin(a) * k * 1.2)).add(V(0, Math.cos(a) * 0.4 * k - 2.4 * k * k, 0));
        return <mesh key={i} position={pos}><sphereGeometry args={[0.07 * (1 - k * 0.5), 8, 8]} /><meshStandardMaterial color="#9fd8ff" transparent opacity={0.85 * (1 - k)} /></mesh>;
      })}
      {f >= CRACK + 4 && f < WIN && <Bubble text="😂💦" bg="transparent" pos={seat('leo').add(V(0.3, 2.85, 0))} s={sp(CRACK + 4, 8)} scale={1.0} px={140} tail={false} w={280} />}
      {/* the bets, out loud */}
      {f >= K.only && f < K.tries && (Object.keys(PICK) as Who[]).map((w, i) => {
        const pick = PICK[w]!;
        return <Bubble key={w + 'p'} text={pick === 'leo' ? 'LEO' : 'MAYA'} bg={pick === 'leo' ? COL.leo : COL.maya} fg="#170530" pos={seat(w).add(V(0, 2.75, 0))} s={sp(K.only + i * 4, 8)} scale={0.85} px={96} w={330} />;
      })}
      {won && f < END && (Object.keys(PICK) as Who[]).map((w, i) => {
        const lose = PICK[w] === 'leo';
        return <Bubble key={w + 'r'} text={lose ? '🥤 DRINK' : '×3'} bg={lose ? '#ff4d6d' : '#FFC23D'} fg={lose ? '#fff' : '#170530'} pos={seat(w).add(V(0, 2.75, 0))} s={sp(K.drinks + i * 3, 8)} scale={0.85} px={84} w={360} />;
      })}
      {won && <Halo pos={seat('maya').add(V(0, 2.0, 0))} color="#FFC23D" size={3.6 * sp(WIN, 10)} o={0.7} />}
      <Confetti at={WIN} until={END} top={6} spread={5} center={V(0, 0, -0.5)} />
    </>
  );
};

/** The PiP: Sam's face, filmed by the front camera (round, top-right). */
const PipScene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const eyes: Eyes = f >= WIN ? 'happy' : f >= CRACK ? 'wide' : f >= K.tries ? 'narrow' : f >= K.only ? 'wide' : 'open';
  const hop = f >= WIN ? Math.abs(Math.sin(f / 4)) * 0.12 : 0;
  return (
    <>
      <color attach="background" args={['#6b4a33']} />
      <ambientLight intensity={0.9} color="#ffe6cc" />
      <directionalLight position={[2, 4, 5]} intensity={1} />
      <CamRig keys={[[0, V(0, 1.5, 2.6), V(0, 1.35, 0), 36], [9999, V(0, 1.5, 2.6), V(0, 1.35, 0), 36]]} drift={0.6} shake={(x) => (x >= CRACK && x < CRACK + 6 ? 0.06 : 0.015)} />
      <Glowy who="sam" pos={V(0, -0.5, 0)} rotY={0} pop={sp(0, 6)} hop={hop} eyes={eyes} gaze={f >= K.tries && f < WIN ? [-0.7, 0] : [0, 0]} seated seed="pip" gold={f >= WIN ? L(f, WIN, WIN + 8) * 0.6 : 0} />
    </>
  );
};

const Pip: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= END) return null;
  return (
    <div style={{ position: 'absolute', top: 880, right: 50, width: 230, height: 300, borderRadius: 44, overflow: 'hidden', border: '5px solid #ffffff', boxShadow: '0 10px 30px rgba(0,0,0,0.45)' }}>
      <ThreeCanvas width={230} height={300} camera={{ fov: 36, position: [0, 1.5, 2.6], near: 0.1, far: 30 }} gl={{ antialias: true }}>
        <PipScene />
      </ThreeCanvas>
    </div>
  );
};

/** The small lower-case "pov" line (TikTok Classic look), top-centre. */
const Pov: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= K.rule) return null;
  return (
    <div style={{ position: 'absolute', top: 560, left: 80, width: 920, textAlign: 'center', fontFamily: fonts.body, fontWeight: 700, fontSize: 64, lineHeight: 1.15, color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,0.8)' }}>
      pov: you're playing the<br />best betting party game
    </div>
  );
};

/** The phone passed round: a hard colour cut per player, the real betting screen, their name on top, their secret pick as a tiny label. */
const PhoneRound: React.FC = () => {
  const f = useCurrentFrame();
  if (f < PASS0 || f >= PASS_END) return null;
  const i = Math.min(PASSES.length - 1, Math.floor((f - PASS0) / PASS_LEN));
  const p = PASSES[i];
  const k = f - PASS0 - i * PASS_LEN;
  const wob = Math.sin(f / 3) * 2;
  return (
    <AbsoluteFill style={{ background: COL[p.who] }}>
      <div style={{ position: 'absolute', inset: 0, transform: `rotate(${(i % 2 ? -1 : 1) * 4 + wob}deg) translateY(${Math.max(0, 6 - k) * 30}px)` }}>
        <RealPhone screen="f4b_call-it" from={PASS0 + i * PASS_LEN} to={PASS0 + (i + 1) * PASS_LEN + 1} y={430} k={0.62} />
      </div>
      <div style={{ position: 'absolute', top: 270, width: '100%', textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 96, color: '#170530' }}>{p.who.toUpperCase()}</div>
      <div style={{ position: 'absolute', top: 1500, width: '100%', textAlign: 'center', fontFamily: fonts.body, fontWeight: 700, fontSize: 60, color: '#fff', textShadow: '0 3px 8px rgba(0,0,0,0.8)' }}>
        {k >= 5 ? `bets on ${p.pick}` : ''}
      </div>
    </AbsoluteFill>
  );
};

export const U21PovBest: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1420;
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.08 : 0.13);
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#7a4a2c,#2a1208)' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 46, position: [0, 5, 7.4], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.3} />
      <Pov />
      {/* the hook phone: Sam's hand, the real betting screen */}
      <RealPhone screen="f4a_betting-on-you" from={0} to={K.rule} y={760} k={0.46} tilt={-6} />
      <Stamp from={K.rule} to={K.q} text="2 FRIENDS FACE OFF" bg="#ffffff" fg={colors.ink} y={360} size={60} rot={-2} edge="#000" />
      <Stamp from={K.rule + 30} to={K.q} text="🤫 EVERYONE ELSE BETS IN SECRET" bg="#0C0C0F" fg="#ffffff" y={490} size={46} rot={2} edge="#000" />
      <Stamp from={K.sips} to={K.q} text="POINTS… or SIPS 🥤 · 18+" bg="#FFC23D" fg={colors.ink} y={620} size={52} rot={-2} edge="#000" />
      <Card from={K.q} to={K.round} tag="🥤 PARTY" text="Hold a mouthful of your drink while the room tries to crack you — first to laugh loses." bg="linear-gradient(160deg,#ff8a4c,#d9480f)" edge="#5a1a00" y={330} size={62} w={880} tilt={-3} />
      <PhoneRound />
      <BetBar from={K.only} to={K.tries} y={330} a={['LEO', 80]} b={['MAYA', 20]} tag="🐶 UNDERDOG ×3" tagAt={K.under} />
      <Stamp from={K.only + 6} to={K.tries} text="ONLY SAM (FILMING 🤳) BACKS MAYA" bg="#FFC23D" fg={colors.ink} y={520} size={50} rot={-3} edge="#000" />
      <Stamp from={K.tries} to={CRACK} text="FIRST TO LAUGH LOSES 😗" bg="#ffffff" fg={colors.ink} y={330} size={54} rot={2} edge="#000" />
      <Stamp from={CRACK} to={WIN} text="⏱ LEO: 0:04" bg="#ff4d6d" fg="#ffffff" y={330} size={70} rot={-4} edge="#6b0a26" glow="rgba(255,60,90,0.5)" />
      <Flash at={WIN} len={8} max={0.5} color="#FFC23D" />
      <Stamp from={WIN} to={END} text="MAYA WINS ×3" bg="#FFC23D" fg={colors.ink} y={330} size={84} rot={-3} edge="#000" />
      <Stamp from={K.drinks + 2} to={END} text="DOUBTERS DRINK 🥤" bg="#ff4d6d" fg="#ffffff" y={490} size={60} rot={3} edge="#6b0a26" glow="rgba(255,60,90,0.5)" />
      <RealPhone screen="f2_the-upset" from={WIN + 30} to={END} y={640} k={0.42} tilt={4} />
      <Pip />
      <OneWord t={t} y={subY} until={END} size={72} gold={['game.', 'secret.', 'sips.', 'challenge?', 'loses.', 'underdog.', 'triple.', 'everything.', 'seconds.', 'wins.', 'drinks.']} />
      <EndCard at={END} question="Who in your group cracks first? 👇" seed="u21-end" glow="#3a1d10" audience="dual" qpx={60} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      <Sx n="whoosh" at={0} v={0.3} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <Sx key={i} n="pop" at={i * 2.6} v={0.2} />)}
      <Sx n="reveal" at={K.q} v={0.4} />
      {PASSES.map((_, i) => <Fx key={i} n="swoosh2" at={PASS0 + i * PASS_LEN} v={0.35} />)}
      {PASSES.map((_, i) => <Sx key={i + 'c'} n="tick" at={PASS0 + i * PASS_LEN + 5} v={0.3} />)}
      <Sx n="underdog" at={K.under} v={0.45} />
      {JOKES.map((j) => <Sx key={j.who} n="pop" at={K.tries + 4 + j.at} v={0.3} />)}
      <Fx n="boing" at={K.tries + 28} v={0.25} />
      <Fx n="splash" at={CRACK} v={0.6} />
      <Fx n="rimshot" at={CRACK + 10} v={0.35} />
      <Fx n="boom" at={WIN} v={0.45} />
      <Sx n="jackpot" at={WIN + 2} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 12} v={0.4} />)}
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U21.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
