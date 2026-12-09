// Test 10: "First to laugh loses" — the no-laugh stare-down (bank prompt physical-00mucr5), with the ChatGPT cast.
// Its own look: a game-show split screen of face close-ups (no sofa room), laugh meters, bets landing under each
// player, and the room (Maya, Leo) popping in to crack them.
// Story: Sam laughs at everything; Priya has the best poker face. Maya, Leo and Jordan bet on Priya; only Ava backs
// Sam (25% -> UNDERDOG x3). Leo's terrible joke cracks Priya. Sam and Ava score x3. Classic mode: paid-safe.
// The ONE thing the variants change: LENGTH (17 / 27 / 37 s). Plan: reel-research/tests/TEST10_length.md
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Sequence } from 'remotion';
import { Audio } from '@remotion/media';
import { Puppet, type CastName, type Cue } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { Avatar } from '../components/Avatar';
import { Rays, UnderdogBurst } from '../components/UnderdogBurst';
import { ChunkyButton } from '../components/ChunkyButton';
import { Background } from '../components/Background';
import { art, CATEGORY_INFO, type Animal } from '../brand/assets';
import { colors, fonts } from '../brand/theme';
import { DUR, EASE, SPRING, TYPE } from '../brand/motionTokens';

type R = [number, number];
export type StareCut = {
  label: string; music: 'S' | 'M' | 'L';
  hookEnd: number; faceoff?: R; card?: R; betsLine?: R; betAt: [number, number, number, number]; rule: R;
  roomLine?: R; maya?: R; samAlmost?: number; jokeQ: R; jokeA: R; crack: number; burst: R; payoff: R; end: number; total: number;
};
/** Three cuts of the same story. Short drops the face-off, the challenge card and Maya's attempt; Medium drops the face-off and Maya's attempt. All keep the hype beat "bet on your friends". */
export const STARE_VARIANTS: Record<string, StareCut> = {
  'T10A-Short22': { label: 'Short', music: 'S', hookEnd: 75, betsLine: [76, 142], betAt: [84, 90, 96, 112], rule: [142, 247], jokeQ: [249, 342], jokeA: [344, 377], crack: 367, burst: [392, 427], payoff: [427, 521], end: 521, total: 671 },
  'T10B-Medium29': { label: 'Medium', music: 'M', hookEnd: 90, card: [90, 230], betsLine: [232, 300], betAt: [240, 248, 256, 280], rule: [300, 405], samAlmost: 445, jokeQ: [410, 503], jokeA: [506, 553], crack: 536, burst: [558, 603], payoff: [603, 708], end: 708, total: 858 },
  'T10C-Full38': { label: 'Full', music: 'L', hookEnd: 90, faceoff: [90, 190], card: [190, 340], betsLine: [340, 450], betAt: [352, 364, 376, 420], rule: [450, 555], roomLine: [555, 650], maya: [565, 655], samAlmost: 610, jokeQ: [660, 753], jokeA: [758, 818], crack: 790, burst: [818, 868], payoff: [868, 978], end: 978, total: 1128 },
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const lin = (f: number, a: number, b: number, c = 0, d = 1, easing?: (t: number) => number) => interpolate(f, [a, b], [c, d], { ...clamp, easing });
const INK = '#1b1430';
const stroke = (px: number) => ({ WebkitTextStroke: `${px}px ${colors.ink}`, paintOrder: 'stroke fill' } as React.CSSProperties);
const Fx: React.FC<{ n: string; at: number; v?: number }> = ({ n, at, v = 0.8 }) => <Audio src={staticFile(`reelsfx/${n}.wav`)} from={at} volume={v} name={`fx: ${n}`} />;

// Head centres in the art (measured from the alpha bounding boxes above the neck line, 4 Dec).
const HEAD: Record<CastName, [number, number]> = { sam: [406, 320], priya: [476, 390], leo: [470, 375], maya: [465, 380], ava: [450, 330], jordan: [420, 300] };
const PANEL = { top: 580, h: 640, w: 430, left: { sam: 60, priya: 500 } as Record<'sam' | 'priya', number> };

/** A cast puppet framed as a head-and-shoulders close-up inside a box (art head centre → box point). */
const CloseUp: React.FC<{ name: CastName; w: number; h: number; s: number; cx: number; cy: number; cues: Cue[]; talk?: R[]; seed: number; flip?: boolean }> = ({ name, w, h, s, cx, cy, cues, talk, seed, flip }) => {
  const [hx, hy] = HEAD[name];
  const x = cx - (hx - 512) * s * (flip ? -1 : 1);
  return (
    <div style={{ position: 'absolute', inset: 0, width: w, height: h, overflow: 'hidden' }}>
      <Puppet name={name} x={x} y={cy + (1536 - hy) * s} scale={s} cues={cues} talk={talk} seed={seed} flip={flip} />
    </div>
  );
};

// ─── Text ────────────────────────────────────────────────────────────────────────────────────
const Line: React.FC<{ text: string; from: number; to: number; top?: number; px?: number }> = ({ text, from, to, top = 330, px = 66 }) => {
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

const Hook: React.FC<{ end: number }> = ({ end }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f >= end) return null;
  const out = lin(f, end - DUR.exit, end, 1, 0, EASE.exit);
  const l2 = spring({ frame: f - 18, fps, config: SPRING.snap });
  return (
    <div style={{ position: 'absolute', top: 290, left: 70, width: 850, textAlign: 'center', opacity: out }}>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 116, lineHeight: 1.0, color: '#fff', ...stroke(TYPE.strokePx), textShadow: '0 8px 0 rgba(0,0,0,.4)' }}>FIRST TO LAUGH</div>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 128, lineHeight: 1.0, color: colors.pink, ...stroke(TYPE.strokePx), textShadow: '0 8px 0 rgba(0,0,0,.4)', transform: `scale(${l2}) rotate(-3deg)`, opacity: l2 > 0.01 ? 1 : 0 }}>LOSES.</div>
    </div>
  );
};

