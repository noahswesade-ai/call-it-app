// Film U, cast version (Test 1: which hook stops the scroll). Built entirely in code with the ChatGPT cast.
// Every variant shares this exact story, timing, music, sound and end card; ONLY the hook changes
// (wording and/or hook style). Test plan: reel-research/tests/TEST1_hooks.md.
//
// Layout (owner, 4 Dec: "too much empty purple space"; REEL_PLAYBOOK B8): the hook line stays pinned at the
// top for the whole reel, a narration line sits under it, and the REAL APP UI (face-off, wheel, challenge,
// bets, underdog alert, x3) fills the upper-middle band above the sofa, so the empty wall becomes the game.
import { AbsoluteFill, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { Puppet, type CastName, type Cue, CAST_ART } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { Wheel, wheelTickFrames, type WheelProps } from '../components/Wheel';
import { FaceOff } from '../components/FaceOff';
import { Avatar } from '../components/Avatar';
import { Rays, UnderdogBurst } from '../components/UnderdogBurst';
import { ChunkyButton } from '../components/ChunkyButton';
import { Background } from '../components/Background';
import { art, CATEGORY_INFO, type Animal } from '../brand/assets';
import { A, B, colors, fonts } from '../brand/theme';
import { CAMERA, CHARACTER, DUR, EASE, SPRING, TYPE } from '../brand/motionTokens';

// ─── Variants ────────────────────────────────────────────────────────────────
export type HookVariant = {
  /** Big staccato title (situation hooks) or a native-looking caption bar (POV/question hooks), REEL_PLAYBOOK A2. */
  style: 'staccato' | 'native';
  /** Staccato only: the big lines and the frame each one lands on (first must be 0). Last line is pink. */
  lines?: { text: string; at: number }[];
  /** Staccato line size (>= 90 px, PROOF-CHECK 3). */
  titlePx?: number;
  /** The hook as one sentence: the pinned header (staccato, after the big title) or the native bar (whole reel). */
  sentence: string;
};

export const FILMU_CAST_VARIANTS: Record<string, HookVariant> = {
  // A: friendship-risk wording (hook 1), staccato.
  'T1A-Friendship': {
    style: 'staccato', sentence: 'This game might ruin our friendship.',
    lines: [{ text: 'THIS GAME', at: 0 }, { text: 'MIGHT RUIN', at: 20 }, { text: 'OUR FRIENDSHIP.', at: 31 }],
  },
  // B: underdog-story wording (hook 6), staccato.
  'T1B-NobodyBet': {
    style: 'staccato', sentence: 'Nobody bet on her.',
    lines: [{ text: 'NOBODY', at: 0 }, { text: 'BET ON', at: 20 }, { text: 'HER.', at: 31 }],
  },
  // C: rule-explainer wording (hook 37), staccato. Longer by design: tests whether explaining the twist up front helps.
  'T1C-Explain': {
    style: 'staccato', titlePx: 92, sentence: 'Everyone backs the favourite. Whoever backs the underdog wins ×3.',
    lines: [{ text: 'EVERYONE BACKS', at: 0 }, { text: 'THE FAVOURITE.', at: 0 }, { text: 'WHOEVER BACKS', at: 20 }, { text: 'THE UNDERDOG', at: 31 }, { text: 'WINS ×3.', at: 40 }],
  },
  // D: POV wording, native bar (REEL_PLAYBOOK C1/C3; Insight's 12.2M format).
  'T1D-POVNative': { style: 'native', sentence: 'POV: you backed the friend nobody believed in.' },
  // E: same wording as B, native bar. B vs E isolates the hook STYLE.
  'T1E-NobodyNative': { style: 'native', sentence: 'Nobody bet on her.' },
};

// ─── Timeline (frames at 30 fps). music_bed.py uses the same section frames. ─
export const T = {
  hookBig: 80, // staccato title is big until here, then pins as the header
  faceoff: 80, n1: [80, 184] as const,
  wheel: 185, spin: [192, 255] as const, n2: [185, 262] as const,
  card: 262,
  bets: 400, n3: [400, 472] as const, chips: [410, 422, 434, 462],
  rule: 520, n4: [524, 627] as const,
  challenge: 627, samLine: [630, 680] as const, samPose1: 645, toss1: 650, miss1: 672, samPose2: 686, toss2: 690, miss2: 712,
  priyaLine: [720, 768] as const, priyaPose: 735, toss3: 740, catch: 768,
  payoff: 772, burstEnd: 842, n8: [845, 930] as const,
  callback: 930, samLast: [932, 990] as const,
  end: 990, total: 1140, // end card 5 s (PROOF-CHECK 10 reading time)
};
export const FILMU_CAST_DURATION = T.total;

const S = 0.5; // cast scale (CAST.md rig notes)
const FLOOR = 1760;
const R = CHARACTER.reactionDelayFrames;
const CX = 495; // centre of the safe area (SAFE left 70, right 160)
const PANEL = { top: 600, bottom: 1010, width: 830 };

// ─── Cast performance ───────────────────────────────────────────────────────
type Seat = { name: CastName; x: number; seed: number; label: string; color: string; cues: Cue[]; talk?: [number, number][]; jumpAt?: number };
const SEATS: Seat[] = [
  { name: 'maya', x: 150, seed: 4, label: 'Maya', color: colors.gold,
    cues: [{ at: 0, face: 'laughing' }, { at: 40, face: 'happy' }, { at: 94, face: 'smug' }, { at: 150, face: 'master' }, { at: 300, face: 'happy' }, { at: 372, face: 'laughing' },
      { at: T.chips[0] + R, face: 'smug' }, { at: T.chips[3] + R + 2, face: 'shocked' }, { at: 500, face: 'laughing' }, { at: 560, face: 'master' },
      { at: T.miss1 + R + 2, face: 'laughing' }, { at: T.catch + R + 2, face: 'shocked' }, { at: 860, face: 'happy' }, { at: T.samLast[0] + 12, pose: 'point' }] },
  { name: 'sam', x: 410, seed: 1, label: 'Sam', color: colors.green, talk: [[T.samLine[0] + 2, T.samLine[0] + 26], [T.samLast[0] + 2, T.samLast[0] + 30]],
    cues: [{ at: 0, face: 'smug' }, { at: 120, face: 'happy' }, { at: 268, face: 'smug' }, { at: T.chips[2] + R, face: 'laughing' }, { at: 528, face: 'smug' },
      { at: T.samPose1, pose: 'popcorn' }, { at: T.miss1 + R, pose: null, face: 'shocked' }, { at: T.samPose2, pose: 'popcorn' },
      { at: T.miss2 + R, pose: null, face: 'sad' }, { at: T.catch + R, face: 'shocked' }, { at: 800, face: 'sad' }, { at: T.samLast[0], face: 'smug' }] },
  { name: 'priya', x: 670, seed: 2, label: 'Priya', color: colors.cyan, talk: [[T.priyaLine[0] + 2, T.priyaLine[0] + 24]],
    cues: [{ at: 0 }, { at: 86 + R, face: 'shocked' }, { at: 130, face: 'master' }, { at: T.chips[2] + R, face: 'sad' }, { at: T.chips[3] + R, face: 'happy' },
      { at: T.rule + 10, face: 'smug' }, { at: 630, face: 'master' }, { at: T.miss1 + R + 4, face: 'smug' }, { at: T.priyaPose, pose: 'popcorn' },
      { at: T.catch + 22, pose: null, face: 'laughing' }, { at: 880, face: 'smug' }] },
  { name: 'leo', x: 930, seed: 3, label: 'Leo', color: colors.pink, jumpAt: T.payoff + R,
    cues: [{ at: 0, face: 'happy' }, { at: 90, face: 'shocked' }, { at: 104, face: 'happy' }, { at: 300, face: 'master' }, { at: 342, face: 'smug' }, { at: 390, face: 'master' }, { at: T.chips[3], face: 'happy' },
      { at: T.miss1 + R + 3, face: 'laughing' }, { at: 730, face: 'master' }, { at: T.payoff + R, pose: 'jump' },
      { at: T.payoff + R + CHARACTER.jump.anticipationFrames + CHARACTER.jump.airFrames, pose: null, face: 'laughing' }] },
];

/** In-app avatars (CAST.md "In-app identity"). Jordan and Ava bet from their phones off-screen. */
const AVATAR: Record<string, Animal> = { Sam: 'bear', Priya: 'fox', Leo: 'dog', Maya: 'flamingo', Jordan: 'owl', Ava: 'panda' };
const BETS: { who: string; on: 'Sam' | 'Priya'; at: number }[] = [
  { who: 'Maya', on: 'Sam', at: T.chips[0] }, { who: 'Jordan', on: 'Sam', at: T.chips[1] },
  { who: 'Ava', on: 'Sam', at: T.chips[2] }, { who: 'Leo', on: 'Priya', at: T.chips[3] },
];

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const toScreen = (seatX: number, ax: number, ay: number) => ({ x: seatX - (CAST_ART.w * S) / 2 + ax * S, y: FLOOR - CAST_ART.h * S + ay * S });

// ─── Camera: push-in on the hook, hold, push in on the challenge, punch on the catch, shake on the x3 ─────
const camera = (f: number) => {
  let s = interpolate(f, [0, T.hookBig], [1, 1 + CAMERA.pushInPerSecond * (T.hookBig / 30)], clamp);
  s += interpolate(f, [T.challenge, T.catch], [0, 0.12], clamp);
  s -= interpolate(f, [T.payoff + 10, T.payoff + 30], [0, 0.12], { ...clamp, easing: EASE.out });
  s *= interpolate(f, [T.catch, T.catch + CAMERA.punchFrames, T.catch + CAMERA.punchFrames * 3], [1, CAMERA.punchScale, 1], clamp);
  const k = f - T.payoff;
  const shake = k >= 0 && k < CAMERA.shake.frames ? Math.sin(k * 2.7) * CAMERA.shake.amplitudePx * (1 - k / CAMERA.shake.frames) : 0;
  return { s, shake };
};

// ─── Pieces ─────────────────────────────────────────────────────────────────
const Room: React.FC<{ layer: 'back' | 'sofa' | 'front' }> = ({ layer }) => (
  <Img src={staticFile(`cast/bg_night_${layer}.png`)} style={{ position: 'absolute', left: -100, top: 0, width: 1280, height: 1920 }} />
);

const stroke = (px: number) => ({ WebkitTextStroke: `${px}px ${colors.ink}`, paintOrder: 'stroke fill' } as React.CSSProperties);

/** Hook: big staccato title then pinned header, or a native caption bar held for the whole reel. */
const Hook: React.FC<{ v: HookVariant }> = ({ v }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f >= T.end) return null;
  const words = v.sentence.split(' ').length;
  const headerPx = words > 8 ? 44 : TYPE.nativeBarPx;
  const header: React.CSSProperties = { position: 'absolute', top: 272, left: 80, width: PANEL.width, textAlign: 'center' };
  if (v.style === 'native') {
    return (
      <div style={header}>
        <span style={{ background: '#fff', color: '#000', fontFamily: fonts.body, fontWeight: 700, fontSize: headerPx, lineHeight: 1.5, padding: '6px 18px', borderRadius: 14, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{v.sentence}</span>
      </div>
    );
  }
  const exit = interpolate(f, [T.hookBig - DUR.exit, T.hookBig], [1, 0], { ...clamp, easing: EASE.exit });
  const pin = spring({ frame: f - T.hookBig, fps, config: SPRING.snap });
  const px = v.titlePx ?? TYPE.hookTitlePx;
  const lines = v.lines ?? [];
  return (
    <>
      {f < T.hookBig && (
        <div style={{ position: 'absolute', top: 290, left: 70, width: 850, textAlign: 'center', transform: `scale(${0.6 + 0.4 * exit})`, opacity: exit, transformOrigin: '50% 0%' }}>
          {lines.map((l, i) => {
            const s = l.at === 0 ? 1 : spring({ frame: f - l.at + 2, fps, config: SPRING.snap });
            return (
              <div key={i} style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, lineHeight: 1.04, color: i === lines.length - 1 ? colors.pink : '#fff', ...stroke(TYPE.strokePx), textShadow: '0 8px 0 rgba(0,0,0,.35)', opacity: s > 0.01 ? 1 : 0, transform: `scale(${s}) translateY(${(1 - Math.min(s, 1)) * 30}px)` }}>{l.text}</div>
            );
          })}
        </div>
      )}
      {f >= T.hookBig && (
        <div style={{ ...header, transform: `scale(${pin})` }}>
          <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: headerPx, lineHeight: 1.15, color: '#fff', ...stroke(6), textShadow: '0 5px 0 rgba(0,0,0,.35)' }}>{v.sentence}</span>
        </div>
      )}
    </>
  );
};

