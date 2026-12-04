// Test 9: "The bottle flip king" — a pregame reel about what's at stake (points vs sips).
// Challenge: bank prompt physical-15to512 "Bottle flip — first to land one wins!" (plays in Classic AND Party).
// Its own look: a warm night kitchen, six friends behind the counter (code-drawn, front-facing), and a big
// tabletop close-up for the flips. Plan + what each variant tests: reel-research/tests/TEST9_party.md
//
// Story: Leo calls himself the bottle-flip king; Maya has never flipped a bottle. Sam, Ava and Jordan back Leo,
// only Priya backs Maya (25% -> UNDERDOG x3). Leo misses twice; Maya lands it first try.
//   Classic (A): Maya and Priya score x3.
//   Party (B, C): the app's real Party scoring — Leo and the three doubters each DRINK 3 SIPS (src/game/scoring.ts:
//   the loser and wrong calls drink `multiplier` sips; multiplier = 3 when the underdog wins).
// Party variants are organic-only, 18+, plain cups (no bottles, brands or amounts), "any drink counts" (app wording).
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, Sequence } from 'remotion';
import { Audio } from '@remotion/media';
import { Sfx } from '../components/Sfx';
import { Avatar } from '../components/Avatar';
import { Rays, UnderdogBurst } from '../components/UnderdogBurst';
import { ChunkyButton } from '../components/ChunkyButton';
import { Background } from '../components/Background';
import { art, CATEGORY_INFO, type Animal } from '../brand/assets';
import { colors, fonts } from '../brand/theme';
import { DUR, EASE, SPRING, TYPE } from '../brand/motionTokens';

export type PartyVariant = { stakes: 'points' | 'sips'; hook: string[]; hookPx: number };
export const PARTY_VARIANTS: Record<string, PartyVariant> = {
  'T9A-Points': { stakes: 'points', hook: ['he called himself', 'the bottle flip king.'], hookPx: 100 },
  'T9B-Sips': { stakes: 'sips', hook: ['he called himself', 'the bottle flip king.'], hookPx: 100 },
  'T9C-SipsFirst': { stakes: 'sips', hook: ['bet wrong?', 'drink 3 sips. 🍺'], hookPx: 112 },
};

/** Timeline (frames @30 fps). Keep in sync with reel-research/tools/party_audio.py. */
export const PARTY_T = {
  hookEnd: 90, faceoff: 90, card: 190, bets: 330, rule: 440, stakes: 545, flips: 630,
  leo1: 650, leo2: 700, maya: 748, mayaLand: 790, payoff: 800, burstEnd: 850, end: 960, total: 1110,
};
export const PARTY_DURATION = PARTY_T.total;
const T = PARTY_T;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const lin = (f: number, a: number, b: number, c = 0, d = 1, easing?: (t: number) => number) => interpolate(f, [a, b], [c, d], { ...clamp, easing });
const INK = '#1b1430';
const stroke = (px: number) => ({ WebkitTextStroke: `${px}px ${colors.ink}`, paintOrder: 'stroke fill' } as React.CSSProperties);
const Fx: React.FC<{ n: string; at: number; v?: number }> = ({ n, at, v = 0.8 }) => <Audio src={staticFile(`reelsfx/${n}.wav`)} from={at} volume={v} name={`fx: ${n}`} />;

// ─── People ─────────────────────────────────────────────────────────────────────────────────
type Hair = 'quiff' | 'puff' | 'ginger' | 'short' | 'pony' | 'long';
type Who = 'Sam' | 'Ava' | 'Leo' | 'Maya' | 'Priya' | 'Jordan';
type Face = 'neutral' | 'smug' | 'nervous' | 'shock' | 'grin' | 'sad' | 'drink' | 'cheer';
const PEOPLE: Record<Who, { x: number; front?: boolean; skin: string; hair: Hair; hairC: string; top: string; cup: string; animal: Animal }> = {
  Sam: { x: 110, skin: '#f2c7a5', hair: 'ginger', hairC: '#c4622d', top: '#3b6fd8', cup: '#ff5d5d', animal: 'bear' },
  Ava: { x: 420, skin: '#e9b48c', hair: 'pony', hairC: '#4a2c1a', top: colors.pink, cup: '#3ddc97', animal: 'panda' },
  Leo: { x: 280, front: true, skin: '#c98d62', hair: 'quiff', hairC: '#1c1412', top: '#ffb020', cup: '#4cc9f0', animal: 'dog' },
  Maya: { x: 720, front: true, skin: '#7a4a2e', hair: 'puff', hairC: '#1f1410', top: colors.green, cup: '#ffc23d', animal: 'flamingo' },
  Priya: { x: 935, skin: '#b5784f', hair: 'long', hairC: '#140d0d', top: '#8b6cff', cup: '#ff5fa2', animal: 'fox' },
  Jordan: { x: 655, skin: '#8d5a3b', hair: 'short', hairC: '#1c1412', top: colors.cyan, cup: '#ff8a3d', animal: 'owl' },
};
const ORDER: Who[] = ['Sam', 'Ava', 'Leo', 'Maya', 'Priya', 'Jordan'];
const DRINKERS: Who[] = ['Sam', 'Ava', 'Leo', 'Jordan'];
const COUNTER = 1500; // front counter top (y)
const BACK = 1250; // back counter top (y), behind the challengers
const base = (w: Who) => (PEOPLE[w].front ? COUNTER : BACK);
const scaleOf = (w: Who) => (PEOPLE[w].front ? 1.6 : 1.0);
const headTop = (w: Who) => base(w) - 235 * scaleOf(w);

