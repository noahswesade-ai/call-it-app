// Shared building blocks for the cast close-up reels (Tests 11 and 12). Everything respects the proof-check safe zone:
// text and UI inside x 70–920 and y 250–1500 (Instagram UI: top 250, bottom 420, right 160).
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { Puppet, type CastName, type Cue } from '../components/Puppet';
import { Avatar } from '../components/Avatar';
import { Rays } from '../components/UnderdogBurst';
import { ChunkyButton } from '../components/ChunkyButton';
import { Background } from '../components/Background';
import { Wheel } from '../components/Wheel';
import { art, CATEGORY_INFO, type Animal, type CategoryId } from '../brand/assets';
import { colors, fonts } from '../brand/theme';
import { DUR, EASE, SPRING, TYPE } from '../brand/motionTokens';

export type R = [number, number];
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const lin = (f: number, a: number, b: number, c = 0, d = 1, easing?: (t: number) => number) => interpolate(f, [a, b], [c, d], { ...clamp, easing });
export const INK = '#1b1430';
export const stroke = (px: number) => ({ WebkitTextStroke: `${px}px ${colors.ink}`, paintOrder: 'stroke fill' } as React.CSSProperties);
export const Fx: React.FC<{ n: string; at: number; v?: number }> = ({ n, at, v = 0.8 }) => <Audio src={staticFile(`reelsfx/${n}.wav`)} from={at} volume={v} name={`fx: ${n}`} />;

/** Same in-app avatar for each character every time (CAST.md "In-app identity"). */
export const ANIMAL: Record<string, Animal> = { Sam: 'bear', Priya: 'fox', Leo: 'dog', Maya: 'flamingo', Jordan: 'owl', Ava: 'panda' };

// Head centres in the art (measured 4 Dec).
const HEAD: Record<CastName, [number, number]> = { sam: [406, 320], priya: [476, 390], leo: [470, 375], maya: [465, 380], ava: [450, 330], jordan: [420, 300] };

/** A cast puppet framed as a head-and-shoulders close-up inside a box (art head centre → box point). */
export const CloseUp: React.FC<{ name: CastName; w: number; h: number; s: number; cx: number; cy: number; cues: Cue[]; talk?: R[]; seed: number; flip?: boolean }> = ({ name, w, h, s, cx, cy, cues, talk, seed, flip }) => {
  const [hx, hy] = HEAD[name];
  const x = cx - (hx - 512) * s * (flip ? -1 : 1);
  return (
    <div style={{ position: 'absolute', inset: 0, width: w, height: h, overflow: 'hidden' }}>
      <Puppet name={name} x={x} y={cy + (1536 - hy) * s} scale={s} cues={cues} talk={talk} seed={seed} flip={flip} />
    </div>
  );
};

/** One text line in the top band. *word* = highlighted. */
export const Line: React.FC<{ text: string; from: number; to: number; top?: number; px?: number; color?: string }> = ({ text, from, to, top = 300, px = 66, color = '#fff' }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.pop });
  const out = lin(f, to - DUR.exit, to, 1, 0, EASE.exit);
  return (
    <div style={{ position: 'absolute', top, left: 70, width: 850, textAlign: 'center', transform: `scale(${s})`, opacity: out }}>
      <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, lineHeight: 1.1, color, ...stroke(7), textShadow: '0 6px 0 rgba(0,0,0,.35)' }}>
        {text.split(/(\*[^*]+\*)/).map((p, i) => p.startsWith('*') ? <span key={i} style={{ color: TYPE.captionActive }}>{p.slice(1, -1)}</span> : p)}
      </span>
    </div>
  );
};

/** Staccato hook: lines land at f0 / f20 / f31 (REEL_PLAYBOOK v3), last line pink. */
export const StaccatoHook: React.FC<{ lines: string[]; end: number; px?: number }> = ({ lines, end, px = 112 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f >= end) return null;
  const out = lin(f, end - DUR.exit, end, 1, 0, EASE.exit);
  const at = [0, 20, 31];
  return (
    <div style={{ position: 'absolute', top: 262, left: 70, width: 850, textAlign: 'center', opacity: out }}>
      {lines.map((l, i) => {
        const s = at[i] === 0 ? 1 : spring({ frame: f - at[i] + 2, fps, config: SPRING.snap });
        return <div key={i} style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, lineHeight: 1.0, color: i === lines.length - 1 ? colors.pink : '#fff', ...stroke(TYPE.strokePx), textShadow: '0 8px 0 rgba(0,0,0,.4)', opacity: s > 0.01 ? 1 : 0, transform: `scale(${s})` }}>{l}</div>;
      })}
    </div>
  );
};

