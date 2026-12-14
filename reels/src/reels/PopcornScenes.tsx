// Test 22 "popcorn catch" (14 Dec 2026): family / game night (Classic, points only, no drinks). Persona: Family Organizer.
// Owner, 14 Dec: ~80% of viewers are gone by 4 s, exactly when the reel switches to the app (the wheel). The variable is
// WHAT HAPPENS AT SECOND 4; the hook (0 → c_bridge) is identical in both cuts.
//   A (T22A-StoryNeverStops): never cut away from the room. The app lives on the friends' phones inside the scene.
//   B (T22B-SecondHook): the app reveal stays at ~4 s, rebuilt as a fast second hook (to build after the owner OKs A).
// Real bank prompt (physical, E): "Who can throw a piece of popcorn (or paper) in the air and catch it in their mouth first?"
// Sam (never misses, favourite) vs Priya (never caught one, underdog). Leo, Jordan, Ava back Sam; Maya alone backs Priya
// (1 of 4 = 25%, under 33% = UNDERDOG ×3). Plan: reel-research/tests/TEST22_fourseconds.md.
// Faces = the ChatGPT cast (free). Phones = real app screenshots. Popcorn, lights and stamps drawn in code.
import { AbsoluteFill, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig, getInputProps } from 'remotion';
import { Audio } from '@remotion/media';
import { Puppet, type CastName, type Cue } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { colors, fonts } from '../brand/theme';
import { SPRING } from '../brand/motionTokens';
import { AppReveal } from './AppReveal';
import { Avatar } from '../components/Avatar';
import { Wheel, wheelTickFrames } from '../components/Wheel';
import { ANIMAL, AppPhone, ChallengeCard, CloseUp, EndCard, Fx, INK, lin, stroke } from './kit';
import TL_A from './t22A_timeline.json';
import TL_B from './t22B_timeline.json';
import TL_LA from './t22LA_timeline.json';

type T = typeof TL_A & Record<string, unknown>;
type Cut = 'A' | 'B' | 'LA';
const TLS: Record<Cut, T> = { A: TL_A as T, B: TL_B as unknown as T, LA: TL_LA as unknown as T };
let cut: Cut = 'A';
/** English or Latin-American Spanish text (T22A-LA). */
const L = (en: string, la: string) => (cut === 'LA' ? la : en);
let t: T = TLS.A;
let v = t.vo as Record<string, number>;
let D = t.dur as Record<string, number>;
const useCut = (c: Cut) => { cut = c; t = TLS[c]; v = t.vo as Record<string, number>; D = t.dur as Record<string, number>; };
const inR = (f: number, a: number, b: number) => f >= a && f < b;
const cast = (f: string) => staticFile(`cast/${f}.png`);

export const POPCORN_IDS: Record<string, Cut> = { 'T22A-StoryNeverStops': 'A', 'T22B-SecondHook': 'B', 'T22A-LA': 'LA' };
export const POPCORN_TOTALS: Record<string, number> = Object.fromEntries(Object.entries(POPCORN_IDS).map(([id, c]) => [id, TLS[c].total]));

// bank physical-?, word for word (src/content/bank.generated.ts)
const PROMPT = 'Who can throw a piece of popcorn (or paper) in the air and catch it in their mouth first?';
const PROMPT_ES = '¿Quién lanza una palomita (o un trozo de papel) al aire y lo atrapa con la boca primero?'; // app es.json
const SAM_C = '#4CC9F0';
const PRI_C = '#ff7aa8';

/* ── shared pieces ── */
const Plate: React.FC<{ file: string; blur?: number; dim?: number }> = ({ file, blur = 0, dim = 0 }) => (
  <>
    <Img src={cast(file)} style={{ position: 'absolute', left: -100, top: 0, width: 1280, height: 1920, filter: blur ? `blur(${blur}px)` : undefined }} />
    {dim > 0 && <AbsoluteFill style={{ background: `rgba(16,4,36,${dim})` }} />}
  </>
);

const Shot: React.FC<{ a: number; b: number; push?: number; from?: number; origin?: string; shake?: (f: number) => number; children: React.ReactNode }> = ({ a, b, push = 0.05, from = 1, origin = '50% 45%', shake, children }) => {
  const f = useCurrentFrame();
  if (!inR(f, a, b)) return null;
  const s = lin(f, a, b, from, from + push);
  const k = shake ? shake(f) : 0;
  const dx = k * (random(`x${f}`) - 0.5) * 2, dy = k * (random(`y${f}`) - 0.5) * 2;
  return <AbsoluteFill style={{ overflow: 'hidden', transform: `translate(${dx}px,${dy}px) scale(${s})`, transformOrigin: origin }}>{children}</AbsoluteFill>;
};

const Pill: React.FC<{ text: string; at: number; to?: number; x: number; y: number; bg?: string; px?: number; rot?: number; color?: string }> = ({ text, at, to = 1e9, x, y, bg = '#fff', px = 60, rot = 0, color = INK }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at || f >= to) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left: x - 450, top: y, width: 900, textAlign: 'center', transform: `scale(${s}) rotate(${rot}deg)` }}>
      <span style={{ background: bg, border: `5px solid ${INK}`, borderRadius: 18, padding: '2px 22px', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.35)' }}>{text}</span>
    </div>
  );
};

/** Readable caption on a solid dark box (owner, 10 Dec). *word* = gold. */
const Caption: React.FC<{ text: string; from: number; to: number; top?: number; px?: number }> = ({ text, from, to, top = 262, px = 72 }) => {
  if ((getInputProps() as { noCap?: boolean }).noCap) return null;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.pop });
  const out = lin(f, to - 5, to, 1, 0);
  return (
    <div style={{ position: 'absolute', top, left: 70, width: 850, display: 'flex', justifyContent: 'center', transform: `scale(${s})`, opacity: out }}>
      <div style={{ background: 'rgba(14,3,32,0.88)', border: `5px solid ${INK}`, borderRadius: 28, padding: '14px 30px 18px', boxShadow: '0 8px 0 rgba(0,0,0,.35)', textAlign: 'center', maxWidth: 850 }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, lineHeight: 1.12, color: '#fff', ...stroke(6) }}>
          {text.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith('*') ? <span key={i} style={{ color: '#FFC23D' }}>{p.slice(1, -1)}</span> : p))}
        </span>
      </div>
    </div>
  );
};