const HairBack: React.FC<{ h: Hair; c: string }> = ({ h, c }) => {
  if (h === 'puff') return <circle cx={0} cy={-170} r={84} fill={c} />;
  if (h === 'long') return <rect x={-66} y={-200} width={132} height={190} rx={50} fill={c} />;
  if (h === 'pony') return <circle cx={-66} cy={-150} r={30} fill={c} />;
  return null;
};
const HairFront: React.FC<{ h: Hair; c: string }> = ({ h, c }) => {
  switch (h) {
    case 'quiff': return <path d="M -56 -168 Q -50 -232 10 -226 Q 60 -240 58 -170 Q 30 -196 -8 -188 Q -40 -190 -56 -168 Z" fill={c} />;
    case 'ginger': return <path d="M -58 -160 Q -60 -222 0 -218 Q 62 -222 58 -160 Q 20 -186 -20 -178 Q -44 -176 -58 -160 Z" fill={c} />;
    case 'short': return <g fill={c}>{[-40, -16, 10, 34].map((x, i) => <circle key={i} cx={x} cy={-200 + (i % 2) * 6} r={22} />)}</g>;
    case 'pony': return <path d="M -58 -150 Q -56 -220 4 -214 Q 60 -216 58 -156 Q 0 -196 -58 -150 Z" fill={c} />;
    case 'long': return <path d="M -60 -140 Q -58 -222 0 -218 Q 58 -222 60 -140 Q 40 -190 0 -192 Q -40 -190 -60 -140 Z" fill={c} />;
    case 'puff': return <path d="M -54 -168 Q 0 -200 54 -168 Q 0 -184 -54 -168 Z" fill={c} />;
  }
};

