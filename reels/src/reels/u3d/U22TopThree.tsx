// U22 · "Top 3 games to play at your next pregame" (29 Dec 2026).
// Format copy of the 399K-view Party Lab "Top three games to play with friends" listicle (RANKED_BACKLOG #28, tt_party.lab.gabi_7600643111143902486):
// slide 1 = the friends lounging at night + one centred white title, "the last one is my favourite" tease, then one
// pastel slide per game (icon tile + name + one line), the favourite last. Ours: two classic no-app games as decoys
// (never a competitor), Underdog as #1 with a live round (a real Party prompt word for word) and the real app screen.
import React, { useMemo } from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U22 from '../uU22_timeline.json';
import { BetBar, Bubble, CamRig, Card, COL, Confetti, Cup, Flash, Glowy, Halo, L, OneWord, RealPhone, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { 'favorite.': 'favourite.', 'three,': 'three:', 'two,': 'two:', 'like,': 'Like:', 'Like,': 'Like:', 'Underdog,': 'Underdog.', 'test,': 'test.', 'and': 'And', 'underdog.': 'Underdog.', 'to.': 'to…', 'to,': 'to…', 'closed,': 'closed.', 'wins,': 'wins.' };
const raw = TL_U22 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (w.line === 'g4' && FIX[w.w] ? { ...w, w: FIX[w.w] } : w.line !== 'g4' && FIX[w.w] && w.w !== 'underdog.' && w.w !== 'and' ? { ...w, w: FIX[w.w] } : w)) };
export const U22_ID = 'U22-TopThree';
export const U22_TOTAL = t.total;
const v = t.vo;

const K = {
  title: v.g1, fav: wAt(t, 'g1', 'last'),
  three: v.g2, two: v.g3, one: v.g4,
  rule: v.g5, sips: wAt(t, 'g5', 'sips.'),
  card: v.g6,
  under: v.g7, win: wAt(t, 'g7', 'win'), drinks: wAt(t, 'g7', 'drinks.'),
  save: v.g8, cta: v.g9,
};
const END = K.cta - 2;
const WIN = K.win;

// the sofa: the cast lounging, two of them stand up for the face-off on "#1"
const SOFA: Who[] = ['kai', 'ava', 'sam', 'priya', 'jordan'];
const sofaPos = (i: number) => V(-2.4 + i * 1.2, 0.35, -1.6);
const DUEL = { leo: V(-1.1, 0, 0.9), maya: V(1.1, 0, 0.9) };
const BACK: Partial<Record<Who, 'leo' | 'maya'>> = { kai: 'leo', ava: 'leo', sam: 'maya', priya: 'leo', jordan: 'leo' };

