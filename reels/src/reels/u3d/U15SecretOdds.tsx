// U15 · "We showed you the odds at second two" (27 Dec 2026).
// Format copy of the 4.5M-view Social Gamebox sofa demo (RANKED_BACKLOG #17, tt_socialgamebox_7608622395259243808):
// bright clean living room, camera behind the host's armchair, game-show overlays on real people:
// re-rolling tokens above every head that SETTLE at ~1.5 s (the planted answer), a typed yellow challenge card,
// a silent performance stretch with name boxes and red/green washes, then the planted answer pays off.
// Ours: bet chips instead of numbers, a real Party challenge, the underdog payoff (×3 / doubters drink).
import React, { useMemo } from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { EndCard, Fx } from '../kit';
import { colors, fonts } from '../../brand/theme';
import TL_U15 from '../uU15_timeline.json';
import { Armchair, BetBar, Bubble, CamRig, Confetti, Cup, Flash, Glowy, Halo, L, OneWord, Stamp, Sx, useSp, V, Vignette, wAt, type Eyes, type Key, type TL, type Who } from './kit3d';

const FIX: Record<string, string> = { '3': 'Three', '4': 'four', 'for': 'For', 'you,': 'you…', 'Underdog,': 'Underdog.' };
const raw = TL_U15 as TL;
const t: TL = { ...raw, words: raw.words.map((w) => (FIX[w.w] ? { ...w, w: FIX[w.w] } : w)) };
export const U15_ID = 'U15-SecretOdds';
export const U15_TOTAL = t.total;
const v = t.vo;

const K = {
  face: v.q1, secret: wAt(t, 'q1', 'secretly'),
  sips: v.q2,
  host: v.q3, card: v.q3 + t.dur.q3 + 2,
  third: v.q4, underdog: wAt(t, 'q4', 'underdog.'),
  triple: v.q5,
  show: v.q5 + t.dur.q5 + 4, // silent performance stretch (≈150 frames before q6)
  odds: v.q6, cup: v.q7, win: v.q8, drinks: wAt(t, 'q8', 'drinks.'),
  cta: v.q9,
};
const LEO_FALL = K.show + 52;
const MAYA_AT = K.show + 72;
const END = K.cta - 2;
const WALL = '#E7E6EA', FLOOR = '#D8B98E';

const SEATS: Who[] = ['kai', 'leo', 'ava', 'maya', 'sam', 'priya'];
const BACK: Partial<Record<Who, 'leo' | 'maya'>> = { kai: 'leo', ava: 'leo', sam: 'leo', priya: 'maya' };
const BETTORS = Object.keys(BACK) as Who[];
const seatX = (i: number) => -2.2 + i * 0.88;
const seatOf = (w: Who) => V(seatX(SEATS.indexOf(w)), 0, 0);
const STAGE = { leo: V(-0.95, 0, 2.2), maya: V(0.95, 0, 2.2) };
const HOST = V(-1.75, 0, 6.4);