/** Front-facing bust behind the counter. Local (0,0) = centre of the counter top under them. */
const Person: React.FC<{ who: Who; face: Face; holding?: 'bottle' | 'cup' | null; cupLift?: number; seed: number }> = ({ who, face, holding, cupLift = 0, seed }) => {
  const f = useCurrentFrame();
  const p = PEOPLE[who];
  const bob = Math.sin(f / 18 + seed) * 3 + (face === 'cheer' ? -Math.abs(Math.sin(f / 4)) * 16 : 0);
  const blink = (f + seed * 37) % 97 < 3 && face !== 'drink';
  const eyeRy = blink ? 1.5 : face === 'shock' ? 10 : face === 'smug' ? 4 : 7;
  const brow = {
    neutral: ['M -32 -178 L -10 -176', 'M 10 -176 L 32 -178'], smug: ['M -32 -176 L -10 -176', 'M 10 -186 L 32 -182'],
    nervous: ['M -32 -172 L -10 -180', 'M 10 -180 L 32 -172'], shock: ['M -32 -186 L -10 -190', 'M 10 -190 L 32 -186'],
    grin: ['M -32 -180 L -10 -182', 'M 10 -182 L 32 -180'], sad: ['M -32 -174 L -10 -182', 'M 10 -182 L 32 -174'],
    drink: ['M -32 -178 L -10 -176', 'M 10 -176 L 32 -178'], cheer: ['M -32 -184 L -10 -188', 'M 10 -188 L 32 -184'],
  }[face];
  const mouth = {
    neutral: <path d="M -12 -118 h 24" strokeWidth={6} strokeLinecap="round" />,
    smug: <path d="M -14 -120 q 16 10 30 -6" strokeWidth={6} strokeLinecap="round" fill="none" />,
    nervous: <path d="M -16 -116 q 8 -8 16 0 q 8 8 16 0" strokeWidth={5} strokeLinecap="round" fill="none" />,
    shock: <ellipse cx={0} cy={-114} rx={11} ry={15} fill="#5a1020" strokeWidth={5} />,
    grin: <path d="M -24 -126 q 24 34 48 0 Z" fill="#fff" strokeWidth={5} />,
    sad: <path d="M -16 -110 q 16 -14 32 0" strokeWidth={6} strokeLinecap="round" fill="none" />,
    drink: null,
    cheer: <path d="M -24 -126 q 24 38 48 0 Z" fill="#fff" strokeWidth={5} />,
  }[face];
  const arms = face === 'cheer';
  return (
    <g transform={`translate(${p.x} ${base(who) + bob}) scale(${scaleOf(who)})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <HairBack h={p.hair} c={p.hairC} />
      <rect x={-84} y={-86} width={168} height={140} rx={56} fill={p.top} />
      <rect x={-16} y={-100} width={32} height={22} fill={p.skin} />
      {arms && <>
        <path d="M -70 -60 L -104 -170" stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d="M -70 -60 L -104 -170" stroke={p.top} strokeWidth={28} strokeLinecap="round" />
        <path d="M 70 -60 L 104 -170" stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d="M 70 -60 L 104 -170" stroke={p.top} strokeWidth={28} strokeLinecap="round" />
        <circle cx={-106} cy={-182} r={18} fill={p.skin} /><circle cx={106} cy={-182} r={18} fill={p.skin} />
      </>}
      <circle cx={0} cy={-150} r={58} fill={p.skin} />
      <circle cx={-58} cy={-146} r={12} fill={p.skin} /><circle cx={58} cy={-146} r={12} fill={p.skin} />
      <HairFront h={p.hair} c={p.hairC} />
      {face === 'drink'
        ? <><path d="M -30 -156 q 9 -7 18 0" strokeWidth={5} fill="none" /><path d="M 12 -156 q 9 -7 18 0" strokeWidth={5} fill="none" /></>
        : <><ellipse cx={-21} cy={-154} rx={6} ry={eyeRy} fill={INK} stroke="none" /><ellipse cx={21} cy={-154} rx={6} ry={eyeRy} fill={INK} stroke="none" /></>}
      <path d={brow[0]} strokeWidth={6} strokeLinecap="round" fill="none" /><path d={brow[1]} strokeWidth={6} strokeLinecap="round" fill="none" />
      <circle cx={-34} cy={-128} r={10} fill="#ff8a8a" stroke="none" opacity={0.35} /><circle cx={34} cy={-128} r={10} fill="#ff8a8a" stroke="none" opacity={0.35} />
      {mouth}
      {(face === 'nervous' || face === 'shock') && <path d="M 52 -196 q 8 14 0 18 q -8 -4 0 -18 Z" fill="#bfe9ff" strokeWidth={3} />}
      {holding === 'bottle' && <g transform="translate(66 -150) rotate(14)"><Bottle /></g>}
      {holding === 'cup' && (
        <g transform={`translate(${interpolate(cupLift, [0, 1], [56, 14])} ${interpolate(cupLift, [0, 1], [-2, -112])}) rotate(${cupLift * -28})`}>
          <path d="M -28 -64 L -20 0 L 20 0 L 28 -64 Z" fill={p.cup} /><path d="M -28 -64 L 28 -64" strokeWidth={8} stroke="#fff" />
          <circle cx={30} cy={-24} r={16} fill={p.skin} />
        </g>
      )}
    </g>
  );
};

/** A plastic water bottle, ~1/3 full. (0,0) = bottom centre; drawn upright at scale 1 (h 220). */
const Bottle: React.FC<{ s?: number }> = ({ s = 0.42 }) => (
  <g transform={`scale(${s})`} stroke={INK} strokeWidth={8 / s * 0.42} strokeLinejoin="round">
    <path d="M -64 0 L -64 -270 Q -64 -320 -30 -350 L -30 -380 L 30 -380 L 30 -350 Q 64 -320 64 -270 L 64 0 Q 0 14 -64 0 Z" fill="rgba(210,238,255,0.85)" />
    <path d="M -60 -4 L -60 -110 L 60 -110 L 60 -4 Q 0 8 -60 -4 Z" fill="#59b8ff" stroke="none" />
    <rect x={-66} y={-230} width={132} height={70} fill="#ff5d5d" />
    <rect x={-34} y={-412} width={68} height={40} rx={8} fill="#3b6fd8" />
    <path d="M -40 -250 L -40 -60" stroke="rgba(255,255,255,0.8)" strokeWidth={10} strokeLinecap="round" />
  </g>
);

// ─── The room ───────────────────────────────────────────────────────────────────────────────
const Kitchen: React.FC<{ dim?: number }> = ({ dim = 0 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#123c46" /><stop offset="1" stopColor="#0c2a33" /></linearGradient>
        <radialGradient id="lamp" cx="0.5" cy="0" r="0.8"><stop offset="0" stopColor="#ffcf7a" stopOpacity={0.55} /><stop offset="1" stopColor="#ffcf7a" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#wall)" />
      {/* window with the city at night */}
      <rect x={560} y={820} width={420} height={330} rx={16} fill="#0a1830" stroke="#3a5a66" strokeWidth={14} />
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={580 + (i * 37) % 380} y={940 + ((i * 53) % 190)} width={14} height={20} fill="#ffd27a" opacity={0.35 + 0.5 * ((i * 7 + Math.floor(f / 20)) % 5 === 0 ? 0 : 1)} />)}
      <path d="M 770 820 V 1150 M 560 985 H 980" stroke="#3a5a66" strokeWidth={10} />
      {/* shelves + cabinets */}
      <rect x={70} y={820} width={400} height={18} fill="#c99a6b" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={100 + i * 90} y={760} width={56} height={60} rx={10} fill={['#ff5d5d', '#3ddc97', '#ffc23d', '#8b6cff'][i]} stroke={INK} strokeWidth={5} opacity={0.75} />)}
      {/* pendant lamps */}
      {[260, 820].map((x, i) => (
        <g key={i}>
          <path d={`M ${x} 0 V 700`} stroke="#0a1216" strokeWidth={6} />
          <path d={`M ${x - 60} 760 Q ${x} 680 ${x + 60} 760 Z`} fill="#ffb020" stroke={INK} strokeWidth={5} />
          <ellipse cx={x} cy={1200} rx={420} ry={500} fill="url(#lamp)" opacity={0.6 + 0.05 * Math.sin(f / 9 + i)} />
        </g>
      ))}
      {/* string lights */}
      <path d="M 0 610 Q 270 690 540 620 Q 810 690 1080 610" stroke="#0a1216" strokeWidth={4} fill="none" />
      {Array.from({ length: 13 }, (_, i) => { const x = i * 90; const y = 610 + 60 * Math.sin((i / 6) * Math.PI) * (i % 6 === 0 ? 0 : 1) * 0.8; return <circle key={i} cx={x} cy={y + 10} r={10} fill={['#ffd27a', '#ff5fa2', '#4cc9f0'][i % 3]} opacity={0.6 + 0.4 * Math.sin(f / 7 + i)} />; })}
      {dim > 0 && <rect width={1080} height={1920} fill="#000" opacity={dim} />}
    </svg>
  );
};

const BackCounter: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
    <rect x={-10} y={BACK - 4} width={1100} height={30} fill="#c9a77e" stroke={INK} strokeWidth={5} />
    <rect x={-10} y={BACK + 26} width={1100} height={400} fill="#5c3a20" stroke={INK} strokeWidth={5} />
  </svg>
);
const Counter: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
    <rect x={-10} y={COUNTER - 6} width={1100} height={46} fill="#e8c9a0" stroke={INK} strokeWidth={6} />
    <rect x={-10} y={COUNTER + 40} width={1100} height={600} fill="#7a4e2d" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${i * 260 + 40} ${COUNTER + 70} V 1920`} stroke="#5c3a20" strokeWidth={6} />)}
  </svg>
);

