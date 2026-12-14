// Test 23 "shark bones" (14 Dec 2026): the first GUESS-ALONG reel (plan: reel-research/tests/TEST23_playalong.md).
// Tracker review (14 Dec): guessable reels (T17A, T12) held 9–15 s vs 2–9 s for watching strangers do a challenge, and
// views follow watch time. So: a question the viewer answers in their head at 0 s, the answer near the end, roles
// (Dad, Grandma) instead of names, one app beat after ~10 s, 25–30 s total, a reason to comment ("what did you guess?").
// Real bank question basic-0bpi9g1 (SPOKEN_CLOSEST): "How many bones does a shark have?" → 0 (cartilage).
// Pictures: ChatGPT scenes in the cast style (free, owner OK 14 Dec), downloads in ~/Downloads/Underdog/chatgpt-t23.
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, Easing, getInputProps } from 'remotion';
import { Audio } from '@remotion/media';
import { Sfx } from '../components/Sfx';
import { colors, fonts } from '../brand/theme';
import { SPRING } from '../brand/motionTokens';
import { AppReveal } from './AppReveal';
import { AppPhone, EndCard, Fx, INK, lin, stroke } from './kit';
import TL_A from './t23A_timeline.json';

type T = typeof TL_A & Record<string, unknown>;
type Cut = 'A';
const TLS: Record<Cut, T> = { A: TL_A as T };
let t: T = TLS.A;
let v = t.vo as Record<string, number>;
let D = t.dur as Record<string, number>;
const useCut = (c: Cut) => { t = TLS[c]; v = t.vo as Record<string, number>; D = t.dur as Record<string, number>; };
const n = (k: string) => t[k] as number;
const inR = (f: number, a: number, b: number) => f >= a && f < b;
const pic = (f: string) => staticFile(`cast/${f}.png`);

export const SHARK_IDS: Record<string, Cut> = { 'T23A-SharkBones': 'A' };
export const SHARK_TOTALS: Record<string, number> = Object.fromEntries(Object.entries(SHARK_IDS).map(([id, c]) => [id, TLS[c].total]));

const GOLD = '#FFC23D';

/* ── pieces ── */
/** A 1024×1536 ChatGPT scene covering the 1080×1920 frame (1.25×, 100 px cropped each side), with drift. */
const Scene: React.FC<{ file: string; a: number; b: number; push?: number; from?: number; origin?: string; dx?: number; shake?: number }> = ({ file, a, b, push = 0.06, from = 1, origin = '50% 45%', dx = 0, shake = 0 }) => {
  const f = useCurrentFrame();
  const s = lin(f, a, b, from, from + push);
  const x = lin(f, a, b, 0, dx);
  const jx = shake ? shake * (random(`sx${f}`) - 0.5) * 2 : 0, jy = shake ? shake * (random(`sy${f}`) - 0.5) * 2 : 0;
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Img src={pic(file)} style={{ position: 'absolute', left: -100, top: 0, width: 1280, height: 1920, transform: `translate(${x + jx}px,${jy}px) scale(${s})`, transformOrigin: origin }} />
    </AbsoluteFill>
  );
};

const Show: React.FC<{ a: number; b: number; fadeIn?: number; children: React.ReactNode }> = ({ a, b, fadeIn = 0, children }) => {
  const f = useCurrentFrame();
  if (!inR(f, a, b)) return null;
  return <AbsoluteFill style={{ opacity: fadeIn ? lin(f, a, a + fadeIn, 0, 1) : 1 }}>{children}</AbsoluteFill>;
};

/** Readable caption on a dark box. *word* = gold. */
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
          {text.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith('*') ? <span key={i} style={{ color: GOLD }}>{p.slice(1, -1)}</span> : p))}
        </span>
      </div>
    </div>
  );
};

const Pill: React.FC<{ text: string; at: number; to?: number; x: number; y: number; bg?: string; px?: number; rot?: number; color?: string }> = ({ text, at, to = 1e9, x, y, bg = '#fff', px = 56, rot = 0, color = INK }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at || f >= to) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left: x - 450, top: y, width: 900, textAlign: 'center', transform: `scale(${s}) rotate(${rot}deg)` }}>
      <span style={{ background: bg, border: `5px solid ${INK}`, borderRadius: 18, padding: '4px 24px', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.35)' }}>{text}</span>
    </div>
  );
};