const W = { p: V(0, 4.4, 10.2), t: V(0, 1.4, -0.4) };
const camKeys = (): Key[] => [
  [0, V(0.4, 3.0, 7.6), V(0, 1.2, -1.2), 48],
  [K.three - 1, V(0, 3.2, 8.6), V(0, 1.2, -1.0), 48],
  [K.rule, W.p, W.t, 46],
  [K.card + 40, W.p.clone().add(V(0, -0.2, -0.8)), W.t, 46],
  [WIN - 1, V(0.6, 3.8, 8.6), V(0.6, 1.4, -0.2), 44],
  [WIN, W.p, W.t, 46],
  [t.total, W.p.clone().add(V(0, 0.3, 0.6)), W.t, 46],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const won = f >= WIN;
  const duel = f >= K.rule;
  const blind = f >= K.card + 20 && f < WIN;
  const eyesOf = (w: Who): Eyes => {
    if (won) return w === 'maya' || w === 'sam' ? 'happy' : w === 'leo' ? 'closed' : 'wide';
    if (blind && (w === 'leo' || w === 'maya')) return 'closed';
    if (f < K.three) return f % 120 < 60 ? 'happy' : 'open';
    return 'open';
  };
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.4} shake={(x) => (x >= WIN && x < WIN + 8 ? 0.15 : 0)} />
      <color attach="background" args={['#1d1438']} />
      <ambientLight intensity={0.7} color="#ffe2c4" />
      <hemisphereLight args={['#ffcf9e', '#120a26', 0.5]} />
      <directionalLight position={[3, 9, 6]} intensity={0.9} color="#fff1dc" />
      <pointLight position={[-2, 2.4, 1]} intensity={10} distance={8} color="#7ab8ff" />
      <pointLight position={[2.6, 3.2, -1.5]} intensity={16} distance={9} color="#ffb35a" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#4a3428" roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.6]}><circleGeometry args={[2.6, 48]} /><meshStandardMaterial color="#c8b79f" roughness={1} /></mesh>
      {/* L-shaped sofa + back wall + TV glow + string lights */}
      <mesh position={[0, 0.35, -1.7]}><boxGeometry args={[6.4, 0.7, 1.3]} /><meshStandardMaterial color="#8d8f99" roughness={0.9} /></mesh>
      <mesh position={[0, 1.0, -2.3]}><boxGeometry args={[6.4, 1.1, 0.35]} /><meshStandardMaterial color="#7d7f89" roughness={0.9} /></mesh>
      <mesh position={[0, 4, -2.6]}><planeGeometry args={[30, 8]} /><meshStandardMaterial color="#3b2f55" roughness={1} /></mesh>
      {Array.from({ length: 14 }).map((_, i) => <mesh key={i} position={[-3.9 + i * 0.6, 2.9 + Math.sin(i * 0.9) * 0.12, -2.5]}><sphereGeometry args={[0.06, 8, 8]} /><meshBasicMaterial color={i % 2 ? '#ffd27a' : '#ff9ad5'} /></mesh>)}
      {SOFA.map((w, i) => {
        const pop = sp(-14 + i * 2.6, 10, 160, 0.7);
        const p = sofaPos(i);
        const gold = won && w === 'sam' ? L(f, WIN, WIN + 8) : 0;
        const cheer = won ? Math.abs(Math.sin(f / 5 + i)) * (w === 'sam' ? 0.4 : 0.05) : 0;
        return <Glowy key={w} who={w} pos={p} rotY={0} pop={Math.min(1, pop)} hop={cheer} eyes={eyesOf(w)} gaze={duel ? [0, -0.2] : [Math.sin(f / 40 + i) * 0.6, 0]} seated seed={w} gold={gold} lean={f < K.rule ? -0.12 : 0} />;
      })}
      {(['leo', 'maya'] as const).map((w, i) => {
        const pop = sp(-8 + i * 3, 10, 160, 0.7);
        const p = duel ? DUEL[w] : V(w === 'leo' ? -3.6 : 3.6, 0, -0.6);
        const ry = w === 'leo' ? 0.6 : -0.6;
        const gold = won && w === 'maya' ? L(f, WIN, WIN + 8) : 0;
        const hop = won && w === 'maya' ? Math.abs(Math.sin(f / 4)) * 0.5 : 0;
        return <Glowy key={w} who={w} pos={p} rotY={ry} pop={Math.min(1, pop)} hop={hop} eyes={eyesOf(w)} seated={false} seed={w} gold={gold} dim={won && w === 'leo' ? 0.6 : 0} />;
      })}
      {/* the mystery drinks */}
      {f >= K.card && <Cup pos={DUEL.leo.clone().add(V(0.5, 1.2, 0.35))} s={sp(K.card + 10, 8)} color="#ffcf7a" />}
      {f >= K.card && <Cup pos={DUEL.maya.clone().add(V(-0.5, 1.2, 0.35))} s={sp(K.card + 14, 8)} color="#ff8fb1" />}
      {blind && <Bubble text="🤔 …?" bg="#ffffff" fg="#170530" pos={DUEL.leo.clone().add(V(0, 2.7, 0))} s={sp(K.card + 30, 8)} scale={0.8} px={84} w={300} />}
      {blind && <Bubble text="🤔 …?" bg="#ffffff" fg="#170530" pos={DUEL.maya.clone().add(V(0, 2.7, 0))} s={sp(K.card + 36, 8)} scale={0.8} px={84} w={300} />}
      {won && f < END && <Bubble text="“PINEAPPLE + RUM!”" bg="#5FD38A" fg="#170530" pos={DUEL.maya.clone().add(V(0, 2.8, 0))} s={sp(WIN, 8)} scale={1.0} px={70} w={620} />}
      {/* bets over the sofa */}
      {won && f < END && (Object.keys(BACK) as Who[]).map((w, i) => {
        const pick = BACK[w]!;
        const lose = won && pick === 'leo';
        return <Bubble key={w} text={won ? (lose ? '🥤' : '×3') : pick === 'leo' ? 'LEO' : 'MAYA'} bg={lose ? '#ff4d6d' : won ? '#FFC23D' : COL[pick]} fg={lose ? '#fff' : '#170530'} pos={sofaPos(SOFA.indexOf(w)).add(V(0, 2.4, 0))} s={sp(K.under + i * 4, 8)} scale={0.7} px={96} w={300} />;
      })}
      {won && <Halo pos={DUEL.maya.clone().add(V(0, 1.6, 0))} color="#FFC23D" size={3.4 * sp(WIN, 10)} o={0.7} />}
      <Confetti at={WIN} until={END} top={6} spread={5} center={V(0, 0, 0)} />
    </>
  );
};

