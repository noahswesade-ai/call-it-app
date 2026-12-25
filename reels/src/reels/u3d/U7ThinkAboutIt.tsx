// U7 · "Think about it" (25 Dec 2026).
// Format copy of the 1.0M-view / 2,020×-share play-along explainer (RANKED_BACKLOG #4, tt_nextround_en_7708823357357329666):
// named characters pop in around a round table, a question card lands, "Think about it. Who would it be in your group?",
// "Then comes the reveal.", a vote counter ticks onto one character with a punch-in + confetti, the real app screen once,
// then the drinking beat and "Send this to the friends you'd play this with." Mapped onto Underdog's face-off + bets.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors } from '../../brand/theme';
import TL_U7 from '../uU7_timeline.json';
import { Bubble, CamRig, Card, COL, Coin, Confetti, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { 'challenge.': 'challenge?', 'off': 'off.' };
const raw = TL_U7 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U7_ID = 'U7-ThinkAboutIt';
export const U7_TOTAL = t.total;
const v = t.vo;

const R = 2.7;
const ANG: Partial<Record<Who, number>> = { kai: 37.5, maya: 82.5, sam: 127.5, zoe: 172.5, priya: -142.5, leo: -97.5, jordan: -52.5 };
const ALL: Who[] = ['jordan', 'leo', 'priya', 'zoe', 'sam', 'maya', 'kai'];
const BETTORS: Who[] = ['jordan', 'priya', 'zoe', 'sam', 'kai'];
const DOUBTERS: Who[] = ['jordan', 'priya', 'zoe', 'kai'];
const NAME: Record<string, string> = { jordan: 'JORDAN', leo: 'LEO', priya: 'PRIYA', zoe: 'ZOE', sam: 'SAM', maya: 'MAYA', kai: 'KAI' };
const seat = (w: Who, r = R) => { const a = ((ANG[w] ?? 0) * Math.PI) / 180; return V(Math.sin(a) * r * 0.82, 0, Math.cos(a) * r); };

const K = {
  sits: wAt(t, 'g1', 'sits'), bets: wAt(t, 'g1', 'bets'),
  points: wAt(t, 'g2', 'points'), sips: wAt(t, 'g2', 'sips'),
  two: v.g3, face: wAt(t, 'g3', 'face'), chal: wAt(t, 'g3', 'challenge'),
  card: v.g4, think: v.g5, who: v.g6, reveal: v.g7, revealW: wAt(t, 'g7', 'reveal'),
  four: v.g8, leo: wAt(t, 'g8', 'leo'), only: wAt(t, 'g8', 'only'), maya: wAt(t, 'g8', 'maya'),
  wins: v.g9, underdog: wAt(t, 'g9', 'underdog'), triple: wAt(t, 'g9', 'triple'),
  drink0: v.g10, drink: wAt(t, 'g10', 'drink'), lose: wAt(t, 'g10', 'lose'),
  send: v.g11, cta: v.g12, free: wAt(t, 'g12', 'free'),
};
const END = Math.min(K.free - 4, t.total - 60);
const TOP = V(0, 13.0, 8.6), TL0 = V(0, 0.4, 0.2);

const camKeys = (): Key[] => [
  [0, TOP, TL0, 48],
  [K.think, TOP, TL0, 48],
  [K.think + 10, V(0, 10.6, 6.6), TL0, 48],
  [K.reveal, V(0, 11.2, 7.2), TL0, 48],
  [K.wins - 2, TOP, TL0, 48],
  [K.wins + 6, V(-0.6, 5.0, 0.3), V(2.2, 2.0, 0.35), 52], // punch-in on Maya (from above the table)
  [K.triple + 30, V(-0.9, 5.4, 0.2), V(2.0, 2.0, 0.2), 54],
  [K.drink0 + 4, TOP, TL0, 48],
  [t.total, V(0, 12.2, 8.0), TL0, 48],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const isDuel = (w: Who) => w === 'leo' || w === 'maya';
  const standK = L(f, K.face - 2, K.face + 10);
  const won = f >= K.wins;
  const eyesOf = (w: Who, i: number): Eyes => {
    if (f >= K.think && f < K.reveal) return w === 'leo' ? 'open' : 'narrow';
    if (f >= K.card && f < K.think && isDuel(w)) return 'wide';
    if (won) {
      if (w === 'maya' || w === 'sam') return 'happy';
      if (w === 'leo') return 'closed';
      return f >= K.drink ? 'wide' : 'open';
    }
    if (f >= K.four && f < K.wins && w === 'leo') return 'happy';
    return i % 3 === 0 && f > 20 && f < 60 ? 'narrow' : 'open';
  };
  const gazeOf = (i: number): [number, number] => {
    if (f >= K.think && f < K.reveal) return [Math.sin(f / 9 + i * 2) > 0 ? 1 : -1, 0];
    return f < 50 ? [Math.sin(f / 6 + i), 0] : [Math.sin(f / 40 + i * 1.3) * 0.5, 0];
  };
  const phoneAt = (w: Who) => seat(w, R * 0.72).add(V(0, 1.5, 0));
  const cupAt = (w: Who) => seat(w, R * 0.62).add(V(0, 1.22, 0));
  const leoCount = Math.min(4, Math.max(0, Math.floor((f - K.four) / 4) + 1));
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.5} shake={(x) => (x >= K.wins + 6 && x < K.wins + 12 ? 0.14 : 0)} />
      <color attach="background" args={['#3E6BF2']} />
      <ambientLight intensity={0.75} color="#ffffff" />
      <hemisphereLight args={['#ffffff', '#2a3f9a', 0.6]} />
      <directionalLight position={[3, 12, 6]} intensity={1.3} color="#fff4e6" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[40, 64]} /><meshStandardMaterial color="#3560e0" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}><circleGeometry args={[4.4, 64]} /><meshStandardMaterial color="#2f55cc" roughness={1} /></mesh>
      {/* round table */}
      <mesh position={[0, 1.05, 0]}><cylinderGeometry args={[1.75, 1.75, 0.14, 64]} /><meshStandardMaterial color="#F3D9BC" roughness={0.7} /></mesh>
      <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.22, 0.35, 1.0, 24]} /><meshStandardMaterial color="#d8b48e" /></mesh>
      {/* the card lands on the table */}
      {f >= K.card - 2 && f < K.think + 6 && (
        <group position={[0, 1.14 + Math.max(0, 1 - sp(K.card - 2, 10)) * 2.4, 0.1]} rotation={[-Math.PI / 2, 0, -0.04]} scale={sp(K.card - 2, 10) * L(f, K.think, K.think + 6, 1, 0)}>
          <mesh><planeGeometry args={[2.2, 1.3]} /><meshStandardMaterial color="#ff4fa3" /></mesh>
          <mesh position={[0, 0, 0.005]}><planeGeometry args={[2.0, 1.1]} /><meshStandardMaterial color="#ffffff" /></mesh>
        </group>
      )}
      {ALL.map((w, i) => {
        const k = sp(-14 + i * 3, 10, 170, 0.6);
        const s = seat(w);
        const ry = Math.atan2(-s.x, -s.z);
        const standing = isDuel(w) && standK > 0.5 && f < K.drink0;
        const hop = (w === 'maya' || w === 'sam') && f >= K.triple && f < K.send ? Math.abs(Math.sin(f / 5 + i)) * 0.3 : isDuel(w) && standK > 0 && standK < 1 ? Math.sin(standK * Math.PI) * 0.5 : 0;
        const gold = (w === 'maya' || w === 'sam') && won ? L(f, K.triple, K.triple + 8) : 0;
        const dim = w === 'leo' && won ? L(f, K.wins, K.wins + 10) * 0.8 : 0;
        return (
          <group key={w}>
            {/* simple stool */}
            <mesh position={[s.x, 0.25, s.z]} scale={Math.min(1, k)}><cylinderGeometry args={[0.55, 0.6, 0.5, 24]} /><meshStandardMaterial color="#1b2a6b" /></mesh>
            <Glowy who={w} pos={s.clone().add(V(0, standing ? 0 : -0.02, 0))} rotY={ry} pop={Math.min(1, k) * (standing ? 1.15 : 1)} hop={hop} eyes={eyesOf(w, i)} gaze={gazeOf(i)} seated={!standing} seed={w}
              dim={dim} gold={gold} glow={L(f, -4 + i * 2, 10 + i * 2, 0.45, 1)} shakeHead={w === 'leo' && f >= K.wins && f < K.wins + 30 ? L(f, K.wins, K.wins + 30) : 0} />
            {/* name pill */}
            <Bubble text={NAME[w]} bg={w === 'leo' ? colors.pink : w === 'maya' ? colors.cyan : '#ffffff'} fg={w === 'leo' ? '#fff' : '#170530'} pos={s.clone().add(V(0, (standing ? 3.3 : 2.9) + (f >= K.four && f < K.wins && isDuel(w) ? 0.9 : 0), 0))}
              s={sp(-10 + i * 3, 9) * (f < K.card || (isDuel(w) && f < K.card + 10) || (f >= K.drink0 && f < K.send) ? 1 : 0)} scale={1.15} px={88} />
          </group>
        );
      })}
      {/* duel rings */}
      {standK > 0.05 && f < K.drink0 && (['leo', 'maya'] as Who[]).map((w) => (
        <mesh key={w} rotation={[-Math.PI / 2, 0, 0]} position={[seat(w).x, 0.02, seat(w).z]}><ringGeometry args={[0.65, 0.85, 48]} /><meshBasicMaterial color={w === 'leo' ? colors.pink : colors.cyan} transparent opacity={standK} /></mesh>
      ))}
      {/* g1: phones + 🤫 (bets in secret) */}
      {f >= K.bets - 2 && f < K.points && BETTORS.concat(['leo', 'maya']).map((w, i) => <Phone key={w} pos={phoneAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.8} s={sp(K.bets - 2 + i, 9) * 1.3} />)}
      {f >= K.bets + 6 && f < K.points && ALL.map((w, i) => <Bubble key={w} text="🤫" bg="transparent" pos={seat(w).add(V(0.6, 2.7, 0))} s={sp(K.bets + 6 + i, 9)} scale={1.2} px={150} tail={false} w={256} />)}
      {/* g2: points or sips */}
      {f >= K.points - 2 && f < K.sips + 8 && ALL.map((w, i) => <Coin key={w} color={COL[w]} pos={seat(w).add(V(0, 3.1 + Math.sin(f / 8 + i) * 0.06, 0))} spin={f / 6 + i} s={sp(K.points - 2 + i, 9) * L(f, K.sips - 2, K.sips + 6, 1.1, 0)} />)}
      {f >= K.sips - 2 && BETTORS.map((w, i) => {
        const drinking = DOUBTERS.includes(w) && f >= K.drink && f < K.cta;
        const cyc = (f - K.drink - i * 3) / 16;
        const tilt = drinking && cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) * 1.0 : 0;
        return <Cup key={w} pos={cupAt(w).add(V(0, tilt * 0.3, 0))} tilt={-tilt} s={sp(K.sips - 2 + i, 9) * 1.1} />;
      })}
      {/* g5: "?" over everyone */}
      {f >= K.think && f < K.reveal && BETTORS.map((w, i) => <Bubble key={w} text="?" bg="#ffffff" fg="#170530" pos={seat(w).add(V(0, 2.9, 0))} s={sp(K.think + i * 3, 9)} scale={0.7} px={160} w={256} />)}
      {/* g8: the reveal — bet lines + counter */}
      {f >= K.four && f < K.drink0 && DOUBTERS.map((w, i) => (
        <Dashes key={w} a={phoneAt(w).add(V(0, 0.3, 0))} b={seat('leo').add(V(0, 2.5, 0))} k={L(f, K.four + i * 4, K.four + 12 + i * 4) * L(f, K.wins, K.wins + 8, 1, 0)} color="#FFC23D" n={14} arc={1.0} />
      ))}
      {f >= K.only && f < K.drink0 && <Dashes a={phoneAt('sam').add(V(0, 0.3, 0))} b={seat('maya').add(V(0, 2.5, 0))} k={L(f, K.only, K.only + 12)} color="#B58CFF" n={12} arc={1.0} r={0.06} pulse={1} />}
      {f >= K.four && f < K.wins && <Bubble text={`${leoCount}/5`} bg="#FFC23D" fg="#170530" pos={seat('leo').add(V(0, 3.4, 0))} s={sp(K.four, 8) * (1 + 0.12 * Math.max(0, 1 - ((f - K.four) % 4) / 4))} scale={1.0} px={140} />}
      {f >= K.only && f < K.wins && <Bubble text="1/5" bg="#ffffff" fg="#170530" pos={seat('maya').add(V(0, 3.4, 0))} s={sp(K.only, 8)} scale={1.0} px={140} />}
      {/* g9: Maya wins */}
      {won && f < K.send && <Halo pos={seat('maya').add(V(0, 2.2, 0))} color="#FFC23D" size={4.2 * sp(K.wins, 10)} o={0.75} />}
      {f >= K.triple && f < K.send && (['maya', 'sam'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={seat(w).add(V(0, 3.4, 0))} s={sp(K.triple + i * 5, 8)} scale={1.05} px={170} />)}
      <Confetti at={K.wins + 6} until={K.send} top={6} spread={5} center={seat('maya')} />
      {f >= K.drink && f < K.cta && (['maya', 'sam'] as Who[]).map((w, i) => <Bubble key={w} text="😂" bg="transparent" pos={seat(w).add(V(0.5, 3.2 + Math.sin(f / 5 + i) * 0.1, 0))} s={sp(K.drink + i * 3, 9)} scale={1.2} px={150} tail={false} w={256} />)}
    </>
  );
};