/** Narration line (the reel's "voice"), one at a time, under the header. *word* = gold. */
const Narration: React.FC<{ text: string; from: number; to: number }> = ({ text, from, to }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.pop });
  const out = interpolate(f, [to - DUR.exit, to], [1, 0], { ...clamp, easing: EASE.exit });
  return (
    <div style={{ position: 'absolute', top: 452, left: 70, width: 850, textAlign: 'center', transform: `scale(${s})`, opacity: out }}>
      <span style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 60, lineHeight: 1.12, color: '#fff', textShadow: '0 6px 0 rgba(0,0,0,.35)' }}>
        {text.split(/(\*[^*]+\*)/).map((p, i) => p.startsWith('*') ? <span key={i} style={{ color: TYPE.captionActive }}>{p.slice(1, -1)}</span> : p)}
      </span>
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
      <div style={{ padding: '20px 34px', background: bg, borderRadius: 34, fontFamily: fonts.body, fontWeight: 800, fontSize: 52, color: colors.ink, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.35)' }}>{text}</div>
      <div style={{ position: 'absolute', bottom: -20, left: '50%', marginLeft: -16, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `22px solid ${bg}` }} />
    </div>
  );
};

/** One popcorn piece along a parabola from a to b (screen px inside the camera layer), optional bounce-off after b. */
const Popcorn: React.FC<{ from: number; to: number; a: { x: number; y: number }; b: { x: number; y: number }; apex: number; bounce?: boolean }> = ({ from, to, a, b, apex, bounce }) => {
  const f = useCurrentFrame();
  const end = bounce ? to + 18 : to;
  if (f < from || f >= end) return null;
  let x: number, y: number;
  if (f < to) {
    const p = (f - from) / (to - from);
    x = a.x + (b.x - a.x) * p;
    y = a.y + (b.y - a.y) * p - apex * 4 * p * (1 - p);
  } else {
    const q = (f - to) / 18;
    x = b.x + 160 * q;
    y = b.y - 90 * 4 * q * (1 - q) + 380 * q * q;
  }
  return <Img src={staticFile('cast/prop_popcorn_piece.png')} style={{ position: 'absolute', left: x - 55, top: y - 55, width: 110, height: 110, transform: `rotate(${(f - from) * 24}deg)` }} />;
};

