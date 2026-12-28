// U17 · "Tipsy impressions" (28 Dec 2026).
// Format copy of the 4.7M-view Social Gamebox hidden-number acting demo (RANKED_BACKLOG #19, ig_socialgamebox_DNq3ce4N-gr):
// warm night living room, camera behind the guesser's armchair, slot-machine overlays above every head,
// a typed scenario card, then a long UNNARRATED performance stretch with a score box per player.
// Ours: secret bet chips instead of numbers, a real Party challenge word for word, room-vote boxes, underdog ×3.
import React, { useMemo } from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U17 from '../uU17_timeline.json';
import { Armchair, BetBar, Bubble, CamRig, Confetti, Cup, Flash, Glowy, Halo, L, OneWord, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { 'best': 'Best', 'you,': 'you…', 'Win': 'Win,', 'votes': 'votes…', 'Underdog,': 'Underdog.' };
const raw = TL_U17 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U17_ID = 'U17-TipsyImpressions';
export const U17_TOTAL = t.total;
const v = t.vo;

const K = {
  face: v.s1, secret: wAt(t, 's1', 'secretly'),
  sips: v.s2,
  host: v.s3, card: v.s3 + t.dur.s3 + 2, read: v.s4,
  third: v.s5, underdog: wAt(t, 's5', 'underdog.'), triple: wAt(t, 's5', 'triple.'),
  odds: v.s6, perform: v.s7,
  show: v.s7 + t.dur.s7 + 4, // silent performance stretch (≈150 frames before s8)
  win: v.s8, maya: wAt(t, 's8', 'maya.'), payout: v.s9, drinks: wAt(t, 's9', 'drinks.'),
  cta: v.s10,
};
const LEO_FALL = K.show + 30; // Leo's act peaks (a polite hiccup)
const MAYA_AT = K.show + 70;
const WIN = K.maya;
const END = K.cta - 2;
const WALL = '#54406c', FLOOR = '#8a6a52';

const SEATS: Who[] = ['kai', 'leo', 'ava', 'maya', 'sam', 'priya', 'zoe'];
const BACK: Partial<Record<Who, 'leo' | 'maya'>> = { kai: 'leo', ava: 'leo', sam: 'leo', zoe: 'leo', priya: 'maya' };
const BETTORS = Object.keys(BACK) as Who[];
const seatX = (i: number) => -2.46 + i * 0.82;
const seatOf = (w: Who) => V(seatX(SEATS.indexOf(w)), 0, 0);
const STAGE = { leo: V(-0.95, 0, 2.2), maya: V(0.95, 0, 2.2) };
const HOST = V(-1.75, 0, 6.4);

const WIDE = { p: V(0, 3.7, 10.8), t: V(0, 1.55, 0.6) };
const camKeys = (): Key[] => [
  [0, WIDE.p, WIDE.t, 52],
  [K.show - 1, WIDE.p, WIDE.t, 52],
  [K.show, V(-0.7, 3.1, 8.2), V(-0.95, 2.2, 2.2), 46], // cut: Leo's impression
  [MAYA_AT - 1, V(-0.7, 3.1, 8.2), V(-0.95, 2.2, 2.2), 46],
  [MAYA_AT, V(0.7, 3.1, 8.2), V(0.95, 2.2, 2.2), 46], // cut: Maya's impression
  [K.win - 1, V(0.7, 3.1, 8.2), V(0.95, 2.2, 2.2), 46],
  [K.win, WIDE.p, WIDE.t, 52],
  [t.total, WIDE.p.clone().add(V(0, 0.2, 0.5)), WIDE.t, 52],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const onStage = f >= K.card - 4 && f < K.payout + 70;
  const stageK = L(f, K.card - 4, K.card + 12);
  const won = f >= WIN;
  const posOf = (w: Who) => (onStage && (w === 'leo' || w === 'maya') ? seatOf(w).lerp(STAGE[w], stageK) : seatOf(w));
  const eyesOf = (w: Who): Eyes => {
    if (won) return w === 'maya' || w === 'priya' ? 'happy' : BACK[w] === 'leo' ? 'wide' : w === 'leo' ? 'closed' : 'open';
    if (f >= K.show && f < K.win) {
      if (w === 'leo') return f < MAYA_AT ? 'narrow' : 'open';
      if (w === 'maya') return f >= MAYA_AT ? 'closed' : 'open';
      return f >= MAYA_AT + 20 ? 'happy' : 'open';
    }
    if (f >= K.secret && f < K.host) return 'narrow';
    return 'open';
  };
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.3} shake={(x) => (x >= MAYA_AT + 40 && x < MAYA_AT + 48 ? 0.12 : 0)} />
      <color attach="background" args={[WALL]} />
      <ambientLight intensity={0.9} color="#ffe9d6" />
      <hemisphereLight args={['#ffd9b8', '#3a2030', 0.5]} />
      <directionalLight position={[2, 10, 8]} intensity={0.9} color="#fff1e0" />
      <pointLight position={[3.4, 2.6, -0.6]} intensity={14} distance={8} color="#ffa64d" />
      <pointLight position={[-3.4, 2.2, -0.4]} intensity={10} distance={7} color="#c86bff" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[30, 30]} /><meshStandardMaterial color={FLOOR} roughness={0.8} /></mesh>
      <mesh position={[0, 4, -1.2]}><planeGeometry args={[30, 8]} /><meshStandardMaterial color={WALL} roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 1.6]}><circleGeometry args={[2.6, 48]} /><meshStandardMaterial color="#5c4660" roughness={1} /></mesh>
      {/* warm lamp right, purple glow left (night) */}
      <mesh position={[3.3, 1.5, -0.7]}><boxGeometry args={[0.12, 3.0, 0.12]} /><meshStandardMaterial color="#fff" emissive="#ffb066" emissiveIntensity={1.8} /></mesh>
      <mesh position={[-3.3, 0.55, -0.6]}><sphereGeometry args={[0.55, 24, 16]} /><meshStandardMaterial color="#b45cff" emissive="#b45cff" emissiveIntensity={0.7} /></mesh>
      <Armchair pos={V(0, 0, 0)} rotY={0} color="#9e9aa3" wide={5.2} />
      <Armchair pos={HOST} rotY={Math.PI} color="#F29BB8" s={1.15} />
      <Glowy who="jordan" pos={HOST.clone()} rotY={Math.PI} pop={sp(-10, 10)} seated eyes="open" seed="jordan" scale={1.1} />
      {SEATS.map((w, i) => {
        const pop = sp(-14 + i * 2, 10, 160, 0.7);
        const p = posOf(w);
        const standing = onStage && (w === 'leo' || w === 'maya') && stageK > 0.5;
        const leoAct = w === 'leo' && f >= K.show && f < MAYA_AT;
        const mayaAct = w === 'maya' && f >= MAYA_AT && f < K.win;
        // Leo: a polite little sway. Maya: the full tipsy friend — big sways, then a dramatic lean on nobody.
        const lean = leoAct ? Math.sin(f / 9) * 0.12 : mayaAct ? Math.sin(f / 6) * 0.3 : 0;
        const cheer = won ? Math.abs(Math.sin(f / 5 + i)) * (w === 'maya' || w === 'priya' ? 0.45 : 0.12) : 0;
        const laugh = f >= MAYA_AT + 16 && f < K.win && w !== 'leo' && w !== 'maya' ? Math.abs(Math.sin(f / 4 + i)) * 0.25 : 0;
        const hop = mayaAct ? Math.abs(Math.sin(f / 6)) * 0.12 : 0;
        const gold = won && (w === 'maya' || w === 'priya') ? L(f, WIN, WIN + 8) : 0;
        const dim = won && w === 'leo' ? 0.7 : 0;
        return (
          <Glowy key={w} who={w} pos={p.clone()} rotY={0} pop={Math.min(1, pop) * (standing ? 1.15 : 0.9)} hop={cheer + laugh + hop} eyes={eyesOf(w)} seated={!standing}
            gaze={[Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seed={w} gold={gold} dim={dim} lean={lean} />
        );
      })}
      {/* each performer holds a drink */}
      {onStage && (['leo', 'maya'] as Who[]).map((w) => {
        const act = w === 'leo' ? f >= K.show && f < MAYA_AT : f >= MAYA_AT && f < K.win;
        const sway = act ? Math.sin(f / (w === 'maya' ? 6 : 9)) * (w === 'maya' ? 0.5 : 0.15) : 0;
        const pos = STAGE[w as 'leo' | 'maya'].clone().add(V(0.62 + sway * 0.5, 1.15 + Math.abs(sway) * 0.2, 0.35));
        return <Cup key={w} pos={pos} tilt={sway} s={sp(K.card + 8, 9) * 0.9} />;
      })}
      {f >= LEO_FALL && f < MAYA_AT && <Bubble text="*hic* 🫢" bg="#ffffff" fg="#170530" pos={STAGE.leo.clone().add(V(0.1, 2.75, 0.3))} s={sp(LEO_FALL, 9)} scale={0.8} px={90} w={460} />}
      {f >= MAYA_AT + 8 && f < MAYA_AT + 46 && <Bubble text="I LOVE YOU GUYS 🥹" bg="#ffffff" fg="#170530" pos={STAGE.maya.clone().add(V(-0.1, 2.75, 0.3))} s={sp(MAYA_AT + 8, 9)} scale={0.9} px={80} w={900} />}
      {f >= MAYA_AT + 52 && f < K.win && <Bubble text="ONE MORE SONG!! 🎤" bg="#FFC23D" fg="#170530" pos={STAGE.maya.clone().add(V(0.1, 3.35, 0.3))} s={sp(MAYA_AT + 46, 9)} scale={0.9} px={80} w={900} />}
      {/* bet chips above every bettor: re-roll, settle, come back on the room vote */}
      {BETTORS.map((w, i) => {
        const showA = f >= K.secret - 6 && f < K.host;
        const showB = f >= K.odds && f < K.show;
        const showC = f >= K.win && f < K.payout + 50;
        if (!showA && !showB && !showC) return null;
        const rolling = showA && f < K.secret + 30;
        const pick = rolling ? ((Math.floor(f / 5) + i) % 2 ? 'leo' : 'maya') : BACK[w]!;
        const at = showA ? K.secret - 6 + i * 2 : showB ? K.odds + i * 4 : K.win + i * 3;
        const lose = won && pick === 'leo';
        return <Bubble key={w + (showA ? 'a' : showB ? 'b' : 'c')} text={pick === 'leo' ? 'LEO' : 'MAYA'} bg={lose ? '#ff4d6d' : pick === 'leo' ? colors.pink : colors.cyan} fg={pick === 'leo' || lose ? '#ffffff' : '#170530'} pos={seatOf(w).add(V(0, 2.95, 0))} s={sp(at, 8)} scale={1.0} px={100} w={380} />;
      })}
      {won && <Halo pos={STAGE.maya.clone().add(V(0, 2.3, -0.3))} color="#FFC23D" size={4 * sp(WIN, 10)} o={0.7} />}
      {f >= K.payout && (['maya', 'priya'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? STAGE.maya.clone() : seatOf('priya')).add(V(0, 3.9, 0))} s={sp(K.payout + i * 4, 8)} scale={0.95} px={170} />)}
      <Confetti at={WIN} until={t.total} top={6} spread={5} center={V(0.6, 0, 1.4)} />
    </>
  );
};