/** Native caption bar hook (POV / question hooks, REEL_PLAYBOOK A2/C3): white bar, black text, from frame 0. */
export const NativeHook: React.FC<{ text: string; end: number }> = ({ text, end }) => {
  const f = useCurrentFrame();
  if (f >= end) return null;
  const out = lin(f, end - DUR.exit, end, 1, 0, EASE.exit);
  return (
    <div style={{ position: 'absolute', top: 290, left: 90, width: 810, textAlign: 'center', opacity: out }}>
      <span style={{ background: '#fff', color: '#000', fontFamily: fonts.body, fontWeight: 800, fontSize: 64, lineHeight: 1.45, padding: '6px 20px', borderRadius: 16, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{text}</span>
    </div>
  );
};

/** Speech bubble in the top band ("Sam:" + line). */
export const Quote: React.FC<{ who: string; text: string; from: number; to: number; gold?: boolean; top?: number }> = ({ who, text, from, to, gold, top = 290 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.bubble });
  const out = lin(f, to - DUR.exit, to, 1, 0, EASE.exit);
  return (
    <div style={{ position: 'absolute', top, left: 70, width: 850, display: 'flex', justifyContent: 'center', transform: `scale(${s})`, opacity: out, transformOrigin: '50% 100%' }}>
      <div style={{ background: gold ? colors.gold : '#fff', border: `6px solid ${INK}`, borderRadius: 36, padding: '14px 34px', maxWidth: 820, boxShadow: '0 10px 0 rgba(0,0,0,.35)' }}>
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#7a5cff' }}>{who}:</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 64, color: INK, lineHeight: 1.05 }}>{text}</div>
      </div>
    </div>
  );
};

/** The app's wheel, hero-sized while it spins, over a dim backdrop; lands on `land` at `r[0] + 50`. */
export const WheelMoment: React.FC<{ r: R; land: CategoryId; text?: string }> = ({ r, land, text = '*game night:* the app spins… 📱' }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < r[0] || f >= r[1]) return null;
  const s = spring({ frame: f - r[0], fps, config: SPRING.pop });
  const out = lin(f, r[1] - DUR.exit, r[1], 1, 0, EASE.exit);
  const info = CATEGORY_INFO[land];
  const lab = spring({ frame: f - r[0] - 52, fps, config: SPRING.snap });
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <AbsoluteFill style={{ background: 'rgba(10,4,26,.72)' }} />
      <div style={{ position: 'absolute', left: 495 - 330, top: 560, width: 660, height: 660, transform: `scale(${s})` }}>
        <Wheel size={660} land={land} spinStart={r[0] + 4} spinEnd={r[0] + 50} turns={4} />
      </div>
      <div style={{ position: 'absolute', top: 300, left: 70, width: 850, textAlign: 'center' }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 72, color: '#fff', ...stroke(7) }}>{text.split(/(\*[^*]+\*)/).map((p, i) => p.startsWith('*') ? <span key={i} style={{ color: TYPE.captionActive }}>{p.slice(1, -1)}</span> : p)}</span>
      </div>
      {lab > 0.01 && (
        <div style={{ position: 'absolute', top: 1250, left: 70, width: 850, textAlign: 'center', transform: `scale(${lab})` }}>
          <span style={{ background: info.color, border: `6px solid ${INK}`, borderRadius: 22, padding: '6px 30px', fontFamily: fonts.display, fontWeight: 800, fontSize: 72, color: '#fff', ...stroke(5) }}>{info.label.toUpperCase()}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** The app's challenge card for the landed category. */
export const ChallengeCard: React.FC<{ r: R; cat: CategoryId; prompt: string; top?: number; label?: string }> = ({ r, cat, prompt, top = 262, label }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < r[0] || f >= r[1]) return null;
  const s = spring({ frame: f - r[0], fps, config: SPRING.pop });
  const out = lin(f, r[1] - DUR.exit, r[1], 1, 0, EASE.exit);
  const info = CATEGORY_INFO[cat];
  return (
    <div style={{ position: 'absolute', left: 70, top, width: 850, transform: `scale(${s})`, opacity: out, background: '#fff', borderRadius: 34, border: `8px solid ${info.color}`, padding: '18px 28px', boxShadow: `0 12px 0 ${INK}`, display: 'flex', gap: 20, alignItems: 'center' }}>
      <Img src={art.category(cat)} style={{ width: 104, height: 104, flexShrink: 0 }} />
      <div>
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 34, color: info.color, letterSpacing: '0.12em', filter: 'brightness(0.8)' }}>{(label ?? info.label).toUpperCase()}</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 58, color: colors.ink, lineHeight: 1.05 }}>{prompt}</div>
      </div>
    </div>
  );
};