const WIDE = { p: V(0, 3.7, 10.4), t: V(0, 1.55, 0.6) };
const camKeys = (): Key[] => [
  [0, WIDE.p, WIDE.t, 50],
  [K.show - 1, WIDE.p, WIDE.t, 50],
  [K.show, V(-0.7, 3.3, 8.4), V(-0.95, 2.5, 2.2), 44], // cut: Leo's attempt
  [MAYA_AT - 1, V(-0.7, 3.3, 8.4), V(-0.95, 2.5, 2.2), 44],
  [MAYA_AT, V(0.7, 3.3, 8.4), V(0.95, 2.5, 2.2), 44], // cut: Maya's attempt
  [K.odds - 1, V(0.7, 3.3, 8.4), V(0.95, 2.5, 2.2), 44],
  [K.odds, WIDE.p, WIDE.t, 50],
  [t.total, WIDE.p.clone().add(V(0, 0.2, 0.5)), WIDE.t, 50],
];

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const sp = useSp();
  const onStage = f >= K.card - 4 && f < K.win + 60;
  const stageK = L(f, K.card - 4, K.card + 12);
  const won = f >= K.win;
  const posOf = (w: Who) => (onStage && (w === 'leo' || w === 'maya') ? seatOf(w).lerp(STAGE[w], stageK) : seatOf(w));
  const eyesOf = (w: Who): Eyes => {
    if (won) return w === 'maya' || w === 'priya' ? 'happy' : BACK[w] === 'leo' ? 'wide' : w === 'leo' ? 'closed' : 'open';
    if (f >= K.show && f < K.odds) {
      if (w === 'leo') return f >= LEO_FALL ? 'wide' : 'narrow';
      if (w === 'maya') return f >= MAYA_AT ? 'narrow' : 'open';
      return f >= LEO_FALL && f < MAYA_AT ? 'happy' : 'wide';
    }
    if (f >= K.secret && f < K.host) return 'narrow';
    return 'open';
  };
  return (
    <>
      <CamRig keys={useMemo(camKeys, [])} drift={0.3} shake={(x) => (x >= LEO_FALL && x < LEO_FALL + 8 ? 0.15 : 0)} />
      <color attach="background" args={[WALL]} />
      <ambientLight intensity={1.0} color="#ffffff" />
      <hemisphereLight args={['#ffffff', '#c7a27a', 0.5]} />
      <directionalLight position={[2, 10, 8]} intensity={1.1} color="#fffaf0" />
      <pointLight position={[3.4, 2.6, -0.6]} intensity={8} distance={7} color="#ffbe6b" />
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[30, 30]} /><meshStandardMaterial color={FLOOR} roughness={0.75} /></mesh>
      <mesh position={[0, 4, -1.2]}><planeGeometry args={[30, 8]} /><meshStandardMaterial color={WALL} roughness={1} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 1.6]}><circleGeometry args={[2.4, 48]} /><meshStandardMaterial color="#b8b4bd" roughness={1} /></mesh>
      {/* warm LED floor lamp right, woven lantern left */}
      <mesh position={[3.3, 1.5, -0.7]}><boxGeometry args={[0.12, 3.0, 0.12]} /><meshStandardMaterial color="#fff" emissive="#ffc98a" emissiveIntensity={1.5} /></mesh>
      <mesh position={[-3.3, 0.55, -0.6]}><sphereGeometry args={[0.55, 24, 16]} /><meshStandardMaterial color="#e8863a" emissive="#ff9a4a" emissiveIntensity={0.5} /></mesh>
      <Armchair pos={V(0, 0, 0)} rotY={0} color="#9e9aa3" wide={4.4} />
      {/* the host's pink armchair in the foreground (we sit behind it, like their guesser) */}
      <Armchair pos={HOST} rotY={Math.PI} color="#F29BB8" s={1.15} />
      <Glowy who="jordan" pos={HOST.clone()} rotY={Math.PI} pop={sp(-10, 10)} seated eyes="open" seed="jordan" scale={1.1} />
      {SEATS.map((w, i) => {
        const pop = sp(-14 + i * 2, 10, 160, 0.7);
        const p = posOf(w);
        const standing = onStage && (w === 'leo' || w === 'maya') && stageK > 0.5;
        const perform = standing && f >= K.show && f < K.odds;
        const wobble = w === 'leo' && perform && f < LEO_FALL ? Math.sin(f / 2.6) * 0.18 : 0;
        const cheer = won ? Math.abs(Math.sin(f / 5 + i)) * (w === 'maya' || w === 'priya' ? 0.45 : 0.12) : 0;
        const laugh = f >= LEO_FALL && f < MAYA_AT && w !== 'leo' && w !== 'maya' ? Math.abs(Math.sin(f / 4 + i)) * 0.2 : 0;
        const gold = won && (w === 'maya' || w === 'priya') ? L(f, K.win, K.win + 8) : 0;
        const dim = won && w === 'leo' ? 0.7 : 0;
        return (
          <Glowy key={w} who={w} pos={p.clone()} rotY={0} pop={Math.min(1, pop) * (standing ? 1.15 : 0.9)} hop={cheer + laugh} eyes={eyesOf(w)} seated={!standing}
            gaze={w === 'maya' && perform ? [0, 0] : [Math.sin(f / 40 + i * 1.3) * 0.5, 0]} seed={w} gold={gold} dim={dim} lean={wobble} />
        );
      })}
      {/* the full cup on each head */}
      {onStage && (['leo', 'maya'] as Who[]).map((w) => {
        const falling = w === 'leo' && f >= LEO_FALL;
        const ff = f - LEO_FALL;
        const wob = w === 'leo' && f >= K.show && f < LEO_FALL ? Math.sin(f / 2.6) * 0.35 : 0;
        const p = STAGE[w as 'leo' | 'maya'].clone().add(V(falling ? ff * 0.04 : wob * 0.3, falling ? Math.max(0.2, 2.15 - ff * ff * 0.006) : 2.15, 0));
        return <Cup key={w} pos={p} tilt={falling ? Math.min(Math.PI * 0.6, ff * 0.12) : wob} s={sp(K.card + 8, 9) * 1.15} />;
      })}
      {f >= LEO_FALL + 6 && f < MAYA_AT && <Bubble text="💦 SPLASH" bg="#ffffff" fg="#170530" pos={STAGE.leo.clone().add(V(0.6, 1.2, 0.3))} s={sp(LEO_FALL + 6, 9)} scale={0.7} px={100} w={440} />}
      {/* bet chips above every bettor: re-roll, then settle at ~1.5 s (the planted answer), come back on q6 */}
      {BETTORS.map((w, i) => {
        const showA = f >= K.secret - 6 && f < K.host;
        const showB = f >= K.odds && f < K.win + 50;
        if (!showA && !showB) return null;
        const rolling = showA && f < K.secret + 30;
        const pick = rolling ? ((Math.floor(f / 5) + i) % 2 ? 'leo' : 'maya') : BACK[w]!;
        const at = showA ? K.secret - 6 + i * 2 : K.odds + i * 4;
        const lose = won && pick === 'leo';
        return <Bubble key={w + (showA ? 'a' : 'b')} text={pick === 'leo' ? 'LEO' : 'MAYA'} bg={lose ? '#ff4d6d' : pick === 'leo' ? colors.pink : colors.cyan} fg={pick === 'leo' || lose ? '#ffffff' : '#170530'} pos={seatOf(w).add(V(0, 2.95, 0))} s={sp(at, 8)} scale={1.0} px={100} w={380} />;
      })}
      {won && <Halo pos={STAGE.maya.clone().add(V(0, 2.3, -0.3))} color="#FFC23D" size={4 * sp(K.win, 10)} o={0.7} />}
      {won && (['maya', 'priya'] as Who[]).map((w, i) => <Bubble key={w} text="×3" bg="#FFC23D" fg="#170530" pos={(w === 'maya' ? STAGE.maya.clone() : seatOf('priya')).add(V(0, 3.9, 0))} s={sp(K.win + i * 4, 8)} scale={0.95} px={170} />)}
      <Confetti at={K.win} until={t.total} top={6} spread={5} center={V(0.6, 0, 1.4)} />
    </>
  );
};