const Card: React.FC<{ name: CastName; label: string; x: number; y: number; w: number; h: number; s: number; color: string; cues: Cue[]; seed: number; flip?: boolean; px?: number; cy?: number; glow?: number; children?: React.ReactNode }> = ({ name, label, x, y, w, h, s, color, cues, seed, flip, px = 48, cy, glow = 0, children }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 30, border: `7px solid ${glow > 0 ? colors.gold : INK}`, background: color, overflow: 'hidden', boxShadow: glow > 0 ? `0 0 ${60 * glow}px rgba(255,194,61,.95)` : `0 10px 0 ${INK}` }}>
    <CloseUp name={name} w={w} h={h} s={s} cx={w / 2} cy={cy ?? h * 0.47} cues={cues} seed={seed} flip={flip} />
    {children}
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: INK, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color: '#fff', padding: '0 0 6px' }}>{label}</div>
  </div>
);

const Stamp: React.FC<{ text: string; at: number; x: number; y: number; bg: string; px?: number; rot?: number }> = ({ text, at, x, y, bg, px = 54, rot = -10 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { stiffness: 420, damping: 18, mass: 0.6 } });
  const k = 2.4 - 1.4 * s;
  return (
    <div style={{ position: 'absolute', left: x - 250, top: y, width: 500, textAlign: 'center', transform: `scale(${k}) rotate(${rot}deg)`, opacity: Math.min(1, 0.5 + s) }}>
      <span style={{ background: bg, border: `6px solid ${INK}`, borderRadius: 16, padding: '0 18px', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color: INK, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.4)' }}>{text}</span>
    </div>
  );
};

const Rays: React.FC<{ tint?: string }> = ({ tint = 'rgba(255,255,255,.05)' }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * 1.2}deg at 50% 40%, ${tint} 0deg 9deg, rgba(0,0,0,0) 9deg 18deg)` }} />;
};

/** Holiday fairy lights across the top band (twinkling), a game-night cue. */
const Lights: React.FC<{ y?: number }> = ({ y = 150 }) => {
  const f = useCurrentFrame();
  const cols = ['#ff5d5d', '#ffd25e', '#7ed957', '#4cc9f0', '#ff7aa8'];
  return (
    <svg width={1080} height={140} style={{ position: 'absolute', left: 0, top: y }}>
      <path d="M -10 20 Q 270 90 540 30 T 1090 25" stroke="#2b1a10" strokeWidth={4} fill="none" />
      {Array.from({ length: 13 }, (_, i) => {
        const x = -10 + i * 92;
        const yy = 20 + Math.sin((i / 12) * Math.PI * 2) * 30 + 26;
        const on = 0.55 + 0.45 * Math.sin(f / 5 + i * 1.7);
        return <ellipse key={i} cx={x} cy={yy} rx={13} ry={18} fill={cols[i % 5]} opacity={on} style={{ filter: `drop-shadow(0 0 ${12 * on}px ${cols[i % 5]})` }} />;
      })}
    </svg>
  );
};

/** One popcorn piece. */
const Kernel: React.FC<{ x: number; y: number; size?: number; rot?: number; glow?: boolean }> = ({ x, y, size = 80, rot = 0, glow }) => (
  <Img src={cast('prop_popcorn_piece')} style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `rotate(${rot}deg)`, filter: glow ? 'drop-shadow(0 0 18px rgba(255,236,170,.95))' : 'drop-shadow(0 4px 0 rgba(0,0,0,.35))' }} />
);

/** A thrown kernel: up from (x0,y0) to an apex, down to (x1,y1) between frames a and b; then optional bounce off to (x2,y2). */
const Throw: React.FC<{ a: number; b: number; x0: number; y0: number; apex: number; x1: number; y1: number; bounce?: [number, number]; size?: number; glow?: boolean }> = ({ a, b, x0, y0, apex, x1, y1, bounce, size, glow }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  if (f <= b) {
    const k = (f - a) / (b - a);
    const x = x0 + (x1 - x0) * k;
    // parabola through (0,y0) (kApex,apex) (1,y1)
    const ka = 0.45;
    const y = k < ka ? apex + (y0 - apex) * Math.pow(1 - k / ka, 2) : apex + (y1 - apex) * Math.pow((k - ka) / (1 - ka), 2);
    return <Kernel x={x} y={y} size={size} rot={k * 540} glow={glow} />;
  }
  if (!bounce) return null;
  const tb = (f - b) / 30;
  if (tb > 1.2) return null;
  const x = x1 + (bounce[0] - x1) * Math.min(1, tb * 1.4);
  const y = y1 - 260 * tb + 0.5 * 1500 * tb * tb;
  return <Kernel x={x} y={Math.min(y, bounce[1])} size={size} rot={900 * tb} />;
};

const Bubbles: React.FC<{ x: number; y: number; from: number; to: number; set: string[]; seed: string }> = ({ x, y, from, to, set, seed }) => {
  const f = useCurrentFrame();
  if (f < from || f >= to) return null;
  return (
    <>
      {Array.from({ length: 6 }, (_, k) => {
        const life = 34, born = from + k * 9;
        const age = (f - born) % (life * 2);
        if (f < born || age >= life) return null;
        const p = age / life;
        const dx = (random(`${seed}${k}`) - 0.5) * 120 + Math.sin(p * 6 + k) * 14;
        return <div key={k} style={{ position: 'absolute', left: x + dx - 30, top: y - p * 190, fontSize: 56, opacity: p < 0.15 ? p / 0.15 : 1 - Math.max(0, (p - 0.6) / 0.4), transform: `scale(${0.6 + 0.5 * p})` }}>{set[k % set.length]}</div>;
      })}
    </>
  );
};

const FlyChip: React.FC<{ who: string; at: number; x0: number; y0: number; x1: number; y1: number; size?: number }> = ({ who, at, x0, y0, x1, y1, size = 78 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = Math.min(1, (f - at) / 11);
  const e = 1 - (1 - k) * (1 - k);
  const x = x0 + (x1 - x0) * e, y = y0 + (y1 - y0) * e - Math.sin(Math.PI * k) * 200;
  const land = f >= at + 11 ? Math.max(0, 1 - (f - at - 11) / 6) : 0;
  return (
    <div style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `rotate(${(1 - k) * 360}deg) scale(${1 + 0.25 * land})` }}>
      <div style={{ width: size, height: size, borderRadius: '50%', background: '#fff', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 5px 0 rgba(0,0,0,.4)', overflow: 'hidden' }}>
        <Avatar animal={ANIMAL[who]} size={size * 0.92} bobAmount={0} swayDegrees={0} flat mood="happy" />
      </div>
    </div>
  );
};

/** Native white POV bar (REEL_PLAYBOOK A2), on screen from frame 0. */
const PovBar: React.FC<{ text: string; end: number }> = ({ text, end }) => {
  const f = useCurrentFrame();
  if (f >= end) return null;
  return (
    <div style={{ position: 'absolute', top: 262, left: 70, width: 850, textAlign: 'center', opacity: lin(f, end - 5, end, 1, 0) }}>
      <span style={{ background: '#fff', color: '#000', fontFamily: fonts.body, fontWeight: 800, fontSize: 78, lineHeight: 1.32, padding: '4px 22px', borderRadius: 18, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{text}</span>
    </div>
  );
};

/** Live vote meter: SAM vs PRIYA. */
const Meter: React.FC<{ sam: number; pri: number; tipAt: number; top: number }> = ({ sam, pri, tipAt, top }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const share = sam + pri === 0 ? 0.5 : sam / (sam + pri);
  const tip = f >= tipAt ? spring({ frame: f - tipAt, fps, config: SPRING.pop }) : 0;
  return (
    <div style={{ position: 'absolute', left: 70, top, width: 850, height: 66, borderRadius: 33, border: `6px solid ${INK}`, overflow: 'hidden', background: PRI_C, boxShadow: '0 6px 0 rgba(0,0,0,.4)' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${share * 100}%`, background: SAM_C, borderRight: `5px solid ${INK}` }} />
      <div style={{ position: 'absolute', left: 22, top: 2, fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK }}>SAM {sam}</div>
      <div style={{ position: 'absolute', right: 22, top: 2, fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK }}>PRIYA {pri}</div>
      {tip > 0.01 && <div style={{ position: 'absolute', left: 0, right: 0, top: 2, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: '#fff', ...stroke(5), transform: `scale(${tip})` }}>{L("25% · under 33%!", "25% · ¡menos del 33%!")}</div>}
    </div>
  );
};