/** A bettor's in-app avatar + name, dropping in at `at`; bounces while `cheer`. */
export const BetChip: React.FC<{ who: string; at: number; cheer?: boolean; sad?: boolean; x3At?: number; maybeAt?: [number, number]; i?: number; size?: number }> = ({ who, at, cheer, sad, x3At, maybeAt, i = 0, size = 92 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.land });
  const bounce = cheer ? -Math.abs(Math.sin((f + i * 7) / 4)) * 16 : 0;
  const b = x3At !== undefined ? spring({ frame: f - x3At, fps, config: SPRING.pop }) : 0;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', transform: `translateY(${(1 - s) * -80 + bounce}px) scale(${0.6 + 0.4 * Math.min(1, s)})`, opacity: Math.min(1, s * 2) }}>
      <Avatar animal={ANIMAL[who]} size={size} bobAmount={0} swayDegrees={0} flat mood={sad ? 'sad' : 'happy'} />
      <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#fff', ...stroke(4) }}>{who}</div>
      {x3At !== undefined && f >= x3At && <div style={{ position: 'absolute', top: -16, right: -30, transform: `scale(${b}) rotate(-8deg)`, background: colors.magenta, border: `4px solid ${INK}`, borderRadius: 14, padding: '0 12px', fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: '#fff', whiteSpace: 'nowrap' }}>×3 pts</div>}
      {maybeAt && f >= maybeAt[0] && f < maybeAt[1] && <div style={{ position: 'absolute', top: -20, right: -46, transform: `scale(${spring({ frame: f - maybeAt[0], fps, config: SPRING.pop }) * (1 + 0.06 * Math.sin(f / 5))}) rotate(-8deg)`, background: 'rgba(20,10,40,.55)', border: `4px dashed ${colors.gold}`, borderRadius: 14, padding: '0 10px', fontFamily: fonts.display, fontWeight: 800, fontSize: 38, color: colors.gold, whiteSpace: 'nowrap' }}>×3 pts?</div>}
    </div>
  );
};