// ─── Words + UI ─────────────────────────────────────────────────────────────────────────────
const Line: React.FC<{ text: string; from: number; to: number; top?: number; px?: number }> = ({ text, from, to, top = 300, px = 66 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.pop });
  const out = lin(f, to - DUR.exit, to, 1, 0, EASE.exit);
  return (
    <div style={{ position: 'absolute', top, left: 70, width: 850, textAlign: 'center', transform: `scale(${s})`, opacity: out }}>
      <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, lineHeight: 1.1, color: '#fff', ...stroke(7), textShadow: '0 6px 0 rgba(0,0,0,.35)' }}>
        {text.split(/(\*[^*]+\*)/).map((p, i) => p.startsWith('*') ? <span key={i} style={{ color: TYPE.captionActive }}>{p.slice(1, -1)}</span> : p)}
      </span>
    </div>
  );
};

const Hook: React.FC<{ v: PartyVariant }> = ({ v }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f >= T.hookEnd) return null;
  const out = lin(f, T.hookEnd - DUR.exit, T.hookEnd, 1, 0, EASE.exit);
  return (
    <div style={{ position: 'absolute', top: 300, left: 70, width: 850, textAlign: 'center', opacity: out }}>
      {v.hook.map((l, i) => {
        const s = i === 0 ? 1 : spring({ frame: f - 20, fps, config: SPRING.snap });
        return <div key={i} style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: v.hookPx, lineHeight: 1.04, color: i === 1 ? colors.gold : '#fff', ...stroke(TYPE.strokePx), textShadow: '0 8px 0 rgba(0,0,0,.35)', transform: `scale(${s})`, opacity: s > 0.01 ? 1 : 0 }}>{l}</div>;
      })}
    </div>
  );
};

const Bubble: React.FC<{ text: string; from: number; to: number; x: number; y: number; tone?: 'white' | 'gold' }> = ({ text, from, to, x, y, tone = 'white' }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.bubble });
  const bg = tone === 'gold' ? colors.gold : '#fff';
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${s})`, transformOrigin: '50% 100%' }}>
      <div style={{ padding: '18px 30px', background: bg, borderRadius: 32, border: `5px solid ${INK}`, fontFamily: fonts.body, fontWeight: 800, fontSize: 48, color: colors.ink, whiteSpace: 'nowrap' }}>{text}</div>
      <div style={{ position: 'absolute', bottom: -20, left: '50%', marginLeft: -16, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `22px solid ${INK}` }} />
    </div>
  );
};

const Panel: React.FC<{ from: number; to: number; top?: number; children: React.ReactNode }> = ({ from, to, top = 470, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.pop });
  const out = lin(f, to - DUR.exit, to, 1, 0, EASE.exit);
  return <div style={{ position: 'absolute', left: 70, top, width: 850, display: 'flex', justifyContent: 'center', transform: `scale(${s * (0.85 + 0.15 * out)})`, opacity: out }}>{children}</div>;
};

const ModeTag: React.FC<{ v: PartyVariant }> = ({ v }) => (
  <span style={{ padding: '6px 20px', borderRadius: 999, background: v.stakes === 'sips' ? '#ff5d5d' : '#3b6fd8', color: '#fff', fontFamily: fonts.body, fontWeight: 800, fontSize: 40, border: `4px solid ${INK}` }}>
    {v.stakes === 'sips' ? '🍺 PARTY MODE · 18+' : '🏆 CLASSIC · points'}
  </span>
);

const FaceOffCard: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const vs = spring({ frame: f - T.faceoff - 10, fps, config: SPRING.snap });
  const side = (who: Who, col: string) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <Avatar animal={PEOPLE[who].animal} size={190} mood={who === 'Maya' ? 'sad' : 'happy'} bobAmount={6} swayDegrees={2} />
      <span style={{ padding: '6px 26px', borderRadius: 999, background: col, border: `5px solid ${INK}`, fontFamily: fonts.display, fontWeight: 800, fontSize: 54, color: '#fff' }}>{who}</span>
    </div>
  );
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
      {side('Leo', colors.pink)}
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 96, color: colors.gold, ...stroke(8), transform: `scale(${vs})` }}>VS</div>
      {side('Maya', colors.cyanLip)}
    </div>
  );
};

const PROMPT = 'Bottle flip — first to land one wins!';
const ChallengeCard: React.FC<{ v: PartyVariant }> = ({ v }) => {
  const info = CATEGORY_INFO.physical;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
      <ModeTag v={v} />
      <div style={{ width: 830, background: '#fff', borderRadius: 34, border: `8px solid ${info.color}`, padding: '26px 34px', boxShadow: '0 12px 0 #1f9a63', display: 'flex', gap: 24, alignItems: 'center' }}>
        <Img src={art.category('physical')} style={{ width: 130, height: 130, flexShrink: 0 }} />
        <div>
          <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 34, color: '#1f9a63', letterSpacing: '0.12em' }}>PHYSICAL</div>
          <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 70, color: colors.ink, lineHeight: 1.04 }}>{PROMPT}</div>
        </div>
      </div>
    </div>
  );
};

const BETS: { who: Who; on: 'Leo' | 'Maya'; at: number }[] = [
  { who: 'Sam', on: 'Leo', at: T.bets + 12 }, { who: 'Ava', on: 'Leo', at: T.bets + 22 }, { who: 'Jordan', on: 'Leo', at: T.bets + 32 },
  { who: 'Priya', on: 'Maya', at: T.bets + 66 },
];
const BetBoard: React.FC<{ v: PartyVariant }> = ({ v }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stamp = lin(f, T.rule + 4, T.rule + 4 + DUR.slam, 0, 1, EASE.slam);
  const col = (who: 'Leo' | 'Maya') => {
    const n = BETS.filter((b) => b.on === who && f >= b.at).length;
    const all = BETS.filter((b) => f >= b.at).length;
    const dog = who === 'Maya' && f >= T.rule + 4;
    return (
      <div style={{ flex: 1, background: dog ? 'rgba(255,194,61,0.2)' : 'rgba(0,0,0,0.35)', border: `5px solid ${dog ? colors.gold : who === 'Leo' ? colors.pink : colors.cyan}`, borderRadius: 30, padding: 18, position: 'relative', boxShadow: dog ? `0 0 ${30 + 10 * Math.sin(f / 4)}px rgba(255,194,61,.6)` : undefined }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar animal={PEOPLE[who].animal} size={96} bobAmount={0} swayDegrees={0} flat mood="happy" />
          <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: '#fff' }}>{who}</div>
          <div style={{ marginLeft: 'auto', fontFamily: fonts.display, fontWeight: 800, fontSize: 62, color: dog ? colors.gold : '#fff' }}>{all ? `${Math.round((n / all) * 100)}%` : ''}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12, minHeight: 140 }}>
          {BETS.filter((b) => b.on === who).map((b) => {
            if (f < b.at) return null;
            const s = spring({ frame: f - b.at, fps, config: SPRING.land });
            return (
              <div key={b.who} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${(1 - s) * -70}px) scale(${0.6 + 0.4 * Math.min(1, s)})`, opacity: Math.min(1, s * 2) }}>
                <Avatar animal={PEOPLE[b.who].animal} size={92} bobAmount={0} swayDegrees={0} flat />
                <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#fff' }}>{b.who}</div>
              </div>
            );
          })}
        </div>
        {dog && <div style={{ position: 'absolute', top: -34, left: '50%', transform: `translateX(-50%) scale(${2 - stamp}) rotate(-6deg)`, opacity: stamp, background: colors.gold, color: colors.ink, fontFamily: fonts.display, fontWeight: 800, fontSize: 44, padding: '4px 18px', borderRadius: 14, whiteSpace: 'nowrap', border: `4px solid ${INK}` }}>UNDERDOG</div>}
      </div>
    );
  };
  return (
    <div style={{ width: 850, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34 }}>
      <ModeTag v={v} />
      <div style={{ display: 'flex', gap: 20, width: '100%' }}>{col('Leo')}{col('Maya')}</div>
    </div>
  );
};