const NamePill: React.FC<{ label: string; color: string; x: number; i: number }> = ({ label, color, x, i }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - DUR.groupFirstPop - i * DUR.staggerGroup, fps, config: SPRING.pop });
  const out = interpolate(f, [T.wheel, T.wheel + DUR.exit], [1, 0], { ...clamp, easing: EASE.exit });
  if (out <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: x, top: 1400, transform: `translateX(-50%) scale(${s * out})` }}>
      <span style={{ padding: '8px 24px', borderRadius: 999, background: color, color: colors.ink, fontFamily: fonts.body, fontWeight: 800, fontSize: 42, boxShadow: '0 5px 0 rgba(0,0,0,.35)' }}>{label}</span>
    </div>
  );
};

/** Panel wrapper: pops in at `from`, exits at `to`. */
const Panel: React.FC<{ from: number; to: number; children: React.ReactNode; top?: number; alignTop?: boolean }> = ({ from, to, children, top = PANEL.top, alignTop }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.pop });
  const out = interpolate(f, [to - DUR.exit, to], [1, 0], { ...clamp, easing: EASE.exit });
  return (
    <div style={{ position: 'absolute', left: CX - PANEL.width / 2, top, width: PANEL.width, height: PANEL.bottom - top, display: 'flex', alignItems: alignTop ? 'flex-start' : 'center', justifyContent: 'center', transform: `scale(${s * (0.85 + 0.15 * out)})`, opacity: out }}>
      {children}
    </div>
  );
};

