// Test 8: "Don't spill the water" — the wall-sit-with-a-full-glass challenge (bank prompt physical-054xj3h).
// Its own look: a dark, cinematic close-up of a brim-full glass (cold open), then a bright split-screen
// hallway duel drawn entirely in code. Plan + what each variant tests: reel-research/tests/TEST8_water.md
//
// Story: Ava is the favourite (3 friends bet on her: "they all believed in you"). Jordan is the underdog
// (only Leo backs him, 25% -> UNDERDOG x3). Ava spills; Jordan and Leo score x3.
// The ONE thing the variants change: when the viewer finds out whether she spills.
import { AbsoluteFill, interpolate, random, spring, Sequence, useCurrentFrame, useVideoConfig, staticFile } from 'remotion';
import { Audio } from '@remotion/media';
import { Img } from 'remotion';
import { Sfx } from '../components/Sfx';
import { Avatar } from '../components/Avatar';
import { Rays, UnderdogBurst } from '../components/UnderdogBurst';
import { ChunkyButton } from '../components/ChunkyButton';
import { Background } from '../components/Background';
import { art, CATEGORY_INFO, type Animal } from '../brand/assets';
import { colors, fonts } from '../brand/theme';
import { DUR, EASE, SPRING, TYPE } from '../brand/motionTokens';

export type WaterVariant = { answer: 'now' | 'end' | 'never' };
export const WATER_VARIANTS: Record<string, WaterVariant> = {
  'T8A-AnswerNow': { answer: 'now' }, // she spills at 6 s, then the story shows how
  'T8B-AnswerEnd': { answer: 'end' }, // freeze + rewind at 6 s; the spill is the final payoff
  'T8C-NeverAnswer': { answer: 'never' }, // freeze + rewind at 6 s; ends frozen on "did she spill?"
};

/** Timeline (frames @30 fps). Keep in sync with reel-research/tools/water_audio.py. */
export const WATER_T = {
  l1: 6, l2: 72, l3: 136, // ominous lines
  sloshes: [34, 96, 124, 158, 176], // near-spills in the cold open
  coldEnd: 190, pivotSpill: 184, // A: the drop falls / the water goes over
  pivotEnd: 240,
  card: 308, bets: 490, rule: 600, duel: 705, climax: 800,
  climaxSloshes: [812, 828], spill: 845, payoff: 860, burstEnd: 900, end: 985, total: 1135,
};
export const WATER_DURATION = WATER_T.total;
const T = WATER_T;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const lin = (f: number, a: number, b: number, c = 0, d = 1, easing?: (t: number) => number) => interpolate(f, [a, b], [c, d], { ...clamp, easing });
const INK = '#1b1430';
const stroke = (px: number) => ({ WebkitTextStroke: `${px}px ${colors.ink}`, paintOrder: 'stroke fill' } as React.CSSProperties);
const sfx = (n: string) => staticFile(`reelsfx/${n}.wav`);
const Fx: React.FC<{ n: string; at: number; v?: number }> = ({ n, at, v = 0.8 }) => <Audio src={sfx(n)} from={at} volume={v} name={`fx: ${n}`} />;

// ─── Close-up: a glass filled past the brim, held in two trembling hands ─────────────────────
const G = { cx: 520, rim: 760, bot: 1400, topHW: 262, botHW: 214 };
const wallX = (y: number, side: -1 | 1, inset = 0) => G.cx + side * (G.botHW + ((G.topHW - G.botHW) * (G.bot - y)) / (G.bot - G.rim) - inset);

/** Damped slosh from each event: positive = water rushes to the right rim. */
const sloshAt = (f: number, events: number[]) => {
  let s = 0.22 * Math.sin(f * 0.11);
  events.forEach((e, i) => {
    if (f < e) return;
    const k = f - e;
    const amp = (0.55 + 0.12 * i) * (i % 2 ? -1 : 1);
    s += amp * Math.exp(-k / 16) * Math.sin(k * 0.42 + 0.6);
  });
  return s;
};