/** The pastel list slide, like the original (icon tile + name + one line). */
const Slide: React.FC<{ from: number; to: number; n: string; icon: React.ReactNode; name: string; line: string }> = ({ from, to, n, icon, name, line }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const k = f - from;
  const pop = L(k, 0, 8, 0.6, 1);
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(135deg,#A9C8F0 0%,#FCF7D0 48%,#F9A88E 100%)', alignItems: 'center' }}>
      <div style={{ marginTop: 300, fontFamily: fonts.display, fontWeight: 800, fontSize: 90, color: '#1b1446' }}>{n}</div>
      <div style={{ marginTop: 30, width: 330, height: 330, borderRadius: 74, background: '#ffffff', boxShadow: '0 18px 40px rgba(27,20,70,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop}) rotate(${Math.sin(k / 9) * 3}deg)`, fontSize: 200 }}>{icon}</div>
      <div style={{ marginTop: 50, fontFamily: fonts.display, fontWeight: 800, fontSize: 96, color: '#1b1446', textAlign: 'center' }}>{name}</div>
      <div style={{ marginTop: 18, width: 860, fontFamily: fonts.body, fontWeight: 700, fontSize: 50, lineHeight: 1.2, color: '#3a3366', textAlign: 'center', opacity: L(k, 6, 14) }}>{line}</div>
    </AbsoluteFill>
  );
};

/** Slide 1's centred title over the room (TikTok Classic look). */
const Title: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= K.three) return null;
  return (
    <div style={{ position: 'absolute', top: 1000, left: 70, width: 940, textAlign: 'center', fontFamily: fonts.body, fontWeight: 800, color: '#fff', textShadow: '0 4px 10px rgba(0,0,0,0.85)' }}>
      <div style={{ fontSize: 92, lineHeight: 1.1 }}>Top 3 games to play<br />at your next pregame</div>
      {f >= K.fav && <div style={{ marginTop: 26, fontSize: 52, color: '#FFD43B', opacity: L(f, K.fav, K.fav + 5) }}>the last one is my favourite 👀</div>}
    </div>
  );
};

