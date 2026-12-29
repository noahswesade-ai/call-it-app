// U24 · "This game is pure trash talk… and a looot of betting" (29 Dec 2026).
// Format copy of the 8.5M-view Social Gamebox real-friends demo (RANKED_BACKLOG #32, tt_socialgamebox_7515863913003584790):
// "This game is pure X with a lot of Y" hook, a 4-band split of faces at 1.5 s, 2–4-word white caps captions, a high
// overhead of the whole circle with everyone's phones up, colour isolation (backers green, doubters red), "DRINK ×3".
// Ours: the 15-s friendly trash-talk Party prompt word for word, Kai the favourite, Priya the underdog wins on the vote.
import React, { useMemo } from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U24 from '../uU24_timeline.json';
import { Bubble, CamRig, Card, Confetti, Cup, Flash, Glowy, Halo, L, Chunks, Phone, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { 'Underdog,': 'Underdog.', 'challenge,': 'challenge:', 'backer,': 'backer?', 'friendly,': 'friendly!' };
const LFIX: Record<string, string> = { 'k2:Do': 'Two', 'k5:For': 'Four', 'k5:a': 'of', 'k5:5': 'five', 'k6:Guy': 'Kai', 'k7:than': 'Then', 'k3:15': 'fifteen', 'k9:backer': 'backer?' };
const raw = TL_U24 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => { const lw = LFIX[`${w.line}:${w.w}`] ?? FIX[w.w]; return lw ? { ...w, w: lw } : w; }) };
export const U24_ID = 'U24-TrashTalk';
export const U24_TOTAL = t.total;
const v = t.vo;

const K = {
  hook: v.k1, rule: v.k2, sips: wAt(t, 'k2', 'sips.'),
  card: v.k3, phones: v.k4, four: v.k5, under: wAt(t, 'k5', 'underdog.'),
  kai: v.k6, priya: v.k7, vote: v.k8, pay: v.k9, drinks: wAt(t, 'k9', 'drinks'),
  cta: v.k10,
};
const END = K.cta - 2;
const SPLIT = [45, 78]; // the 4-band face split
const VOTE = K.vote + 30; // the room's hands go up for Priya
const WIN = K.vote + 40;

const R = 2.3;
const ANG: Partial<Record<Who, number>> = { kai: -150, priya: 150, leo: -95, maya: 95, ava: -45, sam: 45, jordan: 0 };
const SEATS: Who[] = ['kai', 'priya', 'leo', 'maya', 'ava', 'sam', 'jordan'];
const seat = (w: Who) => { const a = ((ANG[w] ?? 0) * Math.PI) / 180; return V(Math.sin(a) * R, 0, Math.cos(a) * R * 0.85); };
const BACK: Partial<Record<Who, 'kai' | 'priya'>> = { leo: 'kai', maya: 'priya', ava: 'kai', sam: 'kai', jordan: 'kai' };
const KAI_LINES = ['“You run like your Wi-Fi: on and off.”', '“Your playlist has a skip button for YOU.”'];
const PRIYA_LINES = ['“Kai, even your plants leave you on read.”', '“Your GPS asks YOU for directions.”'];

const W = { p: V(0, 5.0, 7.0), t: V(0, 1.2, -0.6) };
const OVER = { p: V(0, 11.5, 2.6), t: V(0, 0.4, -0.3) };
const camKeys = (): Key[] => [
  [0, V(0.9, 2.6, 2.1), seat('kai').add(V(0, 1.7, 0)), 40], // MS on Kai, mid-game
  [SPLIT[1], W.p, W.t, 46],
  [K.phones - 1, W.p, W.t, 46],
  [K.phones + 4, OVER.p, OVER.t, 46], // high overhead: phones up
  [K.kai - 1, OVER.p, OVER.t, 46],
  [K.kai + 4, V(-0.5, 2.9, 2.6), seat('kai').add(V(0.4, 1.7, 0)), 44],
  [K.priya - 1, V(-0.4, 2.9, 2.4), seat('kai').add(V(0.4, 1.7, 0)), 44],
  [K.priya + 4, V(0.5, 2.9, 2.6), seat('priya').add(V(-0.4, 1.7, 0)), 44],
  [K.vote - 1, V(0.4, 2.9, 2.4), seat('priya').add(V(-0.4, 1.7, 0)), 44],
  [K.vote + 4, OVER.p, OVER.t, 46], // the vote from above, colour isolation
  [K.pay + 20, OVER.p.clone().add(V(0, -0.6, 0.6)), OVER.t, 46],
  [K.pay + 21, W.p, W.t, 46],
  [t.total, W.p.clone().add(V(0, 0.3, 0.5)), W.t, 46],
];