const Stamp: React.FC<{ text: string; at: number; x: number; y: number; bg: string; px?: number; rot?: number; color?: string }> = ({ text, at, x, y, bg, px = 44, rot = -8, color = INK }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { stiffness: 420, damping: 18, mass: 0.6 } });
  return (
    <div style={{ position: 'absolute', left: x - 250, top: y, width: 500, textAlign: 'center', transform: `scale(${2.2 - 1.2 * s}) rotate(${rot}deg)`, opacity: Math.min(1, 0.4 + s) }}>
      <span style={{ background: bg, border: `5px solid ${INK}`, borderRadius: 14, padding: '0 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.4)' }}>{text}</span>
    </div>
  );
};

/** Comic speech bubble; the tail points to (tx, ty) below it. */
const Bubble: React.FC<{ text: string; at: number; x: number; y: number; w?: number; px?: number; tail?: 'left' | 'right' }> = ({ text, at, x, y, w = 560, px = 92, tail = 'left' }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { stiffness: 300, damping: 14, mass: 0.7 } });
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, transform: `scale(${s}) rotate(${tail === 'left' ? -3 : 3}deg)`, transformOrigin: tail === 'left' ? '20% 100%' : '80% 100%' }}>
      <div style={{ background: '#fff', border: `7px solid ${INK}`, borderRadius: 60, padding: '18px 34px 24px', textAlign: 'center', boxShadow: '0 10px 0 rgba(0,0,0,.3)' }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, color: INK, lineHeight: 1.05 }}>{text}</span>
      </div>
      <svg width={90} height={70} style={{ position: 'absolute', top: '100%', marginTop: -9, left: tail === 'left' ? 90 : undefined, right: tail === 'right' ? 90 : undefined }}>
        <path d={tail === 'left' ? 'M 5 0 L 70 0 L 10 62 Z' : 'M 20 0 L 85 0 L 80 62 Z'} fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <rect x={0} y={0} width={90} height={7} fill="#fff" />
      </svg>
    </div>
  );
};

const BubblesUp: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: 18 }, (_, i) => {
        const sp = 3 + random(`bs${i}`) * 5;
        const y = 1920 - ((f * sp + random(`by${i}`) * 1920) % 2100);
        const x = random(`bx${i}`) * 1080 + Math.sin(f / 12 + i) * 14;
        const r = 8 + random(`br${i}`) * 22;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: '50%', border: '3px solid rgba(255,255,255,.55)', background: 'rgba(255,255,255,.12)' }} />;
      })}
    </>
  );
};

const Confetti: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const cols = [GOLD, '#ff5c7a', '#3ddc97', '#4cc9f0', '#e04fb0', '#fff'];
  return (
    <>
      {Array.from({ length: 70 }, (_, i) => {
        const x0 = 540 + (random(`cx${i}`) - 0.5) * 300, vx = (random(`cv${i}`) - 0.5) * 34, vy = -26 - random(`cy${i}`) * 22;
        const x = x0 + vx * f, y = 700 + vy * f + 0.9 * f * f;
        if (y > 2000) return null;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 18, height: 30, background: cols[i % cols.length], transform: `rotate(${f * (8 + i)}deg)`, borderRadius: 4 }} />;
      })}
    </>
  );
};

/** Round face crop from a scene picture (art px centre cx, cy). */
const Face: React.FC<{ file: string; cx: number; cy: number; zoom?: number; size: number; x: number; y: number; border: string; label: string; guess: string; at: number; win?: boolean; lose?: boolean }> = ({ file, cx, cy, zoom = 1.6, size, x, y, border, label, guess, at, win, lose }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: SPRING.pop });
  const W = 1024 * zoom, H = 1536 * zoom;
  const wob = lose ? Math.sin(f * 1.3) * 4 : 0;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: size, transform: `scale(${s}) rotate(${wob}deg)`, textAlign: 'center' }}>
      <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', border: `9px solid ${win ? GOLD : border}`, boxShadow: win ? '0 0 70px rgba(255,194,61,.95)' : '0 10px 0 rgba(0,0,0,.35)', position: 'relative', filter: lose ? 'grayscale(0.6)' : undefined }}>
        <Img src={pic(file)} style={{ position: 'absolute', width: W, height: H, left: size / 2 - cx * zoom, top: size / 2 - cy * zoom }} />
      </div>
      <div style={{ marginTop: 10, fontFamily: fonts.display, fontWeight: 800, fontSize: 46, color: '#fff', ...stroke(6) }}>{label}</div>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 64, color: win ? GOLD : '#fff', ...stroke(7) }}>{guess}</div>
    </div>
  );
};