// ─── The flips (tabletop close-up) ──────────────────────────────────────────────────────────
type Outcome = 'side-left' | 'side-right' | 'upright';
const flipPose = (f: number, at: number, dur: number, out: Outcome) => {
  if (f < at) return { y: 0, rot: 0, landed: false };
  const k = (f - at) / dur;
  if (k < 1) {
    const spin = out === 'upright' ? 360 : out === 'side-left' ? -300 : 420;
    return { y: -620 * Math.sin(Math.PI * k), rot: spin * EASE.out(k), landed: false };
  }
  const after = f - at - dur;
  if (out === 'upright') return { y: 0, rot: 360 + 9 * Math.exp(-after / 6) * Math.sin(after * 1.2), landed: true };
  const fall = out === 'side-left' ? -90 : 90;
  const bounce = Math.abs(Math.sin(after * 0.5)) * 40 * Math.exp(-after / 5);
  return { y: -bounce, rot: (out === 'side-left' ? -300 : 420) + (fall - ((out === 'side-left' ? -300 : 420) % 360)) * Math.min(1, after / 5), landed: true };
};

const FlipScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leo = f < T.maya - 6;
  const atk = leo ? (f < T.leo2 - 4 ? { at: T.leo1, out: 'side-left' as Outcome, n: 1 } : { at: T.leo2, out: 'side-right' as Outcome, n: 2 }) : { at: T.maya, out: 'upright' as Outcome, n: 1 };
  const dur = leo ? 20 : T.mayaLand - T.maya; // Maya's flip plays in slow motion
  const p = flipPose(f, atk.at, dur, atk.out);
  const punch = lin(f, T.mayaLand, T.mayaLand + 4, 1, 1.08) * lin(f, T.mayaLand + 4, T.mayaLand + 10, 1, 1 / 1.08);
  const shake = f >= atk.at + dur && f < atk.at + dur + 8 && atk.out !== 'upright' ? Math.sin(f * 9) * 10 : 0;
  const name = leo ? 'Leo' : 'Maya';
  const tag = spring({ frame: f - (leo ? T.flips : T.maya - 6), fps, config: SPRING.snap });
  const result = p.landed ? (atk.out === 'upright' ? 'LANDED IT!' : '✗ miss') : null;
  const resS = spring({ frame: f - atk.at - dur, fps, config: SPRING.snap });
  return (
    <AbsoluteFill style={{ transform: `translateX(${shake}px) scale(${punch})`, transformOrigin: '540px 1300px' }}>
      <Kitchen dim={0.45} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <path d="M -20 1300 L 1100 1300 L 1100 1920 L -20 1920 Z" fill="#e8c9a0" stroke={INK} strokeWidth={8} />
        {[1400, 1520, 1680].map((y, i) => <path key={i} d={`M -20 ${y} Q 540 ${y - 20} 1100 ${y}`} stroke="#d1ad80" strokeWidth={6} fill="none" />)}
        <ellipse cx={495} cy={1352} rx={170 - Math.min(60, -p.y / 8)} ry={26} fill="rgba(0,0,0,0.25)" />
        <g transform={`translate(495 ${1350 + p.y}) rotate(${p.rot} 0 -${atk.out === 'upright' || !p.landed ? 150 : 60})`}>
          <Bottle s={1} />
        </g>
        {f >= T.mayaLand && f < T.mayaLand + 30 && Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2, r = 260 + (f - T.mayaLand) * 14;
          return <path key={i} d={`M ${495 + Math.cos(a) * r * 0.7} ${1150 + Math.sin(a) * r * 0.7} L ${495 + Math.cos(a) * r} ${1150 + Math.sin(a) * r}`} stroke={colors.gold} strokeWidth={14} strokeLinecap="round" opacity={lin(f, T.mayaLand, T.mayaLand + 30, 1, 0)} />;
        })}
      </svg>
      <div style={{ position: 'absolute', top: 470, left: 70, width: 850, display: 'flex', justifyContent: 'center', transform: `scale(${tag})` }}>
        <span style={{ padding: '8px 30px', borderRadius: 999, background: leo ? colors.pink : colors.cyanLip, border: `6px solid ${INK}`, fontFamily: fonts.display, fontWeight: 800, fontSize: 64, color: '#fff' }}>{name}{leo ? ` · try ${atk.n}` : ' · first try'}</span>
      </div>
      {result && (
        <div style={{ position: 'absolute', top: 600, left: 70, width: 850, textAlign: 'center', transform: `scale(${resS}) rotate(${atk.out === 'upright' ? -4 : 4}deg)` }}>
          <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: atk.out === 'upright' ? 120 : 96, color: atk.out === 'upright' ? colors.gold : colors.red, ...stroke(9) }}>{result}</span>
        </div>
      )}
      {!leo && f < T.mayaLand && <div style={{ position: 'absolute', top: 640, left: 70, width: 850, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 64, color: '#fff', ...stroke(7) }}>slow-mo…</div>}
    </AbsoluteFill>
  );
};