const CloseUp: React.FC<{ t0: number; events: number[]; spillAt?: number; freezeAt?: number; ramp: [number, number] }> = ({ t0, events, spillAt, freezeAt, ramp }) => {
  const real = useCurrentFrame();
  const f = freezeAt !== undefined ? Math.min(real, freezeAt) : real;
  const local = f - t0;
  const frozen = freezeAt !== undefined && real >= freezeAt;
  const spilling = spillAt !== undefined && f >= spillAt;
  const sp = spilling ? f - spillAt! : 0;
  // Tremble grows with fatigue, plus a jolt on every near-spill.
  const jolt = events.reduce((a, e) => a + (f >= e ? 14 * Math.exp(-(f - e) / 6) : 0), 0);
  const amp = lin(local, 0, ramp[1] - t0, ramp[0], 9) + jolt * 0.5 + (spilling ? 20 * Math.exp(-sp / 10) : 0);
  const sx = amp * (Math.sin(f * 1.9) + 0.6 * Math.sin(f * 3.7 + 1) + 0.35 * Math.sin(f * 7.3 + 2)) / 1.9;
  const sy = amp * 0.6 * (Math.sin(f * 2.3 + 0.4) + 0.5 * Math.sin(f * 5.1)) / 1.5;
  let tilt = sloshAt(f, events);
  if (spilling) tilt = 1.7 * Math.exp(-sp / 28) + 0.5;
  const rot = sx * 0.09 + tilt * 1.4;
  // Water surface (eye-level with the rim, so the dome above the brim reads clearly).
  const drop = spilling ? lin(sp, 0, 24, 0, 46) : 0;
  const pts: [number, number][] = [];
  for (let i = 0; i <= 40; i++) {
    const u = -1 + (2 * i) / 40;
    const dome = 30 * Math.pow(Math.max(0, 1 - u * u), 0.45);
    const wave = 3 * Math.sin(5 * u + f * 0.35) + 2 * Math.sin(9 * u - f * 0.5);
    const y = G.rim - 9 - dome - wave - tilt * u * 24 + drop;
    const lipOut = Math.max(0, G.rim - y) * 0.3 * (Math.abs(u) > 0.95 ? 1 : 0);
    const x = G.cx + u * (G.topHW - 10 + lipOut);
    pts.push([x, y]);
  }
  const yL = pts[0][1], yR = pts[40][1];
  const water = `M ${wallX(G.bot - 14, -1, 12)} ${G.bot - 14} L ${wallX(Math.max(yL, G.rim), -1, 10)} ${Math.max(yL, G.rim)} ` +
    pts.map(([x, y]) => `L ${x} ${y}`).join(' ') + ` L ${wallX(Math.max(yR, G.rim), 1, 10)} ${Math.max(yR, G.rim)} L ${wallX(G.bot - 14, 1, 12)} ${G.bot - 14} Z`;
  const surface = 'M ' + pts.map(([x, y]) => `${x} ${y}`).join(' L ');
  // The bead on the outside of the rim: swells on rightward sloshes, slides down slowly.
  const bead = Math.max(0, tilt) * 9 + lin(local, 20, 160, 9, 20);
  const slide = lin(local, 40, 175, 0, 46);
  const beadFall = spilling ? sp * sp * 0.9 : 0;
  const bx = wallX(G.rim + 18 + slide, 1) + 6, by = G.rim + 18 + slide + beadFall;
  // Stream + droplets when it finally goes over.
  const stream = spilling ? lin(sp, 0, 10, 0, 1) * lin(sp, 22, 34, 1, 0) : 0;
  const drops = spilling ? Array.from({ length: 16 }, (_, i) => {
    const vx = 4 + random(`vx${i}`) * 12, vy = -10 + random(`vy${i}`) * 8, d = random(`d${i}`) * 6;
    const k = Math.max(0, sp - d);
    return { x: G.cx + G.topHW + vx * k, y: G.rim - 10 + vy * k + 0.9 * k * k, r: 7 + random(`r${i}`) * 12, on: k > 0 && k < 40 };
  }) : [];
  // Camera: slow push-in, more on each near-spill.
  const push = 1 + lin(local, 0, 190, 0, 0.1) + jolt * 0.002;
  const skin = '#E9B48C', skinLine = '#9b5e3c';
  const finger = (x: number, y: number, w: number, side: 1 | -1, i: number) => (
    <g key={`${side}${i}`}>
      <rect x={side === 1 ? x : x - w} y={y} width={w} height={58} rx={29} fill={skin} stroke={INK} strokeWidth={7} />
      <ellipse cx={side === 1 ? x + w - 26 : x - w + 26} cy={y + 29} rx={12} ry={15} fill="#f6d2b8" stroke={skinLine} strokeWidth={3} />
      <path d={`M ${side === 1 ? x + 40 : x - 40} ${y + 12} q ${-6 * side} 16 0 34`} stroke={skinLine} strokeWidth={4} fill="none" />
    </g>
  );
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(70% 45% at 50% 48%, #1b2a44 0%, #0b1020 60%, #04060c 100%)', overflow: 'hidden', filter: frozen ? 'grayscale(0.85) contrast(1.15)' : undefined }}>
      {/* bokeh of hallway lights */}
      {Array.from({ length: 9 }, (_, i) => {
        const x = random(`bx${i}`) * 1080, y = 200 + random(`by${i}`) * 1500, r = 60 + random(`br${i}`) * 110;
        const col = i % 3 === 0 ? 'rgba(255,190,110,.22)' : i % 3 === 1 ? 'rgba(90,170,255,.16)' : 'rgba(255,120,160,.12)';
        return <div key={i} style={{ position: 'absolute', left: x - r + Math.sin(f / 40 + i) * 12, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: col, filter: 'blur(18px)' }} />;
      })}
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: `${G.cx}px ${G.rim + 140}px` }}>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd3ff" stopOpacity={0.92} /><stop offset="1" stopColor="#1d5fb4" stopOpacity={0.92} /></linearGradient>
            <linearGradient id="sleeve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={colors.pink} /><stop offset="1" stopColor={colors.pinkLip} /></linearGradient>
            <radialGradient id="spot" cx="0.5" cy="0.3" r="0.6"><stop offset="0" stopColor="#ffffff" stopOpacity={0.16} /><stop offset="1" stopColor="#ffffff" stopOpacity={0} /></radialGradient>
          </defs>
          <ellipse cx={G.cx} cy={G.rim + 200} rx={520} ry={700} fill="url(#spot)" />
          <g transform={`translate(${sx} ${sy}) rotate(${rot} ${G.cx} ${G.bot})`}>
            {/* palms behind the glass */}
            <ellipse cx={G.cx - G.topHW - 10} cy={1160} rx={105} ry={150} fill={skin} stroke={INK} strokeWidth={7} />
            <ellipse cx={G.cx + G.topHW + 10} cy={1160} rx={105} ry={150} fill={skin} stroke={INK} strokeWidth={7} />
            {/* glass body */}
            <path d={`M ${wallX(G.rim, -1)} ${G.rim} L ${wallX(G.bot, -1)} ${G.bot} Q ${G.cx} ${G.bot + 30} ${wallX(G.bot, 1)} ${G.bot} L ${wallX(G.rim, 1)} ${G.rim}`} fill="rgba(210,235,255,0.10)" stroke="rgba(235,245,255,0.85)" strokeWidth={8} strokeLinejoin="round" />
            <path d={water} fill="url(#wat)" />
            <path d={surface} stroke="rgba(255,255,255,0.9)" strokeWidth={6} fill="none" strokeLinecap="round" />
            {/* caustic streaks and the glass thickness at the bottom */}
            <path d={`M ${G.cx - 180} ${G.rim + 60} L ${G.cx - 150} ${G.bot - 60}`} stroke="rgba(255,255,255,0.45)" strokeWidth={18} strokeLinecap="round" />
            <path d={`M ${G.cx - 120} ${G.rim + 90} L ${G.cx - 104} ${G.rim + 300}`} stroke="rgba(255,255,255,0.3)" strokeWidth={8} strokeLinecap="round" />
            <ellipse cx={G.cx} cy={G.bot - 12} rx={G.botHW - 10} ry={22} fill="rgba(255,255,255,0.15)" stroke="rgba(235,245,255,0.6)" strokeWidth={4} />
            <ellipse cx={G.cx} cy={G.rim} rx={G.topHW} ry={10} fill="none" stroke="rgba(255,255,255,0.95)" strokeWidth={6} />
            {/* the bead hanging off the rim */}
            {!spilling || beadFall < 900 ? (
              <path d={`M ${bx} ${by - bead * 1.6} Q ${bx + bead} ${by} ${bx} ${by + bead} Q ${bx - bead} ${by} ${bx} ${by - bead * 1.6} Z`} fill="#9fe0ff" stroke="rgba(255,255,255,0.9)" strokeWidth={3} />
            ) : null}
            {/* over the rim */}
            {stream > 0 && (
              <path d={`M ${G.cx + G.topHW - 30} ${G.rim - 14} Q ${G.cx + G.topHW + 90} ${G.rim - 30} ${G.cx + G.topHW + 120} ${G.rim + 380 * stream}`} stroke="#8fd8ff" strokeWidth={46 * stream} fill="none" strokeLinecap="round" opacity={0.92} />
            )}
            {/* fingers wrap the front of the glass */}
            {[1000, 1066, 1132, 1198].map((y, i) => finger(G.cx - G.topHW - 70 + i * 4, y, 190 - i * 8, 1, i))}
            {[1000, 1066, 1132, 1198].map((y, i) => finger(G.cx + G.topHW + 70 - i * 4, y, 190 - i * 8, -1, i))}
            {/* hoodie sleeves */}
            <path d={`M -80 1920 L -60 1420 Q ${G.cx - G.topHW - 140} 1250 ${G.cx - G.topHW - 20} 1280 L ${G.cx - 160} 1460 L 200 1920 Z`} fill="url(#sleeve)" stroke={INK} strokeWidth={8} />
            <path d={`M 1160 1920 L 1140 1420 Q ${G.cx + G.topHW + 140} 1250 ${G.cx + G.topHW + 20} 1280 L ${G.cx + 160} 1460 L 840 1920 Z`} fill="url(#sleeve)" stroke={INK} strokeWidth={8} />
            <path d={`M ${G.cx - G.topHW - 120} 1310 L ${G.cx - 190} 1440`} stroke={colors.pinkLip} strokeWidth={30} strokeLinecap="round" />
            <path d={`M ${G.cx + G.topHW + 120} 1310 L ${G.cx + 190} 1440`} stroke={colors.pinkLip} strokeWidth={30} strokeLinecap="round" />
          </g>
          {drops.map((d, i) => d.on && <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#9fe0ff" stroke="rgba(255,255,255,.9)" strokeWidth={3} />)}
        </svg>
      </AbsoluteFill>
      {/* vignette + grain-ish flicker */}
      <AbsoluteFill style={{ background: 'radial-gradient(80% 60% at 50% 48%, rgba(0,0,0,0) 45%, rgba(0,0,0,.75) 100%)', opacity: 0.9 + 0.1 * Math.sin(f * 2.7) }} />
      {frozen && <AbsoluteFill style={{ background: '#fff', opacity: lin(real, freezeAt!, freezeAt! + 6, 0.7, 0) }} />}
    </AbsoluteFill>
  );
};