/* ── scenes ── */
const QUESTION = ['HOW', 'MANY', 'BONES', 'DOES', 'A', 'SHARK', 'HAVE?'];
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const end = n('c_dad');
  const bar = lin(f, 0, end, 1, 0);
  return (
    <>
      <Scene file="t23_shark" a={0} b={end} push={0.08} dx={-60} origin="50% 55%" />
      <BubblesUp />
      <div style={{ position: 'absolute', top: 250, left: 60, width: 870, textAlign: 'center', lineHeight: 1.02 }}>
        {QUESTION.map((w, i) => {
          const s = spring({ frame: f - i * 2, fps, config: { stiffness: 380, damping: 16, mass: 0.6 } });
          return <span key={i} style={{ display: 'inline-block', margin: '0 12px', transform: `scale(${s})`, fontFamily: fonts.display, fontWeight: 800, fontSize: 112, color: w === 'BONES' || w === 'SHARK' ? GOLD : '#fff', ...stroke(10) }}>{w}</span>;
        })}
      </div>
      {/* the guessing clock: a shrinking timer under the question */}
      <div style={{ position: 'absolute', top: 630, left: 190, width: 700, height: 26, borderRadius: 13, background: 'rgba(0,0,0,.45)', border: `4px solid ${INK}` }}>
        <div style={{ width: `${bar * 100}%`, height: '100%', borderRadius: 13, background: bar > 0.35 ? GOLD : '#ff5c7a' }} />
      </div>
      <Pill text="🤔 guess before Grandma answers 👇" at={v.h2 - 2} x={540} y={1420} bg="#fff" px={50} rot={-2} />
    </>
  );
};

const DadShot: React.FC = () => (
  <>
    <Scene file="t23_dad_smug" a={n('c_dad')} b={n('c_gma')} push={0.07} origin="50% 40%" />
    <Pill text="DAD · knows everything 🤓" at={n('c_dad') + 2} x={540} y={1520} bg="#8bbf5a" px={50} rot={-3} />
    <Bubble text="easily 200! 😎" at={v.d1 + Math.round(D.d1 * 0.45)} x={300} y={300} w={620} px={96} tail="left" />
  </>
);

const GrandmaShot: React.FC = () => (
  <>
    <Scene file="t23_grandma_zero" a={n('c_gma')} b={n('c_fam')} push={0.07} origin="50% 50%" />
    <Pill text="GRANDMA 👵" at={n('c_gma') + 2} x={540} y={1520} bg="#c58bd6" px={54} rot={3} />
    <Bubble text="…zero? 🤔" at={v.g1 + Math.round(D.g1 * 0.5)} x={170} y={330} w={520} px={100} tail="right" />
  </>
);

// family_laugh.png faces → canvas (x*1.25-100, y*1.25)
const BETTORS: [number, number, number][] = [[300, 760, -8], [1000, 880, 8], [200, 1170, 6], [620, 1130, -6], [200, 1560, 8]];
const FamilyShot: React.FC = () => {
  const f = useCurrentFrame();
  const chips = n('chips');
  return (
    <>
      <Scene file="t23_family_laugh" a={n('c_fam')} b={n('c_app')} push={0.05} origin="50% 40%" shake={inR(f, n('c_fam'), n('c_fam') + 10) ? 5 : 0} />
      {BETTORS.map(([x, y, r], i) => <Stamp key={i} text="→ DAD" at={chips + i * 3} x={x} y={y} bg="#8bbf5a" px={44} rot={r} />)}
      <Stamp text="YOU → GRANDMA 🤞" at={n('you_chip')} x={720} y={1250} bg={GOLD} px={50} rot={-5} />
    </>
  );
};