/** A cheer shout that pops on a loop (every 45 f it swaps line). */
export const Cheer: React.FC<{ lines: string[]; from: number; to: number; color: string; left: number; top: number; width: number; tilt?: number }> = ({ lines, from, to, color, left, top, width, tilt = -3 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const k = Math.floor((f - from) / 45) % lines.length;
  const s = spring({ frame: (f - from) % 45, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left, top, width, textAlign: 'center', transform: `scale(${s}) rotate(${tilt}deg)` }}>
      <span style={{ background: color, border: `5px solid ${INK}`, borderRadius: 16, padding: '4px 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: '#fff', whiteSpace: 'nowrap' }}>{lines[k]}</span>
    </div>
  );
};

/** End-card copy per language. Never mix languages in one reel (owner, 8 Dec). */
export const END_COPY = {
  en: {
    promise: <>Back the underdog.<br />Win ×3 points.</>,
    free: 'Free to play',
    join: <>One phone hosts. Friends can join<br />with the app or a browser.</>,
    pregame: 'Pregame? Play for sips 🥤 · Party mode 18+',
    badges: [['Download on the', 'App Store'], ['GET IT ON', 'Google Play']] as [string, string][],
  },
  es: {
    promise: <>Apuesta por el Underdog.<br />Gana ×3 puntos.</>,
    free: 'Gratis',
    join: <>Un móvil crea la partida. Tus amigos<br />pueden unirse por app o navegador.</>,
    pregame: '¿Previa? Jugad por sorbos 🥤 · Modo Party +18',
    badges: [['Descárgalo en el', 'App Store'], ['DISPONIBLE EN', 'Google Play']] as [string, string][],
  },
  // Latin-American Spanish (Spanish series S1, 14 Dec): no vosotros, "celular" not "móvil"
  la: {
    promise: <>Apuesta por el Underdog.<br />Gana ×3 puntos.</>,
    free: 'Gratis',
    join: <>Un celular crea la partida. Tus amigos<br />pueden unirse por app o navegador.</>,
    pregame: '¿Previa? Jueguen por sorbos 🥤 · Modo Party +18',
    badges: [['Descárgalo en el', 'App Store'], ['DISPONIBLE EN', 'Google Play']] as [string, string][],
  },
};

/**
 * Standard Underdog end card with the reel's question on top. Everything inside the safe zone (y 250–1500).
 * - 7 Dec: both store badges (owner).
 * - 8 Dec: the "pregame" line is the default (dual positioning, story/PARTY_POSITIONING.md). Set
 *   `audience="family"` only for reels aimed at families with kids, with the reason in the test plan.
 * - `lang`: 'en' (default) or 'es'.
 */
export const EndCard: React.FC<{ at: number; question: string; seed: string; glow?: string; lang?: 'en' | 'es' | 'la'; audience?: 'dual' | 'family'; qpx?: number }> = ({ at, question, seed, glow = '#5a1a9e', lang = 'en', audience = 'dual', qpx = 76 }) => {
  const f = useCurrentFrame() - at;
  const { fps } = useVideoConfig();
  if (f < 0) return null;
  const c = END_COPY[lang];
  const p = (d: number, cfg: { stiffness: number; damping: number; mass: number } = SPRING.pop) => spring({ frame: f - d, fps, config: cfg });
  const cast: Animal[] = ['bear', 'fox', 'flamingo', 'dog', 'owl', 'panda'];
  return (
    <AbsoluteFill style={{ opacity: lin(f, 0, DUR.crossfade, 0, 1) }}>
      <Background glow={glow} seed={seed} />
      <Rays size={1700} opacity={0.12} />
      <div style={{ position: 'absolute', top: 260, left: 70, width: 850, textAlign: 'center', transform: `scale(${p(0, SPRING.snap)})` }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: qpx, lineHeight: 1.08, color: colors.gold, ...stroke(8) }}>{question}</span>
      </div>
      <div style={{ position: 'absolute', top: 450, left: 70, width: 850, display: 'flex', justifyContent: 'center', gap: 8 }}>
        {cast.map((a, i) => <div key={a} style={{ transform: `scale(${p(8 + i * DUR.staggerGroup)})` }}><Avatar animal={a} size={104} mood="happy" offset={i * 0.6} bobAmount={8} swayDegrees={3} /></div>)}
      </div>
      <div style={{ position: 'absolute', top: 580, left: 70, width: 850, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <Img src={art.logo()} style={{ width: 320, transform: `scale(${p(6, SPRING.bubble)})` }} />
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 56, color: '#fff', textAlign: 'center', lineHeight: 1.16, transform: `scale(${p(12)})` }}>{c.promise}</div>
        <div style={{ transform: `scale(${p(18)})` }}><ChunkyButton fontSize={66}>{c.free}</ChunkyButton></div>
        <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 40, color: colors.dim, textAlign: 'center', lineHeight: 1.2, transform: `scale(${p(22)})` }}>{c.join}</div>
        {audience === 'dual' && (
          <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: colors.gold, textAlign: 'center', lineHeight: 1.2, transform: `scale(${p(24)})` }}>{c.pregame}</div>
        )}
        <div style={{ display: 'flex', gap: 22, marginTop: 4 }}>
          {c.badges.map(([small, big], i) => (
            <div key={big} style={{ transform: `scale(${p(27 + i * 3)})`, background: '#0b0b0f', color: '#fff', border: '3px solid rgba(255,255,255,0.45)', borderRadius: 22, padding: '8px 30px 10px', boxShadow: '0 8px 0 #000', textAlign: 'left', minWidth: 300 }}>
              <div style={{ fontFamily: fonts.body, fontWeight: 600, fontSize: 26, lineHeight: 1.1, opacity: 0.85 }}>{small}</div>
              <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 46, lineHeight: 1.05 }}>{big}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const CallIt: React.FC<{ r: R; top: number; sides: { name: string; color: string; left: number; w: number }[] }> = ({ r, top, sides }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < r[0] || f >= r[1]) return null;
  const s = spring({ frame: f - r[0], fps, config: SPRING.pop });
  const out = lin(f, r[1] - DUR.exit, r[1], 1, 0, EASE.exit);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out }}>
      <div style={{ position: 'absolute', top, left: 70, width: 850, textAlign: 'center', transform: `scale(${s})` }}>
        <span style={{ background: '#fff', border: `5px solid ${INK}`, borderRadius: 16, padding: '2px 22px', fontFamily: fonts.display, fontWeight: 800, fontSize: 48, color: INK, whiteSpace: 'nowrap' }}>WHO WINS? CALL IT!</span>
      </div>
      {sides.map((b, i) => {
        const pulse = 1 + 0.07 * Math.max(0, Math.sin((f - r[0]) / 4 + i * Math.PI));
        return (
          <div key={b.name} style={{ position: 'absolute', top: top + 92, left: b.left, width: b.w, display: 'flex', justifyContent: 'center', transform: `scale(${spring({ frame: f - r[0] - 6 - i * 4, fps, config: SPRING.pop }) * pulse})` }}>
            <span style={{ background: b.color, border: `6px solid ${INK}`, borderRadius: 26, padding: '8px 40px', fontFamily: fonts.display, fontWeight: 800, fontSize: 64, color: INK, boxShadow: `0 10px 0 ${INK}`, whiteSpace: 'nowrap' }}>{b.name}</span>
          </div>
        );
      })}
    </div>
  );
};