const useEyes = () => {
  const f = useCurrentFrame();
  const won = f >= WIN;
  return (w: Who): Eyes => {
    if (won) return w === 'priya' || BACK[w] === 'priya' ? 'happy' : w === 'kai' ? 'closed' : 'wide';
    if (f >= K.kai && f < K.vote && w !== 'kai' && w !== 'priya') return f % 50 < 25 ? 'happy' : 'wide';
    if (f >= K.kai && f < K.vote) return 'narrow';
    return 'open';
  };
};

const Room: React.FC<{ cam: Key[]; tint?: boolean }> = ({ cam, tint = true }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const eyesOf = useEyes();
  const won = f >= WIN;
  const iso = tint && f >= K.vote + 4 && f < K.pay + 20; // backers green, doubters red
  const phonesUp = f >= K.phones && f < K.kai;
  const handsUp = f >= VOTE && f < K.pay;
  return (
    <>
      <CamRig keys={cam} drift={0.4} shake={(x) => (x >= WIN && x < WIN + 8 ? 0.15 : 0)} />
      <color attach="background" args={['#1a1424']} />
      <ambientLight intensity={0.65} color="#ffe2c4" />
      <hemisphereLight args={['#ffcf9e', '#0e0a16', 0.45]} />
      <directionalLight position={[3, 10, 6]} intensity={0.85} color="#fff1dc" />
      <pointLight position={[0, 4, -3]} intensity={14} distance={10} color="#9a7aff" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[40, 64]} /><meshStandardMaterial color="#3a2f44" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} scale={[1, 0.85, 1]}><circleGeometry args={[3.4, 64]} /><meshStandardMaterial color="#6b5a7a" roughness={1} /></mesh>
      <mesh position={[0, 0.5, -4.2]}><boxGeometry args={[7, 1, 1.2]} /><meshStandardMaterial color="#2c2638" roughness={0.9} /></mesh>
      <mesh position={[0, 3, -5]}><planeGeometry args={[40, 8]} /><meshStandardMaterial color="#2a2236" roughness={1} /></mesh>
      {SEATS.map((w, i) => {
        const pop = sp(-14 + i * 2.6, 10, 160, 0.7);
        const p = seat(w);
        const ry = Math.atan2(-p.x, -p.z);
        const side = w === 'kai' || w === 'priya' ? null : BACK[w];
        const isoTint = iso ? (w === 'priya' || side === 'priya' ? '#3EE07A' : w === 'kai' || side === 'kai' ? '#FF3B4E' : undefined) : undefined;
        const talk = (w === 'kai' && f >= K.kai && f < K.priya) || (w === 'priya' && f >= K.priya && f < K.vote) ? Math.abs(Math.sin(f / 3)) * 0.12 : 0;
        const cheer = won ? Math.abs(Math.sin(f / 5 + i)) * (w === 'priya' || side === 'priya' ? 0.45 : 0) : 0;
        const ooh = f >= K.kai && f < K.vote && !['kai', 'priya'].includes(w) ? Math.abs(Math.sin(f / 4 + i)) * 0.15 : 0;
        const gold = won && !iso && (w === 'priya' || side === 'priya') ? L(f, WIN, WIN + 8) : 0;
        return (
          <group key={w}>
            <mesh position={[p.x, 0.12, p.z]} scale={Math.min(1, pop)}><cylinderGeometry args={[0.6, 0.62, 0.24, 24]} /><meshStandardMaterial color="#4a3d5c" /></mesh>
            <Glowy who={w} pos={p.clone().add(V(0, -0.28, 0))} rotY={ry} pop={Math.min(1, pop)} hop={talk + cheer + ooh} eyes={eyesOf(w)} tint={isoTint}
              gaze={[Math.sin(f / 40 + i * 1.3) * 0.5, phonesUp ? -0.6 : 0]} seated seed={w} gold={gold} dim={won && !iso && w === 'kai' ? 0.6 : 0} />
            {/* phones up for the bets */}
            {phonesUp && side && <Phone pos={p.clone().add(V(0, 2.55, 0))} rotY={ry} rotX={-0.2} s={sp(K.phones + i * 2, 8) * 1.1} screen="#4aa8ff" />}
            {/* hands up for the vote: a raised arm for whoever votes Priya */}
            {handsUp && w !== 'kai' && w !== 'priya' && (w === 'leo' || w === 'maya' || w === 'ava' || w === 'jordan') && (
              <mesh position={[p.x * 0.95, 2.7 + Math.sin(f / 4 + i) * 0.05, p.z * 0.95]} scale={sp(VOTE + i * 2, 8)}><capsuleGeometry args={[0.1, 0.6, 6, 12]} /><meshStandardMaterial color={isoTint ?? '#1b1426'} /></mesh>
            )}
          </group>
        );
      })}
      {SEATS.map((w) => { const p = seat(w).multiplyScalar(0.62); return <Cup key={w} pos={V(p.x, 0.02, p.z)} s={sp(10, 8)} />; })}
      {won && <Halo pos={seat('priya').add(V(0, 2.0, 0))} color="#FFC23D" size={3.6 * sp(WIN, 10)} o={0.7} />}
      <Confetti at={K.pay + 21} until={END} top={6} spread={5} center={V(0, 0, -0.5)} />
    </>
  );
};