const SEATS: { n: CastName; x: number }[] = [{ n: 'jordan', x: 70 }, { n: 'maya', x: 262 }, { n: 'sam', x: 446 }, { n: 'priya', x: 632 }, { n: 'leo', x: 820 }, { n: 'ava', x: 1010 }];
const Living: React.FC<{ cues?: Partial<Record<CastName, Cue[]>>; jump?: Partial<Record<CastName, number>> }> = ({ cues = {}, jump = {} }) => (
  <>
    <Plate file="bg_night_back" />
    <Lights y={110} />
    <Plate file="bg_night_sofa" />
    {SEATS.map((s, i) => <Puppet key={s.n} name={s.n} x={s.x} y={1640} scale={0.5} seed={300 + i} flip={s.x > 540} cues={cues[s.n] ?? [{ at: 0 }]} jumpAt={jump[s.n]} />)}
    <div style={{ position: 'absolute', left: 0, top: 1560, width: 1080, height: 360, background: 'linear-gradient(180deg, rgba(18,3,40,0) 0%, #120328 45%)' }} />
  </>
);

/* ── THE HOOK (identical in every cut): Priya, mouth open, a kernel hanging in slow motion; every friend's chip slams
   onto Sam; Maya's goes the other way. Every zone moves from frame 0. ── */
const BETTORS: { n: CastName; who: string; face: 'laughing' | 'smug' }[] = [
  { n: 'leo', who: 'Leo', face: 'laughing' },
  { n: 'jordan', who: 'Jordan', face: 'smug' },
  { n: 'ava', who: 'Ava', face: 'laughing' },
  { n: 'maya', who: 'Maya', face: 'smug' },
];
const FR_W = 200, FR_H = 230, FR_Y = 1150, FR_X = (i: number) => 70 + i * 216;
const FR_COL = ['#7ed957', '#9b8cff', '#ffd25e', '#ffb347'];
const P_X = 80, P_Y = 480, P_W = 920, P_H = 530, METER_Y = 1040;

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stamps = t.stamps as number[];
  const mayaIn = t.maya_in as number;
  const LAND = 11;
  const samN = stamps.filter((a) => f >= a + LAND).length;
  const priN = f >= mayaIn + LAND ? 1 : 0;
  const mayaG = f >= mayaIn ? Math.min(1, spring({ frame: f - mayaIn, fps, config: SPRING.pop })) : 0;
  // the kernel hangs over her mouth, drifting down in slow motion
  const kx = 700 + Math.sin(f / 14) * 10, ky = 560 + f * 0.3;
  return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(80% 60% at 50% 40%, #4a1a7e 0%, #120328 80%)' }} />
      <Rays />
      <Lights y={120} />
      <Card name="priya" label="PRIYA 🦊" x={P_X} y={P_Y} w={P_W} h={P_H} s={0.86} color={PRI_C} seed={311} cy={P_H * 0.62}
        cues={[{ at: 0, pose: 'popcorn' }]} px={50} glow={priN ? 0.6 : 0}>
        <div style={{ position: 'absolute', left: 0, top: 0 }}>
          <Kernel x={kx - P_X} y={ky - P_Y} size={120} rot={f * 2.2} glow />
        </div>
      </Card>
      {/* Sam, the favourite, smug in the corner */}
      <Card name="sam" label="SAM 🐻" x={720} y={P_Y + 20} w={250} h={260} s={0.32} color={SAM_C} seed={312}
        cues={[{ at: 0, face: 'smug' }]} px={34} />
      <Meter sam={samN} pri={priN} tipAt={mayaIn + LAND + 2} top={METER_Y} />
      {BETTORS.map((p, i) => {
        const at = i < 3 ? stamps[i] : mayaIn;
        return <Card key={p.n} name={p.n} label={p.who.toUpperCase()} x={FR_X(i)} y={FR_Y} w={FR_W} h={FR_H} s={0.29} color={FR_COL[i]} seed={320 + i} flip={i >= 2} px={32}
          cues={[{ at: 0, face: 'master' }, { at, face: i < 3 ? p.face : 'happy' }]} glow={i === 3 ? mayaG : 0} />;
      })}
      {f < mayaIn && <div style={{ position: 'absolute', left: FR_X(3) + FR_W - 70, top: FR_Y - 70, fontSize: 70, transform: `scale(${1 + 0.15 * Math.sin(f / 3)})` }}>🤔</div>}
      {BETTORS.slice(0, 3).map((p, i) => <Bubbles key={`b${p.n}`} x={FR_X(i) + FR_W / 2} y={FR_Y - 10} from={stamps[i] + 8} to={t.c_bridge as number} set={i % 2 ? ['😂', '🍿'] : ['🤣', '😂']} seed={`hb${i}`} />)}
      {BETTORS.slice(0, 3).map((p, i) => <FlyChip key={`c${p.n}`} who={p.who} at={stamps[i]} x0={FR_X(i) + FR_W / 2} y0={FR_Y + 60} x1={150 + i * 80} y1={METER_Y + 33} />)}
      <FlyChip who="Maya" at={mayaIn} x0={FR_X(3) + FR_W / 2} y0={FR_Y + 60} x1={840} y1={METER_Y + 33} size={86} />
      {BETTORS.slice(0, 3).map((p, i) => <Stamp key={`s${p.n}`} text="→ SAM" at={stamps[i]} x={FR_X(i) + FR_W / 2} y={FR_Y - 34} bg={SAM_C} px={38} rot={i % 2 ? 8 : -8} />)}
      <Stamp text="→ PRIYA 🤞" at={mayaIn} x={FR_X(3) + FR_W / 2 - 50} y={FR_Y - 44} bg={colors.gold} px={38} rot={7} />
    </>
  );
};

