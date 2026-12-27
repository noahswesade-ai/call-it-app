// U14 · "Your sign to play bet on your friends" (27 Dec 2026).
// Format copy of the 2.2M-view "your sign to play X with your friends" TikTok (RANKED_BACKLOG #15, tt_moureceramuswl_7679340286983589150):
// one static 3-line caption the whole time, a host pointing a remote at the TV (the host screen = a second, diegetic hook),
// whip cuts between the TV wall, the sofa and phones in laps, hype bed with a drop on the reveal, short (≈25 s).
// Ours: the TV shows the real wheel screen, phones show the real betting + result screens; a real Party challenge.
import React, { useMemo } from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U14 from '../uU14_timeline.json';
import { Armchair, BetBar, Bubble, CamRig, Card, Confetti, Cup, Dashes, Flash, Glowy, Halo, L, OneWord, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { "You're": 'Your', signed: 'sign', 'phone,': 'phone.', 'points,': 'points…', 'First,': 'First', 'Underdog,': 'Underdog.' };
const raw = TL_U14 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U14_ID = 'U14-YourSign';
export const U14_TOTAL = t.total;
const v = t.vo;

const K = {
  sign: v.p1,
  spin: v.p2, wheel: wAt(t, 'p2', 'wheel.'),
  hold: v.p3, laugh: wAt(t, 'p3', 'laugh'),
  bets: v.p4, sips: wAt(t, 'p4', 'sips.'),
  back: v.p5, underdog: wAt(t, 'p5', 'underdog.'),
  crack: v.p5 + t.dur.p5 + 2, // the silent crack attempt (30-frame gap before p6)
  calm: v.p6,
  triple: v.p7, drinks: wAt(t, 'p7', 'drinks.'),
  cta: v.p8,
};
const END = K.cta - 2;
const WALL = '#DDD6EE', FLOOR = '#C9A57A';

const SOFA: Partial<Record<Who, number>> = { kai: -1.8, leo: -0.6, maya: 0.6, ava: 1.8 };
const STAND: Partial<Record<Who, THREE_V>> = {};
type THREE_V = ReturnType<typeof V>;
let NOW = 0; // current frame, set by Scene (the host stands by the TV in set-up A)
const posOf = (w: Who): THREE_V => {
  if (SOFA[w] !== undefined) return V(SOFA[w]!, 0, 0.1);
  if (w === 'sam' && NOW < K.hold) return V(-1.85, 0, 4.6);
  return ({ sam: V(2.15, 0, 2.6), priya: V(-2.15, 0, 2.6), zoe: V(-1.2, 0, -1.0) } as Record<string, THREE_V>)[w];
};
const ALL: Who[] = ['kai', 'leo', 'maya', 'ava', 'sam', 'priya', 'zoe'];
const DOUBTERS: Who[] = ['sam', 'priya', 'kai', 'ava'];
void STAND;

// two set-ups with hard cuts: A = from behind the sofa toward the TV wall; B = from the TV toward the sofa
const A = { p: V(-0.3, 5.6, -3.2), t: V(-0.6, 2.6, 6) };
const B = { p: V(0, 2.7, 9.4), t: V(0, 1.45, 0.6) };
const B2 = { p: V(0.2, 2.2, 6.4), t: V(0.1, 1.6, 0.2) }; // closer on the duel
const cut = (keys: Key[], at: number, to: { p: THREE_V; t: THREE_V }, fov = 50) => { keys.push([at - 1, keys[keys.length - 1][1], keys[keys.length - 1][2], keys[keys.length - 1][3]]); keys.push([at, to.p, to.t, fov]); };
const camKeys = (): Key[] => {
  const k: Key[] = [[0, A.p, A.t, 50]];
  cut(k, K.hold, B);
  cut(k, K.back, B2, 48);
  cut(k, K.crack, B);
  cut(k, K.triple, B);
  k.push([t.total, B.p.clone().add(V(0, 0.2, 0.6)), B.t, 50]);
  return k;
};
const inA = (f: number) => f < K.hold;
const phonePov = (f: number) => f >= K.bets && f < K.back;

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  NOW = f;
  const sp = useSp();
  const won = f >= K.triple;
  const leoCracks = K.crack + 14;
  const eyesOf = (w: Who): Eyes => {
    if (won) return w === 'maya' || w === 'zoe' ? 'happy' : DOUBTERS.includes(w) ? 'wide' : 'closed';
    if (f >= K.crack && f < K.triple) {
      if (w === 'maya') return 'narrow';
      if (w === 'leo') return f >= leoCracks ? 'closed' : 'narrow';
      return 'wide';
    }
    if (f >= K.hold && f < K.bets && (w === 'leo' || w === 'maya')) return 'narrow';
    return f < K.spin ? 'happy' : 'open';
  };
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.9} shake={(x) => (x >= K.triple && x < K.triple + 10 ? 0.2 : 0.035)} />
      <color attach="background" args={[WALL]} />
      <ambientLight intensity={0.95} color="#fff6ee" />
      <hemisphereLight args={['#ffffff', '#b89a7a', 0.55]} />
      <directionalLight position={[3, 9, 6]} intensity={1.1} color="#fff3e0" />
      <pointLight position={[-3.5, 3, 1]} intensity={9} distance={8} color="#ffb36b" />
      {/* room: floor, TV wall (front), back wall, rug, LED floor lamp, shelf */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[30, 30]} /><meshStandardMaterial color={FLOOR} roughness={0.8} /></mesh>
      <mesh position={[0, 4, 6.2]} rotation={[0, Math.PI, 0]}><planeGeometry args={[30, 8]} /><meshStandardMaterial color={WALL} roughness={1} /></mesh>
      <mesh position={[0, 4, -3.4]}><planeGeometry args={[30, 8]} /><meshStandardMaterial color="#cfc6e6" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 1.8]}><circleGeometry args={[2.6, 48]} /><meshStandardMaterial color="#8d86a6" roughness={1} /></mesh>
      <mesh position={[0, 0.45, 5.7]}><boxGeometry args={[3.6, 0.9, 0.7]} /><meshStandardMaterial color="#f6f3ff" /></mesh>
      <mesh position={[-3.1, 1.4, -2.9]}><boxGeometry args={[0.12, 2.8, 0.12]} /><meshStandardMaterial color="#fff" emissive="#ffcf8a" emissiveIntensity={1.4} /></mesh>
      <mesh position={[3.2, 1.6, -3.1]}><boxGeometry args={[1.4, 3.2, 0.5]} /><meshStandardMaterial color="#b9a17f" /></mesh>
      <Armchair pos={V(0, 0, 0.1)} rotY={0} color="#9b97a8" wide={3.4} />
      {ALL.map((w, i) => {
        const pop = sp(-14 + i * 2, 10, 160, 0.7);
        const p = posOf(w);
        const seated = SOFA[w] !== undefined;
        // host faces the TV in set-up A, the sofa otherwise
        const ry = w === 'sam' && inA(f) ? Math.PI + 0.35 : seated ? 0 : Math.atan2(-p.x, -p.z + 0.6);
        const tease = f >= K.crack && f < K.triple && DOUBTERS.includes(w) ? Math.abs(Math.sin(f / 3.5 + i)) * 0.35 : 0;
        const cheer = won ? Math.abs(Math.sin(f / 5 + i)) * (w === 'maya' || w === 'zoe' ? 0.45 : 0.15) : 0;
        const hype = f < K.spin + 10 ? Math.abs(Math.sin(f / 5 + i)) * 0.12 : 0;
        const gold = won && (w === 'maya' || w === 'zoe') ? L(f, K.triple, K.triple + 8) : 0;
        const dim = w === 'leo' && f >= leoCracks ? 0.7 : 0;
        return (
          <Glowy key={w} who={w} pos={p.clone()} rotY={ry} pop={Math.min(1, pop)} hop={tease + cheer + hype} eyes={eyesOf(w)} seated={seated}
            gaze={w === 'maya' && f >= K.crack && f < K.triple ? [0, 0] : [Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seed={w} gold={gold} dim={dim}
            lean={w === 'leo' && f >= leoCracks && f < leoCracks + 20 ? 0.3 : 0} shakeHead={w === 'leo' && f >= leoCracks && f < leoCracks + 24 ? L(f, leoCracks, leoCracks + 24) : 0} />
        );
      })}
      {/* the host's remote, arm up toward the TV */}
      {f < K.hold && <mesh position={[-1.85 + 0.55, 1.45 + Math.abs(Math.sin(f / 6)) * 0.08, 4.6 - 0.35]} rotation={[0.5, 0, -0.3]}><boxGeometry args={[0.09, 0.42, 0.06]} /><meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.25} /></mesh>}
      {/* cups: mouthfuls held */}
      {f >= K.hold && f < K.triple + 30 && (['leo', 'maya'] as Who[]).map((w) => <Cup key={w} pos={posOf(w).add(V(w === 'leo' ? -0.45 : 0.45, 1.55, 0.45))} tilt={f < K.laugh ? -0.9 : 0} s={sp(K.hold + 4, 9) * 1.1} />)}
      {f >= K.laugh && f < K.triple && (['leo', 'maya'] as Who[]).map((w) => <Bubble key={w} text={w === 'leo' && f >= leoCracks ? 'PFFT 💦' : '🤐'} bg={w === 'leo' && f >= leoCracks ? '#ffffff' : 'transparent'} fg="#170530" pos={posOf(w).add(V(0, 3.05, 0.2))} s={sp(K.laugh, 9)} scale={w === 'leo' && f >= leoCracks ? 0.7 : 0.9} px={120} tail={false} w={360} />)}
      {/* the room tries to crack them */}
      {f >= K.crack && f < K.triple && DOUBTERS.map((w, i) => <Bubble key={w} text={['🤪', '😜', '🐔', '👅'][i]} bg="transparent" pos={posOf(w).add(V(0, 3.2, 0.2))} s={sp(K.crack + i * 3, 9)} scale={1.0} px={140} tail={false} w={256} />)}
      {f >= K.back && f < K.triple && DOUBTERS.map((w, i) => (
        <Dashes key={w} a={posOf(w).add(V(0, 2.6, 0))} b={posOf('leo').add(V(0, 2.9, 0))} k={L(f, K.back + i * 3, K.back + 14 + i * 3) * L(f, K.crack - 4, K.crack + 4, 1, 0)} color="#FFC23D" n={12} arc={0.7} />
      ))}
      {f >= K.back + 8 && f < K.crack && <Dashes a={posOf('zoe').add(V(0, 2.6, 0))} b={posOf('maya').add(V(0, 2.9, 0))} k={L(f, K.back + 8, K.back + 22)} color="#4FA8FF" n={12} arc={0.7} r={0.06} pulse={1} />}
      {won && <Halo pos={posOf('maya').add(V(0, 2.3, -0.3))} color="#FFC23D" size={4 * sp(K.triple, 10)} o={0.75} />}
      {won && (['maya', 'zoe'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={posOf(w).add(V(0, 3.45, 0))} s={sp(K.triple + i * 4, 8)} scale={1.0} px={170} />)}
      {f >= K.drinks && DOUBTERS.map((w, i) => <Bubble key={w} text="DRINK" bg="#ffffff" fg="#170530" pos={posOf(w).add(V(0, 3.2, 0))} s={sp(K.drinks + i * 2, 9)} scale={0.7} px={110} />)}
      <Confetti at={K.triple} until={t.total} top={6} spread={5} center={V(0.3, 0, 0.6)} />
    </>
  );
};