// ─── Payoff on the counter ──────────────────────────────────────────────────────────────────
const SipCounter: React.FC<{ x: number; y: number; start: number }> = ({ x, y, start }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < start) return null;
  const n = Math.min(3, 1 + Math.floor((f - start) / 18));
  const s = spring({ frame: f - start - (n - 1) * 18, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left: x - 70, top: y, width: 140, textAlign: 'center', transform: `scale(${0.8 + 0.2 * s})` }}>
      <span style={{ background: '#fff', border: `5px solid ${INK}`, borderRadius: 999, padding: '4px 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: '#d8343f' }}>{n}/3</span>
    </div>
  );
};

const PointsBadge: React.FC<{ x: number; y: number; at: number; text: string; good: boolean }> = ({ x, y, at, text, good }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left: x - 80, top: y - (good ? (f - at) * 0.3 : 0), width: 160, textAlign: 'center', transform: `scale(${s}) rotate(${good ? -6 : 0}deg)`, opacity: good ? 1 : 0.85 }}>
      <span style={{ background: good ? colors.magenta : '#555', border: `5px solid ${INK}`, borderRadius: 16, padding: '2px 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: good ? 54 : 44, color: '#fff' }}>{text}</span>
    </div>
  );
};

const Banner: React.FC<{ text: string; from: number; to: number; color: string }> = ({ text, from, to, color }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.snap });
  return (
    <div style={{ position: 'absolute', top: 560, left: 70, width: 850, display: 'flex', justifyContent: 'center', transform: `scale(${s}) rotate(-3deg)` }}>
      <span style={{ background: color, border: `7px solid ${INK}`, borderRadius: 26, padding: '10px 36px', fontFamily: fonts.display, fontWeight: 800, fontSize: 84, color: '#fff', whiteSpace: 'nowrap', boxShadow: '0 10px 0 rgba(0,0,0,.35)' }}>{text}</span>
    </div>
  );
};