/* ── BRIDGE A, part 1: the camera pulls back into the room. Maya's phone (the real bet screen) shows she's the only
   one on Priya; the UNDERDOG ×3 stamp lands on Priya. No cut to a full-screen app. ── */
const RoomBets: React.FC = () => {
  const f = useCurrentFrame();
  const alert = t.alert as number;
  const a0 = t.c_bridge as number;
  const k = 0.95, scrTop = 990, x0 = 540 - (267 + 247) * k, y0 = scrTop - 223 * k;
  return (
    <>
      <Plate file="bg_night_back" blur={5} dim={0.25} />
      <Lights y={120} />
      <Card name="maya" label="MAYA 🦩" x={70} y={470} w={430} h={440} s={0.52} color="#ffb347" seed={330}
        cues={[{ at: 0, face: 'happy' }, { at: v.a3, face: 'shocked' }]} glow={f >= v.a3 ? 0.7 : 0} />
      <Card name="priya" label="PRIYA 🦊" x={580} y={470} w={430} h={440} s={0.5} color={PRI_C} seed={331} cy={440 * 0.62}
        cues={[{ at: 0, pose: 'popcorn' }]} />
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${lin(f, a0, a0 + 12, 260, 0)}px)` }}>
        <AppPhone screen="f1_bet-on-your-friends" k={k} x0={x0} y0={y0}>
          <AppReveal at={a0 + 2} alertAt={alert} width={(494 - 4) * k} party={false} lang={cut === 'LA' ? 'es' : 'en'}
            a={{ name: 'Priya', animal: ANIMAL.Priya }} b={{ name: 'Sam', animal: ANIMAL.Sam }}
            backA={[{ name: 'Maya', animal: ANIMAL.Maya }]}
            backB={[{ name: 'Leo', animal: ANIMAL.Leo }, { name: 'Jordan', animal: ANIMAL.Jordan }, { name: 'Ava', animal: ANIMAL.Ava }]} />
        </AppPhone>
      </div>
      <Pill text={L("1 of 4 backed Priya 🤞", "1 de 4 apostó por Priya 🤞")} at={v.a1 + 6} x={540} y={918} bg="#fff" px={46} rot={-2} />
      <Stamp text="🐶 UNDERDOG ×3" at={alert} x={795} y={500} bg={colors.magenta} px={52} rot={-8} />
      <Pill text={L("MAYA ×3 POINTS 🤞", "MAYA ×3 PUNTOS 🤞")} at={v.a3 + Math.round(D.a3 * 0.55)} x={285} y={845} bg={colors.gold} px={40} rot={3} />
    </>
  );
};

/* ── BRIDGE A, part 2: Ava (the host) holds up her phone; the logo wheel pops out of it, spins and lands on PHYSICAL,
   then the bank card flips up. The room stays on screen behind. ── */
const WHEEL = 560;
const wheelProps = () => {
  const s = t.spin as number[];
  return { size: WHEEL, land: 'physical' as const, spinStart: s[0], spinEnd: s[1], turns: 4 };
};
const RoomWheel: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wp = wheelProps();
  const c0 = t.c_app as number;
  const pop = spring({ frame: f - c0, fps, config: SPRING.pop });
  const k = 0.9, scrTop = 1180, x0 = 540 - (267 + 247) * k, y0 = scrTop - 223 * k;
  return (
    <>
      <Living cues={{ ava: [{ at: 0, face: 'happy' }], sam: [{ at: 0, face: 'smug' }], priya: [{ at: 0, face: 'shocked' }], maya: [{ at: 0, face: 'laughing' }], leo: [{ at: 0, face: 'happy' }], jordan: [{ at: 0, face: 'happy' }] }} />
      <AbsoluteFill style={{ background: 'rgba(16,4,36,.45)' }} />
      <AppPhone screen="f3_the-wheel" k={k} x0={x0} y0={y0} />
      {/* the wheel pops out of Ava's phone */}
      <div style={{ position: 'absolute', left: 540 - WHEEL / 2, top: 520 - (1 - pop) * -500, width: WHEEL, height: WHEEL, transform: `scale(${0.3 + 0.7 * pop})`, transformOrigin: '50% 100%' }}>
        <Wheel {...wp} />
      </div>
      <Pill text={L("AVA'S PHONE · the host 📱", "CELULAR DE AVA · anfitriona 📱")} at={c0 + 8} to={wp.spinEnd + 6} x={540} y={1110} bg="#fff" px={40} rot={-2} />
      <ChallengeCard r={[wp.spinEnd + 6, t.c_sam as number]} cat="physical" prompt={L(PROMPT, PROMPT_ES)} label={cut === 'LA' ? "FÍSICO" : undefined} top={1180} />
    </>
  );
};


/* ── BRIDGE B (T22B-SecondHook): the app reveal stays at ~4 s, but as a fast event with a new question every ~1.5 s:
   the logo wheel spins in 1.3 s with the friends' faces orbiting it → the bank card → "WHO WOULD YOU BET ON?" with the
   board filling live and a finger tapping Priya → the real bet screen with the UNDERDOG takeover. ── */
const ORBIT: { n: CastName; c: string }[] = [{ n: 'leo', c: '#7ed957' }, { n: 'jordan', c: '#9b8cff' }, { n: 'ava', c: '#ffd25e' }, { n: 'maya', c: '#ffb347' }, { n: 'sam', c: SAM_C }, { n: 'priya', c: PRI_C }];
const B_WHEEL = 600;
const bWheelProps = () => {
  const s = t.spin as number[];
  return { size: B_WHEEL, land: 'physical' as const, spinStart: s[0], spinEnd: s[1], turns: 4 };
};
const SpinFast: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wp = bWheelProps();
  const c0 = t.c_bridge as number;
  const landed = f >= wp.spinEnd;
  const pop = spring({ frame: f - c0, fps, config: SPRING.pop });
  const cx = 540, cy = 860;
  return (
    <>
      <Plate file="bg_night_back" blur={18} dim={0.4} />
      <Rays tint="rgba(46,209,139,.08)" />
      <Lights y={120} />
      <div style={{ position: 'absolute', left: cx - B_WHEEL / 2, top: cy - B_WHEEL / 2, width: B_WHEEL, height: B_WHEEL, transform: `scale(${pop})` }}>
        <Wheel {...wp} />
      </div>
      {ORBIT.map((o, i) => {
        const a = (i / ORBIT.length) * Math.PI * 2 + f / 9;
        const r = 400;
        const x = cx + Math.cos(a) * r - 80, y = cy + Math.sin(a) * r * 0.9 - 90;
        return <Card key={o.n} name={o.n} label="" x={x} y={y} w={160} h={170} s={0.24} color={o.c} seed={360 + i} px={1}
          cues={[{ at: 0, face: 'shocked' }, { at: wp.spinEnd, face: 'laughing' }]} />;
      })}
      {landed && <Pill text="🍿 PHYSICAL!" at={wp.spinEnd} x={540} y={1350} bg="#2ED18B" px={72} rot={-4} />}
      {landed && f < wp.spinEnd + 10 && <AbsoluteFill style={{ background: `rgba(255,255,255,${0.5 * (1 - (f - wp.spinEnd) / 10)})` }} />}
    </>
  );
};
const CardFast: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = t.c_card as number;
  const k = ((f - c0) % 40) / 40;
  return (
    <>
      <Plate file="bg_night_back" blur={18} dim={0.4} />
      <Rays tint="rgba(46,209,139,.08)" />
      <Lights y={120} />
      <ChallengeCard r={[c0, t.c_vote as number]} cat="physical" prompt={PROMPT} top={560} />
      <Kernel x={160 + k * 760} y={1180 - Math.abs(Math.sin(k * Math.PI * 3)) * 220} size={110} rot={k * 720} />
      <Card name="sam" label="SAM 🐻" x={140} y={1240} w={320} h={300} s={0.36} color={SAM_C} seed={371} px={38} cues={[{ at: 0, face: 'smug' }]} />
      <Card name="priya" label="PRIYA 🦊" x={620} y={1240} w={320} h={300} s={0.36} color={PRI_C} seed={372} px={38} cy={300 * 0.62} cues={[{ at: 0, pose: 'popcorn' }]} />
      <div style={{ position: 'absolute', left: 470, top: 1330, width: 140, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 80, color: colors.gold, ...stroke(8), transform: `scale(${1 + 0.08 * Math.sin(f / 4)}) rotate(-6deg)` }}>VS</div>
    </>
  );
};
const VoteFast: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = t.c_vote as number, tap = t.tap as number;
  const ins = [c0 + 6, c0 + 12, c0 + 18];
  const samN = ins.filter((a) => f >= a).length, priN = f >= tap ? 1 : 0;
  const press = f >= tap ? spring({ frame: f - tap, fps, config: SPRING.pop }) : 0;
  const Btn: React.FC<{ n: CastName; label: string; x: number; color: string; chips: string[]; pressed?: number }> = ({ n, label, x, color, chips, pressed = 0 }) => (
    <div style={{ position: 'absolute', left: x, top: 640, width: 420, height: 520, borderRadius: 34, background: color, border: `8px solid ${pressed > 0 ? colors.gold : INK}`, boxShadow: pressed > 0 ? `0 0 ${70 * pressed}px rgba(255,194,61,.95)` : `0 12px 0 ${INK}`, overflow: 'hidden', transform: `scale(${1 - 0.06 * Math.max(0, 1 - Math.abs(f - tap) / 4) * (pressed > 0 ? 1 : 0)})` }}>
      <CloseUp name={n} w={420} h={400} s={0.48} cx={210} cy={n === 'priya' ? 248 : 190} seed={380 + x} cues={n === 'priya' ? [{ at: 0, pose: 'popcorn' }] : [{ at: 0, face: 'smug' }]} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 400, height: 120, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: '#fff' }}>{label}</span>
        {chips.map((w, i) => <div key={w} style={{ transform: `scale(${spring({ frame: f - (w === 'Maya' ? tap : ins[i]), fps, config: SPRING.pop })})` }}><Avatar animal={ANIMAL[w]} size={58} bobAmount={0} swayDegrees={0} flat mood="happy" /></div>)}
      </div>
    </div>
  );
  return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(80% 60% at 50% 45%, #3a1466 0%, #120328 80%)' }} />
      <Rays />
      <Lights y={120} />
      <div style={{ position: 'absolute', top: 300, left: 70, width: 850, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 96, color: '#fff', ...stroke(8), transform: `scale(${1 + 0.04 * Math.sin(f / 3)})` }}>WHO WOULD <span style={{ color: colors.gold }}>YOU</span> BET ON?</div>
      <Btn n="sam" label="SAM" x={70} color={SAM_C} chips={['Leo', 'Jordan', 'Ava'].filter((_, i) => f >= ins[i])} />
      <Btn n="priya" label="PRIYA" x={550} color={PRI_C} chips={priN ? ['Maya'] : []} pressed={press} />
      <Meter sam={samN} pri={priN} tipAt={tap + 4} top={1200} />
      {f >= tap - 10 && f < tap + 20 && <div style={{ position: 'absolute', left: lin(f, tap - 10, tap, 980, 760), top: lin(f, tap - 10, tap, 1500, 900), fontSize: 150, transform: `scale(${f >= tap && f < tap + 4 ? 0.85 : 1})` }}>👆</div>}
    </>
  );
};
const RuleFast: React.FC = () => {
  const f = useCurrentFrame();
  const c0 = t.c_rule as number;
  return (
    <>
      <Plate file="bg_night_back" blur={16} dim={0.25} />
      <AppPhone screen="f1_bet-on-your-friends" push={lin(f, c0, t.c_sam as number, 1.02, 1.06)}>
        <AppReveal at={c0 + 2} alertAt={t.alert as number} width={(494 - 4) * 1.6} party={false}
          a={{ name: 'Priya', animal: ANIMAL.Priya }} b={{ name: 'Sam', animal: ANIMAL.Sam }}
          backA={[{ name: 'Maya', animal: ANIMAL.Maya }]}
          backB={[{ name: 'Leo', animal: ANIMAL.Leo }, { name: 'Jordan', animal: ANIMAL.Jordan }, { name: 'Ava', animal: ANIMAL.Ava }]} />
      </AppPhone>
      <Card name="maya" label="MAYA ×3 🤞" x={640} y={1180} w={300} h={300} s={0.36} color="#ffb347" seed={390} px={34} cues={[{ at: 0, face: 'shocked' }, { at: v.b4 + Math.round(D.b4 * 0.6), face: 'laughing' }]} glow={f >= v.b4 + Math.round(D.b4 * 0.6) ? 0.8 : 0} />
    </>
  );
};

/** Close-up of a thrower (popcorn pose) with a kernel flight drawn in the same frame. */
const ThrowShot: React.FC<{ who: CastName; color: string; seed: number; label: string; children?: React.ReactNode }> = ({ who, color, seed, label, children }) => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(70% 55% at 50% 45%, ${color} 0%, #120328 80%)` }} />
    <Lights y={120} />
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920 }}>
      <CloseUp name={who} w={1080} h={1920} s={1.15} cx={540} cy={980} seed={seed} cues={[{ at: 0, pose: 'popcorn' }]} />
    </div>
    <div style={{ position: 'absolute', left: 70, top: 1460, width: 850, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: '#fff', ...stroke(7) }}>{label}</div>
    {children}
  </>
);