export const U22TopThree: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (x: number) => (x >= K.three && x < K.one ? 1560 : 1420);
  const duck = (x: number) => (x >= END + 8 ? 0.18 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.08 : 0.13);
  return (
    <AbsoluteFill style={{ background: '#1d1438' }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 46, position: [0, 3.4, 7.4], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.3} />
      <Title />
      <Slide from={K.three} to={K.two} n="#3" icon="👉" name="Most Likely To" line="everyone points at who's most likely to… most fingers drinks" />
      <Slide from={K.two} to={K.one} n="#2" icon="🙈" name="Never Have I Ever" line="put a finger down if you've done it" />
      <Slide from={K.one} to={K.rule} n="#1 ⭐" icon={<Img src={staticFile('brand/logo.png')} style={{ width: 280 }} />} name="Underdog" line="bet on your friends · free on iPhone + Android" />
      <Stamp from={K.rule} to={K.card} text="2 FRIENDS FACE OFF · EVERYONE BETS" bg="#ffffff" fg={colors.ink} y={340} size={48} rot={-2} edge="#000" />
      <Stamp from={K.sips} to={K.card} text="POINTS… or SIPS 🥤 · 18+" bg="#FFC23D" fg={colors.ink} y={480} size={52} rot={2} edge="#000" />
      <Card from={K.card} to={K.under} tag="🥤 PARTY" text="Blind taste test: eyes closed, the room hands you a drink — first to name it wins." bg="linear-gradient(160deg,#7c5cff,#4a2bd6)" edge="#1b0e5a" y={300} size={60} w={880} tilt={-3} />
      <BetBar from={K.under} to={WIN} y={330} a={['LEO', 80]} b={['MAYA', 20]} tag="🐶 UNDERDOG ×3" tagAt={K.under + 20} />
      <Stamp from={K.under + 10} to={WIN} text="≤ 1/3 BACK YOU = 🐶 UNDERDOG" bg="#ffffff" fg={colors.ink} y={520} size={46} rot={-2} edge="#000" />
      <Flash at={WIN} len={8} max={0.5} color="#FFC23D" />
      <Stamp from={WIN} to={END} text="MAYA WINS ×3" bg="#FFC23D" fg={colors.ink} y={330} size={84} rot={-3} edge="#000" />
      <Stamp from={K.drinks + 2} to={END} text="DOUBTERS DRINK 🥤" bg="#ff4d6d" fg="#ffffff" y={490} size={60} rot={3} edge="#6b0a26" glow="rgba(255,60,90,0.5)" />
      <RealPhone screen="f1_bet-on-your-friends" from={K.save - 4} to={END} y={640} k={0.36} tilt={-4} x={-290} />
      <Stamp from={K.save} to={END} text="🔖 SAVE THIS FOR FRIDAY" bg="#0C0C0F" fg="#ffffff" y={1250} size={54} rot={-2} edge="#000" />
      <OneWord t={t} y={subY} until={END} size={72} gold={['pregame.', 'favourite.', 'Underdog.', 'sips.', 'wins.', 'underdog.', 'triple.', 'drinks.', 'Friday.']} />
      <EndCard at={END} question="What's #1 at YOUR pregame? 👇" seed="u22-end" glow="#1d1438" audience="dual" qpx={60} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {[0, 1, 2, 3, 4, 5, 6].map((i) => <Sx key={i} n="pop" at={i * 2.6} v={0.2} />)}
      <Sx n="ding" at={K.fav} v={0.3} />
      <Fx n="swoosh2" at={K.three} v={0.4} />
      <Fx n="swoosh2" at={K.two} v={0.4} />
      <Sx n="drumroll" at={K.one - 34} v={0.3} />
      <Sx n="fanfare" at={K.one} v={0.35} />
      <Fx n="swoosh2" at={K.rule} v={0.4} />
      <Sx n="reveal" at={K.card} v={0.4} />
      <Fx n="slosh" at={K.card + 14} v={0.35} />
      <Sx n="underdog" at={K.under + 20} v={0.45} />
      <Sx n="riser" at={WIN - 30} v={0.3} />
      <Fx n="boom" at={WIN} v={0.45} />
      <Sx n="jackpot" at={WIN + 2} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 12} v={0.4} />)}
      <Sx n="ding" at={K.save} v={0.35} />
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/snack_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U22.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