/** A quote card in the top band ("Leo:" + the line), for the room's attempts. */
const Quote: React.FC<{ who: 'Leo' | 'Maya'; text: string; from: number; to: number; gold?: boolean }> = ({ who, text, from, to, gold }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.bubble });
  return (
    <div style={{ position: 'absolute', top: 300, left: 70, width: 850, display: 'flex', justifyContent: 'center', transform: `scale(${s})`, transformOrigin: '50% 100%' }}>
      <div style={{ position: 'relative', background: gold ? colors.gold : '#fff', border: `6px solid ${INK}`, borderRadius: 36, padding: '18px 34px', maxWidth: 820, boxShadow: '0 10px 0 rgba(0,0,0,.35)' }}>
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#7a5cff' }}>{who}:</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 66, color: INK, lineHeight: 1.05 }}>{text}</div>
      </div>
    </div>
  );
};

const PROMPT = 'No-laugh stare-down: face each other — first to smile or laugh loses.';
const ChallengeCard: React.FC<{ r: R }> = ({ r }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < r[0] || f >= r[1]) return null;
  const s = spring({ frame: f - r[0], fps, config: SPRING.pop });
  const out = lin(f, r[1] - DUR.exit, r[1], 1, 0, EASE.exit);
  const info = CATEGORY_INFO.physical;
  return (
    <div style={{ position: 'absolute', left: 70, top: 262, width: 850, transform: `scale(${s})`, opacity: out, background: '#fff', borderRadius: 34, border: `8px solid ${info.color}`, padding: '18px 28px', boxShadow: '0 12px 0 #1f9a63', display: 'flex', gap: 20, alignItems: 'center' }}>
      <Img src={art.category('physical')} style={{ width: 104, height: 104, flexShrink: 0 }} />
      <div>
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 32, color: '#1f9a63', letterSpacing: '0.12em' }}>PHYSICAL</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: colors.ink, lineHeight: 1.05 }}>{PROMPT}</div>
      </div>
    </div>
  );
};