export const U7ThinkAboutIt: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (x: number) => (x >= K.cta ? 290 : x >= K.who && x < K.reveal ? 1440 : 1380);
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.09);
  return (
    <AbsoluteFill style={{ background: '#3E6BF2' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 48, position: [0, 13.0, 8.6], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.35} />
      {/* g4: the challenge (bank prompt word for word, real category) */}
      <Card from={K.card} to={K.think} tag="🌶️ SPICY" text="Let the room read your last 3 Google searches. Most embarrassing wins (refusing = loss)." bg="#ffffff" fg="#170530" edge="#ff4fa3" y={300} size={54} w={880} tilt={-2} outDir={1} />
      {/* g6: play along */}
      <Stamp from={K.think} to={K.who} text="🤔 THINK ABOUT IT…" bg="#ffffff" fg={colors.ink} y={420} size={72} rot={-3} glow="rgba(255,255,255,0.5)" edge="#9d93b5" />
      <Stamp from={K.who} to={K.reveal} text="LEO 🔴" bg={colors.pink} fg="#ffffff" y={380} x={300} size={84} rot={-5} edge="#7a0f45" />
      <Stamp from={K.who + 6} to={K.reveal} text="🔵 MAYA" bg={colors.cyan} fg={colors.ink} y={380} x={780} size={84} rot={5} edge="#0d5d6b" />
      <Stamp from={K.who + 10} to={K.reveal} text="?" bg="#ffffff" fg={colors.ink} y={560} size={90} rot={0} pad="0px 40px" />
      <Flash at={K.revealW} len={7} max={0.5} />
      <Stamp from={K.revealW} to={K.four + 4} text="THE REVEAL" y={420} size={96} rot={-4} />
      <Stamp from={K.underdog} to={K.triple + 6} text="🐶 UNDERDOG" y={420} size={100} rot={-6} />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.lose} to={K.send} text="or lose the points" bg="#ffffff" fg="#170530" y={1250} size={46} rot={-2} pad="10px 26px" glow="rgba(0,0,0,0.3)" edge="#000" />
      <Stamp from={K.send} to={K.cta} text="📲 SEND THIS TO YOUR GROUP" bg="#ffffff" fg={colors.ink} y={420} size={64} rot={-3} glow="rgba(255,255,255,0.5)" edge="#9d93b5" />
      <RealPhone screen="f2_the-upset" from={K.cta} to={END + 4} k={0.95} y={420} flip />
      <OneWord t={t} y={subY} until={END} size={76} gold={['bets', 'sips.', 'think', 'underdog.', 'triple', 'drink', 'reveal.', 'underdog,']} />
      <EndCard at={END} question="Who would you bet on in YOUR group? 👇" seed="u7-end" glow="#2a3f9a" audience="dual" qpx={62} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {ALL.map((_, i) => <Sx key={i} n="pop" at={2 + i * 3} v={0.28} />)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <Sx key={i} n="tick" at={K.bets - 2 + i} v={0.18} />)}
      <Sx n="coin" at={K.points} v={0.35} />
      <Fx n="thunk" at={K.sips} v={0.35} />
      <Sx n="whoosh" at={K.face - 2} v={0.4} />
      <Fx n="thunk" at={K.card + 4} v={0.5} />
      <Fx n="tick2" at={K.think} v={0.3} />
      <Fx n="beep_lo" at={K.who} v={0.35} /><Fx n="beep_hi" at={K.who + 6} v={0.35} />
      <Sx n="drumroll" at={K.reveal - 4} v={0.4} />
      <Sx n="reveal" at={K.revealW} v={0.45} />
      {[0, 1, 2, 3].map((i) => <Fx key={i} n="tick2" at={K.four + i * 4} v={0.35} />)}
      <Sx n="ding" at={K.only + 2} v={0.4} />
      <Fx n="boom" at={K.wins + 6} v={0.5} />
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Sx n="jackpot" at={K.triple} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drink + 4 + i * 16} v={0.45} />)}
      <Fx n="swoosh2" at={K.send} v={0.4} />
      <Fx n="swoosh2" at={K.cta - 2} v={0.45} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U7.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