/** The last bettor's avatar wobbling between xA and xB (keep that clear of the other chips), then flying to `xTo` and landing at `land`. */
export const HoverChip: React.FC<{ who: string; from: number; land: number; xA: number; xB: number; xTo: number; top: number; size?: number }> = ({ who, from, land, xA, xB, xTo, top, size = 92 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= land) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.pop });
  const mid = (xA + xB) / 2;
  const fly = lin(f, land - 8, land, 0, 1, EASE.slam);
  const x = (mid + Math.sin((f - from) / 5) * (xB - xA) / 2) * (1 - fly) + xTo * fly;
  return (
    <div style={{ position: 'absolute', left: x - 70, top: top - 30 * (1 - fly), width: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${s}) rotate(${Math.sin(f / 3) * 8 * (1 - fly)}deg)` }}>
      <Avatar animal={ANIMAL[who]} size={size} bobAmount={0} swayDegrees={0} flat mood="happy" />
      <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#fff', ...stroke(4) }}>{who}</div>
    </div>
  );
};

/**
 * OWNER RULE (9 Dec): any phone screen shown in a reel uses a REAL APP SCREENSHOT (public/app-screens/), fitted to the
 * phone's screen: cover-fit, top-aligned, never stretched, clipped to the screen's rounded corners. Never a code-drawn
 * mock-up of the app inside a phone. Screens: f1_bet-on-your-friends, f2_the-upset, f3_the-wheel, f4a_betting-on-you,
 * f4b_call-it, f5a_know-your-friends, f5b_your-own-questions, f6a_stunt, f6b_trivia, f7_avatars, f8_champion.
 * Need a screen that isn't there (other names, another prompt)? Capture it from the real app, don't draw it.
 */
export const APP_SCREEN = (name: string) => staticFile(`app-screens/${name}.png`);
/** Phone-in-hand prop (cast/prop_hand_phone.png, 1024×1536): its dark glass measured pixel by pixel (10 Dec) at x 267–760, y 223–1164. */
export const HAND_PHONE_SCREEN = { x: 267, y: 223, w: 494, h: 942, r: 40 } as const;
/** Each screenshot's own background colour at its bottom edge: fills the strip under a width-fitted screenshot. */
const SCREEN_BG: Record<string, string> = { 'f2_the-upset': '#0c3a2c', 'f5b_your-own-questions': '#3a1466' };
/**
 * OWNER RULE (10 Dec): the screenshot must FIT the phone's screen. Width-fit (the WHOLE app width shows, nothing cut at the
 * sides), top-aligned, the strip below filled with the app's own background colour, corners rounded with the phone.
 * `push` zooms the whole phone (hand + screen together), never the screenshot inside the screen.
 */
export const AppPhone: React.FC<{ screen: string; k?: number; x0?: number; y0?: number; push?: number; children?: React.ReactNode }> = ({ screen, k = 1.6, x0 = -289, y0 = -142, push = 1, children }) => {
  const s = HAND_PHONE_SCREEN;
  const inset = 2; // a hair inside the glass edge so no screenshot pixel touches the bezel
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `scale(${push})`, transformOrigin: '50% 45%' }}>
      <Img src={staticFile('cast/prop_hand_phone.png')} style={{ position: 'absolute', left: x0, top: y0, width: 1024 * k, height: 1536 * k }} />
      <div style={{ position: 'absolute', left: x0 + (s.x + inset) * k, top: y0 + (s.y + inset) * k, width: (s.w - 2 * inset) * k, height: (s.h - 2 * inset) * k, borderRadius: (s.r - inset) * k, overflow: 'hidden', background: SCREEN_BG[screen] ?? '#2a0b4e' }}>
        <Img src={APP_SCREEN(screen)} style={{ display: 'block', width: '100%', height: 'auto' }} />
        {children}
      </div>
    </div>
  );
};
