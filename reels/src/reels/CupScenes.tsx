// Test 15 "steady hand" (10 Dec 2026). The first reel built HOOK-FIRST (owner, 10 Dec: "the hook is a REASON to
// stay… plot, emotion, visuals, everything in the first 4 seconds"). Party concept (alternation: T12 was family).
//   A · Tension:  4 s extreme close-up of a brim-full cup, heartbeat, ripples, whispered "Don't… spill… it."
//                 Nothing says "app" until ~10 s (direction 1: doesn't look like an ad).
//   B · AnyParty: "Pregame… or grandma's eightieth? This party game causes chaos at both." (direction 2: direct).
// Same story after the hook: Leo (spills everything) vs Ava, the whole room backs Ava, only Maya backs Leo,
// Party mode is named before the end card, Ava trips, Leo's cup trembles (callback to A's hook), Leo wins.
// Challenge = the real bank prompt "Steady hand: carry a plastic cup filled to the brim across the room and back.
// Least spilled wins." Scenes = ChatGPT art (owner allowed, free). Phone screens = REAL app screenshots (A17).
// Timeline + voice come from reel-research/tools/t15_build_vo.py (expressive Chatterbox voice, one narrator).
import { AbsoluteFill, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig, getInputProps } from 'remotion';
import { Audio } from '@remotion/media';
import { Puppet, type CastName, type Cue } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { colors, fonts } from '../brand/theme';
import { SPRING } from '../brand/motionTokens';
import { AppReveal } from './AppReveal';
import { ANIMAL, AppPhone, ChallengeCard, EndCard, Fx, INK, WheelMoment, lin, stroke } from './kit';
import TL from './t15_timeline.json';

type Cut = 'A' | 'B' | 'C';
type T = (typeof TL)['A'] & Partial<{ c_pre: number; c_gran: number; c_split: number }>;
const cast = (f: string) => staticFile(`cast/${f}.png`);
const inR = (f: number, a: number, b: number) => f >= a && f < b;

export const CUP_IDS: Record<string, Cut> = { 'T15A-Tension': 'A', 'T15B-AnyParty': 'B', 'T15C-Stakes': 'C' };
export const cupTotal = (id: string) => (TL[CUP_IDS[id] ?? 'A'] as T).total;

/** ChatGPT plates are 1024×1536: cover the 1080×1920 frame. Source px → frame px: x*1.25-100, y*1.25. */
const Plate: React.FC<{ file: string; blur?: number; dim?: number; style?: React.CSSProperties }> = ({ file, blur = 0, dim = 0, style }) => (
  <>
    <Img src={cast(file)} style={{ position: 'absolute', left: -100, top: 0, width: 1280, height: 1920, filter: blur ? `blur(${blur}px)` : undefined, ...style }} />
    {dim > 0 && <AbsoluteFill style={{ background: `rgba(16,4,36,${dim})` }} />}
  </>
);

/** A shot: hard cut in, slow push-in, optional shake. */
const Shot: React.FC<{ a: number; b: number; push?: number; origin?: string; shake?: (f: number) => number; children: React.ReactNode }> = ({ a, b, push = 0.05, origin = '50% 45%', shake, children }) => {
  const f = useCurrentFrame();
  if (!inR(f, a, b)) return null;
  const s = lin(f, a, b, 1, 1 + push);
  const k = shake ? shake(f) : 0;
  const dx = k * (random(`x${f}`) - 0.5) * 2, dy = k * (random(`y${f}`) - 0.5) * 2;
  return <AbsoluteFill style={{ overflow: 'hidden', transform: `translate(${dx}px,${dy}px) scale(${s})`, transformOrigin: origin }}>{children}</AbsoluteFill>;
};

const Pill: React.FC<{ text: string; at: number; x: number; y: number; bg?: string; px?: number; rot?: number }> = ({ text, at, x, y, bg = '#fff', px = 60, rot = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left: x - 450, top: y, width: 900, textAlign: 'center', transform: `scale(${s}) rotate(${rot}deg)` }}>
      <span style={{ background: bg, border: `5px solid ${INK}`, borderRadius: 18, padding: '2px 22px', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color: INK, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.35)' }}>{text}</span>
    </div>
  );
};

/** Heartbeats speed up towards the cut (frames relative to the shot start). */
const beatsFrom = (a: number, n: number, first = 0, gap0 = 30, k = 0.8) => {
  const out: number[] = [];
  let t = a + first, g = gap0;
  for (let i = 0; i < n; i++) { out.push(Math.round(t)); t += g; g = Math.max(9, g * k); }
  return out;
};

