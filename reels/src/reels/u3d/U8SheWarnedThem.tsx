// U8 · "She warned them" (25 Dec 2026).
// Format copy of the 393K-view / 203×-share absurd-cold-open explainer (RANKED_BACKLOG #6, ig_oneofusapp_DbwJy8ksuTa):
// absurd phone gag → "Then the game begins" → calm deadpan rules, each beat on its own solid colour block
// (blue → black → yellow → teal → black → yellow → pink → blue) → a doubt/betrayal punchline ("She warned them.") →
// app name + both stores. Our gag is true to the game: they stack their phones… then grab them back to bet.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors } from '../../brand/theme';
import TL_U8 from '../uU8_timeline.json';
import { BetBar, Bubble, CamRig, Card, COL, Coin, Confetti, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, Phone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { '5': 'Five', '1': 'One', 'stacked': 'stack', 'that': "That's", 'round,': 'round?', 'double': 'Double.', 'less,': 'less?', 'Tonight,': 'Tonight:' };
const raw = TL_U8 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U8_ID = 'U8-SheWarnedThem';
export const U8_TOTAL = t.total;
const v = t.vo;

const R = 3.0;
const ANG: Record<Who, number> = { zoe: 32, maya: 74, priya: 116, sam: 158, kai: -158, jordan: -116, leo: -74, ava: -32 };
const ALL: Who[] = ['kai', 'zoe', 'maya', 'priya', 'sam', 'jordan', 'leo', 'ava'];
const DOUBTERS: Who[] = ['jordan', 'ava', 'priya', 'kai', 'zoe'];
const seat = (w: Who, r = R) => { const a = (ANG[w] * Math.PI) / 180; return V(Math.sin(a) * r * 0.85, 0, Math.cos(a) * r); };
const DUEL = { leo: V(-1.0, 0, -0.1), maya: V(1.0, 0, -0.1) };

const K = {
  stack: wAt(t, 'h1', 'phones'), table: wAt(t, 'h1', 'table'),
  begins: wAt(t, 'h2', 'begins'), grab: wAt(t, 'h2', 'grab'),
  rules: v.h3, bets: wAt(t, 'h3', 'bets'), sips0: v.h4, points: wAt(t, 'h4', 'points'), sips: wAt(t, 'h4', 'sips'),
  two: v.h5, face: wAt(t, 'h5', 'face'), tonight: wAt(t, 'h5', 'tonight'),
  secret: v.h6, five: v.h7, one: wAt(t, 'h7', 'one'),
  third: v.h8, underdog: wAt(t, 'h8', 'underdog'),
  ifW: v.h9, triple: wAt(t, 'h9', 'triple'), doubted: wAt(t, 'h9', 'everyone'), drinks: wAt(t, 'h9', 'drinks'),
  final: v.h10, double: wAt(t, 'h10', 'double'), six: wAt(t, 'h10', 'six'),
  r3: v.h11, twice: wAt(t, 'h11', 'twice'), drinking: wAt(t, 'h11', 'drinking'),
  warned: v.h12, cta: v.h13, find: wAt(t, 'h13', 'find'),
};
const END = Math.min(K.find - 4, t.total - 60);

// solid colour blocks (the original's look), hard cuts on the beats
const BLOCKS: [number, string, string][] = [
  [0, '#3665E0', '#2D4FA9'], [K.rules, '#0C0C0F', '#1c1c22'], [K.two, '#FCDD1C', '#e0c010'], [K.secret, '#25C197', '#1c9a78'],
  [K.ifW, '#0C0C0F', '#1c1c22'], [K.final, '#FCDD1C', '#e0c010'], [K.r3, '#FE54A5', '#d93c88'], [K.warned, '#3665E0', '#2D4FA9'],
];
const blockAt = (f: number) => { let b = BLOCKS[0]; for (const x of BLOCKS) if (f >= x[0]) b = x; return b; };
const TOPV = V(0, 11.4, 9.6), TL0 = V(0, 0.6, 0.2);

const camKeys = (): Key[] => [
  [0, V(0, 9.8, 8.8), TL0, 50],
  [K.begins, V(0, 9.2, 8.2), TL0, 50],
  [K.begins + 3, TOPV, TL0, 50],
  [K.two, TOPV, TL0, 50],
  [K.face + 20, V(0, 7.0, 6.2), V(0, 1.6, -0.1), 46],
  [K.secret - 2, V(0, 7.0, 6.2), V(0, 1.6, -0.1), 46],
  [K.secret + 2, TOPV, TL0, 50],
  [K.ifW + 4, TOPV, TL0, 50],
  [K.ifW + 10, V(-0.6, 4.6, 2.2), V(1.0, 2.0, -0.1), 50],
  [K.doubted - 4, V(-0.8, 5.0, 2.6), V(1.0, 1.9, -0.2), 52],
  [K.doubted + 6, TOPV, TL0, 50],
  [K.warned, TOPV, TL0, 50],
  [K.warned + 4, V(-0.4, 4.4, 2.0), V(1.0, 2.1, -0.1), 46], // deadpan close-up
  [t.total, V(-0.5, 4.5, 2.2), V(1.0, 2.1, -0.1), 46],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const [, bg, floor] = blockAt(f);
  const duelK = L(f, K.face - 4, K.face + 14, 0, 1, Easing.out(Easing.back(1.4)));
  const isDuel = (w: Who) => w === 'leo' || w === 'maya';
  const pos = (w: Who) => (isDuel(w) ? seat(w).clone().lerp(DUEL[w as 'leo' | 'maya'], Math.min(1, duelK)) : seat(w));
  const won = f >= K.ifW;
  const eyesOf = (w: Who): Eyes => {
    if (f < K.begins) return 'narrow'; // deadpan
    if (f >= K.grab && f < K.rules) return 'wide';
    if (f >= K.warned) return w === 'maya' ? 'happy' : 'closed';
    if (won) {
      if (w === 'maya' || w === 'sam') return 'happy';
      if (w === 'leo') return 'closed';
      if (DOUBTERS.includes(w)) return f >= K.doubted ? 'wide' : 'open';
    }
    if (f >= K.secret && f < K.ifW && !isDuel(w)) return 'narrow';
    return 'open';
  };
  const lookOf = (w: Who) => (w === 'leo' ? V(1, 0, 2.2) : V(-1, 0, 2.2));
  const handAt = (w: Who) => seat(w, R * 0.74).add(V(0, 1.5, 0));
  const cupAt = (w: Who) => seat(w, R * 0.8).add(V(0, 1.42, 0));
  const bettors = ALL.filter((w) => !isDuel(w));
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.5} shake={(x) => (x >= K.grab && x < K.grab + 6 ? 0.15 : x >= K.six && x < K.six + 8 ? 0.2 : 0)} />
      <color attach="background" args={[bg]} />
      <ambientLight intensity={0.75} color="#ffffff" />
      <hemisphereLight args={['#ffffff', '#333344', 0.55]} />
      <directionalLight position={[3, 12, 6]} intensity={1.3} color="#fff4e6" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><circleGeometry args={[60, 64]} /><meshBasicMaterial color={floor} /></mesh>
      {/* cream oval table */}
      <group scale={[1.2, 1, 0.9]}>
        <mesh position={[0, 1.0, 0]}><cylinderGeometry args={[1.5, 1.5, 0.14, 64]} /><meshStandardMaterial color="#F6EBD2" roughness={0.7} /></mesh>
      </group>
      <mesh position={[0, 0.48, 0]}><cylinderGeometry args={[0.22, 0.35, 0.96, 24]} /><meshStandardMaterial color="#d8c4a0" /></mesh>
      {/* h1–h2: the phone stack, then everyone grabs theirs back */}
      {f < K.rules + 10 && ALL.map((w, i) => {
        const toStack = L(f, K.stack - 10 + i * 2, K.stack + 2 + i * 2, 0, 1, Easing.inOut(Easing.cubic));
        const back = L(f, K.grab - 2 + i * 0.8, K.grab + 6 + i * 0.8, 0, 1, Easing.out(Easing.cubic));
        const stackP = V((i % 2 ? 0.04 : -0.04), 1.12 + i * 0.07, 0);
        const p = handAt(w).lerp(stackP, toStack * (1 - back));
        const arc = Math.sin(toStack * Math.PI) * 0.8 * (1 - back) + Math.sin(back * Math.PI) * 1.0;
        const flat = toStack * (1 - back);
        return <Phone key={w} pos={p.add(V(0, arc, 0))} rotY={(1 - flat) * Math.atan2(-seat(w).x, -seat(w).z)} rotX={-Math.PI / 2 * flat + (1 - flat) * -0.9} glow={back > 0.5 ? 0.9 : 0.3} s={sp(-8 + i, 9) * (1.3 + 0.4 * flat)} screen={back > 0.5 ? '#FFC23D' : '#4aa8ff'} />;
      })}
      {ALL.map((w, i) => {
        const k = sp(-16 + i * 2.6, 10, 160, 0.7);
        const s = seat(w);
        const ry = Math.atan2(-s.x, -s.z);
        const charP = isDuel(w) && duelK > 0 ? pos(w) : s;
        const hop = isDuel(w) && duelK > 0 && duelK < 1 ? Math.sin(Math.min(1, duelK) * Math.PI) * 0.8 : 0;
        const grabHop = f >= K.grab - 2 && f < K.grab + 10 ? Math.sin(((f - K.grab + 2) / 12) * Math.PI) * 0.35 : 0;
        const winHop = (w === 'maya' || w === 'sam') && ((f >= K.triple && f < K.final + 30) || (f >= K.r3 && f < K.warned)) ? Math.abs(Math.sin(f / 5 + i)) * 0.3 : 0;
        const standing = isDuel(w) && duelK > 0.5;
        const gold = (w === 'maya' || w === 'sam') && won && f < K.warned ? L(f, K.triple, K.triple + 8) : 0;
        const dim = w === 'leo' && won && f < K.warned ? L(f, K.ifW, K.ifW + 10) * 0.8 : 0;
        return (
          <group key={w}>
            <mesh position={[s.x, 0.25, s.z]} scale={Math.min(1, k)}><cylinderGeometry args={[0.55, 0.6, 0.5, 24]} /><meshStandardMaterial color="#222233" /></mesh>
            <Glowy who={w} pos={charP.clone().add(V(0, standing ? 0 : -0.02, 0))} rotY={standing ? Math.atan2(lookOf(w).x - charP.x, lookOf(w).z - charP.z) : ry}
              pop={Math.min(1, k) * (standing ? 1.2 : 1)} hop={hop + grabHop + winHop} eyes={eyesOf(w)} gaze={f >= K.warned && w === 'maya' ? [0.6, 0.2] : [Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seated={!standing} seed={w}
              dim={dim} gold={gold} glow={L(f, -4 + i * 2, 10 + i * 2, 0.45, 1)} shakeHead={w === 'leo' && f >= K.ifW && f < K.ifW + 30 ? L(f, K.ifW, K.ifW + 30) : 0} />
          </group>
        );
      })}
      {duelK > 0.05 && f < K.r3 && (['leo', 'maya'] as Who[]).map((w) => (
        <mesh key={w} rotation={[-Math.PI / 2, 0, 0]} position={[DUEL[w as 'leo' | 'maya'].x, 0.02, DUEL[w as 'leo' | 'maya'].z]}><ringGeometry args={[0.55, 0.75, 48]} /><meshBasicMaterial color={w === 'leo' ? colors.pink : colors.cyan} transparent opacity={Math.min(1, duelK)} /></mesh>
      ))}
      {/* h3: everyone bets — coins */}
      {f >= K.bets - 2 && f < K.sips + 8 && ALL.map((w, i) => <Coin key={w} color={COL[w]} pos={seat(w).add(V(0, 3.1 + Math.sin(f / 8 + i) * 0.06, 0))} spin={f / 6 + i} s={sp(K.bets - 2 + i * 1.5, 9) * L(f, K.sips - 2, K.sips + 6, 1.15, 0)} />)}
      {f >= K.sips - 2 && f < K.warned && bettors.map((w, i) => {
        const drinkingA = DOUBTERS.includes(w) && f >= K.drinks && f < K.final;
        const drinkingB = DOUBTERS.includes(w) && f >= K.drinking - 6 && f < K.warned;
        const st = drinkingA ? K.drinks : K.drinking - 6;
        const cyc = (f - st - i * 3) / 16;
        const tilt = (drinkingA || drinkingB) && cyc > 0 && cyc < 3 ? Math.sin((cyc % 1) * Math.PI) * 1.0 : 0;
        return <Cup key={w} pos={cupAt(w).add(V(0, tilt * 0.3, 0))} tilt={-tilt} s={sp(K.sips - 2 + i, 9) * 1.1} />;
      })}
      <Bubble text="LEO" bg={colors.pink} fg="#ffffff" pos={DUEL.leo.clone().add(V(0, 3.4, 0))} s={sp(K.face + 6, 9) * L(f, K.tonight + 4, K.tonight + 10, 1, 0) + (f >= K.five && f < K.ifW ? sp(K.five, 9) : 0)} scale={0.85} />
      <Bubble text="MAYA" bg={colors.cyan} fg="#170530" pos={DUEL.maya.clone().add(V(0, 3.4, 0))} s={sp(K.face + 10, 9) * L(f, K.tonight + 4, K.tonight + 10, 1, 0) + (f >= K.one && f < K.underdog ? sp(K.one, 9) : 0)} scale={0.85} />
      {/* h6: secret bets */}
      {f >= K.secret && f < K.ifW && bettors.map((w, i) => <Phone key={w} pos={handAt(w)} rotY={Math.atan2(-seat(w).x, -seat(w).z)} rotX={-0.9} glow={0.8} s={sp(K.secret + i, 9) * 1.3} />)}
      {f >= K.secret + 6 && f < K.five && bettors.map((w, i) => <Bubble key={w} text="🤫" bg="transparent" pos={seat(w).add(V(0.6, 2.8, 0))} s={sp(K.secret + 6 + i, 9)} scale={1.2} px={150} tail={false} w={256} />)}
      {f >= K.five && f < K.r3 && DOUBTERS.map((w, i) => (
        <Dashes key={w} a={handAt(w).add(V(0, 0.3, 0))} b={DUEL.leo.clone().add(V(0, 2.4, 0))} k={L(f, K.five + i * 3, K.five + 14 + i * 3) * L(f, K.ifW, K.ifW + 8, 1, 0)} color="#FFC23D" n={14} arc={0.9} />
      ))}
      {f >= K.one && f < K.final && <Dashes a={handAt('sam').add(V(0, 0.3, 0))} b={DUEL.maya.clone().add(V(0, 2.4, 0))} k={L(f, K.one, K.one + 14)} color="#B58CFF" n={14} arc={0.9} r={0.06} pulse={1} />}
      {/* h9: she wins */}
      {won && f < K.final && <Halo pos={DUEL.maya.clone().add(V(0, 2.3, -0.4))} color="#FFC23D" size={4.4 * sp(K.ifW, 10)} o={0.75} />}
      {f >= K.triple && f < K.final && (['maya', 'sam'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? DUEL.maya.clone() : seat('sam')).add(V(0, 3.5, 0))} s={sp(K.triple + i * 4, 8)} scale={1.05} px={170} />)}
      <Confetti at={K.triple} until={K.final} top={6} spread={6} center={V(0.8, 0, -0.6)} />
      {f >= K.drinks && f < K.final && DOUBTERS.map((w, i) => <Bubble key={w} text="DRINK" bg="#ffffff" fg="#170530" pos={seat(w).add(V(0, 3.3, 0))} s={sp(K.drinks + i * 2, 9)} scale={0.8} px={110} />)}
      {/* h10: final round ×6 */}
      {f >= K.six && f < K.r3 && (['maya', 'sam'] as Who[]).map((w, i) => <Bubble key={w} text="×6" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? DUEL.maya.clone() : seat('sam')).add(V(0, 3.5, 0))} s={sp(K.six + i * 4, 8)} scale={1.1} px={170} />)}
      {/* h11: round three — Maya 2 wins, the doubters drinking */}
      {f >= K.twice && f < K.warned && <Bubble text="🏆🏆" bg="#ffffff" fg="#170530" pos={DUEL.maya.clone().add(V(0, 3.5, 0))} s={sp(K.twice, 8)} scale={1.0} px={130} />}
      {f >= K.drinking - 6 && f < K.warned && DOUBTERS.map((w, i) => <Bubble key={w} text="🥤" bg="transparent" pos={seat(w).add(V(0.5, 3.0, 0))} s={sp(K.drinking - 6 + i * 2, 9)} scale={1.0} px={140} tail={false} w={256} />)}
      {f >= K.warned + 8 && <Bubble text="told you 😇" bg="#ffffff" fg="#170530" pos={DUEL.maya.clone().add(V(-0.2, 2.95, 0.2))} s={sp(K.warned + 8, 9)} scale={0.6} px={86} w={600} />}
    </>
  );
};