/** The TV on the wall in set-up A: the host's real wheel screen, letterboxed like a cast phone. */
const TV: React.FC = () => {
  const f = useCurrentFrame();
  if (!inA(f)) return null;
  const on = L(f, 4, 10);
  return (
    <div style={{ position: 'absolute', left: 150, top: 262, width: 780, height: 450, background: '#0b0b10', borderRadius: 16, border: '14px solid #1b1b22', boxShadow: '0 20px 40px rgba(0,0,0,0.35)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: '#1f0f3d', opacity: on, display: 'flex', justifyContent: 'center' }}>
        <Img src={staticFile('app-screens/f3_the-wheel.png')} style={{ height: '100%', filter: `brightness(${1 + 0.15 * Math.sin(f / 4)})` }} />
      </div>
    </div>
  );
};

/** The constant caption (their exact device), TikTok-style white with a black outline. */
const SignCaption: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= END) return null;
  const st: React.CSSProperties = { fontFamily: fonts.body, fontWeight: 800, fontSize: 58, lineHeight: 1.18, color: '#fff', WebkitTextStroke: '9px #000', paintOrder: 'stroke fill', textAlign: 'center' };
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1060, ...st }}>
      your sign to play<br />“bet on your friends”<br />with your friends 🎲
    </div>
  );
};