/** Ominous line: fades in out of a blur, the older line dims. */
const Ominous: React.FC<{ text: string; at: number; until: number; top: number; px: number; dimAt?: number }> = ({ text, at, until, top, px, dimAt }) => {
  const f = useCurrentFrame();
  if (f < at || f >= until) return null;
  const k = lin(f, at, at + 10, 0, 1, EASE.out);
  const dim = dimAt !== undefined ? lin(f, dimAt, dimAt + 8, 1, 0.45) : 1;
  return (
    <div style={{ position: 'absolute', top, left: 70, width: 850, textAlign: 'center', opacity: k * dim, filter: `blur(${(1 - k) * 12}px)`, transform: `scale(${1.08 - 0.08 * k})` }}>
      <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, lineHeight: 1.06, color: '#eef3ff', letterSpacing: '0.01em', textShadow: '0 0 30px rgba(120,180,255,.55), 0 6px 0 rgba(0,0,0,.6)' }}>{text}</span>
    </div>
  );
};

/** Big punchy pop line (pivot / cliffhanger). */
const Slam: React.FC<{ text: string; at: number; until: number; top: number; px: number; color?: string }> = ({ text, at, until, top, px, color = '#fff' }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at || f >= until) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.snap });
  const out = lin(f, until - DUR.exit, until, 1, 0, EASE.exit);
  return (
    <div style={{ position: 'absolute', top, left: 70, width: 850, textAlign: 'center', transform: `scale(${s})`, opacity: out }}>
      <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, lineHeight: 1.04, color, ...stroke(TYPE.strokePx), textShadow: '0 8px 0 rgba(0,0,0,.4)' }}>{text}</span>
    </div>
  );
};