/** The app's challenge card with the real prompt from the question bank (physical-0eoujum). */
const PROMPT = 'Who can throw a piece of popcorn (or paper) in the air and catch it in their mouth first?';
const ChallengeCard: React.FC = () => {
  const info = CATEGORY_INFO.physical;
  return (
    <div style={{ width: PANEL.width, background: '#fff', borderRadius: 34, border: `8px solid ${info.color}`, padding: '24px 34px', boxShadow: '0 12px 0 #1f9a63, 0 24px 40px rgba(0,0,0,0.4)', display: 'flex', gap: 22, alignItems: 'center' }}>
      <Img src={art.category('physical')} style={{ width: 120, height: 120, flexShrink: 0 }} />
      <div>
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 32, color: '#1f9a63', letterSpacing: '0.12em' }}>PHYSICAL</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: colors.ink, lineHeight: 1.08 }}>{PROMPT}</div>
      </div>
    </div>
  );
};

/** Bet board: who backs whom, the split, the underdog stamp and the x3 payout. compact = slim scoreline during the challenge. */
const BetBoard: React.FC<{ compact: boolean }> = ({ compact }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stamp = interpolate(f, [T.rule + 4, T.rule + 4 + DUR.slam], [0, 1], { ...clamp, easing: EASE.slam });
  const paid = f >= T.burstEnd;
  const pct = (who: 'Sam' | 'Priya') => {
    const n = BETS.filter((b) => b.on === who && f >= b.at).length;
    const all = BETS.filter((b) => f >= b.at).length;
    return { n, p: all ? Math.round((n / all) * 100) : 0 };
  };
  const col = (who: 'Sam' | 'Priya') => {
    const side = who === 'Sam' ? A : B;
    const { p } = pct(who);
    const dog = who === 'Priya' && f >= T.rule + 4;
    const dim = who === 'Sam' && paid;
    const badge = spring({ frame: f - T.burstEnd - 3, fps, config: SPRING.pop });
    return (
      <div style={{ flex: 1, background: dog ? 'rgba(255,194,61,0.16)' : 'rgba(0,0,0,0.28)', border: `5px solid ${dog ? colors.gold : side.face}`, borderRadius: 30, padding: compact ? '10px 18px' : '18px 18px', opacity: dim ? 0.45 : 1, position: 'relative', boxShadow: dog ? `0 0 ${30 + 10 * Math.sin(f / 4)}px rgba(255,194,61,.55)` : undefined }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar animal={AVATAR[who]} size={compact ? 70 : 104} bobAmount={0} swayDegrees={0} flat mood={who === 'Sam' && paid ? 'sad' : 'happy'} />
          <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: compact ? 44 : 54, color: '#fff' }}>{who}</div>
          <div style={{ marginLeft: 'auto', fontFamily: fonts.display, fontWeight: 800, fontSize: compact ? 48 : 62, color: dog ? colors.gold : '#fff' }}>{BETS.some((b) => f >= b.at) ? `${p}%` : ''}</div>
        </div>
        {!compact && (
          <div style={{ display: 'flex', gap: 10, marginTop: 14, minHeight: 150 }}>
            {BETS.filter((b) => b.on === who).map((b) => {
              const s = spring({ frame: f - b.at, fps, config: SPRING.land });
              if (f < b.at) return null;
              const x3 = paid && who === 'Priya';
              return (
                <div key={b.who} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${(1 - s) * -70}px) scale(${0.6 + 0.4 * Math.min(1, s)})`, opacity: Math.min(1, s * 2), position: 'relative' }}>
                  <Avatar animal={AVATAR[b.who]} size={96} bobAmount={0} swayDegrees={0} flat />
                  <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#fff' }}>{b.who}</div>
                  {x3 && <div style={{ position: 'absolute', top: -8, right: -26, transform: `scale(${badge}) rotate(-8deg)`, background: colors.magenta, color: '#fff', fontFamily: fonts.display, fontWeight: 800, fontSize: 40, padding: '2px 14px', borderRadius: 16, boxShadow: '0 5px 0 #9c2a7e' }}>×3</div>}
                </div>
              );
            })}
          </div>
        )}
        {dog && (
          <div style={{ position: 'absolute', top: compact ? -30 : -36, left: '50%', transform: `translateX(-50%) scale(${2 - stamp}) rotate(-6deg)`, opacity: stamp, background: colors.gold, color: colors.ink, fontFamily: fonts.display, fontWeight: 800, fontSize: compact ? 40 : 42, padding: '4px 18px', borderRadius: 14, whiteSpace: 'nowrap', boxShadow: `0 6px 0 ${colors.goldLip}` }}>UNDERDOG</div>
        )}
        {paid && who === 'Priya' && (
          <div style={{ position: 'absolute', bottom: -26, right: -14, transform: `scale(${badge}) rotate(8deg)`, background: colors.magenta, color: '#fff', fontFamily: fonts.display, fontWeight: 800, fontSize: 48, padding: '2px 16px', borderRadius: 18, boxShadow: '0 6px 0 #9c2a7e' }}>WINS ×3</div>
        )}
      </div>
    );
  };
  return (
    <div style={{ width: PANEL.width }}>
      {!compact && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 36 }}>
          <Img src={art.category('physical')} style={{ width: 56, height: 56 }} />
          <span style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#fff' }}>Catch popcorn in your mouth first</span>
        </div>
      )}
      <div style={{ display: 'flex', gap: 22 }}>{col('Sam')}{col('Priya')}</div>
    </div>
  );
};

const Clock: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - T.callback, fps, config: SPRING.snap });
  return (
    <div style={{ transform: `scale(${s})`, textAlign: 'center' }}>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 150, color: colors.gold, lineHeight: 1, ...stroke(10), textShadow: `0 10px 0 ${colors.goldLip}` }}>1:12 AM</div>
    </div>
  );
};

/** Standard end card (STRATEGY §5) + the play-along question (A6/A14, PROOF-CHECK 8). */
const EndScene: React.FC = () => {
  const f = useCurrentFrame() - T.end;
  const { fps } = useVideoConfig();
  if (f < 0) return null;
  const p = (d: number, cfg: { stiffness: number; damping: number; mass: number } = SPRING.pop) => spring({ frame: f - d, fps, config: cfg });
  const cast: Animal[] = ['flamingo', 'bear', 'fox', 'dog', 'owl', 'panda'];
  return (
    <AbsoluteFill style={{ opacity: interpolate(f, [0, DUR.crossfade], [0, 1], clamp) }}>
      <Background glow="#5a1a9e" seed="end" />
      <Rays size={1700} opacity={0.12} />
      <div style={{ position: 'absolute', top: 280, left: 70, width: 850, textAlign: 'center', transform: `scale(${p(0, SPRING.snap)})` }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 76, lineHeight: 1.08, color: colors.gold, ...stroke(8) }}>Who's the underdog in your group?</span>
      </div>
      <div style={{ position: 'absolute', top: 590, left: 70, width: 850, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        <Img src={art.logo()} style={{ width: 380, transform: `scale(${p(6, SPRING.bubble)})` }} />
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 56, color: '#fff', textAlign: 'center', lineHeight: 1.18, transform: `scale(${p(12)})` }}>Bet on your friends.<br />Back the underdog.</div>
        <div style={{ transform: `scale(${p(18)})` }}><ChunkyButton fontSize={70}>Free to play</ChunkyButton></div>
        <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 44, color: colors.dim, textAlign: 'center', transform: `scale(${p(22)})` }}>Friends join from their browser, no download</div>
        <div style={{ transform: `scale(${p(26)})`, background: '#0b0b0f', color: '#fff', border: '3px solid rgba(255,255,255,0.35)', borderRadius: 26, padding: '16px 40px', fontFamily: fonts.body, fontWeight: 700, fontSize: 42, boxShadow: '0 8px 0 #000' }}>App Store</div>
      </div>
      <div style={{ position: 'absolute', top: 470, left: 70, width: 850, display: 'flex', justifyContent: 'center', gap: 8 }}>
        {cast.map((a, i) => (
          <div key={a} style={{ transform: `scale(${p(8 + i * DUR.staggerGroup)})` }}>
            <Avatar animal={a} size={112} mood="happy" offset={i * 0.6} bobAmount={8} swayDegrees={3} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ─── The reel ───────────────────────────────────────────────────────────────
export const FilmUCast: React.FC<{ variant: string }> = ({ variant }) => {
  const v = FILMU_CAST_VARIANTS[variant] ?? FILMU_CAST_VARIANTS['T1A-Friendship'];
  const f = useCurrentFrame();
  const cam = camera(f);
  const wheelProps: WheelProps = { land: 'physical', spinStart: T.spin[0] - T.wheel, spinEnd: T.spin[1] - T.wheel, turns: 4, size: 380 };
  const leoJumpLand = T.payoff + R + CHARACTER.jump.anticipationFrames + CHARACTER.jump.airFrames;
  const order = f >= T.payoff ? [0, 1, 2, 3] : [0, 3, 1, 2];

  // Popcorn paths (art points measured on the pose files, CAST.md).
  const samHand = toScreen(410, 880, 520), samFace = toScreen(410, 470, 400);
  const priyaLap = toScreen(670, 520, 1250), priyaMouth = toScreen(670, 597, 470);

  return (
    <AbsoluteFill style={{ background: colors.bgDeep, overflow: 'hidden' }}>
      {/* Scene (camera moves this layer only) */}
      <AbsoluteFill style={{ transform: `translateX(${cam.shake}px) scale(${cam.s})`, transformOrigin: '540px 1300px' }}>
        <Room layer="back" />
        <Room layer="sofa" />
        {order.map((i) => <Puppet key={SEATS[i].name} {...SEATS[i]} y={FLOOR} scale={S} />)}
        <Popcorn from={T.toss1} to={T.miss1} a={samHand} b={samFace} apex={420} bounce />
        <Popcorn from={T.toss2} to={T.miss2} a={samHand} b={{ x: samFace.x + 30, y: samFace.y - 20 }} apex={460} bounce />
        <Popcorn from={T.toss3} to={T.catch} a={priyaLap} b={priyaMouth} apex={520} />
        <Room layer="front" />
        {SEATS.map((s, i) => <NamePill key={s.name} label={s.label} color={s.color} x={s.x} i={i} />)}
      </AbsoluteFill>
      {/* Dim the wall slightly behind the UI so it reads (B5 contrast) */}
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(18,3,40,.55) 0%, rgba(18,3,40,.35) 45%, rgba(18,3,40,0) 58%)' }} />

      {/* App UI in the upper-middle band */}
      <Panel from={T.faceoff} to={T.wheel}>
        <div style={{ width: PANEL.width }}>
          <SequenceShift at={T.faceoff}><FaceOff a={{ animal: 'bear', name: 'Sam', mood: 'happy' }} b={{ animal: 'fox', name: 'Priya' }} vsAt={10} avatarSize={210} /></SequenceShift>
        </div>
      </Panel>
      <Panel from={T.wheel} to={T.card}>
        <SequenceShift at={T.wheel}><Wheel {...wheelProps} /></SequenceShift>
      </Panel>
      <Panel from={T.card} to={T.bets}><ChallengeCard /></Panel>
      <Panel from={T.bets} to={T.challenge} top={612} alignTop><BetBoard compact={false} /></Panel>
      <Panel from={T.challenge} to={T.payoff} top={560}><div style={{ position: 'absolute', top: 0 }}><BetBoard compact /></div></Panel>
      <Panel from={T.payoff} to={T.burstEnd}>
        <div style={{ position: 'relative', transform: 'scale(0.62)' }}><Rays size={1200} opacity={0.25} /><SequenceShift at={T.payoff}><UnderdogBurst /></SequenceShift></div>
      </Panel>
      <Panel from={T.burstEnd} to={T.callback} top={612} alignTop><BetBoard compact={false} /></Panel>
      <Panel from={T.callback} to={T.end}><Clock /></Panel>

      {/* Words */}
      <Hook v={v} />
      <Narration text="the app picks *two friends* to face off" from={T.n1[0]} to={T.n1[1]} />
      <Narration text="the *wheel* picks the challenge" from={T.n2[0]} to={T.n2[1]} />
      <Narration text="everyone else *secretly bets*" from={T.n3[0]} to={T.n3[1]} />
      <Narration text="33% of the vote or less = *UNDERDOG ×3*" from={T.n4[0]} to={T.n4[1]} />
      <Narration text="Priya *and* Leo both score *×3*" from={T.n8[0]} to={T.n8[1]} />
      <Bubble text="watch this." from={T.samLine[0]} to={T.samLine[1]} x={toScreen(410, 430, 0).x} y={1000} />
      <Bubble text="my turn." from={T.priyaLine[0]} to={T.priyaLine[1]} x={toScreen(670, 500, 0).x} y={1000} />
      <Bubble text="one more round." from={T.samLast[0]} to={T.samLast[1]} x={toScreen(410, 500, 0).x} y={1010} tone="gold" />

      <EndScene />

      {/* Sound: music bed from frame 0 (-16 dB, no voiceover), SFX on every motion (B10) */}
      <Audio src={art.music('filmu_cast_bed.wav')} volume={(fr) => (fr >= T.payoff - 30 && fr < T.payoff ? 0.08 : 0.16)} name="music bed" />
      {v.style === 'staccato' ? (v.lines ?? []).filter((l, i, a) => a.findIndex((x) => x.at === l.at) === i).map((l) => <Sfx key={l.at} name="pop" at={l.at} volume={0.55} />) : <Sfx name="pop" at={0} volume={0.55} />}
      {v.style === 'staccato' && <Sfx name="whoosh" at={T.hookBig - 4} volume={0.3} />}
      <Sfx name="whoosh" at={T.faceoff} volume={0.45} />
      <Sfx name="land" at={T.faceoff + 10} volume={0.6} />
      <Sfx name="whoosh" at={T.wheel} volume={0.4} />
      {wheelTickFrames(wheelProps).map((t) => <Sfx key={t} name="tick" at={T.wheel + t} volume={0.35} />)}
      <Sfx name="ding" at={T.spin[1]} volume={0.55} />
      <Sfx name="pop" at={T.card} volume={0.5} />
      {T.chips.map((c) => <Sfx key={c} name="coin" at={c} volume={0.5} />)}
      <Sfx name="underdog" at={T.rule + 4} volume={0.6} />
      <Sfx name="pop" at={T.samLine[0]} volume={0.4} />
      <Sfx name="whoosh" at={T.toss1} volume={0.4} />
      <Sfx name="lose" at={T.miss1} volume={0.55} />
      <Sfx name="whoosh" at={T.toss2} volume={0.4} />
      <Sfx name="lose" at={T.miss2} volume={0.55} />
      <Sfx name="pop" at={T.priyaLine[0]} volume={0.4} />
      <Sfx name="drumroll" at={T.toss3 - 6} volume={0.45} />
      <Sfx name="ding" at={T.catch} volume={0.65} />
      <Sfx name="jackpot" at={T.payoff} volume={0.6} />
      <Sfx name="fanfare" at={T.payoff + 8} volume={0.45} />
      <Sfx name="land" at={leoJumpLand} volume={0.5} />
      <Sfx name="coin" at={T.burstEnd + 3} volume={0.5} />
      <Sfx name="tick" at={T.callback} volume={0.6} />
      <Sfx name="pop" at={T.samLast[0]} volume={0.4} />
      <Sfx name="reveal" at={T.end} volume={0.5} />
    </AbsoluteFill>
  );
};

/** Runs children with their frame counter starting at `at` (components that animate from their own frame 0). */
const SequenceShift: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Sequence from={at} layout="none">{children}</Sequence>
);
