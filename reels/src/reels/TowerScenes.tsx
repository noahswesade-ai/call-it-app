// Test 21 "cup tower" (13 Dec 2026): party reel (Party mode 18+, sips, plain cups). Persona: Pregame Crew.
// Owner, 13 Dec: we still lose 40%+ of viewers in the first 2 seconds. The variable is the FIRST 2 SECONDS.
// Reel 1 (T21A-AgainstYou): a POV hook that is IN MOTION FROM FRAME 0 — native white POV bar (Insight's 257× pair),
// four big friend faces already on screen, each stamped "→ LEO" every 0.23 s with a slam, the voice from 0.07 s:
// "Every single friend… bet against you." → "Except one." (Ava) → "Now prove them all wrong."
// Real bank prompt (party, HOST_JUDGED): "Who can stack empty cups or cans the highest in 30 seconds?"
// You (the viewer, POV) vs Leo (never lost a party game). Everyone backs Leo except Ava. Leo hits 8, goes for 9, the
// tower crashes; you finish on 7 → you win, Ava ×3 points, Leo's backers 3 sips. Plan: reel-research/tests/TEST21_firsttwo.md.
// Faces = the ChatGPT cast puppets (free). Phones = real app screenshots. Cups, timer and table drawn in code.
import { AbsoluteFill, Freeze, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig, getInputProps } from 'remotion';
import { Audio } from '@remotion/media';
import { Puppet, type CastName, type Cue } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { colors, fonts } from '../brand/theme';
import { SPRING } from '../brand/motionTokens';
import { AppReveal } from './AppReveal';
import { Avatar } from '../components/Avatar';
import { Wheel, wheelTickFrames } from '../components/Wheel';
import { ANIMAL, AppPhone, BetChip, CloseUp, EndCard, Fx, HoverChip, INK, lin, stroke } from './kit';
import TL_A from './t21_timeline.json';
import TL_B from './t21B_timeline.json';
import TL_ES from './t21ES_timeline.json';
import TL_LA from './t21LA_timeline.json';

type T = typeof TL_A & { rewind?: number[] };
type Cut = 'A' | 'B' | 'ES' | 'LA';
const TLS: Record<Cut, T> = { A: TL_A as T, B: TL_B as unknown as T, ES: TL_ES as unknown as T, LA: TL_LA as unknown as T };
// The three cuts share every scene; the active cut's timeline/language is set at the top of TowerScenes before its
// children render (one composition renders per page, so this is safe).
let cut: Cut = 'A';
let t: T = TLS.A;
let v = t.vo as Record<string, number>;
let D = t.dur as Record<string, number>;
let es = false;
let la = false; // Latin-American Spanish (T21A-LA, Spanish series S1)
const useCut = (c: Cut) => { cut = c; t = TLS[c]; v = t.vo as Record<string, number>; D = t.dur as Record<string, number>; es = c === 'ES' || c === 'LA'; la = c === 'LA'; };
/** English / Spanish (never mixed in one reel, owner 8 Dec). Spanish = the app's own words (src/i18n/game/es.ts). */
const L = (en: string, sp: string) => (es ? sp : en);
const cast = (f: string) => staticFile(`cast/${f}.png`);
const inR = (f: number, a: number, b: number) => f >= a && f < b;

export const TOWER_IDS: Record<string, Cut> = { 'T21A-AgainstYou': 'A', 'T21A-ES': 'ES', 'T21B-Crash': 'B', 'T21A-LA': 'LA' };
export const TOWER_TOTALS: Record<string, number> = Object.fromEntries(Object.entries(TOWER_IDS).map(([id, c]) => [id, TLS[c].total]));

const PARTY = '#FF4D4D'; // the app's Party category colour (src/content/categories.ts)
// bank, party-145rvwm, word for word (EN bank.generated.ts / ES src/content/translations/es.json)
const PROMPT = () => L('Who can stack empty cups or cans the highest in 30 seconds?', '¿Quién apila más alto vasos o latas vacías en 30 segundos?');
const LEO_C = '#4CC9F0';

const Plate: React.FC<{ file: string; blur?: number; dim?: number }> = ({ file, blur = 0, dim = 0 }) => (
  <>
    <Img src={cast(file)} style={{ position: 'absolute', left: -100, top: 0, width: 1280, height: 1920, filter: blur ? `blur(${blur}px)` : undefined }} />
    {dim > 0 && <AbsoluteFill style={{ background: `rgba(16,4,36,${dim})` }} />}
  </>
);

const Shot: React.FC<{ a: number; b: number; push?: number; origin?: string; shake?: (f: number) => number; children: React.ReactNode }> = ({ a, b, push = 0.05, origin = '50% 45%', shake, children }) => {
  const f = useCurrentFrame();
  if (!inR(f, a, b)) return null;
  const s = lin(f, a, b, 1, 1 + push);
  const k = shake ? shake(f) : 0;
  const dx = k * (random(`x${f}`) - 0.5) * 2, dy = k * (random(`y${f}`) - 0.5) * 2;
  return <AbsoluteFill style={{ overflow: 'hidden', transform: `translate(${dx}px,${dy}px) scale(${s})`, transformOrigin: origin }}>{children}</AbsoluteFill>;
};

const Pill: React.FC<{ text: string; at: number; to?: number; x: number; y: number; bg?: string; px?: number; rot?: number }> = ({ text, at, to = 1e9, x, y, bg = '#fff', px = 60, rot = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at || f >= to) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left: x - 450, top: y, width: 900, textAlign: 'center', transform: `scale(${s}) rotate(${rot}deg)` }}>
      <span style={{ background: bg, border: `5px solid ${INK}`, borderRadius: 18, padding: '2px 22px', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color: INK, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.35)' }}>{text}</span>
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

/** Caption for a voice line, word for word: from its first word until the next shot (or its end + hold). */
const Say: React.FC<{ id: string; text: string; px?: number; top?: number; hold?: number; until?: number }> = ({ id, text, px = 72, top = 262, hold = 10, until }) => {
  const at = v[id];
  if (at === undefined) return null;
  return <Caption text={text} from={at} to={until ?? at + D[id] + hold} top={top} px={px} />;
};

/** A head-and-shoulders card (the friends' faces). */
const FaceCard: React.FC<{ name: CastName; label: string; x: number; y: number; w?: number; h?: number; s?: number; color: string; cues: Cue[]; seed: number; flip?: boolean; px?: number }> = ({ name, label, x, y, w = 400, h = 420, s = 0.56, color, cues, seed, flip, px = 52 }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 34, border: `8px solid ${INK}`, background: color, overflow: 'hidden', boxShadow: `0 12px 0 ${INK}` }}>
    <CloseUp name={name} w={w} h={h} s={s} cx={w / 2} cy={h * 0.47} cues={cues} seed={seed} flip={flip} />
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: INK, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color: '#fff', padding: '0 0 6px' }}>{label}</div>
  </div>
);