/** The cup close-up: ripples on the water at every heartbeat (the Jurassic-Park glass), trembling hand. */
const CupCU: React.FC<{ beats: number[]; slosh?: number; freeze?: [number, number] }> = ({ beats, slosh, freeze }) => {
  const f = useCurrentFrame();
  const frozen = freeze && inR(f, freeze[0], freeze[1]);
  const ff = frozen ? freeze![0] : f;
  const rings = beats.filter((b) => ff >= b && ff < b + 40);
  const big = slosh !== undefined && ff >= slosh ? lin(ff, slosh, slosh + 18, 1, 0) : 0;
  const cx = 537, cy = 400, rx = 430, ry = 80;
  return (
    <>
      {/* owner (10 Dec): the cup must never sit under a caption. The cup is set lower and smaller (top of rim ≈ y 410) so
          captions get the clear band y 250-390; a blurred copy of the plate fills the space above. */}
      <Plate file="t15_cup_closeup" blur={28} style={{ filter: 'blur(28px) brightness(0.55)' }} />
      <div style={{ position: 'absolute', inset: 0, transform: 'translateY(330px) scale(0.84)', transformOrigin: '50% 0%' }}>
      <Plate file="t15_cup_closeup" style={{ WebkitMaskImage: 'linear-gradient(to bottom, transparent 0px, black 220px)', maskImage: 'linear-gradient(to bottom, transparent 0px, black 220px)', ...(frozen ? { filter: 'saturate(0.35) brightness(0.85)' } : {}) }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
        <defs><clipPath id="water"><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath></defs>
        <g clipPath="url(#water)">
          {rings.map((b) => {
            const p = (ff - b) / 40;
            return [0, 0.18, 0.36].map((d) => {
              const q = p - d;
              if (q <= 0) return null;
              return <ellipse key={`${b}-${d}`} cx={cx} cy={cy} rx={rx * q} ry={ry * q} fill="none" stroke="#fff" strokeWidth={7 * (1 - q)} opacity={0.75 * (1 - q)} />;
            });
          })}
          {big > 0 && <ellipse cx={cx} cy={cy - 30 * big} rx={rx} ry={ry * (1 + big)} fill="rgba(200,230,255,.45)" />}
        </g>
      </svg>
      {/* a drop escaping over the rim */}
      {beats.length > 3 && ff > beats[3] && (
        <div style={{ position: 'absolute', left: 945, top: lin(ff, beats[3], beats[3] + 60, 400, 760), width: 26, height: 36, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: 'rgba(190,225,255,.9)', border: `3px solid ${INK}` }} />
      )}
      </div>
      <AbsoluteFill style={{ background: 'radial-gradient(60% 45% at 50% 30%, rgba(0,0,0,0) 40%, rgba(8,0,20,.7) 100%)' }} />
      {frozen && <AbsoluteFill style={{ background: 'rgba(120,180,255,.12)' }} />}
    </>
  );
};

const SEATS: { n: CastName; x: number }[] = [{ n: 'jordan', x: 70 }, { n: 'maya', x: 262 }, { n: 'sam', x: 446 }, { n: 'priya', x: 632 }, { n: 'leo', x: 820 }, { n: 'ava', x: 1010 }];
const Living: React.FC<{ cues?: Partial<Record<CastName, Cue[]>>; children?: React.ReactNode }> = ({ cues = {}, children }) => (
  <>
    <Plate file="bg_night_back" />
    <Plate file="bg_night_sofa" />
    {SEATS.map((s, i) => <Puppet key={s.n} name={s.n} x={s.x} y={1640} scale={0.5} seed={60 + i} flip={s.x > 540} cues={cues[s.n] ?? [{ at: 0 }]} />)}
    {children}
    {/* no front plate: its table has cans (party content shows plain cups only, TEST9 rule) */}
    <div style={{ position: 'absolute', left: 0, top: 1560, width: 1080, height: 360, background: 'linear-gradient(180deg, rgba(18,3,40,0) 0%, #120328 45%)' }} />
  </>
);

/** Caption for a voice line: shown from the line's start until its end (+hold). */
const Say: React.FC<{ t: T; id: string; text: string; px?: number; top?: number; hold?: number }> = ({ t, id, text, px = 72, top = 300, hold = 8 }) => {
  const at = (t.vo as Record<string, number>)[id];
  const d = (t.dur as Record<string, number>)[id];
  if (at === undefined) return null;
  return <Caption text={text} from={at} to={at + d + hold} top={top} px={px} />;
};

/** Readable caption (owner, 10 Dec: white/yellow text was hard to read on busy art). Solid dark box behind the
 *  words, white text with a gold key word, thick outline: readable on ANY plate. PROOF-CHECK §3 contrast item. */
const Caption: React.FC<{ text: string; from: number; to: number; top?: number; px?: number }> = ({ text, from, to, top = 300, px = 72 }) => {
  if ((getInputProps() as { noCap?: boolean }).noCap) return null;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.pop });
  const out = lin(f, to - 5, to, 1, 0);
  return (
    <div style={{ position: 'absolute', top, left: 60, width: 960, display: 'flex', justifyContent: 'center', transform: `scale(${s})`, opacity: out }}>
      <div style={{ background: 'rgba(14,3,32,0.86)', border: `5px solid ${INK}`, borderRadius: 28, padding: '14px 30px 18px', boxShadow: '0 8px 0 rgba(0,0,0,.35)', textAlign: 'center', maxWidth: 940 }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, lineHeight: 1.12, color: '#fff', ...stroke(6) }}>
          {text.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith('*') ? <span key={i} style={{ color: '#FFC23D' }}>{p.slice(1, -1)}</span> : p))}
        </span>
      </div>
    </div>
  );
};