/** The 4-band face split (one tight close-up per band). */
const SplitBands: React.FC = () => {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  if (f < SPLIT[0] || f >= SPLIT[1]) return null;
  const who: Who[] = ['priya', 'kai', 'maya', 'leo'];
  const h = 480;
  return (
    <AbsoluteFill>
      {who.map((w, i) => {
        const p = seat(w);
        const k = L(f, SPLIT[0] + i * 2, SPLIT[0] + i * 2 + 6);
        const toC = V(-p.x, 0, -p.z).normalize();
        const cam = p.clone().add(toC.clone().multiplyScalar(2.4)).add(V(0, 1.85, 0));
        const tgt = p.clone().add(V(0, 1.7, 0));
        return (
          <div key={w} style={{ position: 'absolute', top: i * h, left: 0, width, height: h - 6, overflow: 'hidden', transform: `translateX(${(1 - k) * (i % 2 ? 1 : -1) * 1080}px)`, filter: k < 1 ? 'blur(3px)' : undefined }}>
            <ThreeCanvas width={width} height={h - 6} camera={{ fov: 30, position: [cam.x, cam.y, cam.z], near: 0.1, far: 60 }} gl={{ antialias: true }}>
              <Room cam={[[0, cam, tgt, 30], [9999, cam, tgt, 30]]} tint={false} />
            </ThreeCanvas>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const U24TrashTalk: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cam = useMemo(camKeys, []);
  const subY = (_x: number) => 1380;
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.08 : 0.13);
  const kaiLine = f >= K.kai + 18 ? (f >= K.kai + 50 ? 1 : 0) : -1;
  const priyaLine = f >= K.priya + 10 ? (f >= K.priya + 42 ? 1 : 0) : -1;
  return (
    <AbsoluteFill style={{ background: '#1a1424' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 46, position: [0, 5, 7], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Room cam={cam} />
        </ThreeCanvas>
      )}
      <SplitBands />
      <Vignette o={0.3} />
      <Card from={K.card} to={K.phones} tag="🥤 PARTY" text="Best bar-fight-style trash talk (all friendly!) in 15 seconds — the room votes." bg="linear-gradient(160deg,#ff4d6d,#b3123a)" edge="#4a0016" y={300} size={62} w={880} tilt={-3} />
      <Stamp from={K.rule} to={K.card} text="POINTS… or SIPS 🥤 · 18+" bg="#FFC23D" fg={colors.ink} y={360} size={52} rot={-2} edge="#000" />
      <RealPhone screen="f4b_call-it" from={K.phones} to={K.kai} y={620} k={0.4} tilt={-5} x={260} />
      <Stamp from={K.four} to={K.kai} text="KAI 80% · PRIYA 20%" bg="#ffffff" fg={colors.ink} y={330} size={56} rot={-2} edge="#000" />
      <Stamp from={K.under} to={K.kai} text="🐶 PRIYA = UNDERDOG ×3" bg="#FFC23D" fg={colors.ink} y={470} size={54} rot={3} edge="#000" />
      {/* the trash talk */}
      {kaiLine >= 0 && f < K.priya && <Stamp from={K.kai + 18 + kaiLine * 32} to={K.priya} text={`KAI: ${KAI_LINES[kaiLine]}`} bg="#ffffff" fg={colors.ink} y={360} size={44} rot={-2} edge="#000" />}
      {priyaLine >= 0 && f < K.vote && <Stamp from={K.priya + 10 + priyaLine * 32} to={K.vote} text={`PRIYA: ${PRIYA_LINES[priyaLine]}`} bg="#46D9C8" fg={colors.ink} y={360} size={44} rot={2} edge="#000" />}
      {f >= K.priya + 42 && f < K.vote && <Stamp from={K.priya + 50} to={K.vote} text="😮 OOOOH" bg="transparent" fg="#ffffff" y={520} size={90} rot={-6} />}
      <Stamp from={VOTE} to={K.pay + 20} text="4 VOTES → PRIYA" bg="#3EE07A" fg={colors.ink} y={330} size={64} rot={-3} edge="#0a4a20" glow="rgba(62,224,122,0.5)" />
      <Flash at={WIN} len={8} max={0.45} color="#3EE07A" />
      <Stamp from={K.drinks} to={K.pay + 20} text="DOUBTERS: DRINK ×3" bg="#FF3B4E" fg="#ffffff" y={480} size={66} rot={3} edge="#6b0a26" glow="rgba(255,60,90,0.5)" />
      <Stamp from={K.pay + 21} to={END} text="PRIYA WINS ×3" bg="#FFC23D" fg={colors.ink} y={330} size={84} rot={-3} edge="#000" />
      <RealPhone screen="f2_the-upset" from={K.pay + 24} to={END} y={600} k={0.42} tilt={4} />
      <Chunks t={t} y={subY} until={END} caps size={84} gold={['trash', 'talk…', 'betting.', 'sips.', 'votes.', 'underdog.', 'Priya.', 'Triple', 'drinks']} />
      <EndCard at={END} question="Who wins the trash talk in YOUR group? 👇" seed="u24-end" glow="#1a1424" audience="dual" qpx={56} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {[0, 1, 2, 3, 4, 5, 6].map((i) => <Sx key={i} n="pop" at={i * 2.6} v={0.2} />)}
      <Fx n="swoosh2" at={SPLIT[0]} v={0.45} />
      <Fx n="swoosh2" at={SPLIT[1]} v={0.35} />
      <Sx n="reveal" at={K.card} v={0.4} />
      {[0, 1, 2, 3, 4].map((i) => <Sx key={i} n="tick" at={K.phones + 4 + i * 2} v={0.3} />)}
      <Sx n="underdog" at={K.under} v={0.45} />
      <Fx n="rimshot" at={K.kai + 40} v={0.35} />
      <Fx n="rimshot" at={K.kai + 72} v={0.35} />
      <Fx n="rimshot" at={K.priya + 32} v={0.35} />
      <Fx n="boom" at={K.priya + 64} v={0.35} />
      <Sx n="drumroll" at={K.vote} v={0.3} />
      {[0, 1, 2, 3].map((i) => <Sx key={i} n="pop" at={VOTE + i * 2} v={0.3} />)}
      <Sx n="jackpot" at={WIN} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 12} v={0.4} />)}
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/t20_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U24.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