const EndScene: React.FC<{ v: PartyVariant }> = ({ v }) => {
  const f = useCurrentFrame() - T.end;
  const { fps } = useVideoConfig();
  if (f < 0) return null;
  const p = (d: number, cfg: { stiffness: number; damping: number; mass: number } = SPRING.pop) => spring({ frame: f - d, fps, config: cfg });
  const cast: Animal[] = ['dog', 'flamingo', 'bear', 'panda', 'fox', 'owl'];
  const sips = v.stakes === 'sips';
  return (
    <AbsoluteFill style={{ opacity: lin(f, 0, DUR.crossfade, 0, 1) }}>
      <Background glow="#5a1a9e" seed="party-end" />
      <Rays size={1700} opacity={0.12} />
      <div style={{ position: 'absolute', top: 280, left: 70, width: 850, textAlign: 'center', transform: `scale(${p(0, SPRING.snap)})` }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 76, lineHeight: 1.08, color: colors.gold, ...stroke(8) }}>Who talks the biggest game in your group?</span>
      </div>
      <div style={{ position: 'absolute', top: 470, left: 70, width: 850, display: 'flex', justifyContent: 'center', gap: 8 }}>
        {cast.map((a, i) => <div key={a} style={{ transform: `scale(${p(8 + i * DUR.staggerGroup)})` }}><Avatar animal={a} size={112} mood="happy" offset={i * 0.6} bobAmount={8} swayDegrees={3} /></div>)}
      </div>
      <div style={{ position: 'absolute', top: 600, left: 70, width: 850, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <Img src={art.logo()} style={{ width: 360, transform: `scale(${p(6, SPRING.bubble)})` }} />
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 56, color: '#fff', textAlign: 'center', lineHeight: 1.18, transform: `scale(${p(12)})` }}>Bet on your friends.<br />Back the underdog.</div>
        <div style={{ transform: `scale(${p(18)})` }}><ChunkyButton fontSize={70}>Free to play</ChunkyButton></div>
        <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 44, color: colors.dim, textAlign: 'center', transform: `scale(${p(22)})` }}>Friends join from their browser, no download</div>
        {sips && <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 40, color: '#fff', textAlign: 'center', lineHeight: 1.2, transform: `scale(${p(24)})` }}>Party Mode is 18+, one unlock for the whole room.<br />Any drink counts, non-alcoholic too.</div>}
        <div style={{ transform: `scale(${p(26)})`, background: '#0b0b0f', color: '#fff', border: '3px solid rgba(255,255,255,0.35)', borderRadius: 26, padding: '14px 40px', fontFamily: fonts.body, fontWeight: 700, fontSize: 42, boxShadow: '0 8px 0 #000' }}>App Store</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── The reel ───────────────────────────────────────────────────────────────────────────────