// ─── Wide: bright split-screen hallway duel ───────────────────────────────────────────────────
type Look = { skin: string; hair: string; hoodie: string; hoodieLip: string; pants: string; style: 'ava' | 'jordan' };
const AVA: Look = { skin: '#E9B48C', hair: '#3a2418', hoodie: colors.pink, hoodieLip: colors.pinkLip, pants: '#2d3a66', style: 'ava' };
const JORDAN: Look = { skin: '#8d5a3b', hair: '#1c1412', hoodie: colors.cyan, hoodieLip: colors.cyanLip, pants: '#3b3b48', style: 'jordan' };
type Face = 'calm' | 'strain' | 'smirk' | 'shock' | 'grin';

/** A person wall-sitting in profile (back on the wall at x=0, floor at y=400), holding a full glass. */
const WallSitter: React.FC<{ look: Look; face: Face; shake: number; spilled: number; seed: number }> = ({ look, face, shake, spilled, seed }) => {
  const f = useCurrentFrame();
  const sx = shake * (Math.sin(f * 2.1 + seed) + 0.5 * Math.sin(f * 4.3 + seed * 2));
  const sy = shake * 0.6 * Math.sin(f * 3.1 + seed);
  const sweat = face === 'strain' || face === 'shock';
  const gTilt = spilled * 38;
  const level = 1 - spilled * 0.7;
  return (
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
      {/* puddle + wet patch */}
      {spilled > 0 && <ellipse cx={270} cy={402} rx={70 * spilled} ry={10 * spilled} fill="#8fd2ff" stroke="none" opacity={0.9} />}
      <rect x={192} y={376} width={84} height={28} rx={12} fill="#26222f" />
      <rect x={196} y={224} width={48} height={166} rx={22} fill={look.pants} />
      <rect x={28} y={194} width={218} height={58} rx={28} fill={look.pants} />
      {spilled > 0 && <ellipse cx={190} cy={212} rx={40} ry={12} fill="#1b2550" stroke="none" opacity={0.6 * spilled} />}
      <rect x={6} y={58} width={92} height={180} rx={36} fill={look.hoodie} />
      <ellipse cx={40} cy={62} rx={40} ry={18} fill={look.hoodieLip} />
      {/* head */}
      <g transform={`translate(0 ${sy * 0.3})`}>
        {look.style === 'ava' && <circle cx={4} cy={-6} r={24} fill={look.hair} />}
        <circle cx={62} cy={6} r={48} fill={look.skin} />
        {look.style === 'ava'
          ? <path d="M 18 -14 Q 40 -52 92 -36 Q 104 -30 108 -16 Q 70 -30 44 -6 Q 30 14 20 34 Q 8 10 18 -14 Z" fill={look.hair} />
          : <g fill={look.hair}>{[[24, -22], [44, -36], [66, -40], [88, -30], [20, 0], [30, -6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} />)}</g>}
        <circle cx={46} cy={12} r={10} fill={look.skin} />
        {/* eye + brow */}
        {face === 'shock' ? <ellipse cx={88} cy={-2} rx={7} ry={10} fill="#fff" /> : null}
        <ellipse cx={88} cy={-2} rx={face === 'shock' ? 3.5 : 5} ry={face === 'smirk' || face === 'grin' ? 3 : 7} fill={INK} stroke="none" />
        <path d={face === 'strain' ? 'M 76 -22 L 100 -10' : face === 'shock' ? 'M 76 -26 L 100 -28' : face === 'smirk' ? 'M 76 -18 L 100 -20' : 'M 76 -18 L 100 -16'} strokeWidth={6} strokeLinecap="round" fill="none" />
        <path d="M 108 2 q 8 8 0 16" fill={look.skin} />
        {face === 'strain' && <><rect x={86} y={24} width={22} height={12} rx={3} fill="#fff" strokeWidth={4} /><path d="M 97 24 v 12" strokeWidth={2} /></>}
        {face === 'calm' && <path d="M 88 30 h 16" strokeWidth={5} strokeLinecap="round" />}
        {face === 'smirk' && <path d="M 86 28 q 10 8 20 -4" strokeWidth={5} strokeLinecap="round" fill="none" />}
        {face === 'grin' && <path d="M 84 24 q 12 18 24 0 Z" fill="#fff" strokeWidth={4} />}
        {face === 'shock' && <ellipse cx={98} cy={32} rx={7} ry={10} fill="#5a1020" strokeWidth={4} />}
        <circle cx={78} cy={20} r={9} fill="#ff8a8a" stroke="none" opacity={0.35} />
        {sweat && [0, 1].map((i) => {
          const k = ((f + i * 23 + seed * 7) % 46) / 46;
          return <path key={i} d={`M ${i ? 104 : 30} ${-30 + k * 50} q 7 12 0 16 q -7 -4 0 -16 Z`} fill="#bfe9ff" strokeWidth={3} opacity={1 - k} />;
        })}
      </g>
      {/* arms + glass (they tremble together) */}
      <g transform={`translate(${sx} ${sy})`}>
        <path d="M 52 92 L 128 172 L 190 120" fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 52 92 L 128 172 L 190 120" fill="none" stroke={look.hoodie} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" />
        <g transform={`rotate(${gTilt} 205 130)`}>
          <path d="M 176 58 L 184 136 L 226 136 L 234 58 Z" fill="rgba(220,240,255,0.55)" />
          <path d={`M ${178 + 3 * (1 - level)} ${60 + 76 * (1 - level)} L 184 134 L 226 134 L ${232 - 3 * (1 - level)} ${60 + 76 * (1 - level)} Z`} fill="#4fb3ff" stroke="none" />
          {level > 0.9 && <path d={`M 178 60 Q 205 ${48 + Math.sin(f * 0.5 + seed) * 3} 232 60`} fill="#4fb3ff" strokeWidth={4} />}
        </g>
        {spilled > 0 && spilled < 1 && <path d="M 236 70 Q 270 80 278 400" stroke="#8fd2ff" strokeWidth={14 * (1 - spilled)} fill="none" />}
        <circle cx={180} cy={112} r={17} fill={look.skin} />
        <circle cx={236} cy={104} r={15} fill={look.skin} />
      </g>
    </g>
  );
};