export const U14YourSign: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1425;
  // hype bed: low under the hook, drop on the TV, cut for the silent crack attempt, slam back on the win
  const duck = (x: number) => (x >= END + 8 ? 0.2 : x >= K.crack && x < K.calm ? 0.06 : x >= K.triple && x < K.triple + 40 ? 0.22 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.08 : 0.16);
  return (
    <AbsoluteFill style={{ background: WALL }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 50, position: [-0.3, 5.6, -3.2], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.3} />
      <TV />
      {phonePov(f) && <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,10,40,0.45)' }} />}
      <RealPhone screen="f4b_call-it" from={K.bets} to={K.back} y={250} k={0.78} tilt={-3} />
      <Stamp from={K.sips - 2} to={K.back} text="POINTS… or SIPS 🥤 · 18+" bg="#FFC23D" fg={colors.ink} y={330} size={54} rot={3} edge="#000" />
      <Card from={K.hold} to={K.bets} tag="🥤 PARTY" text="Hold a mouthful of your drink while the room tries to crack you — first to laugh loses." bg="linear-gradient(160deg,#ff9a3c,#ff5f2c)" edge="#6b2400" y={290} size={50} w={860} tilt={-2} />
      <BetBar from={K.back + 2} to={K.crack + 2} y={300} a={['LEO', 80]} b={['MAYA', 20]} tag="≤ 33%" tagAt={K.back + 24} />
      <Stamp from={K.underdog} to={K.crack + 2} text="🐶 UNDERDOG" y={480} size={92} rot={-6} edge="#000" />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.calm} to={K.triple} text="😐 NOT. EVEN. A. SMILE." bg="#ffffff" fg={colors.ink} y={360} size={56} rot={-2} edge="#000" />
      <Flash at={K.triple} len={8} max={0.6} color="#FFC23D" />
      <Stamp from={K.triple} to={END} text="UNDERDOG WINS ×3" bg="#FFC23D" fg={colors.ink} y={330} size={72} rot={-3} edge="#000" />
      <RealPhone screen="f2_the-upset" from={K.drinks + 10} to={END + 4} y={430} k={0.5} tilt={5} flip />
      <SignCaption />
      <OneWord t={t} y={subY} until={END} size={66} gold={['friends.', 'wheel.', 'laugh', 'sips.', 'underdog.', 'crack.', 'Triple', 'drinks.']} />
      <EndCard at={END} question="Who in your group cracks first? 😂" seed="u14-end" glow="#5a1a9e" audience="dual" qpx={64} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      <Sx n="whoosh" at={2} v={0.3} />
      <Sx n="ding" at={10} v={0.35} />
      <Fx n="boom" at={K.spin} v={0.4} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Fx key={i} n="tick2" at={K.wheel - 18 + i * 3} v={0.22} />)}
      <Sx n="whoosh" at={K.hold - 2} v={0.45} />
      <Fx n="thunk" at={K.hold + 2} v={0.45} />
      <Sx n="whoosh" at={K.bets - 2} v={0.4} />
      {[0, 1, 2, 3].map((i) => <Sx key={i} n="tick" at={K.bets + 6 + i * 2} v={0.2} />)}
      <Sx n="whoosh" at={K.back - 2} v={0.4} />
      <Sx n="underdog" at={K.underdog} v={0.55} />
      {[0, 1, 2, 3].map((i) => <Fx key={i} n="boing" at={K.crack + i * 4} v={0.3} />)}
      <Fx n="rimshot" at={K.crack + 14} v={0.3} />
      <Fx n="boom" at={K.triple} v={0.5} />
      <Sx n="jackpot" at={K.triple + 2} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 14} v={0.4} />)}
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/t20_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U14.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