// ─── The duel ────────────────────────────────────────────────────────────────────────────────
const BETS: { who: string; animal: Animal; on: 'sam' | 'priya'; i: number }[] = [
  { who: 'Maya', animal: 'flamingo', on: 'priya', i: 0 }, { who: 'Leo', animal: 'dog', on: 'priya', i: 1 },
  { who: 'Jordan', animal: 'owl', on: 'priya', i: 2 }, { who: 'Ava', animal: 'panda', on: 'sam', i: 3 },
];

const meter = (who: 'sam' | 'priya', f: number, c: StareCut) => {
  const stare = c.maya?.[0] ?? c.jokeQ[0];
  if (who === 'sam') {
    let m = f < c.hookEnd ? 0.75 : 0.12 + 0.05 * Math.sin(f / 6);
    if (c.samAlmost !== undefined && f >= c.samAlmost) m += 0.55 * Math.exp(-(f - c.samAlmost) / 10);
    if (f >= c.jokeA[0]) m += lin(f, c.jokeA[0], c.jokeA[0] + 10, 0, 0.35) * (f < c.crack + 6 ? 1 : 0.6);
    if (f >= c.payoff[0] + 20) m = 1;
    return Math.min(1, m);
  }
  let m = 0.06 + 0.03 * Math.sin(f / 7);
  if (f >= stare) m += lin(f, stare, c.jokeQ[1], 0, 0.3);
  if (f >= c.jokeA[0]) m += lin(f, c.jokeA[0], c.crack, 0, 0.7, EASE.slam);
  return Math.min(1, m);
};