export const PartyFlip: React.FC<{ variant: string }> = ({ variant }) => {
  const v = PARTY_VARIANTS[variant] ?? PARTY_VARIANTS['T9B-Sips'];
  const f = useCurrentFrame();
  const sips = v.stakes === 'sips';
  const inFlips = f >= T.flips && f < T.payoff;
  const paid = f >= T.payoff;
  const drinkStart = (i: number) => T.burstEnd + 4 + i * 6;
  const faceOf = (who: Who): Face => {
    if (paid) {
      if (who === 'Maya' || who === 'Priya') return 'cheer';
      if (sips) return f >= drinkStart(0) && Math.floor((f - drinkStart(DRINKERS.indexOf(who))) / 9) % 2 === 0 && f < T.end - 10 ? 'drink' : 'shock';
      return 'sad';
    }
    if (f < T.faceoff) return who === 'Leo' ? 'smug' : who === 'Maya' ? 'neutral' : 'grin';
    if (f < T.card) return who === 'Leo' ? 'smug' : who === 'Maya' ? 'nervous' : 'neutral';
    if (f < T.rule) return who === 'Maya' ? (f >= BETS[3].at + 4 ? 'grin' : 'sad') : who === 'Priya' && f >= BETS[3].at ? 'smug' : who === 'Leo' ? 'smug' : 'grin';
    return who === 'Maya' ? 'nervous' : who === 'Leo' ? 'smug' : 'neutral';
  };
  const cupLift = (who: Who) => {
    if (!sips || !paid || who === 'Maya' || who === 'Priya') return 0;
    const st = drinkStart(DRINKERS.indexOf(who));
    if (f < st) return 0;
    const k = (f - st) % 18;
    return f - st < 54 ? (k < 9 ? Math.min(1, k / 4) : Math.max(0, 1 - (k - 9) / 4)) : 0;
  };
  const cam = 1 + lin(f, 0, T.flips, 0, 0.09);
  return (
    <AbsoluteFill style={{ background: '#0c2a33', overflow: 'hidden' }}>
      {!inFlips && f < T.end && (
        <AbsoluteFill style={{ transform: `scale(${paid ? 1.02 : cam})`, transformOrigin: '540px 1400px' }}>
          <Kitchen />
          {[false, true].map((front) => (
            <AbsoluteFill key={String(front)}>
              <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
                {ORDER.filter((w) => !!PEOPLE[w].front === front).map((w) => {
                  const holding = w === 'Leo' && f < T.card ? 'bottle' : sips ? 'cup' : null;
                  return <Person key={w} who={w} face={faceOf(w)} holding={holding} cupLift={cupLift(w)} seed={ORDER.indexOf(w) * 3 + 1} />;
                })}
              </svg>
              {front ? <Counter /> : <BackCounter />}
            </AbsoluteFill>
          ))}
          {!sips && <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>{[110, 510, 960].map((x, i) => <g key={i}><ellipse cx={x} cy={COUNTER + 4} rx={70} ry={18} fill="#fff" stroke={INK} strokeWidth={5} /><ellipse cx={x} cy={COUNTER - 6} rx={54} ry={12} fill={['#ffb020', '#ff5d5d', '#3ddc97'][i]} stroke={INK} strokeWidth={4} /></g>)}</svg>}
          {/* name pills on the counter */}
          {ORDER.filter((w) => PEOPLE[w].front || !paid).map((w, i) => (
            <div key={w} style={{ position: 'absolute', left: PEOPLE[w].x - 80, top: PEOPLE[w].front ? base(w) + 18 : headTop(w) - 46, width: 160, textAlign: 'center', transform: `scale(${spring({ frame: f - 2 - i * DUR.staggerGroup, fps: 30, config: SPRING.pop })})` }}>
              <span style={{ padding: '4px 16px', borderRadius: 999, background: '#fff', border: `4px solid ${INK}`, fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: INK }}>{w}</span>
            </div>
          ))}
        </AbsoluteFill>
      )}
      {inFlips && <FlipScene />}
      {!inFlips && f < T.end && <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(6,20,26,.7) 0%, rgba(6,20,26,.35) 40%, rgba(6,20,26,0) 52%)' }} />}

      {/* Words + app UI */}
      <Hook v={v} />
      <Bubble text="watch and learn." from={12} to={T.hookEnd} x={PEOPLE.Leo.x + 150} y={headTop('Leo') + 14} />
      <Line text="the app picks *Leo* vs *Maya*" from={T.faceoff} to={T.card} />
      <Panel from={T.faceoff + 4} to={T.card}><FaceOffCard /></Panel>
      <Bubble text="…how do you hold it?" from={T.faceoff + 40} to={T.card} x={PEOPLE.Maya.x - 40} y={headTop('Maya') - 20} />
      <Panel from={T.card} to={T.bets} top={360}><ChallengeCard v={v} /></Panel>
      <Line text="everyone else *bets* on who wins" from={T.bets} to={T.rule} />
      <Panel from={T.bets} to={T.flips} top={470}><BetBoard v={v} /></Panel>
      <Line text="33% of the vote or less = *UNDERDOG ×3*" from={T.rule} to={T.stakes} />
      <Line text={sips ? 'if she wins, doubters *drink ×3* 🍺' : 'if she wins, her backers score *×3* 🏆'} from={T.stakes} to={T.flips} />
      <Bubble text="watch and learn." from={T.flips + 2} to={T.leo1} x={540} y={1250} />

      {paid && f < T.burstEnd && (
        <div style={{ position: 'absolute', left: 70, top: 250, width: 850, height: 560, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', transform: 'scale(0.62)' }}><Rays size={1200} opacity={0.25} /><Sequence from={T.payoff} layout="none"><UnderdogBurst /></Sequence></div>
        </div>
      )}
      {sips ? (
        <>
          <Line text="Leo *and* everyone who doubted her…" from={T.burstEnd} to={T.end} top={300} px={64} />
          <Banner text="🍺 DRINK 3 SIPS" from={T.burstEnd + 4} to={T.end} color="#d8343f" />
          {(['Sam', 'Ava', 'Leo', 'Jordan'] as Who[]).map((w) => <SipCounter key={w} x={PEOPLE[w].x} y={headTop(w) - 70} start={drinkStart(DRINKERS.indexOf(w))} />)}
          <PointsBadge x={PEOPLE.Maya.x} y={COUNTER - 110} at={T.burstEnd + 6} text="×3" good />
          <PointsBadge x={PEOPLE.Priya.x} y={headTop('Priya') - 70} at={T.burstEnd + 10} text="×3" good />
        </>
      ) : (
        <>
          <Line text="Maya *and* Priya both score *×3*" from={T.burstEnd} to={T.end} top={300} px={66} />
          <Banner text="+3 POINTS EACH 🏆" from={T.burstEnd + 4} to={T.end} color={colors.magenta} />
          <PointsBadge x={PEOPLE.Maya.x} y={COUNTER - 110} at={T.burstEnd + 6} text="+3" good />
          <PointsBadge x={PEOPLE.Priya.x} y={headTop('Priya') - 70} at={T.burstEnd + 10} text="+3" good />
          {(['Sam', 'Ava', 'Leo', 'Jordan'] as Who[]).map((w, i) => <PointsBadge key={w} x={PEOPLE[w].x} y={headTop(w) - 70} at={T.burstEnd + 14 + i * 4} text="0" good={false} />)}
        </>
      )}

      <EndScene v={v} />

      {/* ── Sound ── */}
      <Audio src={staticFile('music/party_bed.wav')} volume={(fr) => (fr >= T.maya && fr < T.payoff ? 0.1 : 0.17)} name="score" />
      <Sfx name="pop" at={12} volume={0.6} />
      <Sfx name="whoosh" at={T.faceoff} volume={0.6} />
      <Sfx name="pop" at={T.faceoff + 40} volume={0.5} />
      <Sfx name="reveal" at={T.card} volume={0.6} />
      {BETS.map((b) => <Sfx key={b.who} name="coin" at={b.at} volume={0.6} />)}
      <Sfx name="underdog" at={T.rule + 4} volume={0.8} />
      <Sfx name="riser" at={T.stakes} volume={0.5} />
      <Fx n="swoosh2" at={T.leo1} v={0.8} /><Fx n="clatter" at={T.leo1 + 20} v={0.9} /><Sfx name="lose" at={T.leo1 + 22} volume={0.5} />
      <Fx n="swoosh2" at={T.leo2} v={0.8} /><Fx n="clatter" at={T.leo2 + 20} v={0.9} /><Sfx name="lose" at={T.leo2 + 22} volume={0.5} />
      <Sfx name="drumroll" at={T.maya - 6} volume={0.6} />
      <Fx n="swoosh2" at={T.maya} v={0.6} />
      <Fx n="thunk" at={T.mayaLand} v={1} />
      <Sfx name="jackpot" at={T.payoff} volume={0.8} />
      <Sfx name="fanfare" at={T.payoff + 6} volume={0.6} />
      {sips
        ? (['Sam', 'Ava', 'Leo', 'Jordan'] as Who[]).flatMap((w) => [0, 1, 2].map((k) => <Fx key={`${w}${k}`} n="gulp" at={drinkStart(DRINKERS.indexOf(w)) + 4 + k * 18} v={0.35} />))
        : [0, 1].map((i) => <Sfx key={i} name="coin" at={T.burstEnd + 6 + i * 4} volume={0.6} />)}
      <Sfx name="pop" at={T.end} volume={0.6} />
    </AbsoluteFill>
  );
};