/** Their typed scenario card (dark, mint outline), word for word from the bank. */
const TypedCard: React.FC = () => {
  const f = useCurrentFrame();
  const text = 'Best impression of the most tipsy person you know — the room votes.';
  if (f < K.host + 6 || f >= K.third) return null;
  const n = Math.round(L(f, K.host + 12, K.read + t.dur.s4 - 10, 0, text.length));
  const s = Math.min(1, (f - K.host - 6) / 6) * L(f, K.third - 6, K.third, 1, 0);
  return (
    <div style={{ position: 'absolute', left: 100, width: 880, top: 430, opacity: s, transform: `scale(${0.9 + 0.1 * s})` }}>
      <div style={{ background: '#1E2A24', borderRadius: 40, padding: '30px 40px', border: '6px solid #6FE0A8', boxShadow: '0 0 40px rgba(111,224,168,0.55)' }}>
        <div style={{ fontFamily: fonts.body, fontWeight: 900, fontSize: 30, letterSpacing: '0.12em', color: '#6FE0A8', marginBottom: 8 }}>🥤 PARTY · THE HOST READS</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 62, lineHeight: 1.1, color: '#ffffff', minHeight: 280 }}>{text.slice(0, n)}{n < text.length && f % 16 < 8 ? '|' : ''}</div>
      </div>
    </div>
  );
};