export const U8SheWarnedThem: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1360;
  // music cuts out for the punchline (comic beat), back for the end card
  const duck = (x: number) => (x >= K.warned - 4 && x < K.cta ? 0 : x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.05 : 0.09);
  return (
    <AbsoluteFill style={{ background: blockAt(f)[1] }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 50, position: [0, 9.8, 8.8], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.3} />
      <Stamp from={K.grab + 4} to={K.rules + 4} text="📱 TO BET ON EACH OTHER" bg="#ffffff" fg={colors.ink} y={420} size={64} rot={-3} glow="rgba(255,255,255,0.4)" edge="#000" />
      <Card from={K.tonight} to={K.secret} tag="🍻 PARTY" text="Never Have I Ever face-off: take turns making statements — first to have done 3 loses." bg="#ffffff" fg="#170530" edge="#0C0C0F" y={300} size={54} w={880} tilt={-3} outDir={-1} />
      <BetBar from={K.five + 4} to={K.ifW + 4} y={280} a={['LEO', 83]} b={['MAYA', 17]} tag="≤ 33%" tagAt={K.third + 4} />
      <Stamp from={K.underdog} to={K.ifW + 2} text="🐶 UNDERDOG" y={520} size={100} rot={-6} edge="#000" />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.final} to={K.six} text="FINAL ROUND ×2" bg="#0C0C0F" fg="#ffffff" y={420} size={78} rot={-3} glow="rgba(0,0,0,0.3)" edge="#000" />
      <Stamp from={K.six} to={K.r3} text="×6!" bg="#0C0C0F" fg="#FFC23D" y={460} size={220} rot={-6} pad="6px 50px" edge="#000" />
      <Flash at={K.six} len={8} max={0.5} color="#ffffff" />
      <Stamp from={K.r3} to={K.warned} text="ROUND 3" bg="#0C0C0F" fg="#ffffff" y={380} size={84} rot={-4} edge="#000" />
      <OneWord t={t} y={subY} until={END} size={78} gold={['bets', 'sips.', 'underdog.', 'triple.', 'drinks.', 'six.', 'twice,', 'drinking.', 'warned']} />
      <EndCard at={END} question="Who's the quiet one in your group? 👀" seed="u8-end" glow="#2D4FA9" audience="dual" qpx={64} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {ALL.map((_, i) => <Sx key={i} n="pop" at={2 + i * 2.6} v={0.22} />)}
      {ALL.map((_, i) => <Fx key={i} n="clatter" at={K.stack - 6 + i * 2} v={0.18} />)}
      <Fx n="thunk" at={K.begins} v={0.5} />
      <Sx n="whoosh" at={K.grab - 2} v={0.55} />
      <Fx n="boing" at={K.grab + 2} v={0.35} />
      <Sx n="coin" at={K.bets} v={0.4} />
      <Fx n="thunk" at={K.sips} v={0.35} />
      <Sx n="whoosh" at={K.face - 4} v={0.4} />
      <Fx n="thunk" at={K.tonight} v={0.5} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Sx key={i} n="tick" at={K.secret + i} v={0.18} />)}
      {[0, 1, 2, 3, 4].map((i) => <Fx key={i} n="tick2" at={K.five + i * 3} v={0.3} />)}
      <Sx n="ding" at={K.one + 4} v={0.4} />
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Fx n="boom" at={K.ifW} v={0.45} />
      <Sx n="jackpot" at={K.triple} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 16} v={0.45} />)}
      <Sx n="riser" at={K.final} v={0.4} />
      <Fx n="boom" at={K.six} v={0.6} />
      <Fx n="swoosh2" at={K.r3} v={0.4} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinking - 4 + i * 16} v={0.4} />)}
      <Fx n="rimshot" at={K.warned + 34} v={0.4} />
      <Fx n="swoosh2" at={K.cta - 2} v={0.45} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U8.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