/** Their typed yellow scenario card, with a beam from the host. */
const TypedCard: React.FC = () => {
  const f = useCurrentFrame();
  const text = 'Who can balance a full cup on their head the longest?';
  if (f < K.host + 6 || f >= K.third) return null;
  const n = Math.round(L(f, K.host + 12, K.card + 26, 0, text.length));
  const s = Math.min(1, (f - K.host - 6) / 6) * L(f, K.third - 6, K.third, 1, 0);
  return (
    <div style={{ position: 'absolute', left: 110, width: 860, top: 430, opacity: s, transform: `scale(${0.9 + 0.1 * s})` }}>
      <div style={{ background: '#F0C868', borderRadius: 40, padding: '30px 40px', border: '6px solid #8a6a1c', boxShadow: '0 14px 0 #8a6a1c' }}>
        <div style={{ fontFamily: fonts.body, fontWeight: 900, fontSize: 30, letterSpacing: '0.12em', color: '#6b4e0c', marginBottom: 8 }}>🥤 PARTY · THE HOST READS</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 64, lineHeight: 1.08, color: '#3d2a00', minHeight: 210 }}>{text.slice(0, n)}{n < text.length && f % 16 < 8 ? '|' : ''}</div>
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

export const U15SecretOdds: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const subY = (_x: number) => 1420;
  const duck = (x: number) => (x >= END + 8 ? 0.18 : x >= K.show && x < K.odds ? 0.17 : t.words.some((w) => x >= w.s - 4 && x <= w.e + 6) ? 0.06 : 0.1);
  return (
    <AbsoluteFill style={{ background: WALL }}>
      {f < END + 20 && (
        <ThreeCanvas width={width} height={height} camera={{ fov: 50, position: [0, 3.7, 10.4], near: 0.1, far: 80 }} gl={{ antialias: true }}>
          <Scene />
        </ThreeCanvas>
      )}
      <Vignette o={0.25} />
      <Stamp from={K.secret + 4} to={K.host} text="🤫 SECRET BETS" bg="#0C0C0F" fg="#ffffff" y={360} size={70} rot={-3} edge="#000" />
      <Stamp from={K.sips} to={K.host} text="POINTS… or SIPS 🥤 · 18+" bg="#FFC23D" fg={colors.ink} y={500} size={56} rot={2} edge="#000" />
      <TypedCard />
      <BetBar from={K.third + 2} to={K.show} y={300} a={['LEO', 75]} b={['MAYA', 25]} tag="≤ 33%" tagAt={K.third + 24} />
      <Stamp from={K.underdog} to={K.show} text="🐶 UNDERDOG" y={520} size={92} rot={-6} edge="#000" />
      <Flash at={K.underdog} len={6} max={0.45} color="#FFC23D" />
      <Stamp from={K.triple + 6} to={K.show} text="UNDERDOG WINS = ×3" bg="#ffffff" fg={colors.ink} y={680} size={62} rot={3} edge="#000" />
      <NameBox from={K.show + 4} to={MAYA_AT - 2} text="LEO" bg="#FF6B2C" />
      <NameBox from={MAYA_AT + 2} to={K.odds - 2} text="MAYA" bg="#5FD38A" />
      <Wash at={LEO_FALL + 2} len={18} color="#ff2d2d" />
      <Stamp from={LEO_FALL + 4} to={MAYA_AT - 2} text="TOTAL DISASTER" bg="#ff4d6d" fg="#ffffff" y={480} size={76} rot={-4} edge="#6b0a26" glow="rgba(255,60,90,0.5)" />
      <Wash at={K.odds - 40} len={34} color="#2ee86b" />
      <Stamp from={K.odds - 38} to={K.odds - 2} text="ABSOLUTELY FLAWLESS" bg="#5FD38A" fg={colors.ink} y={480} size={66} rot={3} edge="#145a2c" glow="rgba(60,230,120,0.5)" />
      <Stamp from={K.odds + 4} to={K.win} text="👀 THE BETS FROM SECOND 2" bg="#ffffff" fg={colors.ink} y={330} size={52} rot={-2} edge="#000" />
      <Wash at={K.win} len={30} color="#2ee86b" />
      <Flash at={K.win} len={8} max={0.5} color="#FFC23D" />
      <Stamp from={K.win} to={END} text="×3 FOR MAYA + PRIYA" bg="#FFC23D" fg={colors.ink} y={340} size={66} rot={-3} edge="#000" />
      <Wash at={K.drinks} len={24} color="#ff2d2d" />
      <Stamp from={K.drinks + 2} to={END} text="DOUBTERS DRINK 🥤" bg="#ff4d6d" fg="#ffffff" y={480} size={62} rot={3} edge="#6b0a26" glow="rgba(255,60,90,0.5)" />
      <OneWord t={t} y={subY} until={END} size={72} gold={['bets', 'sips.', 'challenge.', 'underdog.', 'triple.', 'Leo.', 'moved.', 'drinks.']} />
      <EndCard at={END} question="Who would you bet on: the loud one or the steady one? 👀" seed="u15-end" glow="#5a1a9e" audience="dual" qpx={56} />
      <Stamp from={END + 20} to={t.total + 1} text="FREE" y={600} x={880} size={64} rot={14} pad="8px 26px" />

      {[0, 1, 2, 3, 4, 5].map((i) => <Fx key={i} n="tick2" at={K.secret - 6 + i * 5} v={0.22} />)}
      <Sx n="ding" at={K.secret + 30} v={0.4} />
      <Fx n="thunk" at={K.sips} v={0.35} />
      <Sx n="whoosh" at={K.host + 4} v={0.35} />
      {Array.from({ length: 12 }, (_, i) => <Sx key={i} n="tick" at={K.host + 12 + i * 4} v={0.12} />)}
      <Sx n="underdog" at={K.underdog} v={0.55} />
      <Sx n="whoosh" at={K.show} v={0.4} />
      <Fx n="slosh" at={K.show + 10} v={0.3} />
      <Fx n="splash" at={LEO_FALL + 4} v={0.5} />
      <Fx n="buzzer" at={LEO_FALL + 6} v={0.3} />
      <Sx n="whoosh" at={MAYA_AT} v={0.35} />
      <Sx n="ding" at={K.odds - 40} v={0.45} />
      {[0, 1, 2, 3].map((i) => <Sx key={i} n="pop" at={K.odds + i * 4} v={0.3} />)}
      <Fx n="boom" at={K.win} v={0.45} />
      <Sx n="jackpot" at={K.win + 2} v={0.5} />
      {[0, 1, 2].map((i) => <Fx key={i} n="gulp" at={K.drinks + 4 + i * 14} v={0.4} />)}
      <Sx n="fanfare" at={END + 6} v={0.3} />
      <Fx n="thunk" at={END + 20} v={0.4} />
      <Audio src={staticFile('music/snack_bed.wav')} volume={duck} name="score" />
      <Audio src={staticFile('vo/u_U15.wav')} volume={1} name="voice-over" />
    </AbsoluteFill>
  );
};