const Wash: React.FC<{ at: number; len: number; color: string }> = ({ at, len, color }) => {
  const f = useCurrentFrame();
  if (f < at || f >= at + len) return null;
  return <div style={{ position: 'absolute', inset: 0, background: color, opacity: 0.34 * Math.min(1, (f - at) / 3) * L(f, at + len - 6, at + len, 1, 0), mixBlendMode: 'multiply' }} />;
};

const NameBox: React.FC<{ from: number; to: number; text: string; bg: string }> = ({ from, to, text, bg }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const o = Math.min(1, (f - from) / 5) * L(f, to - 5, to, 1, 0);
  return <div style={{ position: 'absolute', left: 540, top: 300, transform: `translateX(-50%) scale(${0.8 + 0.2 * o})`, opacity: o, background: bg, color: colors.ink, fontFamily: fonts.display, fontWeight: 800, fontSize: 84, padding: '8px 46px', borderRadius: 22, border: '6px solid #170530' }}>{text}</div>;
};

/** Their score box at the bottom of each performance: here, the room's votes. */
const VoteBox: React.FC<{ from: number; to: number; n: string }> = ({ from, to, n }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  const o = Math.min(1, (f - from) / 4) * L(f, to - 4, to, 1, 0);
  return <div style={{ position: 'absolute', left: 540, top: 1180, transform: `translateX(-50%) scale(${0.7 + 0.3 * o})`, opacity: o, background: '#0C0C0F', color: '#fff', fontFamily: fonts.display, fontWeight: 800, fontSize: 64, padding: '10px 40px', borderRadius: 26 }}>🗳️ {n}</div>;
};