export const PopcornScenes: React.FC<{ variant: string }> = ({ variant }) => {
  useCut(POPCORN_IDS[variant] ?? 'A');
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = (k: string) => t[k] as number;
  const ducked = (x: number) => ((t.spans as number[][]).some(([a, b]) => x >= a - 4 && x <= b + 6) ? 0.06 : 0.14);
  const stamps = t.stamps as number[];
  const slam = (x: number) => (stamps.some((s) => x >= s && x < s + 4) || (x >= n('maya_in') && x < n('maya_in') + 5) ? 7 : 0);
  const slowmo = inR(f, n('throw4'), n('catch'));
  // mouth positions in the close-up (popcorn pose, s 1.15): measured on the still
  const MOUTH = { sam: [560, 640], priya: [560, 700] } as const;
  return (
    <AbsoluteFill style={{ background: '#120328', overflow: 'hidden' }}>
      {/* ── HOOK ── */}
      <Shot a={0} b={n('c_bridge')} push={0.04} origin="50% 40%" shake={slam}>
        <HookScene />
      </Shot>
      <PovBar text={L("POV: she's never caught one 🍿", "POV: nunca ha atrapado una 🍿")} end={n('c_bridge')} />

      {cut !== 'B' ? (
        <>
          {/* ── BRIDGE A: never leave the room ── */}
          <Shot a={n('c_bridge')} b={n('c_app')} from={1.12} push={-0.1} origin="70% 35%">
            <RoomBets />
          </Shot>
          <Shot a={n('c_app')} b={n('c_sam')} push={0.03}>
            <RoomWheel />
          </Shot>
        </>
      ) : (
        <>
          {/* ── BRIDGE B: the app at ~4 s, as a fast second hook ── */}
          <Shot a={n('c_bridge')} b={n('c_card')} push={0.06} shake={(x) => (x >= n('c_card') - 6 && x < n('c_card') - 2 ? 8 : 0)}>
            <SpinFast />
          </Shot>
          <Shot a={n('c_card')} b={n('c_vote')} push={0.05}>
            <CardFast />
          </Shot>
          <Shot a={n('c_vote')} b={n('c_rule')} push={0.04} shake={(x) => (x >= n('tap') && x < n('tap') + 4 ? 6 : 0)}>
            <VoteFast />
          </Shot>
          <Shot a={n('c_rule')} b={n('c_sam')} push={0.03}>
            <RuleFast />
          </Shot>
        </>
      )}

      {/* ── Sam, the favourite ── */}
      <Shot a={n('c_sam')} b={n('c_t1')} push={0.08} origin="50% 40%">
        <AbsoluteFill style={{ background: 'radial-gradient(70% 50% at 50% 42%, #24406a 0%, #0e0526 75%)' }} />
        <Lights y={120} />
        <CloseUp name="sam" w={1080} h={1920} s={1.2} cx={540} cy={1120} seed={340} cues={[{ at: 0, face: 'smug' }]} />
        <Pill text={L("SAM · never misses 😎", "SAM · nunca falla 😎")} at={v.s1 + 8} x={540} y={1390} bg={SAM_C} px={56} rot={-3} />
      </Shot>

      {/* ── throw 1: off Sam's forehead ── */}
      <Shot a={n('c_t1')} b={n('c_t2')} push={0.05} shake={(x) => (x >= n('bonk1') && x < n('bonk1') + 6 ? 8 : 0)}>
        <ThrowShot who="sam" color="#24406a" seed={341} label="SAM 🐻">
          <Throw a={n('throw1')} b={n('bonk1')} x0={300} y0={1500} apex={250} x1={MOUTH.sam[0] - 20} y1={MOUTH.sam[1] - 230} bounce={[880, 1600]} size={110} />
          <Stamp text="❌ SAM" at={n('bonk1')} x={760} y={1250} bg="#ff4d4d" px={70} rot={-8} />
          <Bubbles x={200} y={1300} from={n('bonk1')} to={n('c_t2')} set={['😱', '🤣']} seed="t1" />
        </ThrowShot>
      </Shot>

      {/* ── throw 2: Priya misses, Maya can't look ── */}
      <Shot a={n('c_t2')} b={n('c_t3')} push={0.05}>
        <ThrowShot who="priya" color="#7a2a5a" seed={342} label="PRIYA 🦊">
          <Throw a={n('throw2')} b={n('miss2')} x0={800} y0={1500} apex={260} x1={MOUTH.priya[0] + 90} y1={MOUTH.priya[1] + 120} bounce={[760, 1700]} size={110} />
          <Stamp text="❌ PRIYA" at={n('miss2')} x={760} y={1250} bg="#ff4d4d" px={70} rot={8} />
          <Card name="maya" label="MAYA" x={70} y={1080} w={250} h={260} s={0.3} color="#ffb347" seed={343} px={34} cues={[{ at: 0, face: 'shocked' }, { at: n('miss2'), face: 'sad' }]} />
        </ThrowShot>
      </Shot>

      {/* ── throw 3: Sam's lands in Leo's hair ── */}
      <Shot a={n('c_t3')} b={n('c_t4')} push={0.06} origin="60% 60%">
        <Living cues={{ sam: [{ at: 0, pose: 'popcorn' }, { at: n('hair') + 6, face: 'shocked', pose: null }], leo: [{ at: 0, face: 'master' }, { at: n('hair'), face: 'shocked' }, { at: n('hair') + 18, face: 'laughing' }], maya: [{ at: 0, face: 'shocked' }, { at: n('hair') + 8, face: 'laughing' }], priya: [{ at: 0, face: 'happy' }, { at: n('hair') + 8, face: 'laughing' }], jordan: [{ at: 0, face: 'master' }, { at: n('hair') + 6, face: 'laughing' }], ava: [{ at: 0, face: 'master' }, { at: n('hair') + 10, face: 'laughing' }] }} />
        <Throw a={n('throw3')} b={n('hair')} x0={446} y0={1080} apex={420} x1={830} y1={985} size={70} />
        {f >= n('hair') && <Kernel x={830} y={985} size={70} rot={20} />}
        <Pill text="❌❌ SAM" at={n('hair')} x={540} y={600} bg="#ff4d4d" px={70} rot={-4} />
        <Bubbles x={600} y={1000} from={n('hair') + 4} to={n('c_t4')} set={['🤣', '😂', '🍿']} seed="t3" />
      </Shot>

      {/* ── throw 4: Priya's last throw, in slow motion ── */}
      <Shot a={n('c_t4')} b={n('c_catch')} push={0.1} origin="50% 38%">
        <div style={{ position: 'absolute', inset: 0, filter: slowmo ? `saturate(${lin(f, n('throw4'), n('throw4') + 20, 1, 0.55)})` : undefined }}>
          <ThrowShot who="priya" color="#7a2a5a" seed={344} label="PRIYA 🦊">
            <Throw a={n('throw4')} b={n('catch')} x0={760} y0={1500} apex={300} x1={MOUTH.priya[0]} y1={MOUTH.priya[1]} size={110} glow />
            <Card name="maya" label="MAYA ×3?" x={70} y={1080} w={250} h={260} s={0.3} color="#ffb347" seed={345} px={32} cues={[{ at: 0, face: 'shocked' }]} />
          </ThrowShot>
        </div>
        <Pill text={L("1 throw · ×3 points on the line", "1 tiro · ×3 puntos en juego")} at={v.s5 + 6} x={540} y={1360} bg={colors.gold} px={48} rot={-2} />
      </Shot>

      {/* ── CAUGHT ── */}
      <Shot a={n('c_catch')} b={n('c_pay')} push={0.06} origin="50% 60%" shake={(x) => lin(x, n('c_catch'), n('c_catch') + 14, 14, 0)}>
        <Living cues={{ priya: [{ at: 0, face: 'laughing' }], maya: [{ at: 0, face: 'laughing' }], sam: [{ at: 0, face: 'shocked' }, { at: n('c_catch') + 30, face: 'laughing' }], leo: [{ at: 0, face: 'shocked' }], jordan: [{ at: 0, face: 'shocked' }], ava: [{ at: 0, face: 'laughing' }] }}
          jump={{ maya: n('c_catch') + 2, priya: n('c_catch') + 8 }} />
        <Stamp text={L("🍿 CAUGHT!", "🍿 ¡ATRAPADA!")} at={n('c_catch')} x={540} y={560} bg={colors.gold} px={110} rot={-6} />
        {f < n('c_catch') + 6 && <AbsoluteFill style={{ background: `rgba(255,236,170,${0.7 * (1 - (f - n('c_catch')) / 6)})` }} />}
      </Shot>

      {/* ── PAYOFF on the real app ── */}
      <Shot a={n('c_pay')} b={n('c_warm')} push={0.05}>
        <Plate file="bg_night_back" blur={16} dim={0.3} />
        <AppPhone screen="f2_the-upset" y0={-50} push={lin(f, n('c_pay'), n('c_warm'), 1, 1.05)} />
        <Pill text={L("MAYA ×3 POINTS 🏆", "MAYA ×3 PUNTOS 🏆")} at={v.s7 + Math.round(D.s7 * 0.6)} x={540} y={1400} bg={colors.gold} px={64} rot={-3} />
      </Shot>

      {/* ── warm ending ── */}
      <Shot a={n('c_warm')} b={n('end')} push={0.06}>
        <Living cues={{ priya: [{ at: 0, face: 'laughing' }], maya: [{ at: 0, pose: 'point' }], sam: [{ at: 0, face: 'sad' }, { at: n('c_warm') + 20, face: 'laughing' }], leo: [{ at: 0, face: 'laughing' }], jordan: [{ at: 0, face: 'happy' }], ava: [{ at: 0, face: 'laughing' }] }} />
        <Pill text="🐶 UNDERDOG ×3" at={n('c_warm') + 4} x={540} y={560} bg={colors.magenta} px={84} rot={-4} color="#fff" />
      </Shot>

      {/* ── CAPTIONS: every voice line, word for word ── */}
      {([
        { id: 'h2', text: 'and every friend… *bet against her*', la: 'y todos sus amigos… *apostaron en su contra*', px: 66, top: 1395, until: v.h3 },
        { id: 'h3', text: 'except *one.*', la: 'menos *una.*', px: 84, top: 1395, until: n('c_bridge') },
        { id: 'a1', text: "*Maya's* the only one who backed her", la: '*Maya* es la única que apostó por ella', px: 64, top: 262, until: v.a2 },
        { id: 'a2', text: "under a third of the votes? she's the *underdog*", la: '¿un tercio de los votos o menos? es la *underdog*', px: 58, top: 262, until: v.a3 },
        { id: 'a3', text: 'if she catches it… *Maya wins triple points*', la: 'si la atrapa… *Maya gana el triple de puntos*', px: 60, top: 262, until: n('c_app') },
        { id: 'a4', text: "the app picked tonight's challenge: *first to catch one wins*", la: 'la app eligió el reto de esta noche: *gana quien atrape una primero*', px: 56, top: 262, until: n('c_sam') },
        { id: 'b1', text: "here's tonight's *challenge…*", px: 80, top: 262, until: n('c_card') },
        { id: 'b2', text: '…*first to catch one wins*', px: 74, top: 262, until: n('c_vote') },
        // b3 has no caption box: the voice's words ARE the big on-screen title (WHO WOULD YOU BET ON?)
        { id: 'b4', text: 'under a third of the votes? if Priya catches it… *Maya wins triple points*', px: 54, top: 262, until: n('c_sam') },
        { id: 's1', text: 'and Sam… *never misses*', la: 'y Sam… *nunca falla*', px: 80, top: 262, until: n('c_t1') },
        { id: 's2', text: '…or *does he?*', la: '…¿o *sí?*', px: 90, top: 262, until: n('c_t2') },
        { id: 's3', text: 'Priya. *miss.*', la: 'Priya. *falla.*', px: 90, top: 262, until: n('c_t3') },
        { id: 's4', text: "Sam… that's *Leo's hair* 🤣", la: 'Sam… ese es *el pelo de Leo* 🤣', px: 76, top: 262, until: n('c_t4') },
        { id: 's5', text: 'last throw. *everything on Priya*', la: 'último tiro. *todo depende de Priya*', px: 72, top: 262, until: n('c_catch') },
        { id: 's6', text: '*she caught it!*', la: '*¡la atrapó!*', px: 96, top: 262, until: n('c_pay') },
        { id: 's7', text: 'Priya wins. and Maya? *triple points*', la: 'gana Priya. ¿y Maya? *triple de puntos*', px: 70, top: 262, until: n('c_warm') },
        { id: 's8', text: 'never bet against *the underdog*', la: 'nunca apuestes contra *el underdog*', px: 72, top: 262, until: n('end') },
      ] as { id: string; text: string; la?: string; px: number; top: number; until: number }[]).map((c) => (
        v[c.id] === undefined ? null : <Caption key={c.id} text={cut === 'LA' && c.la ? c.la : c.text} from={v[c.id]} to={c.until} top={c.top} px={c.px} />
      ))}

      <EndCard at={n('end')} question={L("Who in your family would you NEVER bet on? 👇", "¿A quién de tu familia NUNCA le apostarías? 👇")} lang={cut === 'LA' ? 'la' : 'en'} seed="t22-end" glow="#5a1a9e" audience="family" qpx={58} />

      {/* ── SOUND ── */}
      <Audio src={staticFile('music/t19_bed.wav')} volume={(x) => (slowmo ? 0.02 : ducked(x))} name="score" />
      <Audio src={staticFile('music/t19_heart.wav')} volume={(x) => (x < n('c_bridge') ? 0.35 : slowmo ? 0.5 : 0)} name="heartbeat" />
      <Audio src={staticFile(`vo/t22_${cut}.wav`)} volume={1} name="voice-over" />
      <Fx n="boom" at={0} v={0.5} />
      {stamps.map((a, i) => <Fx key={`st${a}`} n="thunk" at={a} v={0.7 + i * 0.05} />)}
      {stamps.map((a, i) => <Sfx key={`sc${a}`} name="coin" at={a + 11} volume={0.35 + i * 0.05} />)}
      <Sfx name="land" at={n('maya_in')} volume={0.8} />
      <Sfx name="ding" at={n('maya_in') + 6} volume={0.7} />
      <Sfx name="coin" at={n('maya_in') + 11} volume={0.6} />
      <Sfx name="underdog" at={n('alert')} volume={0.75} />
      <Fx n="thunk" at={n('alert')} v={0.7} />
      {cut !== 'B' ? (
        <>
          <Sfx name="drumroll" at={n('c_bridge') + 2} volume={0.3} />
          <Sfx name="coin" at={v.a3 + Math.round(D.a3 * 0.55)} volume={0.6} />
          <Sfx name="pop" at={n('c_app')} volume={0.5} />
          {wheelTickFrames(wheelProps(), 3).map((a) => <Sfx key={`wt${a}`} name="tick" at={a} volume={0.4} />)}
          <Sfx name="land" at={wheelProps().spinEnd} volume={0.7} />
          <Sfx name="reveal" at={wheelProps().spinEnd + 6} volume={0.5} />
        </>
      ) : (
        <>
          <Sfx name="whoosh" at={n('c_bridge')} volume={0.5} />
          {wheelTickFrames(bWheelProps(), 2).map((a) => <Sfx key={`bt${a}`} name="tick" at={a} volume={0.45} />)}
          <Sfx name="land" at={bWheelProps().spinEnd} volume={0.8} />
          <Fx n="boom" at={bWheelProps().spinEnd} v={0.45} />
          <Sfx name="reveal" at={n('c_card')} volume={0.6} />
          <Sfx name="whoosh" at={n('c_vote')} volume={0.4} />
          {[0, 6, 12].map((k) => <Sfx key={`vb${k}`} name="ding" at={n('c_vote') + 6 + k} volume={0.4 + k * 0.02} />)}
          <Fx n="thunk" at={n('tap')} v={0.7} />
          <Sfx name="coin" at={n('tap') + 2} volume={0.6} />
          <Sfx name="whoosh" at={n('c_rule')} volume={0.4} />
          <Sfx name="coin" at={v.b4 + Math.round(D.b4 * 0.6)} volume={0.6} />
        </>
      )}
      {[n('c_sam'), n('c_t1'), n('c_t2'), n('c_t3'), n('c_t4'), n('c_pay'), n('c_warm')].map((a) => <Sfx key={`w${a}`} name="whoosh" at={a} volume={0.3} />)}
      <Sfx name="pop" at={v.s1 + 8} volume={0.5} />
      {[n('throw1'), n('throw2'), n('throw3'), n('throw4')].map((a) => <Fx key={`sw${a}`} n="swoosh2" at={a} v={0.4} />)}
      <Fx n="boing" at={n('bonk1')} v={0.8} />
      <Sfx name="lose" at={n('miss2')} volume={0.5} />
      <Fx n="rimshot" at={n('hair') + 2} v={0.7} />
      <Fx n="freeze" at={n('throw4')} v={0.5} />
      <Fx n="boom" at={n('catch')} v={0.6} />
      <Sfx name="fanfare" at={n('catch')} volume={0.7} />
      <Sfx name="jackpot" at={n('catch') + 2} volume={0.6} />
      <Sfx name="reveal" at={n('c_pay')} volume={0.6} />
      <Sfx name="coin" at={v.s7 + Math.round(D.s7 * 0.6)} volume={0.7} />
      <Sfx name="underdog" at={n('c_warm') + 4} volume={0.5} />
      <Sfx name="pop" at={n('end')} volume={0.6} />
    </AbsoluteFill>
  );
};