const Panel: React.FC<{ who: 'sam' | 'priya'; c: StareCut }> = ({ who, c }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sam = who === 'sam';
  const left = PANEL.left[who];
  const enter = spring({ frame: f - (sam ? 0 : 3), fps, config: SPRING.pop });
  const dog = sam && f >= c.rule[0] + 4;
  const won = sam && f >= c.payoff[0];
  const cracked = !sam && f >= c.crack;
  const m = meter(who, f, c);
  // faces
  const stare = c.maya?.[0] ?? c.jokeQ[0];
  const cues: Cue[] = sam
    ? [{ at: 0, face: 'laughing' }, { at: c.hookEnd, face: 'master' }, ...(c.samAlmost !== undefined ? [{ at: c.samAlmost, face: 'happy' as const }, { at: c.samAlmost + 6, face: 'master' as const }] : []), { at: c.burst[0] + 4, face: 'happy' }, { at: c.payoff[0] + 20, face: 'laughing' }]
    : [{ at: 0, face: 'master' }, { at: c.betAt[2] + 4, face: 'smug' }, { at: Math.max(c.betAt[3] + 8, c.rule[0] + 30), face: 'master' }, ...(c.maya ? [{ at: c.maya[0] + 30, face: 'smug' as const }, { at: c.maya[0] + 44, face: 'master' as const }] : []), { at: c.jokeA[0] + 6, face: 'smug' }, { at: c.crack - 8, face: 'happy' }, { at: c.crack, face: 'laughing' }, { at: c.burst[0] + 8, face: 'shocked' }, { at: c.payoff[0] + 10, face: 'sad' }];
  const crackS = spring({ frame: f - c.crack, fps, config: SPRING.snap });
  const stamp = lin(f, c.rule[0] + 4, c.rule[0] + 4 + DUR.slam, 0, 1, EASE.slam);
  const badge = spring({ frame: f - c.payoff[0] - 2, fps, config: SPRING.pop });
  const shake = cracked && f < c.crack + 10 ? Math.sin(f * 9) * 12 : 0;
  const n = BETS.filter((b) => b.on === who && f >= c.betAt[b.i]).length;
  const all = BETS.filter((b) => f >= c.betAt[b.i]).length;
  const bg = sam ? 'radial-gradient(circle at 50% 40%, #ff8aa0 0%, #e0446a 70%)' : 'radial-gradient(circle at 50% 40%, #a48dff 0%, #5b3fd6 70%)';
  const stareOn = f >= stare && f < c.burst[0];
  return (
    <>
      <div style={{ position: 'absolute', left, top: PANEL.top, width: PANEL.w, height: PANEL.h, transform: `translateX(${shake}px) scale(${enter})`, borderRadius: 36, overflow: 'hidden', border: `8px solid ${dog ? colors.gold : INK}`, background: bg, boxShadow: dog ? `0 0 ${34 + 12 * Math.sin(f / 4)}px rgba(255,194,61,.75)` : '0 12px 0 rgba(0,0,0,.45)', filter: !sam && f >= c.payoff[0] ? 'saturate(0.6)' : undefined }}>
        {/* bulbs */}
        {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: 'absolute', top: 10, left: 22 + i * 62, width: 16, height: 16, borderRadius: '50%', background: (Math.floor(f / 6) + i) % 2 ? '#fff6c2' : '#ffcf5c', boxShadow: '0 0 12px #fff2a0' }} />)}
        <CloseUp name={who} w={PANEL.w} h={PANEL.h} s={0.74} cx={PANEL.w / 2} cy={290} cues={cues} seed={sam ? 1 : 2} />
        {/* type label */}
        <div style={{ position: 'absolute', top: 36, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ background: INK, color: '#fff', fontFamily: fonts.body, fontWeight: 800, fontSize: 40, padding: '4px 18px', borderRadius: 14 }}>{sam ? 'laughs at everything' : 'best poker face'}</span>
        </div>
        {/* laugh meter */}
        <div style={{ position: 'absolute', left: 24, right: 24, bottom: 92, height: 34, borderRadius: 17, background: 'rgba(0,0,0,.45)', border: `4px solid ${INK}`, overflow: 'hidden', opacity: f >= c.hookEnd - 10 ? 1 : 0 }}>
          <div style={{ width: `${m * 100}%`, height: '100%', background: m > 0.8 ? colors.red : m > 0.45 ? colors.gold : colors.green }} />
        </div>
        <div style={{ position: 'absolute', left: 24, bottom: 128, fontSize: 40, opacity: f >= c.hookEnd - 10 ? 1 : 0 }}>😐</div>
        <div style={{ position: 'absolute', right: 24, bottom: 128, fontSize: 40, opacity: f >= c.hookEnd - 10 ? 1 : 0 }}>😂</div>
        {/* name */}
        <div style={{ position: 'absolute', bottom: 18, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ background: '#fff', border: `5px solid ${INK}`, borderRadius: 999, padding: '2px 26px', fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: INK }}>{sam ? 'Sam' : 'Priya'}</span>
        </div>
        {stareOn && <div style={{ position: 'absolute', top: 96, left: 0, right: 0, textAlign: 'center', fontSize: 44, opacity: 0.9 }}>👀</div>}
        {dog && !won && <div style={{ position: 'absolute', top: 150, right: 14, transform: `scale(${2 - stamp}) rotate(-8deg)`, opacity: stamp, background: colors.gold, border: `5px solid ${INK}`, borderRadius: 14, padding: '2px 14px', fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK }}>UNDERDOG</div>}
        {cracked && <div style={{ position: 'absolute', top: 230, left: 0, right: 0, textAlign: 'center', transform: `scale(${crackS}) rotate(-10deg)` }}><span style={{ background: colors.red, border: `6px solid ${INK}`, borderRadius: 18, padding: '4px 22px', fontFamily: fonts.display, fontWeight: 800, fontSize: 76, color: '#fff' }}>CRACKED!</span></div>}
        {won && <div style={{ position: 'absolute', top: 150, right: 14, transform: `scale(${badge}) rotate(8deg)`, background: colors.magenta, border: `5px solid ${INK}`, borderRadius: 16, padding: '2px 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: '#fff' }}>WINS ×3</div>}
      </div>
      {/* who backed this player */}
      <div style={{ position: 'absolute', left, top: PANEL.top + PANEL.h + 16, width: PANEL.w, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 10 }}>
        {all > 0 && <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 60, color: dog ? colors.gold : '#fff', ...stroke(6), alignSelf: 'center', marginRight: 6 }}>{Math.round((n / all) * 100)}%</div>}
        {BETS.filter((b) => b.on === who).map((b) => {
          const at = c.betAt[b.i];
          if (f < at) return null;
          const s = spring({ frame: f - at, fps, config: SPRING.land });
          const x3 = won && b.who === 'Ava';
          const cheer = stareOn ? -Math.abs(Math.sin((f + b.i * 7) / 4)) * 14 : 0;
          return (
            <div key={b.who} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${(1 - s) * -80 + cheer}px) scale(${0.6 + 0.4 * Math.min(1, s)})`, opacity: Math.min(1, s * 2), position: 'relative' }}>
              <Avatar animal={b.animal} size={84} bobAmount={0} swayDegrees={0} flat mood={!sam && f >= c.payoff[0] ? 'sad' : 'happy'} />
              <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#fff', ...stroke(4) }}>{b.who}</div>
              {x3 && <div style={{ position: 'absolute', top: -14, right: -28, transform: `scale(${badge}) rotate(-8deg)`, background: colors.magenta, border: `4px solid ${INK}`, borderRadius: 14, padding: '0 12px', fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: '#fff' }}>×3</div>}
            </div>
          );
        })}
      </div>
      {/* the backers cheer their player on through the stare-down */}
      {stareOn && (() => {
        const lines = sam ? ['C\'MON SAM! 📣', 'DON\'T LAUGH SAM!'] : ['HOLD IT PRIYA! 📣', 'POKER FACE!!'];
        const k = Math.floor((f - stare) / 45) % 2;
        const s2 = spring({ frame: (f - stare) % 45, fps, config: SPRING.pop });
        return (
          <div style={{ position: 'absolute', left, top: PANEL.top + PANEL.h + 160, width: PANEL.w, textAlign: 'center', transform: `scale(${s2}) rotate(${sam ? -3 : 3}deg)` }}>
            <span style={{ background: sam ? colors.pink : '#7a5cff', border: `5px solid ${INK}`, borderRadius: 16, padding: '4px 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 42, color: '#fff', whiteSpace: 'nowrap' }}>{lines[k]}</span>
          </div>
        );
      })()}
    </>
  );
};

/** Round inset for the room's attempts (Leo telling the joke, Maya pulling a face). */
const RoomInset: React.FC<{ name: 'leo' | 'maya'; from: number; to: number; cues: Cue[]; talk?: R[] }> = ({ name, from, to, cues, talk }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.bubble });
  const out = lin(f, to - DUR.exit, to, 1, 0, EASE.exit);
  const D = 300;
  return (
    <div style={{ position: 'absolute', left: 540 - D / 2, top: 1455, width: D, height: D, borderRadius: '50%', overflow: 'hidden', border: `8px solid ${INK}`, background: name === 'leo' ? '#ffd166' : '#5ee0a8', transform: `scale(${s * out})`, boxShadow: '0 10px 0 rgba(0,0,0,.4)' }}>
      <CloseUp name={name} w={D} h={D} s={name === 'maya' ? 0.47 : 0.51} cx={D / 2} cy={D / 2 + 10} cues={cues} talk={talk} seed={name === 'leo' ? 3 : 4} />
    </div>
  );
};

const EndScene: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame() - at;
  const { fps } = useVideoConfig();
  if (f < 0) return null;
  const p = (d: number, cfg: { stiffness: number; damping: number; mass: number } = SPRING.pop) => spring({ frame: f - d, fps, config: cfg });
  const cast: Animal[] = ['bear', 'fox', 'flamingo', 'dog', 'owl', 'panda'];
  return (
    <AbsoluteFill style={{ opacity: lin(f, 0, DUR.crossfade, 0, 1) }}>
      <Background glow="#5a1a9e" seed="stare-end" />
      <Rays size={1700} opacity={0.12} />
      <div style={{ position: 'absolute', top: 280, left: 70, width: 850, textAlign: 'center', transform: `scale(${p(0, SPRING.snap)})` }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 76, lineHeight: 1.08, color: colors.gold, ...stroke(8) }}>Who would crack first in your group?</span>
      </div>
      <div style={{ position: 'absolute', top: 470, left: 70, width: 850, display: 'flex', justifyContent: 'center', gap: 8 }}>
        {cast.map((a, i) => <div key={a} style={{ transform: `scale(${p(8 + i * DUR.staggerGroup)})` }}><Avatar animal={a} size={112} mood="happy" offset={i * 0.6} bobAmount={8} swayDegrees={3} /></div>)}
      </div>
      <div style={{ position: 'absolute', top: 600, left: 70, width: 850, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        <Img src={art.logo()} style={{ width: 380, transform: `scale(${p(6, SPRING.bubble)})` }} />
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 56, color: '#fff', textAlign: 'center', lineHeight: 1.18, transform: `scale(${p(12)})` }}>Bet on your friends.<br />Back the underdog.</div>
        <div style={{ transform: `scale(${p(18)})` }}><ChunkyButton fontSize={70}>Free to play</ChunkyButton></div>
        <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 44, color: colors.dim, textAlign: 'center', transform: `scale(${p(22)})` }}>Friends can join via app or browser</div>
        <div style={{ transform: `scale(${p(26)})`, background: '#0b0b0f', color: '#fff', border: '3px solid rgba(255,255,255,0.35)', borderRadius: 26, padding: '16px 40px', fontFamily: fonts.body, fontWeight: 700, fontSize: 42, boxShadow: '0 8px 0 #000' }}>App Store</div>
      </div>
    </AbsoluteFill>
  );
};

// ─── The reel ────────────────────────────────────────────────────────────────────────────────
export const StareDown: React.FC<{ variant: string }> = ({ variant }) => {
  const c = STARE_VARIANTS[variant] ?? STARE_VARIANTS['T10C-Full38'];
  const f = useCurrentFrame();
  const punch = lin(f, c.crack, c.crack + 4, 1, 1.05) * lin(f, c.crack + 4, c.crack + 12, 1, 1 / 1.05);
  const push = 1 + lin(f, c.jokeQ[0], c.crack, 0, 0.05);
  const leoCues: Cue[] = [{ at: 0, face: 'master' }, { at: c.jokeA[1] - 14, face: 'laughing' }];
  return (
    <AbsoluteFill style={{ background: '#140a2e', overflow: 'hidden' }}>
      {f < c.end && (
        <>
          {/* stage: dark with sweeping spotlights */}
          <AbsoluteFill style={{ background: 'radial-gradient(90% 60% at 50% 55%, #3a1b78 0%, #1a0b3a 60%, #0d0620 100%)' }} />
          {[0, 1].map((i) => (
            <div key={i} style={{ position: 'absolute', left: 540 - 300, top: -200, width: 600, height: 2000, background: 'linear-gradient(180deg, rgba(255,240,200,.18), rgba(255,240,200,0))', clipPath: 'polygon(45% 0, 55% 0, 100% 100%, 0 100%)', transformOrigin: '50% 0', transform: `rotate(${(i ? 1 : -1) * (18 + 8 * Math.sin(f / 40 + i))}deg)` }} />
          ))}
          <AbsoluteFill style={{ transform: `scale(${push * punch})`, transformOrigin: '495px 900px' }}>
            <Panel who="sam" c={c} />
            <Panel who="priya" c={c} />
            <div style={{ position: 'absolute', left: 495 - 70, top: PANEL.top + 250, width: 140, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 84, color: colors.gold, ...stroke(9), transform: `rotate(-6deg) scale(${1 + 0.05 * Math.sin(f / 5)})` }}>VS</div>
            {c.maya && <RoomInset name="maya" from={c.maya[0]} to={c.maya[1]} cues={[{ at: 0, pose: 'point', face: 'laughing' }]} />}
            <RoomInset name="leo" from={c.jokeQ[0]} to={c.burst[0]} cues={leoCues} talk={[[c.jokeQ[0] + 4, c.jokeQ[1] - 6], [c.jokeA[0] + 2, c.jokeA[0] + 20]]} />
          </AbsoluteFill>
          <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(8,3,20,.75) 0%, rgba(8,3,20,.3) 26%, rgba(8,3,20,0) 32%)' }} />
        </>
      )}

      {/* Words */}
      <Hook end={c.hookEnd} />
      {c.faceoff && <Line text="*Sam* vs *Priya*… who you got? 👀" from={c.faceoff[0]} to={c.faceoff[1]} />}
      {c.card && <ChallengeCard r={c.card} />}
      {c.betsLine && <Line text={c.label === 'Full' ? '*bet on your friends* and cheer them on 📣' : '*bet on your friends* 📣'} from={c.betsLine[0]} to={c.betsLine[1]} px={c.label === 'Full' ? 66 : 84} />}
      <Line text="33% of the vote or less = *UNDERDOG ×3*" from={c.rule[0]} to={c.rule[1]} />
      {c.roomLine && <Line text="everyone else? *try to make them laugh* 😈" from={c.roomLine[0]} to={c.roomLine[1]} />}
      <Quote who="Leo" text="what do you call a fake noodle?" from={c.jokeQ[0]} to={c.jokeQ[1]} />
      <Quote who="Leo" text="…an impasta." from={c.jokeA[0]} to={c.burst[0]} gold />
      {f >= c.burst[0] && f < c.payoff[0] && (
        <div style={{ position: 'absolute', left: 70, top: 240, width: 850, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', transform: 'scale(0.5)' }}><Rays size={1200} opacity={0.25} /><Sequence from={c.burst[0]} layout="none"><UnderdogBurst /></Sequence></div>
        </div>
      )}
      <Line text="Ava called it! *Sam and Ava ×3* 🎉" from={c.payoff[0]} to={c.end} />

      <EndScene at={c.end} />

      {/* Sound */}
      <Audio src={staticFile(`music/stare_bed_${c.music}.wav`)} volume={(fr) => (fr >= c.jokeQ[0] && fr < c.burst[0] ? 0.1 : 0.17)} name="score" />
      <Sfx name="pop" at={0} volume={0.5} />
      <Sfx name="pop" at={18} volume={0.6} />
      {c.faceoff && <Sfx name="whoosh" at={c.faceoff[0]} volume={0.6} />}
      {c.card && <Sfx name="reveal" at={c.card[0]} volume={0.6} />}
      {c.betAt.map((a, i) => <Sfx key={i} name="coin" at={a} volume={0.6} />)}
      <Sfx name="underdog" at={c.rule[0] + 4} volume={0.8} />
      {c.maya && <Fx n="boing" at={c.maya[0] + 4} v={0.7} />}
      {c.samAlmost !== undefined && <Fx n="boing" at={c.samAlmost} v={0.5} />}
      <Sfx name="pop" at={c.jokeQ[0]} volume={0.5} />
      <Fx n="rimshot" at={c.jokeA[0] + 2} v={0.9} />
      <Fx n="crack" at={c.crack} v={1} />
      <Sfx name="lose" at={c.crack + 4} volume={0.5} />
      <Sfx name="jackpot" at={c.burst[0]} volume={0.8} />
      <Sfx name="fanfare" at={c.burst[0] + 6} volume={0.6} />
      {[0, 1].map((i) => <Sfx key={`x${i}`} name="coin" at={c.payoff[0] + 2 + i * 4} volume={0.6} />)}
      <Sfx name="pop" at={c.end} volume={0.6} />
    </AbsoluteFill>
  );
};