const AppShot: React.FC = () => {
  const f = useCurrentFrame();
  const a0 = n('c_app');
  return (
    <>
      <Scene file="t23_family_laugh" a={a0 - 30} b={n('c_count')} push={0.02} />
      <AbsoluteFill style={{ background: 'rgba(16,4,36,.55)', backdropFilter: 'blur(10px)' }} />
      <AppPhone screen="f1_bet-on-your-friends" push={lin(f, a0, n('c_count'), 1.0, 1.05)}>
        <AppReveal at={a0 - 3} alertAt={n('alert')} width={(494 - 4) * 1.6} party={false}
          a={{ name: 'Grandma', animal: 'owl' }} b={{ name: 'Dad', animal: 'bear' }}
          backA={[{ name: 'You', animal: 'fox' }]}
          backB={[{ name: 'Mom', animal: 'flamingo' }, { name: 'Leo', animal: 'dog' }, { name: 'Maya', animal: 'cat' }, { name: 'Sam', animal: 'panda' }, { name: 'Ava', animal: 'bunny' }]} />
      </AppPhone>
    </>
  );
};

const CountShot: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = n('c_count'), z = n('zero');
  const p = Math.min(1, Math.max(0, (f - a) / (z - a)));
  const e = Easing.out(Easing.cubic)(p);
  const val = f >= z ? 0 : Math.max(1, Math.round(200 * (1 - e)));
  const hit = f >= z ? spring({ frame: f - z, fps, config: { stiffness: 500, damping: 13, mass: 0.7 } }) : 0;
  const tick = f < z ? 1 + 0.05 * Math.sin(f * 2.2) : 2.2 - 1.2 * hit;
  const flash = f >= z && f < z + 8 ? 1 - (f - z) / 8 : 0;
  return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(70% 55% at 50% 42%, #2a4fa0 0%, #0b1440 70%, #050822 100%)' }} />
      <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * 1.5}deg at 50% 42%, rgba(255,255,255,${f >= z ? 0.1 : 0.04}) 0deg 9deg, rgba(0,0,0,0) 9deg 18deg)` }} />
      <BubblesUp />
      <div style={{ position: 'absolute', top: 470, left: 0, width: 1080, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 60, color: '#cfe3ff', ...stroke(6), letterSpacing: 4 }}>🦈 BONES IN A SHARK</div>
      <div style={{ position: 'absolute', top: 540, left: 0, width: 1080, textAlign: 'center', transform: `scale(${tick})`, fontFamily: fonts.display, fontWeight: 800, fontSize: 380, lineHeight: 1, color: f >= z ? GOLD : '#fff', ...stroke(16), textShadow: f >= z ? '0 0 80px rgba(255,194,61,.9)' : undefined }}>{val}</div>
      <Face file="t23_dad_smug" cx={505} cy={680} zoom={0.62} size={260} x={140} y={1040} border="#8bbf5a" label="DAD" guess="200" at={a + 2} lose={f >= z} />
      <Face file="t23_grandma_zero" cx={535} cy={790} zoom={0.62} size={260} x={680} y={1040} border="#c58bd6" label="GRANDMA" guess="0" at={a + 6} win={f >= z} />
      {f >= z && <Stamp text="ZERO." at={z} x={540} y={1470} bg={GOLD} px={90} rot={-5} />}
      {flash > 0 && <AbsoluteFill style={{ background: `rgba(255,255,255,${0.55 * flash})` }} />}
    </>
  );
};

const XrayShot: React.FC = () => {
  const f = useCurrentFrame();
  const a = n('c_xray');
  const sx = interpolate(f, [a, a + 14], [0, 1080], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad) });
  return (
  <>
    <Scene file="t23_shark" a={a} b={n('c_win')} push={0.06} dx={-30} />
    <AbsoluteFill style={{ clipPath: `inset(0 ${1080 - sx}px 0 0)` }}>
      <Scene file="t23_shark_xray" a={a} b={n('c_win')} push={0.06} dx={-30} />
    </AbsoluteFill>
    {sx < 1080 && <div style={{ position: 'absolute', left: sx - 6, top: 0, width: 12, height: 1920, background: '#7ff6ff', boxShadow: '0 0 40px 14px rgba(127,246,255,.8)' }} />}
    <Stamp text="0 BONES 🦴❌" at={a + 16} x={540} y={1420} bg={GOLD} px={72} rot={-4} />
  </>
  );
};

const WinShot: React.FC = () => {
  const f = useCurrentFrame();
  const w = n('c_win');
  return (
    <>
      <Scene file="t23_reveal" a={w} b={n('end') + 10} push={0.06} origin="60% 45%" shake={inR(f, w, w + 8) ? 6 : 0} />
      <Confetti at={w + 2} />
      <Stamp text="GRANDMA WINS 🏆" at={w + 4} x={540} y={1330} bg={GOLD} px={78} rot={-5} />
      <Pill text="YOU: ×3 POINTS 🤞" at={v.w1 + Math.round(D.w1 * 0.55)} x={540} y={1480} bg="#ff5c7a" px={64} rot={3} color="#fff" />
    </>
  );
};

export const SharkScenes: React.FC<{ variant: string }> = ({ variant }) => {
  useCut(SHARK_IDS[variant] ?? 'A');
  const f = useCurrentFrame();
  const ducked = (x: number) => ((t.spans as number[][]).some(([a, b]) => x >= a - 4 && x <= b + 6) ? 0.07 : 0.16);
  const counting = inR(f, n('c_count'), n('zero'));
  return (
    <AbsoluteFill style={{ background: '#0b1440' }}>
      <Show a={0} b={n('c_dad')}><Hook /></Show>
      <Show a={n('c_dad')} b={n('c_gma')}><DadShot /></Show>
      <Show a={n('c_gma')} b={n('c_fam')}><GrandmaShot /></Show>
      <Show a={n('c_fam')} b={n('c_app')}><FamilyShot /></Show>
      <Show a={n('c_app')} b={n('c_count')}><AppShot /></Show>
      <Show a={n('c_count')} b={n('c_xray')}><CountShot /></Show>
      <Show a={n('c_xray')} b={n('c_win')}><XrayShot /></Show>
      <Show a={n('c_win')} b={n('end') + 10}><WinShot /></Show>

      {([
        { id: 'f1', text: 'everyone laughed… and bet on *Dad*', px: 72, until: n('you_chip') },
        { id: 'f2', text: 'except *you.* 🤞', px: 90, until: n('c_app') },
        { id: 'x1', text: 'nobody believed her, so if she\'s right… *you win triple points*', px: 60, until: n('c_count') },
        { id: 'r1', text: 'the answer is…', px: 80, until: n('zero') },
        { id: 'r3', text: 'sharks don\'t have *a single bone.* it\'s all cartilage 🦈', px: 64, until: n('c_win') },
        { id: 'w1', text: 'Grandma wins. and you? *triple points*', px: 70, until: n('end') },
      ] as { id: string; text: string; px: number; until: number }[]).map((c) => (
        <Caption key={c.id} text={c.text} from={v[c.id]} to={c.until} top={c.id === 'r1' ? 262 : 262} px={c.px} />
      ))}

      <EndCard at={n('end')} question="What did YOU guess? Be honest 👇" seed="t23-end" glow="#1d3f8f" audience="family" qpx={62} />

      {/* ── SOUND ── */}
      <Audio src={staticFile('music/blink_bed.wav')} volume={(x) => (inR(x, n('c_count'), n('zero') + 4) ? 0.03 : ducked(x))} name="score" />
      <Audio src={staticFile(`vo/t23_A.wav`)} volume={1} name="voice-over" />
      <Fx n="boom" at={0} v={0.45} />
      <Sfx name="whoosh" at={2} volume={0.35} />
      {[0, 1, 2, 3, 4].map((k) => <Fx key={`tk${k}`} n="tick2" at={v.h2 + k * 8} v={0.35} />)}
      <Sfx name="pop" at={n('c_dad')} volume={0.45} />
      <Sfx name="ding" at={v.d1 + Math.round(D.d1 * 0.45)} volume={0.55} />
      <Sfx name="pop" at={n('c_gma')} volume={0.45} />
      <Fx n="rimshot" at={n('laugh')} v={0.7} />
      {[0, 3, 6, 9, 12].map((k) => <Fx key={`ch${k}`} n="thunk" at={n('chips') + k} v={0.45} />)}
      <Sfx name="coin" at={n('you_chip')} volume={0.7} />
      <Sfx name="whoosh" at={n('c_app')} volume={0.4} />
      <Sfx name="underdog" at={n('alert')} volume={0.75} />
      <Sfx name="drumroll" at={n('c_count')} volume={counting || f < n('c_count') ? 0.55 : 0.55} />
      <Fx n="boom" at={n('zero')} v={0.8} />
      <Sfx name="reveal" at={n('zero') + 2} volume={0.6} />
      <Fx n="splash" at={n('c_xray')} v={0.35} />
      <Sfx name="fanfare" at={n('c_win')} volume={0.55} />
      <Sfx name="coin" at={v.w1 + Math.round(D.w1 * 0.55)} volume={0.7} />
    </AbsoluteFill>
  );
};