const PANEL_X = 70, PANEL_W = 850, PANEL_H = 420;
const PANELS = { ava: 640, jordan: 1072 };
const NAMES: Record<string, Animal> = { Maya: 'flamingo', Sam: 'bear', Priya: 'fox', Leo: 'dog', Ava: 'panda', Jordan: 'owl' };
const BETS: { who: string; on: 'ava' | 'jordan'; at: number }[] = [
  { who: 'Maya', on: 'ava', at: T.bets + 12 },
  { who: 'Sam', on: 'ava', at: T.bets + 22 },
  { who: 'Priya', on: 'ava', at: T.bets + 32 },
  { who: 'Leo', on: 'jordan', at: T.bets + 64 },
];

const DuelPanel: React.FC<{ who: 'ava' | 'jordan'; v: WaterVariant }> = ({ who, v }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isAva = who === 'ava';
  const look = isAva ? AVA : JORDAN;
  const top = PANELS[who];
  const enter = spring({ frame: f - T.pivotEnd - (isAva ? 0 : 4), fps, config: SPRING.pop });
  const dog = !isAva && f >= T.rule + 4;
  const paid = f >= T.payoff && v.answer !== 'never';
  const lost = isAva && paid;
  // strain over the duel; Ava (favourite) cracks, Jordan stays cool
  const strain = f >= T.duel ? lin(f, T.duel, T.climax, 0.4, 1) : 0.15;
  const face: Face = isAva
    ? lost ? 'shock' : f >= T.duel ? 'strain' : f >= T.bets + 40 ? 'smirk' : 'calm'
    : paid ? 'grin' : f >= T.bets + 40 && f < T.bets + 64 ? 'calm' : f >= T.duel ? 'calm' : 'smirk';
  const shake = isAva ? (paid ? 0 : 1 + strain * 5) : 0.6 + (f >= T.duel ? 0.8 : 0);
  const spilled = lost ? lin(f, T.payoff, T.payoff + 14, 0.4, 1) : 0;
  const n = BETS.filter((b) => b.on === who && f >= b.at).length;
  const all = BETS.filter((b) => f >= b.at).length;
  const pct = all ? Math.round((n / all) * 100) : null;
  const stamp = lin(f, T.rule + 4, T.rule + 4 + DUR.slam, 0, 1, EASE.slam);
  const badge = spring({ frame: f - T.burstEnd - 2, fps, config: SPRING.pop });
  const wall = isAva ? '#ffe4ea' : '#dcf4ff';
  return (
    <div style={{ position: 'absolute', left: PANEL_X, top, width: PANEL_W, height: PANEL_H, borderRadius: 34, overflow: 'hidden', transform: `scale(${enter})`, border: `7px solid ${dog ? colors.gold : INK}`, boxShadow: dog ? `0 0 ${34 + 12 * Math.sin(f / 4)}px rgba(255,194,61,.7)` : '0 10px 0 rgba(0,0,0,.35)', background: wall, opacity: lost ? 0.92 : 1 }}>
      {/* hallway: skirting, floor, a picture frame */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 58, background: '#c99a6b', borderTop: `6px solid ${INK}` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 58, height: 16, background: '#fff', borderTop: `4px solid ${INK}` }} />
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 58, width: 30, background: isAva ? '#f7c6d2' : '#b9e6fa', borderRight: `6px solid ${INK}` }} />
      <div style={{ position: 'absolute', right: 70, top: 40, width: 110, height: 80, border: `6px solid ${INK}`, background: isAva ? '#ffd166' : '#a0e7a0', borderRadius: 8, opacity: 0.5 }} />
      <svg width={PANEL_W} height={PANEL_H} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        <g transform={`translate(34 ${PANEL_H - 58 - 400 * 0.84 + 2}) scale(0.84)`}>
          <WallSitter look={look} face={face} shake={shake} spilled={spilled} seed={isAva ? 1 : 5} />
        </g>
      </svg>
      {/* name + live % */}
      <div style={{ position: 'absolute', left: 300, top: 22, display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ padding: '6px 22px', borderRadius: 999, background: look.hoodie, border: `5px solid ${INK}`, fontFamily: fonts.display, fontWeight: 800, fontSize: 48, color: isAva ? '#fff' : colors.ink }}>{isAva ? 'Ava' : 'Jordan'}</span>
        {pct !== null && <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 62, color: dog ? colors.goldLip : INK }}>{pct}%</span>}
      </div>
      {/* the friends who bet on this player */}
      <div style={{ position: 'absolute', left: 300, top: 120, display: 'flex', gap: 14 }}>
        {BETS.filter((b) => b.on === who).map((b) => {
          if (f < b.at) return null;
          const s = spring({ frame: f - b.at, fps, config: SPRING.land });
          const x3 = paid && !isAva;
          return (
            <div key={b.who} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${(1 - s) * -80}px) scale(${0.6 + 0.4 * Math.min(1, s)})`, opacity: Math.min(1, s * 2), position: 'relative' }}>
              <Avatar animal={NAMES[b.who]} size={104} bobAmount={0} swayDegrees={0} flat mood={lost ? 'sad' : 'happy'} />
              <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: INK }}>{b.who}</div>
              {x3 && <div style={{ position: 'absolute', top: -10, right: -30, transform: `scale(${badge}) rotate(-8deg)`, background: colors.magenta, color: '#fff', fontFamily: fonts.display, fontWeight: 800, fontSize: 44, padding: '2px 14px', borderRadius: 16, boxShadow: '0 5px 0 #9c2a7e' }}>×3</div>}
            </div>
          );
        })}
      </div>
      {dog && (
        <div style={{ position: 'absolute', right: 26, top: 128, transform: `scale(${2 - stamp}) rotate(-8deg)`, opacity: stamp, background: colors.gold, color: colors.ink, fontFamily: fonts.display, fontWeight: 800, fontSize: 46, padding: '4px 18px', borderRadius: 14, border: `5px solid ${INK}`, boxShadow: `0 6px 0 ${colors.goldLip}` }}>UNDERDOG</div>
      )}
      {paid && !isAva && (
        <div style={{ position: 'absolute', right: 26, bottom: 80, transform: `scale(${badge}) rotate(6deg)`, background: colors.magenta, color: '#fff', fontFamily: fonts.display, fontWeight: 800, fontSize: 54, padding: '2px 18px', borderRadius: 18, border: `5px solid ${INK}`, boxShadow: '0 6px 0 #9c2a7e' }}>WINS ×3</div>
      )}
    </div>
  );
};

/** One line of narration in the top band. *word* = gold. */
const Line: React.FC<{ text: string; from: number; to: number; top?: number; px?: number }> = ({ text, from, to, top = 300, px = 64 }) => {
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

const PROMPT = 'Who can do the longest wall sit with a full glass of water in their hands (no spilling)?';
const ChallengeCard: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < T.card || f >= T.bets) return null;
  const s = spring({ frame: f - T.card, fps, config: SPRING.pop });
  const out = lin(f, T.bets - DUR.exit, T.bets, 1, 0, EASE.exit);
  const info = CATEGORY_INFO.physical;
  return (
    <div style={{ position: 'absolute', left: 70, top: 276, width: 850, transform: `scale(${s})`, opacity: out, background: '#fff', borderRadius: 34, border: `8px solid ${info.color}`, padding: '20px 30px', boxShadow: '0 12px 0 #1f9a63, 0 24px 40px rgba(0,0,0,0.3)', display: 'flex', gap: 20, alignItems: 'center' }}>
      <Img src={art.category('physical')} style={{ width: 110, height: 110, flexShrink: 0 }} />
      <div>
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 32, color: '#1f9a63', letterSpacing: '0.12em' }}>PHYSICAL CHALLENGE</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 54, color: colors.ink, lineHeight: 1.06 }}>{PROMPT}</div>
      </div>
    </div>
  );
};

/** Stopwatch chip for the duel (and the close-up callback). */
const Stopwatch: React.FC<{ from: number; to: number; top: number; s0: number; s1: number }> = ({ from, to, top, s0, s1 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.snap });
  const secs = Math.floor(lin(f, from, Math.min(to, from + 80), s0, s1));
  const txt = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  return (
    <div style={{ position: 'absolute', top, left: 70, width: 850, display: 'flex', justifyContent: 'center', transform: `scale(${s})` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: `7px solid ${INK}`, borderRadius: 999, padding: '6px 34px', boxShadow: '0 8px 0 rgba(0,0,0,.35)' }}>
        <span style={{ fontSize: 66 }}>⏱️</span>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 84, color: INK, fontVariantNumeric: 'tabular-nums' }}>{txt}</span>
      </div>
    </div>
  );
};

const Wide: React.FC<{ v: WaterVariant }> = ({ v }) => {
  const f = useCurrentFrame();
  // Reveal: the wide shot settles from a zoom (match cut out of the glass); push-ins after that.
  const reveal = lin(f, T.pivotEnd, T.pivotEnd + 16, 1.5, 1, EASE.out);
  const push = 1 + lin(f, T.pivotEnd + 16, T.climax, 0, 0.06);
  const into = f < T.payoff ? lin(f, T.climax - 10, T.climax, 1, 2.6, EASE.camera) : lin(f, T.payoff, T.payoff + 10, 1.25, 1, EASE.out);
  const stampPunch = lin(f, T.rule + 4, T.rule + 8, 1, 1.04) * lin(f, T.rule + 8, T.rule + 16, 1, 1 / 1.04);
  const s = reveal * push * into * stampPunch;
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, #ffcf5c 0%, #ff9f6b 55%, #ff7a8a 100%)', overflow: 'hidden' }}>
      {/* sunny confetti-dot wallpaper so this world feels light after the dark open */}
      {Array.from({ length: 26 }, (_, i) => (
        <div key={i} style={{ position: 'absolute', left: random(`wx${i}`) * 1080, top: random(`wy${i}`) * 1920 + Math.sin(f / 30 + i) * 8, width: 18, height: 18, borderRadius: i % 2 ? '50%' : 4, background: ['#fff', colors.cyan, colors.pink, colors.green][i % 4], opacity: 0.45, transform: `rotate(${i * 30 + f}deg)` }} />
      ))}
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: f >= T.climax - 12 && f < T.payoff ? `${PANEL_X + 34 + 205 * 0.84}px ${PANELS.ava + PANEL_H - 58 - 400 * 0.84 + 100 * 0.84}px` : '495px 1060px' }}>
        <DuelPanel who="ava" v={v} />
        <DuelPanel who="jordan" v={v} />
        <div style={{ position: 'absolute', left: 495 - 60, top: PANELS.jordan - 50, width: 120, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 76, color: '#fff', ...stroke(8), transform: `scale(${spring({ frame: f - T.pivotEnd - 8, fps: 30, config: SPRING.pop })})` }}>VS</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const EndScene: React.FC = () => {
  const f = useCurrentFrame() - T.end;
  const { fps } = useVideoConfig();
  if (f < 0) return null;
  const p = (d: number, cfg: { stiffness: number; damping: number; mass: number } = SPRING.pop) => spring({ frame: f - d, fps, config: cfg });
  const cast: Animal[] = ['panda', 'owl', 'flamingo', 'bear', 'fox', 'dog'];
  return (
    <AbsoluteFill style={{ opacity: lin(f, 0, DUR.crossfade, 0, 1) }}>
      <Background glow="#5a1a9e" seed="water-end" />
      <Rays size={1700} opacity={0.12} />
      <div style={{ position: 'absolute', top: 280, left: 70, width: 850, textAlign: 'center', transform: `scale(${p(0, SPRING.snap)})` }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 76, lineHeight: 1.08, color: colors.gold, ...stroke(8) }}>Who would spill first in your group?</span>
      </div>
      <div style={{ position: 'absolute', top: 470, left: 70, width: 850, display: 'flex', justifyContent: 'center', gap: 8 }}>
        {cast.map((a, i) => (
          <div key={a} style={{ transform: `scale(${p(8 + i * DUR.staggerGroup)})` }}>
            <Avatar animal={a} size={112} mood="happy" offset={i * 0.6} bobAmount={8} swayDegrees={3} />
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', top: 600, left: 70, width: 850, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        <Img src={art.logo()} style={{ width: 380, transform: `scale(${p(6, SPRING.bubble)})` }} />
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 56, color: '#fff', textAlign: 'center', lineHeight: 1.18, transform: `scale(${p(12)})` }}>Bet on your friends.<br />Back the underdog.</div>
        <div style={{ transform: `scale(${p(18)})` }}><ChunkyButton fontSize={70}>Free to play</ChunkyButton></div>
        <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 44, color: colors.dim, textAlign: 'center', transform: `scale(${p(22)})` }}>Friends join from their browser, no download</div>
        <div style={{ transform: `scale(${p(26)})`, background: '#0b0b0f', color: '#fff', border: '3px solid rgba(255,255,255,0.35)', borderRadius: 26, padding: '16px 40px', fontFamily: fonts.body, fontWeight: 700, fontSize: 42, boxShadow: '0 8px 0 #000' }}>App Store</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── The reel ────────────────────────────────────────────────────────────────────────────────
export const WaterCup: React.FC<{ variant: string }> = ({ variant }) => {
  const v = WATER_VARIANTS[variant] ?? WATER_VARIANTS['T8B-AnswerEnd'];
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const now = v.answer === 'now';
  const never = v.answer === 'never';
  // Cold open: the close-up. A: it goes over at pivotSpill. B/C: freeze-frame + rewind.
  const coldOut = lin(f, T.pivotEnd - 4, T.pivotEnd + 8, 1, 0);
  const coldScale = lin(f, T.pivotEnd - 4, T.pivotEnd + 8, 1, 0.25, EASE.exit);
  const rewind = !now && f >= T.coldEnd + 22 && f < T.pivotEnd;
  const climaxIn = lin(f, T.climax - 4, T.climax + 2, 0, 1);
  const climaxOut = lin(f, T.payoff - 3, T.payoff + 3, 1, 0);
  const showClimax = f >= T.climax - 4 && (never ? f < T.end : f < T.payoff + 3);
  const burstS = spring({ frame: f - T.payoff, fps, config: SPRING.pop });

  return (
    <AbsoluteFill style={{ background: '#04060c', overflow: 'hidden' }}>
      {f >= T.pivotEnd - 4 && f < T.end && <Wide v={v} />}

      {f < T.pivotEnd + 8 && (
        <AbsoluteFill style={{ opacity: coldOut, transform: `scale(${coldScale}) ${rewind ? `translateX(${Math.sin(f * 3) * 10}px)` : ''}`, transformOrigin: `${G.cx}px ${G.rim}px` }}>
          <CloseUp t0={0} events={T.sloshes} ramp={[1.5, T.coldEnd]} spillAt={now ? T.pivotSpill : undefined} freezeAt={now ? undefined : T.coldEnd - 2} />
          {rewind && (
            <AbsoluteFill>
              {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: ((i * 340 + f * 60) % 1920), height: 26, background: 'rgba(255,255,255,.18)' }} />)}
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      )}
      <Ominous text="don't spill the water…" at={T.l1} until={T.coldEnd} top={290} px={96} dimAt={T.l2} />
      <Ominous text="they all believed in you…" at={T.l2} until={T.coldEnd} top={520} px={68} dimAt={T.l3} />
      <Ominous text="every. single. one." at={T.l3} until={T.coldEnd} top={1440} px={68} />
      {now ? (
        <Slam text="she spilled." at={T.pivotSpill + 8} until={T.pivotEnd} top={330} px={124} color={colors.pink} />
      ) : (
        <>
          <Slam text="⏪ 1 minute earlier" at={T.coldEnd} until={T.pivotEnd + 4} top={330} px={96} />
        </>
      )}

      {/* Explanation, in the bright world */}
      {f >= T.pivotEnd && f < T.climax && (
        <>
          <Line text="it's a *party game* 🎉" from={T.pivotEnd + 4} to={T.card} top={330} px={88} />
          <ChallengeCard />
          <Line text="everyone else *bets* on who wins" from={T.bets} to={T.rule} top={330} px={70} />
          <Line text="33% of the vote or less = *UNDERDOG ×3*" from={T.rule} to={T.duel} top={300} px={70} />
          <Line text="*1 minute* later…" from={T.duel} to={T.climax} top={290} px={70} />
          <Stopwatch from={T.duel + 6} to={T.climax} top={430} s0={41} s1={72} />
        </>
      )}

      {/* Climax: back to the same close-up */}
      {showClimax && (
        <AbsoluteFill style={{ opacity: never ? climaxIn : climaxIn * climaxOut }}>
          <CloseUp t0={T.climax - 150} events={T.climaxSloshes} ramp={[6, T.spill]} spillAt={never ? undefined : T.spill} freezeAt={never ? T.spill - 2 : undefined} />
        </AbsoluteFill>
      )}
      {showClimax && f < T.spill + (never ? 0 : 15) && <Stopwatch from={T.climax} to={T.spill + (never ? 0 : 15)} top={290} s0={72} s1={74} />}
      {never && (
        <>
          <Slam text="did she spill? 👀" at={T.spill} until={T.end} top={320} px={110} />
          <Slam text="comment your bet 👇" at={T.spill + 45} until={T.end} top={1380} px={76} color={colors.gold} />
        </>
      )}

      {/* Payoff (A, B) */}
      {!never && f >= T.payoff && f < T.burstEnd && (
        <div style={{ position: 'absolute', left: 70, top: 240, width: 850, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${burstS})` }}>
          <div style={{ position: 'relative', transform: 'scale(0.5)' }}><Rays size={1200} opacity={0.25} /><Sequence from={T.payoff} layout="none"><UnderdogBurst /></Sequence></div>
        </div>
      )}
      {!never && <Line text="Jordan *and* Leo both score *×3*" from={T.burstEnd} to={T.end} top={330} px={70} />}

      <EndScene />

      {/* ── Sound ── */}
      <Audio src={staticFile(`music/water_bed_${now ? 'A' : never ? 'C' : 'B'}.wav`)} volume={0.2} name="score" />
      {T.sloshes.map((e, i) => <Fx key={`s${i}`} n="slosh" at={e - 2} v={0.5 + i * 0.08} />)}
      <Fx n="drip" at={T.l2 + 20} v={0.5} />
      <Fx n="drip" at={T.l3 + 26} v={0.6} />
      {now ? (
        <>
          <Fx n="splash" at={T.pivotSpill} v={0.95} />
          <Sfx name="lose" at={T.pivotSpill + 8} volume={0.6} />
        </>
      ) : (
        <>
          <Fx n="scratch" at={T.coldEnd - 2} v={0.9} />
          <Sfx name="whoosh" at={T.coldEnd + 4} volume={0.6} />
        </>
      )}
      <Sfx name="whoosh" at={T.pivotEnd - 4} volume={0.7} />
      <Sfx name="pop" at={T.pivotEnd + 4} volume={0.6} />
      <Sfx name="reveal" at={T.card} volume={0.6} />
      {BETS.map((b) => <Sfx key={b.who} name="coin" at={b.at} volume={0.6} />)}
      <Sfx name="underdog" at={T.rule + 4} volume={0.8} />
      {Array.from({ length: 9 }, (_, i) => <Fx key={`t${i}`} n="tick2" at={T.duel + 8 + i * 10} v={0.6} />)}
      <Sfx name="whoosh" at={T.climax - 8} volume={0.6} />
      {T.climaxSloshes.map((e, i) => <Fx key={`c${i}`} n="slosh" at={e - 2} v={0.8} />)}
      {never ? (
        <Fx n="scratch" at={T.spill - 2} v={0.9} />
      ) : (
        <>
          <Fx n="splash" at={T.spill} v={1} />
          <Sfx name="jackpot" at={T.payoff} volume={0.8} />
          <Sfx name="fanfare" at={T.payoff + 6} volume={0.6} />
          {[0, 1].map((i) => <Sfx key={`x${i}`} name="coin" at={T.burstEnd + 2 + i * 4} volume={0.6} />)}
        </>
      )}
      <Sfx name="pop" at={T.end} volume={0.6} />
    </AbsoluteFill>
  );
};