export const U17TipsyImpressions: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1420;
  const duck = (x: number) => (x >= END + 8 ? 0.18 : x >= K.show && x < K.win ? 0.17 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.06 : 0.1);
  return (
    <AbsoluteFill style={{ background: WALL }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 52, position: [0, 3.7, 10.8], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.3} />
      <Stamp from={K.secret + 4} to={K.host} text="🤫 EVERYONE BETS IN SECRET" bg="#0C0C0F" fg="#ffffff" y={360} size={64} rot={-3} edge="#000" />
      <Stamp from={K.sips} to={K.host} text="POINTS… or SIPS 🥤 · 18+" bg="#FFC23D" fg={colors.ink} y={500} size={56} rot={2} edge="#000" />
      <TypedCard />
      <BetBar from={K.third + 2} to={K.show} y={300} a={['LEO', 80]} b={['MAYA', 20]} tag="≤ 33%" tagAt={K.third + 24} />
      <Stamp from={K.underdog} to={K.show} text="🐶 UNDERDOG" y={520} size={92} rot={-6} edge="#000" />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.triple} to={K.show} text="UNDERDOG WINS = ×3" bg="#ffffff" fg={colors.ink} y={680} size={62} rot={3} edge="#000" />
      <Stamp from={K.odds + 4} to={K.show} text="4 OF 5 BACK LEO" bg="#ff4d6d" fg="#ffffff" y={840} size={58} rot={-2} edge="#6b0a26" />
      <NameBox from={K.show + 4} to={MAYA_AT - 2} text="LEO" bg="#FF6B2C" />
      <NameBox from={MAYA_AT + 2} to={K.win - 2} text="MAYA" bg="#5FD38A" />
      <VoteBox from={K.show + 50} to={MAYA_AT - 2} n="1 VOTE" />
      <Wash at={K.show + 50} len={18} color="#ff2d2d" />
      <VoteBox from={K.win - 32} to={K.win - 2} n="4 VOTES" />
      <Wash at={K.win - 32} len={30} color="#2ee86b" />
      <Flash at={WIN} len={8} max={0.5} color="#FFC23D" />
      <Stamp from={WIN} to={END} text="🐶 THE UNDERDOG WINS" bg="#FFC23D" fg={colors.ink} y={340} size={66} rot={-3} edge="#000" />
      <Stamp from={K.payout + 2} to={END} text="×3 FOR MAYA + PRIYA" bg="#ffffff" fg={colors.ink} y={480} size={60} rot={2} edge="#000" />
      <Wash at={K.drinks} len={24} color="#ff2d2d" />
      <Stamp from={K.drinks + 2} to={END} text="DOUBTERS DRINK 🥤" bg="#ff4d6d" fg="#ffffff" y={620} size={62} rot={-3} edge="#6b0a26" glow="rgba(255,60,90,0.5)" />
      <OneWord t={t} y={subY} until={END} size={72} gold={['secretly', 'sips.', 'challenge.', 'underdog.', 'triple.', 'Leo.', 'Maya.', 'drinks.']} />
      <EndCard at={END} question="Who's the most tipsy person in your group? Tag them 👀" seed="u17-end" glow="#5a1a9e" audience="dual" qpx={56} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {[0, 1, 2, 3, 4, 5].map((i) => <Fx key={i} n="tick2" at={K.secret - 6 + i * 5} v={0.22} />)}
      <Sx n="ding" at={K.secret + 30} v={0.4} />
      <Fx n="thunk" at={K.sips} v={0.35} />
      <Sx n="whoosh" at={K.host + 4} v={0.35} />
      {Array.from({ length: 14 }, (_, i) => <Sx key={i} n="tick" at={K.host + 12 + i * 4} v={0.12} />)}
      <Sx n="underdog" at={K.underdog} v={0.55} />
      {[0, 1, 2, 3, 4].map((i) => <Sx key={i} n="pop" at={K.odds + i * 4} v={0.3} />)}
      <Sx n="whoosh" at={K.show} v={0.4} />
      <Fx n="buzzer" at={K.show + 50} v={0.25} />
      <Sx n="whoosh" at={MAYA_AT} v={0.35} />
      <Sx n="ding" at={K.win - 32} v={0.45} />
      <Fx n="boom" at={WIN} v={0.45} />
      <Sx n="jackpot" at={WIN + 2} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 14} v={0.4} />)}
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/party_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U17.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