const ducked = (t: T) => (f: number) => (t.spans.some(([a, b]) => f >= a - 4 && f <= b + 6) ? 0.06 : 0.15);

export const CupScenes: React.FC<{ variant: string }> = ({ variant }) => {
  const cut: Cut = CUP_IDS[variant] ?? 'A';
  const t = TL[cut] as T;
  const f = useCurrentFrame();
  const v = t.vo as Record<string, number>;
  const hookBeats = beatsFrom(0, 9, 0, 30, 0.82);
  const leoBeats = beatsFrom(t.c_leo, 12, 4, 26, 0.9).filter((b) => b < t.freeze[0] || b >= t.freeze[1]);
  const shakeHook = (x: number) => lin(x, 0, t.c_carry, 1, 9) + (inR(x, 96, 112) ? 14 : 0);
  return (
    <AbsoluteFill style={{ background: '#120328', overflow: 'hidden' }}>
      {/* ── HOOK ─────────────────────────────────────────────── */}
      {cut !== 'B' && (
        <Shot a={0} b={t.c_carry} push={0.05} origin="50% 60%" shake={shakeHook}>
          <CupCU beats={hookBeats} slosh={100} />
        </Shot>
      )}
      {cut === 'B' && (
        <>
          <Shot a={0} b={t.c_gran!} push={0.08}><Plate file="t15_pregame" /></Shot>
          <Shot a={t.c_gran!} b={t.c_split!} push={0.08}><Plate file="t15_grandma" /></Shot>
          <Shot a={t.c_split!} b={t.c_carry} push={0.03}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 960, overflow: 'hidden' }}><Img src={cast('t15_pregame')} style={{ position: 'absolute', left: 0, top: -380, width: 1080, height: 1620 }} /></div>
            <div style={{ position: 'absolute', left: 0, top: 960, width: 1080, height: 960, overflow: 'hidden' }}><Img src={cast('t15_grandma')} style={{ position: 'absolute', left: 0, top: -300, width: 1080, height: 1620 }} /></div>
            <div style={{ position: 'absolute', left: 0, top: 948, width: 1080, height: 24, background: INK }} />
          </Shot>
          <Pill text="PREGAME 🎉" at={4} x={540} y={1450} bg="#B98CFF" px={84} rot={-4} />
          {f >= t.c_gran! && <Pill text="GRANDMA'S 80TH 🎂" at={t.c_gran! + 2} x={540} y={1450} bg="#FFD6E7" px={84} rot={3} />}
        </>
      )}

      {/* ── STORY (identical in both cuts from here) ─────────── */}
      <Shot a={t.c_carry} b={t.c_room} push={0.08} origin="50% 40%" shake={(x) => 3 + 2 * Math.sin(x / 2)}>
        <Plate file="t15_leo_carry" />
        <Pill text="Leo · spills EVERYTHING 💦" at={t.c_carry + 10} x={540} y={1400} bg="#FF8FA3" px={62} rot={-3} />
      </Shot>
      <Shot a={t.c_room} b={t.c_maya} push={0.05} origin="50% 60%">
        <Living cues={{ ava: [{ at: 0, face: 'smug' }], leo: [{ at: 0, face: 'shocked' }], jordan: [{ at: 0, face: 'smug' }], sam: [{ at: 0, face: 'happy' }], priya: [{ at: 0, face: 'laughing' }], maya: [{ at: 0, face: 'master' }] }}>
          {(['jordan', 'sam', 'priya'] as const).map((n, i) => <Pill key={n} text="→ AVA" at={t.bets[i]} x={n === 'jordan' ? 110 : SEATS.find((s) => s.n === n)!.x} y={n === 'jordan' ? 1120 : 1250} bg="#7FE3FF" px={50} rot={i % 2 ? 4 : -4} />)}
        </Living>
        {/* owner 10 Dec: the in-game wheel spins and the real question card pops while the voice says "Each round, two players
            go head to head" — no words about the wheel. Card text = the real question from the bank. */}
        <WheelMoment r={[t.wheel[0], t.wheel[1]]} land="physical" text="" />
        <ChallengeCard r={[t.card, t.c_maya]} cat="physical" prompt="Steady hand: carry a cup filled to the brim across the room and back. Least spilled wins." top={262} />
      </Shot>
      <Shot a={t.c_maya} b={t.c_rule} push={0.1} origin="50% 40%">
        <Plate file="bg_night_back" blur={14} dim={0.15} />
        <AbsoluteFill style={{ background: `radial-gradient(50% 40% at 50% 48%, rgba(255,194,61,${0.4 + 0.1 * Math.sin(f / 4)}) 0%, rgba(255,194,61,0) 70%)` }} />
        <Puppet name="maya" x={540} y={1960} scale={1.05} seed={71} cues={[{ at: 0, face: 'smug' }]} />
        <Pill text="Maya → LEO 😏" at={t.maya_bet} x={540} y={1230} bg="#FFC23D" px={72} rot={-4} />
      </Shot>
      <Shot a={t.c_rule} b={t.c_reveal} push={0.04}>
        <Plate file="bg_night_back" blur={16} dim={0.25} />
        <AppPhone screen="f1_bet-on-your-friends" push={lin(f, t.c_rule, t.c_reveal, 1, 1.04)} />
      </Shot>
      <Shot a={t.c_reveal} b={t.c_party} push={0.03}>
        <Plate file="bg_night_back" blur={16} dim={0.25} />
        {/* owner 10 Dec: the app's who-backs-who reveal + UNDERDOG takeover (shows the 33%-or-less rule), fast */}
        <AppPhone screen="f1_bet-on-your-friends" push={lin(f, t.c_reveal, t.c_party, 1.04, 1.07)}>
          <AppReveal at={t.c_reveal} alertAt={t.alert} width={(494 - 4) * 1.6}
            a={{ name: 'Leo', animal: ANIMAL.Leo }} b={{ name: 'Ava', animal: ANIMAL.Ava }}
            backA={[{ name: 'Maya', animal: ANIMAL.Maya }]}
            backB={[{ name: 'Jordan', animal: ANIMAL.Jordan }, { name: 'Sam', animal: ANIMAL.Sam }, { name: 'Priya', animal: ANIMAL.Priya }]} />
        </AppPhone>
        {/* ×3 now shown by the app's own UNDERDOG takeover */}
      </Shot>
      <Shot a={t.c_party} b={t.c_ava} push={0.06}>
        <Plate file="t15_pregame" />
        <Pill text="🥤 PARTY MODE · 18+" at={t.c_party + 4} x={540} y={1430} bg="#B98CFF" px={78} rot={-3} />
        {/* "bet wrong = 3 sips" is in the caption now */}
      </Shot>
      <Shot a={t.c_ava} b={t.c_spill} push={0.1} origin="50% 30%" shake={(x) => lin(x, t.wobble[0], t.c_spill, 0, 9)}>
        <Plate file="t15_ava_carry" />
        <Pill text="Ava · the favourite 😎" at={t.c_ava + 6} x={540} y={1400} bg="#7FE3FF" px={62} rot={3} />
      </Shot>
      <Shot a={t.c_spill} b={t.c_turn} push={0.12} origin="45% 25%" shake={(x) => lin(x, t.c_spill, t.c_spill + 20, 22, 0)}>
        <Plate file="t15_ava_spill" />
        <Pill text="HALF THE CUP. GONE." at={t.c_spill + 8} x={540} y={1410} bg={colors.red} px={70} rot={-4} />
      </Shot>
      <Shot a={t.c_turn} b={t.c_leo} push={0.1} origin="50% 25%" shake={(x) => 2 + 2 * Math.sin(x / 2)}>
        <Plate file="t15_leo_carry" />
        <Pill text="🐶 THE UNDERDOG" at={v.s10u + 4} x={540} y={1400} bg="#FFC23D" px={70} rot={-3} />
      </Shot>
      <Shot a={t.c_leo} b={t.c_win} push={0.05} origin="50% 60%" shake={(x) => (inR(x, t.freeze[0], t.freeze[1]) ? 0 : lin(x, t.c_leo, t.freeze[0], 2, 10))}>
        <CupCU beats={leoBeats} freeze={t.freeze as [number, number]} />
        {/* no pill: it covered the cup; the voice says "Now Leo…" */}
      </Shot>
      <Shot a={t.c_win} b={t.c_pay} push={0.1} origin="50% 35%" shake={(x) => lin(x, t.c_win, t.c_win + 16, 18, 0)}>
        <Plate file="t15_leo_win" />
        <Pill text="NOT. ONE. DROP. 💧" at={t.c_win + 6} x={540} y={1400} bg={colors.gold} px={72} rot={-4} />
      </Shot>
      <Shot a={t.c_pay} b={t.c_sips} push={0.05}>
        <Plate file="t15_leo_win" blur={16} dim={0.3} />
        <AppPhone screen="f2_the-upset" y0={-50} push={lin(f, t.c_pay, t.c_sips, 1, 1.05)} />
        {/* no "MAYA ×3" pill: it covered Maya's row in the real standings */}
      </Shot>
      <Shot a={t.c_sips} b={t.end} push={0.05} origin="50% 60%">
        <Living cues={{ maya: [{ at: 0, face: 'laughing' }], leo: [{ at: 0, pose: 'jump' }], ava: [{ at: 0, face: 'sad' }], jordan: [{ at: 0, face: 'sad' }], sam: [{ at: 0, face: 'shocked' }], priya: [{ at: 0, face: 'sad' }] }}>
          {(['jordan', 'sam', 'priya', 'ava'] as const).map((n, i) => <Pill key={n} text="🥤 3 sips" at={v.s14 + 10 + i * 5} x={n === 'jordan' ? 110 : SEATS.find((s) => s.n === n)!.x + (n === 'ava' ? -50 : 0)} y={n === 'jordan' ? 1120 : 1250} bg="#fff" px={40} rot={i % 2 ? 4 : -4} />)}
        </Living>
      </Shot>

      {/* ── CAPTIONS (every voice line, word for word) ────────── */}
      {cut === 'A' && <Say t={t} id="hook" text="don't *spill* it." px={84} top={252} hold={60} />}
      {cut === 'C' && <Say t={t} id="hookC" text="if he spills this… *everyone who bet on him drinks* 🥤" px={64} top={252} hold={14} />}
      <Say t={t} id="b1" text="*Pregame*…" px={96} />
      <Say t={t} id="b2" text="…or *grandma's 80th?*" px={88} />
      <Say t={t} id="b3" text="this *party game* causes chaos at both 😈" px={78} />
      <Say t={t} id="s2" text="Leo has never carried a drink… *without spilling it*" px={58} top={1170} />
      <Say t={t} id="s3" text="each round, *two players* go *head to head*" px={64} top={252} />
      <Say t={t} id="s3b" text="this round: *Leo vs Ava*" px={68} top={720} />
      <Say t={t} id="s4" text="so the whole room bets *against him*" px={64} top={720} />
      <Say t={t} id="s5" text="except *Maya*. she backs the *underdog* 🐶" px={60} top={262} />
      <Say t={t} id="s6a" text="in Underdog you *bet on your friends*" px={64} top={252} />
      <Say t={t} id="s6" text="back the one *nobody picks*… *triple points*" px={64} top={252} />
      <Say t={t} id="s7" text="*party mode:* bet wrong = *3 sips*" px={56} top={1240} />
      <Say t={t} id="s8" text="Ava goes first." px={72} top={1250} hold={10} />
      <Say t={t} id="s8b" text="*easy… easy…*" px={80} top={1250} hold={22} />
      <Say t={t} id="s9" text="*OH NO!*" px={110} top={1240} hold={4} />
      <Say t={t} id="s9b" text="and she was the *favourite!*" px={72} top={1240} />
      <Say t={t} id="s10" text="now it's *Leo's turn*" px={76} top={1170} hold={8} />
      <Say t={t} id="s10u" text="the *underdog* steps up… only *Maya* believes in him" px={56} top={1170} />
      <Say t={t} id="s11q" text="can he *prove them all wrong?*" px={64} top={252} hold={34} />
      <Say t={t} id="s11" text="if he doesn't spill… *everyone who bet against him drinks* 🥤" px={50} top={252} hold={12} />
      <Say t={t} id="s12" text="*HE DID IT!*" px={110} top={252} hold={4} />
      <Say t={t} id="s12b" text="he *proved them all wrong!*" px={72} top={252} />
      <Say t={t} id="s13a" text="Maya *called it.*" px={84} top={252} hold={4} />
      <Say t={t} id="s13b" text="*triple points!*" px={84} top={252} />
      <Say t={t} id="s14" text="everyone who bet against him? *3 sips*" px={64} top={360} />

      <EndCard at={t.end} question="Who's the underdog in your group? 👇" seed="t15-end" glow="#5a1a9e" />

      {/* ── SOUND ────────────────────────────────────────────── */}
      {/* The hook has no music: heartbeat + room tone only, so the tension is real. Music starts at the reveal. */}
      <Audio src={staticFile('music/party_bed.wav')} volume={(x) => (x < t.c_carry ? 0 : ducked(t)(x))} name="score" />
      <Audio src={staticFile(`vo/t15_${cut}.wav`)} volume={1} name="voice-over" />
      {cut !== 'B' && hookBeats.map((b, i) => <Fx key={`hb${b}`} n="thunk" at={b} v={0.45 + i * 0.05} />)}
      {cut !== 'B' && <Fx n="slosh" at={100} v={0.8} />}
      {cut !== 'B' && <Fx n="drip" at={hookBeats[3] + 50} v={0.6} />}
      {cut === 'B' && <><Sfx name="pop" at={4} volume={0.6} /><Fx n="scratch" at={t.c_gran!} v={0.6} /><Sfx name="whoosh" at={t.c_split!} volume={0.5} /></>}
      {[t.c_carry, t.c_room, t.c_maya, t.c_rule, t.c_reveal, t.c_party, t.c_ava, t.c_leo, t.c_pay, t.c_sips].map((a) => <Sfx key={`w${a}`} name="whoosh" at={a} volume={0.32} />)}
      {t.bets.map((a: number) => <Sfx key={`c${a}`} name="coin" at={a} volume={0.6} />)}
      <Sfx name="drumroll" at={t.c_maya} volume={0.5} />
      <Sfx name="land" at={t.maya_bet} volume={0.8} />
      <Sfx name="drumroll" at={t.c_reveal} volume={0.45} />
      <Sfx name="underdog" at={t.alert} volume={0.75} />
      
      {[0, 12, 22, 30, 36].map((d, i) => <Fx key={`aw${d}`} n="thunk" at={t.wobble[0] + d} v={0.35 + i * 0.06} />)}
      <Fx n="slosh" at={t.wobble[0] + 14} v={0.5} />
      <Sfx name="whoosh" at={t.c_turn} volume={0.32} />
      <Sfx name="underdog" at={v.s10u + 4} volume={0.6} />
      <Sfx name="whoosh" at={t.wheel[0]} volume={0.4} />
      <Fx n="wheelticks" at={t.wheel[0] + 4} v={0.55} />
      <Sfx name="reveal" at={t.card} volume={0.6} />
      <Fx n="splash" at={t.c_spill} v={0.9} />
      <Fx n="crack" at={t.c_spill + 2} v={0.4} />
      <Sfx name="lose" at={t.c_spill + 10} volume={0.5} />
      {leoBeats.map((b, i) => <Fx key={`lb${b}`} n="thunk" at={b} v={0.4 + i * 0.03} />)}
      <Fx n="freeze" at={t.freeze[0]} v={0.7} />
      <Sfx name="riser" at={t.freeze[1] - 30} volume={0.6} />
      <Sfx name="fanfare" at={t.c_win} volume={0.7} />
      <Sfx name="jackpot" at={t.c_win + 2} volume={0.7} />
      <Sfx name="reveal" at={t.c_pay} volume={0.6} />
      <Sfx name="coin" at={v.s13b} volume={0.7} />
      {[0, 1, 2, 3].map((i) => <Fx key={`g${i}`} n="gulp" at={v.s14 + 10 + i * 5} v={0.45} />)}
      <Sfx name="pop" at={t.end} volume={0.6} />
    </AbsoluteFill>
  );
};
