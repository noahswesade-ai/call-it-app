// U11 · "This is where things explode" (26 Dec 2026).
// Format copy of the 1.9M-view Friendly Fire rules explainer (RANKED_BACKLOG #11, tt_playfriendlyfire_7675123673744805143):
// cream background, a circle of friends in armchairs seen from above, a calm rule-by-rule voice ("All players sit in a
// circle… The game begins as follows…"), single-word captions in the centre, two colour-coded example boxes, the
// "if he loses… next round / if he wins… this is where things explode" fork. Ours: the danger is competitive (4 of 5 bet
// against you), not humiliation.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors } from '../../brand/theme';
import TL_U11 from '../uU11_timeline.json';
import { Armchair, BetBar, Bubble, CamRig, Card, COL, Confetti, Crack, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { '4': 'Four', '5': 'five', 'off,': 'off:', 'example,': 'example:', 'jokes,': 'jokes.', 'but': 'But', 'round,': 'round?', 'double': 'Double.', 'that': "That's", 'win,': 'win.' };
const raw = TL_U11 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U11_ID = 'U11-CircleExplodes';
export const U11_TOTAL = t.total;
const v = t.vo;

const R = 3.4;
const ALL: Who[] = ['kai', 'maya', 'sam', 'ava', 'leo', 'priya', 'jordan'];
const ANG: Partial<Record<Who, number>> = Object.fromEntries(ALL.map((w, i) => [w, (i * 360) / 7 + 180])) as Partial<Record<Who, number>>;
const BETTORS: Who[] = ['maya', 'sam', 'ava', 'priya', 'jordan'];
const DOUBTERS: Who[] = ['maya', 'ava', 'priya', 'jordan'];
const seat = (w: Who, r = R) => { const a = ((ANG[w] ?? 0) * Math.PI) / 180; return V(Math.sin(a) * r * 0.82, 0, Math.cos(a) * r); };
const DUEL = { kai: V(-0.9, 0, 0), leo: V(0.9, 0, 0) };
const CHAIRS = ['#F28B82', '#7FB3F5', '#F28B82', '#7FB3F5', '#F28B82', '#7FB3F5', '#F28B82'];

const K = {
  circle: wAt(t, 'm1', 'circle'), bet0: wAt(t, 'm1', 'bet'),
  follows: v.m2, picked: v.m3, face: wAt(t, 'm3', 'face'),
  silly: wAt(t, 'm4', 'silly'), spicy: wAt(t, 'm4', 'spicy.'),
  ex1: v.m5, ex2: v.m6, secret: v.m7, points: wAt(t, 'm7', 'points'), sips: wAt(t, 'm7', 'sips.'),
  reveal: v.m8, four: v.m9, against: wAt(t, 'm9', 'against'), underdog: wAt(t, 'm10', 'underdog.'),
  loses: v.m11, next: wAt(t, 'm11', 'next'), wins: v.m12, explode: wAt(t, 'm12', 'explode.'),
  triple: wAt(t, 'm13', 'triple'), drinks: wAt(t, 'm13', 'drinks.'), doubted: wAt(t, 'm13', 'Everyone'),
  final: v.m14, six: wAt(t, 'm14', 'six.'), cta: v.m15,
};
const END = K.cta - 2;
const BG = '#F6EEDD';
const won = (f: number) => f >= K.wins;

const TOP = V(0, 12.8, 8.0), T0 = V(0, 0.4, 0.3);
const camKeys = (): Key[] => [
  [0, V(0, 14.2, 8.8), T0, 44],
  [K.follows, TOP, T0, 44],
  [K.picked + 6, TOP, T0, 44],
  [K.face + 14, V(0, 6.0, 8.6), V(0, 1.6, 0), 42],
  [K.ex1 - 4, V(0, 6.0, 8.6), V(0, 1.6, 0), 42],
  [K.ex1 + 6, TOP, T0, 44],
  [K.four + 2, TOP, T0, 44],
  [K.underdog, V(-1.2, 5.2, 4.8), V(-0.9, 1.6, 0), 44], // on Kai
  [K.loses - 2, V(-1.2, 5.2, 4.8), V(-0.9, 1.6, 0), 44],
  [K.loses + 6, TOP, T0, 44],
  [K.explode - 4, TOP, T0, 44],
  [K.explode + 4, V(-0.8, 8.0, 6.0), V(-0.5, 1.4, 0), 46],
  [K.final, V(-0.8, 8.0, 6.0), V(-0.5, 1.4, 0), 46],
  [K.final + 10, TOP, T0, 44],
  [t.total, TOP, T0, 44],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const duelK = L(f, K.face - 4, K.face + 14, 0, 1, Easing.out(Easing.back(1.4)));
  const isDuel = (w: Who) => w === 'kai' || w === 'leo';
  // m11: "if he loses" is a what-if: Kai slumps, then it rewinds for m12
  const whatIf = f >= K.loses && f < K.wins;
  const eyesOf = (w: Who): Eyes => {
    if (whatIf) return w === 'kai' ? 'closed' : w === 'leo' ? 'happy' : 'open';
    if (won(f)) {
      if (w === 'kai' || w === 'sam') return 'happy';
      if (w === 'leo') return 'closed';
      if (DOUBTERS.includes(w)) return f >= K.explode ? 'wide' : 'open';
    }
    if (f >= K.secret && f < K.reveal && !isDuel(w)) return 'narrow';
    if (f >= K.four && f < K.loses && w === 'kai') return 'wide';
    return 'open';
  };
  const handAt = (w: Who) => seat(w, R * 0.76).add(V(0, 1.4, 0));
  const cupAt = (w: Who) => seat(w, R * 0.8).add(V(0, 1.3, 0));
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.4} shake={(x) => (x >= K.explode && x < K.explode + 10 ? 0.35 : x >= K.six && x < K.six + 8 ? 0.2 : 0)} />
      <color attach="background" args={[BG]} />
      <ambientLight intensity={0.85} />
      <hemisphereLight args={['#ffffff', '#e6d6b8', 0.6]} />
      <directionalLight position={[3, 12, 5]} intensity={1.1} color="#fff6ea" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[60, 64]} /><meshStandardMaterial color={BG} roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><circleGeometry args={[2.3, 64]} /><meshStandardMaterial color="#4A3F66" roughness={1} /></mesh>
      {ALL.map((w, i) => {
        const s = seat(w);
        const ry = Math.atan2(-s.x, -s.z);
        const k = sp(-14 + i * 2.4, 10, 160, 0.7);
        const toDuel = isDuel(w) ? duelK : 0;
        const p = s.clone().lerp(DUEL[w as 'kai' | 'leo'] ?? s, toDuel);
        const standing = toDuel > 0.5;
        const hop = isDuel(w) && duelK > 0 && duelK < 1 ? Math.sin(duelK * Math.PI) * 0.8 : 0;
        const winHop = (w === 'kai' || w === 'sam') && f >= K.explode && f < K.cta ? Math.abs(Math.sin(f / 5 + i)) * 0.35 : 0;
        const gold = (w === 'kai' || w === 'sam') && f >= K.triple ? L(f, K.triple, K.triple + 8) : 0;
        const dim = (w === 'kai' && whatIf ? 0.7 : 0) + (w === 'leo' && won(f) ? L(f, K.explode, K.explode + 10) * 0.7 : 0);
        const face = isDuel(w) && standing ? Math.atan2((w === 'kai' ? 1 : -1), 0.6) : ry;
        return (
          <group key={w}>
            <Armchair pos={s} rotY={ry} color={CHAIRS[i]} s={Math.min(1, k)} />
            <Glowy who={w} pos={p.clone().add(V(0, standing ? 0 : 0.08, 0))} rotY={face} pop={Math.min(1, k) * (standing ? 1.2 : 1)} hop={hop + winHop}
              eyes={eyesOf(w)} gaze={[Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seated={!standing} seed={w} dim={dim} gold={gold}
              shakeHead={w === 'leo' && f >= K.explode && f < K.explode + 30 ? L(f, K.explode, K.explode + 30) : 0} />
          </group>
        );
      })}
      {duelK > 0.05 && (['kai', 'leo'] as Who[]).map((w) => (
        <mesh key={w} rotation={[-Math.PI / 2, 0, 0]} position={[DUEL[w as 'kai' | 'leo'].x, 0.02, 0]}><ringGeometry args={[0.55, 0.75, 48]} /><meshBasicMaterial color={w === 'kai' ? colors.cyan : colors.pink} transparent opacity={duelK} /></mesh>
      ))}
      <Bubble text="KAI" bg={colors.cyan} fg="#170530" pos={DUEL.kai.clone().add(V(0, 0.15, 0.95))} s={sp(K.face + 8, 9)} scale={0.8} />
      <Bubble text="LEO" bg={colors.pink} fg="#ffffff" pos={DUEL.leo.clone().add(V(0, 0.15, 0.95))} s={sp(K.face + 12, 9)} scale={0.8} />
      {/* m1: phones, "to bet on each other" */}
      {f >= K.bet0 - 4 && f < K.follows + 10 && ALL.map((w, i) => <Phone key={w} pos={handAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.9} s={sp(K.bet0 - 4 + i, 9) * 1.3} screen="#FFC23D" />)}
      {f >= K.bet0 && f < K.follows + 10 && ALL.map((w, i) => {
        const o = ALL[(i + 3) % ALL.length];
        return <Dashes key={w} a={handAt(w).add(V(0, 0.3, 0))} b={seat(o).add(V(0, 2.2, 0))} k={L(f, K.bet0 + i * 2, K.bet0 + 14 + i * 2) * L(f, K.follows, K.follows + 10, 1, 0)} color={COL[w]} n={12} arc={0.8} />;
      })}
      {/* m7: secret bets */}
      {f >= K.secret && f < K.wins && BETTORS.map((w, i) => <Phone key={w} pos={handAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.8} s={sp(K.secret + i, 9) * 1.3} />)}
      {f >= K.secret + 8 && f < K.reveal && BETTORS.map((w, i) => <Bubble key={w} text="🤫" bg="transparent" pos={seat(w).add(V(0.6, 2.7, 0))} s={sp(K.secret + 8 + i, 9)} scale={1.2} px={150} tail={false} w={256} />)}
      {f >= K.sips - 2 && f < K.cta && BETTORS.map((w, i) => {
        const drinking = DOUBTERS.includes(w) && f >= K.drinks && f < K.final;
        const cyc = (f - K.drinks - i * 3) / 16;
        const tilt = drinking && cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) : 0;
        return <Cup key={w} pos={cupAt(w).add(V(0, tilt * 0.3, 0))} tilt={-tilt} s={sp(K.sips - 2 + i, 9) * 1.1} />;
      })}
      {/* m8–m9: reveal — 4 to Leo, 1 to Kai */}
      {f >= K.four && f < K.cta && DOUBTERS.map((w, i) => (
        <Dashes key={w} a={handAt(w).add(V(0, 0.3, 0))} b={DUEL.leo.clone().add(V(0, 2.4, 0))} k={L(f, K.four + i * 3, K.four + 14 + i * 3) * L(f, K.explode, K.explode + 8, 1, 0)} color="#FF4F8B" n={14} arc={0.9} />
      ))}
      {f >= K.against && f < K.final && <Dashes a={handAt('sam').add(V(0, 0.3, 0))} b={DUEL.kai.clone().add(V(0, 2.4, 0))} k={L(f, K.against, K.against + 14)} color="#B58CFF" n={14} arc={0.9} r={0.06} pulse={1} />}
      {f >= K.underdog && f < K.loses && <Bubble text="😰" bg="transparent" pos={DUEL.kai.clone().add(V(-0.5, 3.0, 0))} s={sp(K.underdog, 8)} scale={1.0} px={150} tail={false} w={256} />}
      {/* m12–m13: he wins */}
      {f >= K.explode && f < K.final && <Halo pos={DUEL.kai.clone().add(V(0, 2.3, -0.4))} color="#FFC23D" size={4.6 * sp(K.explode, 10)} o={0.8} />}
      <Confetti at={K.explode} until={K.final + 40} top={7} spread={6} center={V(0, 0, 0)} n={90} />
      {f >= K.triple && f < K.final && (['kai', 'sam'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'kai' ? DUEL.kai.clone() : seat('sam')).add(V(0, 3.3, 0))} s={sp(K.triple + i * 4, 8)} scale={1.05} px={170} />)}
      {f >= K.drinks && f < K.final && DOUBTERS.map((w, i) => <Bubble key={w} text="DRINK" bg="#ffffff" fg="#170530" pos={seat(w).add(V(0, 3.1, 0))} s={sp(K.drinks + i * 2, 9)} scale={0.8} px={110} />)}
      {f >= K.six && f < K.cta && (['kai', 'sam'] as Who[]).map((w, i) => <Bubble key={w} text="×6" bg="#FFC23D" fg="#170530" pos={(w === 'kai' ? DUEL.kai.clone() : seat('sam')).add(V(0, 3.3, 0))} s={sp(K.six + i * 4, 8)} scale={1.1} px={170} />)}
    </>
  );
};