/** A bet stamp slamming onto a card (scale 2.4 → 1). Visible from its first frame, so frame 0 already moves. */
const Stamp: React.FC<{ text: string; at: number; x: number; y: number; bg: string; px?: number; rot?: number }> = ({ text, at, x, y, bg, px = 54, rot = -10 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { stiffness: 420, damping: 18, mass: 0.6 } });
  const k = 2.4 - 1.4 * s;
  return (
    <div style={{ position: 'absolute', left: x - 200, top: y, width: 400, textAlign: 'center', transform: `scale(${k}) rotate(${rot}deg)`, opacity: Math.min(1, 0.5 + s) }}>
      <span style={{ background: bg, border: `6px solid ${INK}`, borderRadius: 16, padding: '0 18px', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color: INK, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.4)' }}>{text}</span>
    </div>
  );
};

/** The party card in the app's Party colours (🎉 instead of the app's 🍻, PARTY_POSITIONING §3; as in Test 18). */
const PartyCard: React.FC<{ r: [number, number]; top?: number }> = ({ r, top = 700 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < r[0] || f >= r[1]) return null;
  const s = spring({ frame: f - r[0], fps, config: SPRING.pop });
  const out = lin(f, r[1] - 5, r[1], 1, 0);
  return (
    <div style={{ position: 'absolute', left: 70, top, width: 850, transform: `scale(${s})`, opacity: out, background: '#fff', borderRadius: 34, border: `8px solid ${PARTY}`, padding: '22px 30px', boxShadow: `0 12px 0 ${INK}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontSize: 70 }}>🎉</span>
        <span style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 36, color: PARTY, letterSpacing: '0.12em' }}>{L('PARTY · PARTY MODE 18+', 'PARTY · MODO PARTY +18')}</span>
      </div>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 66, color: colors.ink, lineHeight: 1.08, marginTop: 8 }}>{PROMPT()}</div>
    </div>
  );
};

/** One plain red party cup, upside down (no logo, no drink). */
const CUP_W = 118, CUP_H = 74, STEP = 60;
const Cup: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <svg width={CUP_W} height={CUP_H} viewBox="0 0 118 74" style={{ position: 'absolute', left: x - CUP_W / 2, top: y - CUP_H, transform: `rotate(${rot}deg)`, transformOrigin: '50% 60%', overflow: 'visible' }}>
    <path d="M22 2 H96 L113 66 H5 Z" fill="#E23B3B" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <path d="M5 66 H113 L115 72 H3 Z" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d="M30 10 L22 58" stroke="#ff8a8a" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** A tower of cups. `times[i]` = when cup i lands. Optional wobble from `wobble`, crash at `crash`. */
const TABLE = 1430;
const Tower: React.FC<{ x: number; times: number[]; wobble?: number; crash?: number; seed: string; base?: number }> = ({ x, times, wobble, crash, seed, base = TABLE }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shown = times.filter((a) => f >= a);
  const crashed = crash !== undefined && f >= crash;
  const amp = wobble !== undefined && crash !== undefined && f >= wobble && !crashed ? lin(f, wobble, crash, 1.5, 10) : 0;
  const ang = amp * Math.sin((f - (wobble ?? 0)) * 0.55);
  if (crashed) {
    const tc = (f - crash!) / fps;
    return (
      <>
        {shown.map((_, i) => {
          const dir = random(`${seed}d${i}`) > 0.5 ? 1 : -1;
          const y0 = base - i * STEP;
          const fall = Math.min(base + 18, y0 + 0.5 * 3600 * tc * tc);
          const dx = dir * (30 + i * 22 + random(`${seed}x${i}`) * 40) * Math.min(1, tc * 2.2);
          const r = dir * (70 + random(`${seed}r${i}`) * 50) * Math.min(1, tc * 2.6);
          return <Cup key={i} x={x + dx} y={fall} rot={r} />;
        })}
      </>
    );
  }
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `rotate(${ang}deg)`, transformOrigin: `${x}px ${base}px` }}>
      {shown.map((a, i) => {
        const s = spring({ frame: f - a, fps, config: SPRING.land });
        return <Cup key={i} x={x} y={base - i * STEP - (1 - s) * 70} />;
      })}
    </div>
  );
};

/** The 30-second timer: 30 → 6 while they stack, frozen on 6 for the stakes, 6 → 3, then 3·2·1 on the words, 0 at the buzzer. */
const timerVal = (f: number) => {
  if (f < t.go) return 30;
  if (f < t.c_freeze) return Math.round(lin(f, t.go, t.c_freeze, 30, 6));
  if (f < t.c_unfreeze) return 6;
  const s14 = v.s14;
  if (f < s14) return Math.round(lin(f, t.c_unfreeze, s14, 6, 3));
  if (f < t.buzz) return 3 - Math.min(2, Math.floor(((f - s14) / D.s14) * 3));
  return 0;
};

const SEATS: { n: CastName; x: number }[] = [{ n: 'jordan', x: 70 }, { n: 'maya', x: 262 }, { n: 'sam', x: 446 }, { n: 'priya', x: 632 }, { n: 'leo', x: 820 }, { n: 'ava', x: 1010 }];
const Living: React.FC<{ cues?: Partial<Record<CastName, Cue[]>> }> = ({ cues = {} }) => (
  <>
    <Plate file="bg_night_back" />
    <Plate file="bg_night_sofa" />
    {SEATS.map((s, i) => <Puppet key={s.n} name={s.n} x={s.x} y={1640} scale={0.5} seed={200 + i} flip={s.x > 540} cues={cues[s.n] ?? [{ at: 0 }]} />)}
    <div style={{ position: 'absolute', left: 0, top: 1560, width: 1080, height: 360, background: 'linear-gradient(180deg, rgba(18,3,40,0) 0%, #120328 45%)' }} />
  </>
);

/** The viewer's own card (POV): no face, a pointing hand. */
const YouCard: React.FC<{ x: number; y: number; w?: number; h?: number; glow?: boolean }> = ({ x, y, w = 400, h = 420, glow }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 34, border: `8px solid ${INK}`, background: 'radial-gradient(80% 70% at 50% 40%, #ff8fc7 0%, #a8326e 80%)', overflow: 'hidden', boxShadow: glow ? '0 0 60px rgba(255,194,61,.9)' : `0 12px 0 ${INK}` }}>
    <div style={{ position: 'absolute', top: h * 0.12, left: 0, right: 0, textAlign: 'center', fontSize: h * 0.45, lineHeight: 1 }}>🫵</div>
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: INK, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: '#fff', padding: '0 0 6px' }}>{L('YOU', 'TÚ')}</div>
  </div>
);

/** Native white POV bar (REEL_PLAYBOOK A2, the Insight 3.4K → 874K pair), on screen from frame 0. 90 px so it passes
 *  the hook-size rule (PROOF-CHECK §3); held through the hook like the Insight hit holds its bar. */
const PovBar: React.FC<{ text: string; end: number; from?: number }> = ({ text, end, from = 0 }) => {
  const f = useCurrentFrame();
  if (f >= end || f < from) return null;
  const out = lin(f, end - 5, end, 1, 0);
  return (
    <div style={{ position: 'absolute', top: 262, left: 70, width: 850, textAlign: 'center', opacity: out }}>
      <span style={{ background: '#fff', color: '#000', fontFamily: fonts.body, fontWeight: 800, fontSize: 90, lineHeight: 1.32, padding: '4px 22px', borderRadius: 18, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{text}</span>
    </div>
  );
};

/* ── HOOK pieces (owner, 13 Dec: "literally show your friends betting against you"; "the ENTIRE screen must be
   engaging, with many different attention-grabbing elements"). Every zone moves from frame 0: spinning rays, LEO vs YOU,
   bet chips flying from each friend into Leo's pile, a live vote meter, laughing-emoji bursts, then Ava's chip to YOU,
   the meter tipping under 33% and the 🐶 UNDERDOG ×3 badge (the game's mechanic, inside the hook). ── */
const HOOK_FRIENDS: { n: CastName; who: string; face: 'laughing' | 'smug' }[] = [
  { n: 'maya', who: 'Maya', face: 'laughing' },
  { n: 'sam', who: 'Sam', face: 'smug' },
  { n: 'jordan', who: 'Jordan', face: 'smug' },
  { n: 'priya', who: 'Priya', face: 'laughing' },
  { n: 'ava', who: 'Ava', face: 'laughing' },
];
const FR_W = 160, FR_H = 220, FR_Y = 1140, FR_X = (i: number) => 58 + i * (FR_W + 16);
const FR_COL = ['#ffb347', '#7ed957', '#9b8cff', '#ff7aa8', '#ffd25e'];
const PL_Y = 530, PL_W = 360, PL_H = 365, LEO_X = 60, YOU_X = 540;
const PILE_Y = 905;

const Rays: React.FC<{ tint?: string }> = ({ tint = 'rgba(255,255,255,.055)' }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * 1.4}deg at 50% 46%, ${tint} 0deg 9deg, rgba(0,0,0,0) 9deg 18deg)` }} />;
};

/** A friend's bet chip (their in-app animal) thrown in an arc from (x0,y0) to (x1,y1), landing at `at + 11`. */
const FlyChip: React.FC<{ who: string; at: number; x0: number; y0: number; x1: number; y1: number; size?: number }> = ({ who, at, x0, y0, x1, y1, size = 78 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = Math.min(1, (f - at) / 11);
  const e = 1 - (1 - k) * (1 - k);
  const x = x0 + (x1 - x0) * e, y = y0 + (y1 - y0) * e - Math.sin(Math.PI * k) * 220;
  const land = f >= at + 11 ? Math.max(0, 1 - (f - at - 11) / 6) : 0;
  return (
    <div style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `rotate(${(1 - k) * 360}deg) scale(${1 + 0.25 * land})` }}>
      <div style={{ width: size, height: size, borderRadius: '50%', background: '#fff', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 5px 0 rgba(0,0,0,.4)', overflow: 'hidden' }}>
        <Avatar animal={ANIMAL[who]} size={size * 0.92} bobAmount={0} swayDegrees={0} flat mood="happy" />
      </div>
    </div>
  );
};

/** Laughing emojis bubbling up from a friend after they bet. */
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

/** Live vote meter: LEO share vs YOU share, sliding as chips land. */
const Meter: React.FC<{ leo: number; you: number; tipAt: number }> = ({ leo, you, tipAt }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tot = Math.max(1, leo + you);
  const share = leo + you === 0 ? 0.5 : leo / tot;
  const tip = f >= tipAt ? spring({ frame: f - tipAt, fps, config: SPRING.pop }) : 0;
  return (
    <div style={{ position: 'absolute', left: 70, top: 1015, width: 830, height: 66, borderRadius: 33, border: `6px solid ${INK}`, overflow: 'hidden', background: colors.gold, boxShadow: '0 6px 0 rgba(0,0,0,.4)' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${share * 100}%`, background: LEO_C, borderRight: `5px solid ${INK}` }} />
      <div style={{ position: 'absolute', left: 22, top: 2, fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK }}>LEO {leo}</div>
      <div style={{ position: 'absolute', right: 22, top: 2, fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK }}>{L('YOU', 'TÚ')} {you}</div>
      {tip > 0.01 && <div style={{ position: 'absolute', left: 0, right: 0, top: 2, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: '#fff', ...stroke(5), transform: `scale(${tip})` }}>{L('20% · under 33%!', '20 % · ¡menos del 33 %!')}</div>}
    </div>
  );
};

/** Mini face card for the friends' row. */
const MiniFace: React.FC<{ n: CastName; label: string; x: number; y: number; color: string; cues: Cue[]; seed: number; glow?: number; flip?: boolean }> = ({ n, label, x, y, color, cues, seed, glow = 0, flip }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: FR_W, height: FR_H, borderRadius: 24, border: `6px solid ${glow > 0 ? colors.gold : INK}`, background: color, overflow: 'hidden', boxShadow: glow > 0 ? `0 0 ${50 * glow}px rgba(255,194,61,.95)` : `0 8px 0 ${INK}`, transform: `scale(${1 + 0.12 * glow})` }}>
    <CloseUp name={n} w={FR_W} h={FR_H} s={0.27} cx={FR_W / 2} cy={FR_H * 0.47} cues={cues} seed={seed} flip={flip} />
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: INK, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 32, color: '#fff', padding: '0 0 4px' }}>{label}</div>
  </div>
);

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const LAND = 11;
  const leoN = t.stamps.filter((a) => f >= a + LAND).length;
  const youN = f >= t.ava_in + LAND ? 1 : 0;
  const badge = t.ava_in + 16;
  const avaG = f >= t.ava_in ? Math.min(1, spring({ frame: f - t.ava_in, fps, config: SPRING.pop })) : 0;
  const prove = f >= v.h3 ? 0.5 + 0.5 * Math.sin((f - v.h3) / 3) : 0;
  const vs = 1 + 0.08 * Math.sin(f / 4);
  return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(80% 60% at 50% 46%, #4a1a7e 0%, #120328 80%)' }} />
      <Rays />
      {/* the two players */}
      <FaceCard name="leo" label="LEO 🐶" x={LEO_X} y={PL_Y} w={PL_W} h={PL_H} s={0.52} color="#245f86" seed={211}
        cues={[{ at: 0, face: 'smug' }, { at: 30, face: 'laughing' }, { at: t.ava_in + 4, face: 'shocked' }, { at: v.h3 + 10, face: 'smug' }]} px={48} />
      <div style={{ position: 'absolute', left: 0, top: 0, transform: `scale(${1 + 0.06 * prove})`, transformOrigin: `${YOU_X + PL_W / 2}px ${PL_Y + PL_H / 2}px`, width: 1080, height: 1920 }}>
        <YouCard x={YOU_X} y={PL_Y} w={PL_W} h={PL_H} glow={f >= t.ava_in + LAND} />
      </div>
      <div style={{ position: 'absolute', left: 370, top: 660, width: 200, textAlign: 'center', transform: `scale(${vs}) rotate(-6deg)`, fontFamily: fonts.display, fontWeight: 800, fontSize: 86, color: colors.gold, ...stroke(8) }}>VS</div>
      {/* the friends' row, each betting */}
      {HOOK_FRIENDS.map((p, i) => {
        const at = i < 4 ? t.stamps[i] : t.ava_in;
        const cues: Cue[] = i < 4 ? [{ at: 0, face: 'master' }, { at, face: p.face }] : [{ at: 0, face: 'master' }, { at, face: 'happy' }];
        return <MiniFace key={p.n} n={p.n} label={p.who.toUpperCase()} x={FR_X(i)} y={FR_Y} color={FR_COL[i]} cues={cues} seed={230 + i} glow={i === 4 ? avaG : 0} flip={i >= 3} />;
      })}
      {/* Ava, still deciding */}
      {f < t.ava_in && (
        <div style={{ position: 'absolute', left: FR_X(4) + FR_W - 60, top: FR_Y - 70, fontSize: 70, transform: `scale(${1 + 0.15 * Math.sin(f / 3)})` }}>🤔</div>
      )}
      {HOOK_FRIENDS.slice(0, 4).map((p, i) => (
        <Bubbles key={`b${p.n}`} x={FR_X(i) + FR_W / 2} y={FR_Y - 10} from={t.stamps[i] + 8} to={t.c_intro} set={i % 2 ? ['😂', '🐶'] : ['🤣', '😂']} seed={`hb${i}`} />
      ))}
      {/* chips fly into the piles */}
      {HOOK_FRIENDS.slice(0, 4).map((p, i) => (
        <FlyChip key={`c${p.n}`} who={p.who} at={t.stamps[i]} x0={FR_X(i) + FR_W / 2} y0={FR_Y + 60} x1={LEO_X + 50 + i * 87} y1={PILE_Y + 40} />
      ))}
      <FlyChip who="Ava" at={t.ava_in} x0={FR_X(4) + FR_W / 2} y0={FR_Y + 60} x1={YOU_X + PL_W / 2} y1={PILE_Y + 40} size={86} />
      <Meter leo={leoN} you={youN} tipAt={t.ava_in + LAND + 2} />
      {/* stamps on the friends (kept from cut 1: the owner liked the slam + sound) */}
      {HOOK_FRIENDS.slice(0, 4).map((p, i) => <Stamp key={`s${p.n}`} text="→ LEO" at={t.stamps[i]} x={FR_X(i) + FR_W / 2} y={FR_Y - 34} bg={LEO_C} px={36} rot={i % 2 ? 8 : -8} />)}
      <Stamp text={L("→ YOU 🤞", "→ TÚ 🤞")} at={t.ava_in} x={FR_X(4) + FR_W / 2 - 40} y={FR_Y - 44} bg={colors.gold} px={38} rot={7} />
      {/* the underdog badge: the game's ×3 rule, visible inside the hook */}
      {f >= badge && (
        <div style={{ position: 'absolute', left: YOU_X - 40, top: PL_Y + 14, width: PL_W + 80, textAlign: 'center', transform: `scale(${spring({ frame: f - badge, fps, config: { stiffness: 420, damping: 14, mass: 0.6 } }) * (1 + 0.05 * Math.sin(f / 3))}) rotate(-7deg)` }}>
          <span style={{ background: colors.magenta, border: `6px solid ${INK}`, borderRadius: 18, padding: '2px 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 50, color: '#fff', whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.45)', ...stroke(4) }}>🐶 UNDERDOG ×3</span>
        </div>
      )}
      {/* flash on "now prove them all wrong" */}
      {f >= v.h3 && f < v.h3 + 6 && <AbsoluteFill style={{ background: `rgba(255,236,170,${0.45 * (1 - (f - v.h3) / 6)})` }} />}
    </>
  );
};

/* ── CUT B hook (T21B-Crash): frame 0 = Leo's 8-cup tower already toppling (action first, the result before the story).
   "Eight cups… and he lost it all." Then "Here's how." while the crash plays BACKWARDS (cups fly back up) into the
   wheel. Everything after the hook = cut A, so the only variable is the first seconds. ── */
const TABLE_B = 1110;
const CRASH0 = -6; // the tower started falling 6 frames before frame 0, so frame 0 is already mid-fall
const CrashHook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const r = t.rewind ?? [1e9, 1e9];
  const rewinding = f >= r[0];
  // the tower's own clock: forward until the rewind, then back to just before the crash
  const g = rewinding ? Math.round(lin(f, r[0], r[1] - 4, r[0], CRASH0 - 14)) : f;
  const times = Array.from({ length: 8 }, (_, k) => -200 + k * 5);
  const cnt = g >= CRASH0 ? 0 : 8;
  const x = spring({ frame: f - 8, fps, config: { stiffness: 420, damping: 14, mass: 0.6 } });
  return (
    <AbsoluteFill style={{ filter: rewinding ? 'saturate(0.35) contrast(1.15) brightness(0.9)' : undefined }}>
      <Plate file="bg_night_back" blur={10} dim={0.35} />
      <Rays tint="rgba(255,77,77,.06)" />
      <div style={{ position: 'absolute', left: 0, top: TABLE_B, width: 1080, height: 30, background: '#8a5a33', borderTop: `8px solid ${INK}`, borderBottom: `6px solid ${INK}` }} />
      <FaceCard name="leo" label="LEO 🐶" x={LEO_X} y={PL_Y} w={PL_W} h={PL_H} s={0.52} color="#245f86" seed={240}
        cues={[{ at: 0, face: rewinding ? 'smug' : 'shocked' }]} px={48} />
      <Freeze frame={g}>
        <Tower x={540} times={times} wobble={CRASH0 - 30} crash={CRASH0} seed="leoB" base={TABLE_B} />
      </Freeze>
      {/* right: the clock and the score flipping 8 → 0 */}
      <div style={{ position: 'absolute', left: 620, top: 560, width: 300, textAlign: 'center' }}>
        <span style={{ display: 'inline-block', background: '#ff4d4d', border: `6px solid ${INK}`, borderRadius: 24, padding: '0 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 84, color: INK, boxShadow: '0 8px 0 rgba(0,0,0,.4)' }}>0:03</span>
      </div>
      <div style={{ position: 'absolute', left: 600, top: 700, width: 340, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 96, color: cnt ? '#fff' : '#ff4d4d', ...stroke(8), transform: `scale(${cnt ? 1 : 1 + 0.25 * Math.max(0, 1 - Math.abs(f) / 10)})` }}>LEO · {cnt}</div>
      {!rewinding && (
        <div style={{ position: 'absolute', left: 660, top: 820, width: 220, textAlign: 'center', transform: `scale(${x}) rotate(-8deg)`, fontSize: 150, lineHeight: 1 }}>❌</div>
      )}
      {/* the room reacts */}
      {HOOK_FRIENDS.map((p, i) => (
        <MiniFace key={p.n} n={p.n} label={p.who.toUpperCase()} x={FR_X(i)} y={FR_Y} color={FR_COL[i]} seed={250 + i} flip={i >= 3}
          cues={[{ at: 0, face: 'shocked' }, { at: 20 + i * 4, face: i === 4 || i === 1 ? 'laughing' : 'shocked' }]} />
      ))}
      {HOOK_FRIENDS.map((p, i) => <Bubbles key={`cb${p.n}`} x={FR_X(i) + FR_W / 2} y={FR_Y - 10} from={2 + i * 5} to={r[0]} set={i % 2 ? ['😱', '🤯'] : ['😂', '😱']} seed={`cb${i}`} />)}
      {rewinding && (
        <>
          <AbsoluteFill style={{ background: 'repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 3px, rgba(0,0,0,0) 3px 8px)' }} />
          <div style={{ position: 'absolute', left: 70, top: 1400, width: 850, textAlign: 'center', transform: `scale(${spring({ frame: f - r[0], fps, config: SPRING.pop })})` }}>
            <span style={{ background: '#fff', border: `6px solid ${INK}`, borderRadius: 20, padding: '2px 26px', fontFamily: fonts.display, fontWeight: 800, fontSize: 72, color: INK }}>⏪ 30 s</span>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

/** The wheel screen: the app's wheel really spins while the voice explains the game, and lands on Party. */
const WHEEL_SIZE = 640, WHEEL_X = 220, WHEEL_Y = 520;
const wheelProps = () => ({ size: WHEEL_SIZE, land: 'random' as const, spinStart: t.c_intro + 2, spinEnd: t.c_card - 16, turns: 5 });

const WheelScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wp = wheelProps();
  const landed = f >= wp.spinEnd;
  const lab = landed ? spring({ frame: f - wp.spinEnd, fps, config: SPRING.pop }) : 0;
  const R0 = WHEEL_SIZE / 2;
  const sIn = spring({ frame: f - t.c_intro, fps, config: SPRING.pop });
  return (
    <>
      <Plate file="bg_night_back" blur={16} dim={0.35} />
      <Rays tint="rgba(255,77,77,.07)" />
      <div style={{ position: 'absolute', left: WHEEL_X, top: WHEEL_Y, width: WHEEL_SIZE, height: WHEEL_SIZE, transform: `scale(${sIn})` }}>
        <Wheel {...wp} />
        {/* in Party mode the red slice is the app's Party slice (🍻 in the app, 🎉 in reels: PARTY_POSITIONING §3) */}
        {landed && (
          <div style={{ position: 'absolute', left: R0 - 58, top: R0 - R0 * 0.71 - 58, width: 116, height: 116, borderRadius: '50%', background: '#fff', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70, transform: `scale(${lab})` }}>🎉</div>
        )}
      </div>
      {/* the friends around the table, each about to bet */}
      <div style={{ position: 'absolute', left: 60, top: 1250, width: 860, display: 'flex', justifyContent: 'space-between' }}>
        {(['Leo', 'Maya', 'Sam', 'Jordan', 'Priya', 'Ava'] as const).map((w, i) => <BetChip key={w} who={w} at={v.s1 + 20 + i * 5} i={i} size={96} cheer={landed} />)}
      </div>
      {lab > 0.01 && (
        <div style={{ position: 'absolute', top: 1170, left: 70, width: 850, textAlign: 'center', transform: `scale(${lab}) rotate(-3deg)` }}>
          <span style={{ background: PARTY, border: `6px solid ${INK}`, borderRadius: 22, padding: '4px 30px', fontFamily: fonts.display, fontWeight: 800, fontSize: 70, color: '#fff', ...stroke(5) }}>🎉 PARTY</span>
        </div>
      )}
    </>
  );
};

/** The challenge screen: the card over the living room, a demo tower going up and a 30-second clock. */
const DEMO_BASE = 1520;
const CardScene: React.FC = () => {
  const f = useCurrentFrame();
  const a0 = t.c_card + 24;
  const demo = Array.from({ length: 6 }, (_, k) => a0 + k * 13);
  const sec = Math.max(24, 30 - Math.floor(Math.max(0, f - a0) / 18));
  return (
    <>
      <Living cues={{ ava: [{ at: 0, face: 'happy' }], leo: [{ at: 0, face: 'smug' }], maya: [{ at: 0, face: 'laughing' }], sam: [{ at: 0, face: 'happy' }], jordan: [{ at: 0, face: 'shocked' }], priya: [{ at: 0, face: 'laughing' }] }} />
      <AbsoluteFill style={{ background: 'rgba(16,4,36,.28)' }} />
      <div style={{ position: 'absolute', left: 300, top: DEMO_BASE, width: 480, height: 26, borderRadius: 13, background: '#8a5a33', border: `6px solid ${INK}` }} />
      <Tower x={540} times={demo} seed="demo" base={DEMO_BASE} />
      <div style={{ position: 'absolute', left: 90, top: 1060, transform: `rotate(-6deg) scale(${1 + 0.05 * Math.sin(f / 2.5)})` }}>
        <span style={{ display: 'inline-block', background: '#fff', border: `6px solid ${INK}`, borderRadius: 24, padding: '0 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 76, color: INK, boxShadow: '0 8px 0 rgba(0,0,0,.4)' }}>{`⏱ 0:${String(sec).padStart(2, '0')}`}</span>
      </div>
      <Bubbles x={700} y={1250} from={a0 + 10} to={t.c_face} set={['🔥', '🥤', '😱']} seed="cardb" />
    </>
  );
};

export const TowerScenes: React.FC<{ variant: string }> = ({ variant }) => {
  useCut(TOWER_IDS[variant] ?? 'A');
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ducked = (x: number) => ((t.spans as number[][]).some(([a, b]) => x >= a - 4 && x <= b + 6) ? 0.06 : 0.15);
  const frozen = inR(f, t.c_freeze, t.c_unfreeze);
  const slam = (x: number) => (t.stamps.some((s) => x >= s && x < s + 4) || (x >= t.ava_in && x < t.ava_in + 5) ? 7 : 0);
  return (
    <AbsoluteFill style={{ background: '#120328', overflow: 'hidden' }}>
      {/* ── HOOK (0 → c_intro): every friend bets against you… except one ── */}
      {cut === 'B' ? (
        <>
          <Shot a={0} b={t.c_intro} push={0.05} origin="50% 60%" shake={(x) => (x < 14 ? lin(x, 0, 14, 16, 0) : 0)}>
            <CrashHook />
          </Shot>
          <PovBar text="8 cups… and he lost it all 😱" end={v.hb2} />
          <PovBar text="here's how 👀" from={v.hb2} end={t.c_intro} />
        </>
      ) : (
        <>
          <Shot a={0} b={t.c_intro} push={0.05} origin="50% 55%" shake={slam}>
            <HookScene />
          </Shot>
          <PovBar text={L('POV: every friend bet against you 😤', 'POV: todos contra ti 😤')} end={t.c_intro} />
        </>
      )}

      {/* ── THE GAME in one line, while the app's wheel really spins (owner, 13 Dec: the visual must match the sound) ── */}
      <Shot a={t.c_intro} b={t.c_card} push={0.03}>
        <WheelScene />
      </Shot>

      {/* ── the real bank card ── */}
      <Shot a={t.c_card} b={t.c_face} push={0.04}>
        <CardScene />
        <PartyCard r={[t.c_card + 1, t.c_face]} top={470} />
      </Shot>

      {/* ── Leo, the favourite ── */}
      <Shot a={t.c_face} b={t.c_bets} push={0.1} origin="50% 40%">
        <AbsoluteFill style={{ background: 'radial-gradient(70% 50% at 50% 42%, #24406a 0%, #0e0526 75%)' }} />
        <CloseUp name="leo" w={1080} h={1920} s={1.25} cx={540} cy={1150} seed={216} cues={[{ at: 0, face: 'smug' }]} />
        <Pill text={L("LEO · never lost a party game 🏆", "LEO · nunca ha perdido 🏆")} at={v.s3b + 4} x={540} y={1390} bg={LEO_C} px={50} rot={-3} />
      </Shot>

      {/* ── the backing beat: the room piles onto Leo, Ava hovers, lands on you ── */}
      <Shot a={t.c_bets} b={t.c_rule} push={0.03}>
        <Plate file="bg_night_back" blur={14} dim={0.3} />
        <FaceCard name="leo" label="LEO" x={90} y={560} color="#245f86" seed={217} cues={[{ at: 0, face: 'smug' }]} />
        <YouCard x={590} y={560} glow={f >= t.land} />
        <div style={{ position: 'absolute', left: 80, top: 1020, width: 420, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 40, rowGap: 6 }}>
          {(['Maya', 'Sam', 'Jordan', 'Priya'] as const).map((w, i) => <BetChip key={w} who={w} at={t.bets[i]} i={i} size={68} />)}
        </div>
        <div style={{ position: 'absolute', left: 590, top: 1060, width: 400, display: 'flex', justifyContent: 'center' }}>
          <BetChip who="Ava" at={t.land} size={72} cheer />
        </div>
        <HoverChip who="Ava" from={t.hover} land={t.land} xA={440} xB={640} xTo={790} top={1060} size={72} />
      </Shot>

      {/* ── the rule on the real app: who backs who + the UNDERDOG takeover ── */}
      <Shot a={t.c_rule} b={t.c_race} push={0.03}>
        <Plate file="bg_night_back" blur={16} dim={0.25} />
        <AppPhone screen="f1_bet-on-your-friends" push={lin(f, t.c_rule, t.c_race, 1.02, 1.06)}>
          <AppReveal at={t.c_rule + 4} alertAt={t.alert} width={(494 - 4) * 1.6} party
            a={{ name: L('You', 'Tú'), animal: 'cat' }} lang={es ? 'es' : 'en'} b={{ name: 'Leo', animal: ANIMAL.Leo }}
            backA={[{ name: 'Ava', animal: ANIMAL.Ava }]}
            backB={[{ name: 'Maya', animal: ANIMAL.Maya }, { name: 'Sam', animal: ANIMAL.Sam }, { name: 'Jordan', animal: ANIMAL.Jordan }, { name: 'Priya', animal: ANIMAL.Priya }]} />
        </AppPhone>
        <Pill text={L("🫵 YOU + 🐼 AVA: ×3 POINTS", "🫵 TÚ + 🐼 AVA: ×3 PUNTOS")} at={v.s6b + Math.round(D.s6b * 0.35)} x={495} y={1330} bg={colors.gold} px={54} rot={-3} />
        <Pill text={L("🐶 underdog = 3 sips each 🥤", "🐶 underdog = 3 sorbos cada uno 🥤")} at={v.s7 + Math.round(D.s7 * 0.45)} x={495} y={1430} bg="#fff" px={50} rot={3} />
      </Shot>

      {/* ── THE RACE: two towers, a 30-second clock, a freeze on the stakes, Leo's crash ── */}
      <Shot a={t.c_race} b={t.c_win} push={0.04} origin="50% 60%" shake={(x) => (x >= t.crash && x < t.crash + 14 ? 14 : x >= t.buzz && x < t.buzz + 8 ? 6 : 0)}>
        <div style={{ position: 'absolute', inset: 0, filter: frozen ? 'saturate(0.3) brightness(0.8)' : undefined }}>
          <Plate file="bg_night_back" blur={10} dim={0.35} />
          <div style={{ position: 'absolute', left: 0, top: TABLE, width: 1080, height: 1920 - TABLE, background: 'linear-gradient(180deg, #8a5a33 0%, #5c3a20 30%, #2a1730 100%)', borderTop: `8px solid ${INK}` }} />
          <FaceCard name="leo" label="LEO" x={70} y={480} w={350} h={360} s={0.5} color="#245f86" seed={218}
            cues={[{ at: 0, face: 'smug' }, { at: t.crash, face: 'shocked' }]} />
          <FaceCard name="ava" label="AVA 🤞" x={660} y={480} w={350} h={360} s={0.5} color="#ffd25e" seed={219} flip
            cues={[{ at: 0, face: 'master' }, { at: t.c_freeze, face: 'sad' }, { at: t.crash, face: 'shocked' }, { at: t.buzz, face: 'laughing' }]} />
          <Tower x={250} times={t.leo} wobble={t.wobble} crash={t.crash} seed="leo" />
          <Tower x={790} times={t.you} seed="you" />
          <div style={{ position: 'absolute', left: 440, top: 560, width: 200, textAlign: 'center' }}>
            <span style={{ display: 'inline-block', background: timerVal(f) <= 6 && f >= t.go ? '#ff4d4d' : '#fff', border: `6px solid ${INK}`, borderRadius: 24, padding: '0 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 84, color: INK, boxShadow: '0 8px 0 rgba(0,0,0,.4)' }}>{`0:${String(timerVal(f)).padStart(2, '0')}`}</span>
          </div>
          <div style={{ position: 'absolute', left: 90, top: TABLE + 14, width: 320, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: '#fff', ...stroke(6) }}>
            LEO · {f >= t.crash ? 0 : t.leo.filter((a) => f >= a).length}
          </div>
          <div style={{ position: 'absolute', left: 630, top: TABLE + 14, width: 320, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: colors.gold, ...stroke(6) }}>
            {L('YOU', 'TÚ')} · {t.you.filter((a) => f >= a).length}
          </div>
        </div>
        {f >= t.buzz && (
          <div style={{ position: 'absolute', left: 140, top: 960, width: 220, textAlign: 'center', transform: `scale(${spring({ frame: f - t.buzz, fps, config: SPRING.pop })}) rotate(-8deg)`, fontSize: 170, lineHeight: 1 }}>❌</div>
        )}
      </Shot>

      {/* ── WIN: the room loses it, Ava celebrates ── */}
      <Shot a={t.c_win} b={t.c_pay} push={0.06} origin="50% 60%" shake={(x) => lin(x, t.c_win, t.c_win + 14, 14, 0)}>
        <Living cues={{ ava: [{ at: 0, face: 'laughing' }], leo: [{ at: 0, face: 'shocked' }, { at: t.c_win + 30, face: 'sad' }], maya: [{ at: 0, face: 'shocked' }], sam: [{ at: 0, face: 'shocked' }, { at: t.c_win + 26, face: 'laughing' }], jordan: [{ at: 0, face: 'shocked' }], priya: [{ at: 0, face: 'shocked' }, { at: t.c_win + 34, face: 'laughing' }] }} />
      </Shot>

      {/* ── PAYOFF on the real app ── */}
      <Shot a={t.c_pay} b={t.c_sips} push={0.05}>
        <Plate file="bg_night_back" blur={16} dim={0.3} />
        {es ? (
          <>
            <Living cues={{ ava: [{ at: 0, face: 'laughing' }], leo: [{ at: 0, face: 'sad' }], maya: [{ at: 0, face: 'shocked' }], sam: [{ at: 0, face: 'laughing' }], jordan: [{ at: 0, face: 'sad' }], priya: [{ at: 0, face: 'laughing' }] }} />
            <Pill text="🐶 UNDERDOG ×3" at={t.c_pay + 4} x={495} y={1080} bg={colors.magenta} px={84} rot={-4} />
          </>
        ) : (
          <AppPhone screen="f2_the-upset" y0={-50} push={lin(f, t.c_pay, t.c_sips, 1, 1.05)} />
        )}
      </Shot>
      <Shot a={t.c_sips} b={t.end} push={0.06}>
        <Living cues={{ ava: [{ at: 0, face: 'laughing' }], leo: [{ at: 0, face: 'sad' }], maya: [{ at: 0, face: 'sad' }], sam: [{ at: 0, face: 'laughing' }], jordan: [{ at: 0, face: 'sad' }], priya: [{ at: 0, face: 'laughing' }] }} />
        <AbsoluteFill style={{ background: 'rgba(16,4,36,.35)' }} />
        <Pill text={L("🎉 YOU + AVA: ×3 POINTS", "🎉 TÚ + AVA: ×3 PUNTOS")} at={t.c_sips + 2} x={495} y={1060} bg={colors.gold} px={64} rot={-3} />
        <Pill text={L("🥤 Leo's backers: 3 sips each", "🥤 Fans de Leo: 3 sorbos cada uno")} at={v.s17 + Math.round(D.s17 * 0.4)} x={495} y={1220} bg="#fff" px={50} rot={3} />
      </Shot>

      {/* ── CAPTIONS: every voice line, word for word, in the cut's language ── */}
      {([
        { id: 'h2', en: 'except *one.*', es: 'menos *una.*', px: 84, pxEs: 84, top: 1395, until: v.h3 },
        { id: 'h3', en: 'now prove them *all wrong.*', es: 'ahora *demuéstrales* que se equivocan', px: 74, pxEs: 70, top: 1395, until: t.c_intro },
        { id: 's1', en: 'in *Underdog*, you *bet on which friend wins* the challenge', es: 'en *Underdog*, *apuestas por qué amigo gana* el reto', px: 58, pxEs: 56, top: 262, until: t.c_card },
        { id: 's2', en: 'tonight: who can *stack cups the highest* in *30 seconds?*', es: 'esta noche: ¿quién *apila más alto* vasos o latas vacías en *30 segundos?*', px: 58, pxEs: 54, top: 262, until: t.c_face },
        { id: 's3', en: "you're up against *Leo*", es: 'te enfrentas a *Leo*', px: 72, pxEs: 72, top: 262, until: v.s3b },
        { id: 's3b', en: 'he has *never lost* a party game', es: '*nunca ha perdido* un juego de fiesta', px: 72, pxEs: 66, top: 262, until: t.c_bets },
        { id: 's4', en: 'so the whole room *backs Leo*', es: 'así que todo el grupo *apuesta por Leo*', px: 68, pxEs: 62, top: 1340, until: v.s5 },
        { id: 's5', en: 'except *Ava.*', es: 'menos *Ava.*', px: 84, pxEs: 84, top: 1340, until: t.c_rule },
        { id: 's6', en: "a third of the vote or less? you're the *underdog*", es: '¿un tercio de los votos o menos? eres el *underdog*', px: 58, pxEs: 58, top: 262, until: v.s6b },
        { id: 's6b', en: 'if you win, *you AND Ava* get *triple points*', es: 'si ganas, *tú y Ava* ganáis el *triple de puntos*', la: 'si ganas, *tú y Ava* ganan el *triple de puntos*', px: 62, pxEs: 58, top: 262, until: v.s7 },
        { id: 's7', en: "and in *Party mode*, because you're the *underdog*, everyone who bet on Leo… sips *3 times* 🥤", es: 'y en *modo Party*, como eres el *underdog*, todos los que apostaron por Leo… beben *tres sorbos* 🥤', px: 52, pxEs: 48, top: 262, until: t.c_race },
        { id: 's8', en: '*30 seconds.* go!', es: '*30 segundos.* ¡ya!', px: 84, pxEs: 84, top: 262, until: v.s9 },
        { id: 's9', en: "Leo's flying. *six! seven! eight!*", es: 'Leo va volando. *¡seis! ¡siete! ¡ocho!*', px: 70, pxEs: 70, top: 262, until: v.s10 },
        { id: 's10', en: 'you? *only five.*', es: '¿y tú? *solo cinco.*', px: 84, pxEs: 84, top: 262, until: t.c_freeze },
        { id: 's11', en: 'if you lose, *Ava loses too*', es: 'si pierdes, *Ava pierde también*', px: 74, pxEs: 74, top: 262, until: t.c_unfreeze },
        { id: 's12', en: 'Leo goes for *nine…*', es: 'Leo va a por *el nueve…*', la: 'Leo va por *el nueve…*', px: 80, pxEs: 74, top: 262, until: t.crash },
        { id: 's13', en: "it's *all on the floor!*", es: '*¡todo al suelo!*', px: 80, pxEs: 80, top: 262, until: v.s14 },
        { id: 's14', en: '*3… 2… 1!*', es: '*3… 2… 1.*', px: 100, pxEs: 100, top: 262, until: t.c_win },
        { id: 's15', en: '7 cups to 0. you *proved them all wrong!*', es: '7 vasos a 0. *¡les has demostrado que se equivocaban!*', la: '7 vasos a 0. *¡les demostraste que estaban equivocados!*', px: 66, pxEs: 58, top: 262, until: t.c_pay },
        { id: 's16', en: '*triple points* for *you AND Ava!*', es: '¡*triple de puntos* para *ti y para Ava!*', px: 70, pxEs: 64, top: 262, until: t.c_sips },
        { id: 's17', en: 'everyone who backed Leo? *3 sips each* 🥤', es: '¿los que apostaron por Leo? *¡3 sorbos cada uno!* 🥤', px: 64, pxEs: 58, top: 262, until: t.end },
      ] as { id: string; en: string; es: string; la?: string; px: number; pxEs: number; top: number; until: number }[]).map((c) => (
        <Say key={c.id} id={c.id} text={la && c.la ? c.la : es ? c.es : c.en} px={es ? c.pxEs : c.px} top={c.top} until={c.until} />
      ))}

      <EndCard at={t.end} question={L("Who'd bet against YOU? Tag them 👇", '¿Quién apostaría contra TI? Etiquétalos 👇')} seed="t21-end" glow="#7a0f3a" lang={la ? 'la' : es ? 'es' : 'en'} />

      {/* ── SOUND ── */}
      <Audio src={staticFile('music/party_bed.wav')} volume={(x) => (inR(x, t.c_freeze, t.c_unfreeze) ? 0.02 : inR(x, t.crash, t.crash + 20) ? 0.03 : ducked(x))} name="score" />
      <Audio src={staticFile(`vo/t21_${cut}.wav`)} volume={1} name="voice-over" />
      <Fx n="boom" at={0} v={0.55} />
      {cut === 'B' && (
        <>
          <Fx n="clatter" at={0} v={0.9} />
          <Sfx name="lose" at={8} volume={0.6} />
          <Fx n="scratch" at={t.rewind?.[0] ?? 0} v={0.7} />
          <Fx n="swoosh2" at={(t.rewind?.[0] ?? 0) + 4} v={0.5} />
        </>
      )}
      {cut !== 'B' && (
        <>
          {t.stamps.map((a: number, i: number) => <Fx key={`st${a}`} n="thunk" at={a} v={0.7 + i * 0.05} />)}
          {t.stamps.map((a: number, i: number) => <Sfx key={`sc${a}`} name="coin" at={a + 11} volume={0.35 + i * 0.05} />)}
          <Sfx name="coin" at={t.ava_in + 11} volume={0.6} />
          <Sfx name="underdog" at={t.ava_in + 16} volume={0.6} />
          <Sfx name="land" at={t.ava_in} volume={0.8} />
          <Sfx name="ding" at={t.ava_in + 6} volume={0.7} />
          <Sfx name="riser" at={v.h3} volume={0.35} />
        </>
      )}
      {[t.c_intro, t.c_card, t.c_face, t.c_bets, t.c_rule, t.c_race, t.c_pay, t.c_sips].map((a: number) => <Sfx key={`w${a}`} name="whoosh" at={a} volume={0.3} />)}
      {wheelTickFrames(wheelProps(), 3).map((a) => <Sfx key={`wt${a}`} name="tick" at={a} volume={0.45} />)}
      <Sfx name="land" at={wheelProps().spinEnd} volume={0.7} />
      {Array.from({ length: 6 }, (_, k) => t.c_card + 24 + k * 13).map((a) => <Sfx key={`dc${a}`} name="pop" at={a} volume={0.3} />)}
      <Sfx name="reveal" at={t.c_card + 1} volume={0.6} />
      <Sfx name="pop" at={v.s3b + 4} volume={0.5} />
      {t.bets.map((a: number, i: number) => <Sfx key={`b${a}`} name="ding" at={a} volume={0.4 + i * 0.08} />)}
      <Sfx name="drumroll" at={t.hover} volume={0.4} />
      <Fx n="scratch" at={t.land} v={0.6} />
      <Sfx name="land" at={t.land} volume={0.7} />
      <Sfx name="drumroll" at={t.c_rule + 4} volume={0.4} />
      <Sfx name="underdog" at={t.alert} volume={0.75} />
      <Fx n="beep_hi" at={t.go} v={0.7} />
      {t.leo.map((a: number) => <Sfx key={`l${a}`} name="pop" at={a} volume={0.3} />)}
      {t.you.map((a: number) => <Sfx key={`y${a}`} name="pop" at={a} volume={0.4} />)}
      <Fx n="freeze" at={t.c_freeze} v={0.7} />
      {Array.from({ length: Math.max(0, Math.floor((t.crash - t.c_unfreeze) / 12)) }, (_, k) => t.c_unfreeze + k * 12).map((a) => <Fx key={`tk${a}`} n="tick2" at={a} v={0.45} />)}
      <Fx n="clatter" at={t.crash} v={0.9} />
      <Fx n="boom" at={t.crash} v={0.5} />
      {[0, 1, 2].map((k) => <Fx key={`cd${k}`} n="beep_lo" at={v.s14 + Math.round((k * D.s14) / 3)} v={0.6} />)}
      <Fx n="buzzer" at={t.buzz} v={0.75} />
      <Sfx name="fanfare" at={t.c_win} volume={0.7} />
      <Sfx name="jackpot" at={t.c_win + 2} volume={0.6} />
      <Sfx name="reveal" at={t.c_pay} volume={0.6} />
      <Sfx name="coin" at={v.s16 + Math.round(D.s16 * 0.6)} volume={0.7} />
      <Sfx name="pop" at={t.end} volume={0.6} />
    </AbsoluteFill>
  );
};