export const U11CircleExplodes: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  // the original's captions sit in the middle of the circle; move them down when a card or a close-up needs the middle
  const subY = (x: number) => (x < K.face + 6 ? 1000 : 1460);
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.09);
  return (
    <AbsoluteFill style={{ background: BG }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 44, position: [0, 14.2, 8.8], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.18} />
      <Stamp from={K.silly} to={K.ex1} text="silly 😂" bg="#7BD88F" fg={colors.ink} y={380} x={330} size={70} rot={-5} edge="#2d7a3e" />
      <Stamp from={K.spicy} to={K.ex1} text="or spicy 🌶️" bg="#FF5A5A" fg="#ffffff" y={520} x={720} size={70} rot={4} edge="#8a1f1f" />
      {/* the original's two colour-coded example boxes */}
      <Card from={K.ex1} to={K.secret} tag="🍻 PARTY" text="Keep a straight face while the room tells terrible jokes — first to laugh loses." bg="linear-gradient(160deg,#8fe39f,#4cbf6a)" fg="#0f3a1a" edge="#2d7a3e" y={270} size={50} w={860} tilt={-2} outDir={-1} />
      <Card from={K.ex2} to={K.secret} tag="🌶️ SPICY" text="Truth-off: “What’s your biggest red flag?” Most honest answer wins. Refusing = loss." bg="linear-gradient(160deg,#ff7a7a,#e03c3c)" edge="#8a1f1f" y={1180} size={50} w={860} tilt={2} outDir={1} />
      <Stamp from={K.secret + 4} to={K.reveal} text="🤫 SECRET BETS" bg={colors.ink} fg="#ffffff" y={380} size={76} rot={-3} edge="#000" />
      <Stamp from={K.points} to={K.reveal} text="POINTS… or SIPS 🥤" bg="#FFC23D" fg={colors.ink} y={520} size={60} rot={2} edge="#000" />
      <BetBar from={K.four} to={K.loses} y={300} a={['LEO', 80]} b={['KAI', 20]} tag="≤ 33%" tagAt={K.underdog - 6} />
      <Stamp from={K.underdog} to={K.loses} text="🐶 UNDERDOG" y={520} size={96} rot={-6} edge="#000" />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.loses} to={K.wins} text="IF HE LOSES… NEXT ROUND ↻" bg="#ffffff" fg={colors.ink} y={380} size={56} rot={-2} edge="#9d93b5" />
      <Stamp from={K.wins + 4} to={K.explode} text="BUT IF HE WINS…" bg={colors.ink} fg="#FFC23D" y={380} size={76} rot={-3} edge="#000" />
      <Stamp from={K.explode} to={K.triple} text="💥 BOOM" bg="#FF5A5A" fg="#ffffff" y={420} size={130} rot={-6} edge="#8a1f1f" />
      <Flash at={K.explode} len={10} max={0.8} color="#ffffff" />
      <Crack at={K.explode} len={12} />
      <Stamp from={K.triple} to={K.final} text="×3 FOR KAI + HIS 1 BACKER" bg="#FFC23D" fg={colors.ink} y={340} size={58} rot={-3} edge="#000" />
      <Stamp from={K.final} to={K.cta} text="FINAL ROUND ×2" bg={colors.ink} fg="#ffffff" y={380} size={76} rot={-3} edge="#000" />
      <Stamp from={K.six} to={K.cta} text="×6!" bg={colors.ink} fg="#FFC23D" y={560} size={180} rot={-6} pad="6px 50px" edge="#000" />
      <OneWord t={t} y={subY} until={END} size={84} gold={['bet', 'spicy.', 'sips.', 'underdog.', 'explode.', 'triple', 'drinks.', 'six.']} />
      <EndCard at={END} question="Would your group bet against YOU? 👀" seed="u11-end" glow="#7a5a2a" audience="dual" qpx={64} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {ALL.map((_, i) => <Sx key={i} n="pop" at={2 + i * 2.4} v={0.22} />)}
      {ALL.map((_, i) => <Sx key={i} n="tick" at={K.bet0 + i * 2} v={0.16} />)}
      <Sx n="whoosh" at={K.face - 4} v={0.4} />
      <Fx n="boing" at={K.silly} v={0.35} />
      <Fx n="thunk" at={K.spicy} v={0.4} />
      <Fx n="thunk" at={K.ex1} v={0.5} />
      <Fx n="thunk" at={K.ex2} v={0.5} />
      {[0, 1, 2, 3, 4].map((i) => <Sx key={i} n="tick" at={K.secret + i} v={0.18} />)}
      <Sx n="coin" at={K.points} v={0.35} />
      <Fx n="swoosh2" at={K.reveal} v={0.4} />
      {[0, 1, 2, 3].map((i) => <Fx key={i} n="tick2" at={K.four + i * 3} v={0.3} />)}
      <Sx n="ding" at={K.against + 4} v={0.4} />
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Fx n="swoosh2" at={K.loses} v={0.35} />
      <Sx n="riser" at={K.wins} v={0.45} />
      <Fx n="boom" at={K.explode} v={0.7} />
      <Sx n="jackpot" at={K.triple} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 16} v={0.45} />)}
      <Sx n="riser" at={K.final} v={0.35} />
      <Fx n="boom" at={K.six} v={0.55} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U11.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
