// Test 20 "search history" (13 Dec 2026, daily agent). HOOK-FIRST (REEL_PLAYBOOK A0), PARTY / pregame concept
// (the rotation: Test 19 was family). Party mode 18+, plain cups, sips implied (PARTY_POSITIONING §3/§5), organic only.
// Real bank prompt (Spicy · Hard, word for word): "Let the room read your last 3 Google searches. Most embarrassing
// wins (refusing = loss)." Sam (pure chaos, the favourite) vs Priya (the quiet one, the underdog: only Maya backs her;
// the real payoff screenshot shows Maya on top). Sam's searches are the most boring ever (mini-climax 1: twist); one
// search left on Priya's phone (mini-climax 2: freeze); "how to delete your search history" (reveal) → Priya wins →
// Maya ×3 points, everyone who bet on Sam sips. Spicy is a moment, never the theme: the voice never says "spicy".
// The search lists are a generic search screen drawn in code (not our app, no search-engine logo).
// VARIABLE = the END ASK (DESIRE D-T5): the last voice line + the end-card question. Everything else is identical.
//   A = comment ask ("Who in your group has the worst search history?")
//   B = send ask ("Whose searches would you read first? Send them this.")
import { AbsoluteFill, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig, getInputProps } from 'remotion';
import { Audio } from '@remotion/media';
import { Puppet, type CastName, type Cue } from '../components/Puppet';
import { Wheel } from '../components/Wheel';
import { Sfx } from '../components/Sfx';
import { colors, fonts } from '../brand/theme';
import { SPRING } from '../brand/motionTokens';
import { AppReveal } from './AppReveal';
import { ANIMAL, AppPhone, BetChip, CallIt, CloseUp, EndCard, Fx, HoverChip, INK, lin, stroke } from './kit';
import TL from './t20_timeline.json';

type T = typeof TL;
const t = TL as T;
const v = t.vo as Record<string, number>;
const D = t.dur as Record<string, number>;
const cast = (f: string) => staticFile(`cast/${f}.png`);
const inR = (f: number, a: number, b: number) => f >= a && f < b;

export const SEARCH_IDS: Record<string, 'A' | 'B'> = { 'T20A-Searches-Comment': 'A', 'T20B-Searches-Send': 'B' };
export const SEARCH_TOTAL = t.total;
const END_Q: Record<'A' | 'B', string> = {
  A: 'Who in your group has the worst search history? 👇',
  B: 'Whose searches would you read first? Send them this 📲',
};

const SPICY = '#E0245E'; // the app's Spicy category colour (src/content/categories.ts)
const PROMPT = 'Let the room read your last 3 Google searches. Most embarrassing wins (refusing = loss).';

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

const gold = (text: string) => text.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith('*') ? <span key={i} style={{ color: '#FFC23D' }}>{p.slice(1, -1)}</span> : p));

/** Readable caption on a solid dark box (owner, 10 Dec). *word* = gold. */
const Caption: React.FC<{ text: string; from: number; to: number; top?: number; px?: number }> = ({ text, from, to, top = 270, px = 72 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if ((getInputProps() as { noCap?: boolean }).noCap) return null;
  if (f < from || f >= to) return null;
  const s = spring({ frame: f - from, fps, config: SPRING.pop });
  const out = lin(f, to - 5, to, 1, 0);
  return (
    <div style={{ position: 'absolute', top, left: 70, width: 850, display: 'flex', justifyContent: 'center', transform: `scale(${s})`, opacity: out }}>
      <div style={{ background: 'rgba(14,3,32,0.88)', border: `5px solid ${INK}`, borderRadius: 28, padding: '14px 30px 18px', boxShadow: '0 8px 0 rgba(0,0,0,.35)', textAlign: 'center', maxWidth: 850 }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: px, lineHeight: 1.12, color: '#fff', ...stroke(6) }}>{gold(text)}</span>
      </div>
    </div>
  );
};

const Say: React.FC<{ id: string; text: string; px?: number; top?: number; until: number }> = ({ id, text, px = 72, top = 270, until }) => {
  const at = v[id];
  if (at === undefined) return null;
  return <Caption text={text} from={at} to={until} top={top} px={px} />;
};

/** The opener: ONE caption box that grows line by line with the voice. */
const HookCap: React.FC<{ lines: { id: string; text: string }[]; to: number; top: number }> = ({ lines, to, top }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if ((getInputProps() as { noCap?: boolean }).noCap) return null;
  const first = v[lines[0].id];
  if (f < first || f >= to) return null;
  const s = spring({ frame: f - first, fps, config: SPRING.pop });
  const out = lin(f, to - 5, to, 1, 0);
  return (
    <div style={{ position: 'absolute', top, left: 70, width: 850, display: 'flex', justifyContent: 'center', transform: `scale(${s})`, opacity: out }}>
      <div style={{ background: 'rgba(14,3,32,0.88)', border: `5px solid ${INK}`, borderRadius: 28, padding: '14px 30px 18px', boxShadow: '0 8px 0 rgba(0,0,0,.35)', textAlign: 'center' }}>
        {lines.filter((l) => f >= v[l.id]).map((l) => {
          const p = spring({ frame: f - v[l.id], fps, config: SPRING.pop });
          return <div key={l.id} style={{ transform: `scale(${p})`, fontFamily: fonts.display, fontWeight: 800, fontSize: 92, lineHeight: 1.08, color: '#fff', ...stroke(6) }}>{gold(l.text)}</div>;
        })}
      </div>
    </div>
  );
};

/** The heartbeat: a soft red vignette that thumps (lub-dub) every `period` frames (t20_audio.py puts the sound on the same frames). */
const Heart: React.FC<{ a: number; b: number; period?: number; k?: number }> = ({ a, b, period = 26, k = 0.35 }) => {
  const f = useCurrentFrame();
  if (!inR(f, a, b)) return null;
  const ph = (f - a) % period;
  const beat = Math.max(0, 1 - ph / 6) + 0.6 * Math.max(0, 1 - Math.abs(ph - 8) / 5);
  return <AbsoluteFill style={{ background: `radial-gradient(60% 45% at 50% 45%, rgba(0,0,0,0) 40%, rgba(180,20,50,${k * beat}) 100%)` }} />;
};

/** The app's wheel landing on Spicy (Party mode with spicy on). Our code wheel has the Classic slices only, so it
 *  lands on the red slice and the label shows the app's Spicy category (logged in the proof-check). */
const SpicyWheel: React.FC<{ r: [number, number] }> = ({ r }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < r[0] || f >= r[1]) return null;
  const s = spring({ frame: f - r[0], fps, config: SPRING.pop });
  const out = lin(f, r[1] - 6, r[1], 1, 0);
  const lab = spring({ frame: f - r[0] - 52, fps, config: SPRING.snap });
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <AbsoluteFill style={{ background: 'rgba(10,4,26,.6)' }} />
      <div style={{ position: 'absolute', left: 495 - 330, top: 600, width: 660, height: 660, transform: `scale(${s})` }}>
        <Wheel size={660} land="random" spinStart={r[0] + 4} spinEnd={r[0] + 50} turns={4} />
      </div>
      {lab > 0.01 && (
        <div style={{ position: 'absolute', top: 1300, left: 70, width: 850, textAlign: 'center', transform: `scale(${lab})` }}>
          <span style={{ background: SPICY, border: `6px solid ${INK}`, borderRadius: 22, padding: '6px 30px', fontFamily: fonts.display, fontWeight: 800, fontSize: 72, color: '#fff', ...stroke(5) }}>🌶️ SPICY</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** The app's challenge card for the Spicy category (same build as Test 18's SpicyCard). */
const SpicyCard: React.FC<{ r: [number, number]; top?: number }> = ({ r, top = 262 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < r[0] || f >= r[1]) return null;
  const s = spring({ frame: f - r[0], fps, config: SPRING.pop });
  const out = lin(f, r[1] - 5, r[1], 1, 0);
  return (
    <div style={{ position: 'absolute', left: 70, top, width: 850, transform: `scale(${s})`, opacity: out, background: '#fff', borderRadius: 34, border: `8px solid ${SPICY}`, padding: '22px 30px', boxShadow: `0 12px 0 ${INK}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontSize: 70 }}>🌶️</span>
        <span style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 36, color: SPICY, letterSpacing: '0.12em' }}>SPICY · PARTY MODE 18+</span>
      </div>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 62, color: colors.ink, lineHeight: 1.08, marginTop: 8 }}>{PROMPT}</div>
    </div>
  );
};

/** A head-and-shoulders card for the bet board. */
const FaceCard: React.FC<{ name: CastName; label: string; x: number; y: number; color: string; cues: Cue[]; seed: number; flip?: boolean }> = ({ name, label, x, y, color, cues, seed, flip }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 400, height: 500, borderRadius: 36, border: `8px solid ${INK}`, background: color, overflow: 'hidden', boxShadow: `0 12px 0 ${INK}` }}>
    <CloseUp name={name} w={400} h={500} s={0.6} cx={200} cy={230} cues={cues} seed={seed} flip={flip} />
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: INK, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: '#fff', padding: '2px 0 6px' }}>{label}</div>
  </div>
);

/** A generic search-history screen (drawn, not our app, no search-engine logo). Rows pop at their `at` frame;
 *  a row with `blurUntil` shows as a blurred bar until then (the freeze), then pops in gold. */
type Row = { text: string; at: number; blurFrom?: number; hot?: boolean };
const SearchList: React.FC<{ who: CastName; label: string; color: string; rows: Row[]; top?: number; seed: number; face: Cue[]; dim?: boolean; bare?: boolean }> = ({ who, label, color, rows, top = 640, seed, face, dim, bare }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: 'absolute', left: 70, top, width: 850, filter: dim ? 'saturate(0.35)' : undefined }}>
      {!bare && <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginBottom: 18 }}>
        <div style={{ width: 170, height: 170, borderRadius: 99, border: `7px solid ${INK}`, background: color, overflow: 'hidden', position: 'relative', flexShrink: 0, boxShadow: '0 8px 0 rgba(0,0,0,.35)' }}>
          <CloseUp name={who} w={170} h={170} s={0.3} cx={85} cy={95} cues={face} seed={seed} />
        </div>
        <span style={{ background: colors.gold, border: `5px solid ${INK}`, borderRadius: 18, padding: '2px 20px', fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: INK, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.35)' }}>{label}</span>
      </div>}
      <div style={{ background: '#fff', borderRadius: 40, border: `7px solid ${INK}`, boxShadow: `0 12px 0 ${INK}`, padding: '20px 26px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: '#eef0f4', borderRadius: 99, padding: '10px 24px', fontFamily: fonts.body, fontWeight: 700, fontSize: 40, color: '#7a7f8c' }}>🔍 Recent searches</div>
        {rows.map((r, i) => {
          const shown = f >= r.at;
          const blurred = !shown && r.blurFrom !== undefined && f >= r.blurFrom;
          if (!shown && !blurred) return <div key={i} style={{ height: 96 }} />;
          const p = shown ? spring({ frame: f - r.at, fps, config: SPRING.pop }) : 1;
          const pulse = blurred ? 0.55 + 0.45 * Math.abs(Math.sin((f - (r.blurFrom ?? 0)) / 7)) : 1;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, minHeight: 96, borderBottom: i < rows.length - 1 ? '3px solid #eceef3' : 'none', transform: `scale(${p})`, transformOrigin: '0% 50%' }}>
              <span style={{ fontSize: 40, opacity: 0.5 }}>🕘</span>
              {blurred ? (
                <div style={{ height: 44, flex: 1, borderRadius: 14, background: '#c9ccd6', filter: 'blur(5px)', opacity: pulse }} />
              ) : (
                <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: r.hot ? 60 : 56, lineHeight: 1.05, color: INK, background: r.hot ? colors.gold : undefined, borderRadius: 12, padding: r.hot ? '2px 10px' : 0 }}>{r.text}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const SEATS: { n: CastName; x: number }[] = [{ n: 'jordan', x: 70 }, { n: 'maya', x: 262 }, { n: 'sam', x: 446 }, { n: 'priya', x: 632 }, { n: 'leo', x: 820 }, { n: 'ava', x: 1010 }];
/** The friend group on the sofa (the cast rig), for the win: the whole room laughing. */
const Living: React.FC<{ cues?: Partial<Record<CastName, Cue[]>> }> = ({ cues = {} }) => (
  <>
    <Plate file="bg_night_back" />
    <Plate file="bg_night_sofa" />
    {SEATS.map((s, i) => <Puppet key={s.n} name={s.n} x={s.x} y={1640} scale={0.5} seed={210 + i} flip={s.x > 540} cues={cues[s.n] ?? [{ at: 0 }]} />)}
    <div style={{ position: 'absolute', left: 0, top: 1560, width: 1080, height: 360, background: 'linear-gradient(180deg, rgba(18,3,40,0) 0%, #120328 45%)' }} />
  </>
);

const HOOK_LINES = [
  { id: 'h1', text: 'your friends are about to read your *search history.*' },
  { id: 'h2', text: '*out loud.*' },
  { id: 'h3', text: "and they're *betting on it.*" },
];

export const SearchHistory: React.FC<{ variant: string }> = ({ variant }) => {
  const cut = SEARCH_IDS[variant] ?? 'A';
  const f = useCurrentFrame();
  const spans = (t.spans as Record<string, number[][]>)[cut];
  const ducked = (x: number) => (spans.some(([a, b]) => x >= a - 4 && x <= b + 6) ? 0.07 : 0.16);
  const BOARD_Y = 560, CHIP_Y = 1090;
  const hookRows: Row[] = [{ text: '', at: 1e9, blurFrom: 0 }, { text: '', at: 1e9, blurFrom: 0 }, { text: '', at: 1e9, blurFrom: 0 }];
  const priyaRows = (freeze: boolean): Row[] => [
    { text: 'how to tell if a pigeon likes you 🐦', at: v.p1 },
    { text: "can dogs tell when you're lying", at: v.p2 },
    { text: 'how to delete your search history', at: t.reveal, blurFrom: freeze ? t.c_freeze : 1e9, hot: true },
  ];
  return (
    <AbsoluteFill style={{ background: '#120328', overflow: 'hidden' }}>
      {/* ── HOOK: Priya's nervous face over a blurred search history, heartbeat ── */}
      <Shot a={0} b={t.c_room} push={0.08} origin="50% 60%">
        <AbsoluteFill style={{ background: 'radial-gradient(70% 50% at 50% 42%, #7a2a5e 0%, #1a0430 75%)' }} />
        <CloseUp name="priya" w={1080} h={1920} s={1.05} cx={540} cy={1250} seed={201} cues={[{ at: 0, face: 'shocked' }]} />
        <SearchList bare who="priya" label="" color="#a8326e" rows={hookRows} top={1480} seed={202} face={[{ at: 0, face: 'shocked' }]} />
        <Heart a={0} b={t.c_room} />
      </Shot>

      {/* ── THE ROUND: the pregame, the wheel lands on Spicy, the real bank card ── */}
      <Shot a={t.c_room} b={t.c_face} push={0.04} origin="50% 60%">
        <Plate file="t15_pregame" blur={f >= t.card ? 14 : 4} dim={f >= t.card ? 0.4 : 0.1} />
        <SpicyWheel r={[t.wheel[0], t.wheel[1]]} />
        <SpicyCard r={[t.card, t.c_face]} top={560} />
      </Shot>

      {/* ── THE BOARD: Sam vs Priya, then the backing beat (you decide → pile-on → Maya hovers → lands alone) ── */}
      <Shot a={t.c_face} b={t.c_rule} push={0.03}>
        <Plate file="t15_pregame" blur={14} dim={0.35} />
        <FaceCard name="sam" label="SAM" x={90} y={BOARD_Y} color="#2f8a5c" seed={203} cues={[{ at: 0, face: 'smug' }]} />
        <FaceCard name="priya" label="PRIYA" x={590} y={BOARD_Y} color="#a8326e" seed={204} cues={[{ at: 0, face: 'master' }, { at: t.bets[1], face: 'shocked' }, { at: t.land, face: 'happy' }]} />
        {f < t.c_call && <Pill text="pure chaos 😈" at={v.s3a} x={290} y={1090} bg="#3DDC97" px={46} rot={-3} />}
        {f < t.c_call && <Pill text="the quiet one 😇" at={v.s3b} x={790} y={1090} bg="#4CC9F0" px={46} rot={3} />}
        <CallIt r={[t.c_call, t.c_bets]} top={262} sides={[]} />
        {f >= t.pause[0] && f < t.c_bets && (
          <div style={{ position: 'absolute', top: 360, left: 70, width: 850, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 130, color: colors.gold, ...stroke(9) }}>
            {3 - Math.min(2, Math.floor((f - t.pause[0]) / Math.ceil((t.c_bets - t.pause[0]) / 3)))}
          </div>
        )}
        <div style={{ position: 'absolute', left: 90, top: CHIP_Y, width: 400, display: 'flex', justifyContent: 'center', gap: 8 }}>
          {(['Jordan', 'Leo', 'Ava'] as const).map((w, i) => <BetChip key={w} who={w} at={t.bets[i]} i={i} size={84} />)}
        </div>
        <div style={{ position: 'absolute', left: 590, top: CHIP_Y, width: 400, display: 'flex', justifyContent: 'center' }}>
          <BetChip who="Maya" at={t.land} size={84} cheer maybeAt={[t.land + 10, t.c_rule]} />
        </div>
        <HoverChip who="Maya" from={t.hover} land={t.land} xA={440} xB={640} xTo={790} top={CHIP_Y} size={84} />
      </Shot>

      {/* ── THE RULE on the real app: who backs who + UNDERDOG takeover (Party mode wording: doubters ×3) ── */}
      <Shot a={t.c_rule} b={t.c_sam} push={0.03}>
        <Plate file="t15_pregame" blur={16} dim={0.3} />
        <AppPhone screen="f1_bet-on-your-friends" push={lin(f, t.c_rule, t.c_sam, 1.02, 1.06)}>
          <AppReveal party at={t.c_rule + 4} alertAt={t.alert} width={(494 - 4) * 1.6}
            a={{ name: 'Priya', animal: ANIMAL.Priya }} b={{ name: 'Sam', animal: ANIMAL.Sam }}
            backA={[{ name: 'Maya', animal: ANIMAL.Maya }]}
            backB={[{ name: 'Jordan', animal: ANIMAL.Jordan }, { name: 'Leo', animal: ANIMAL.Leo }, { name: 'Ava', animal: ANIMAL.Ava }]} />
        </AppPhone>
      </Shot>

      {/* ── SAM'S TURN: three searches, read out ── */}
      <Shot a={t.c_sam} b={t.c_flop} push={0.03}>
        <Plate file="t15_pregame" blur={16} dim={0.45} />
        <SearchList who="sam" label="SAM'S LAST 3 SEARCHES" color="#2f8a5c" seed={205} face={[{ at: 0, face: 'smug' }]} top={420}
          rows={[{ text: 'protein pancakes 🥞', at: v.r1 }, { text: 'weather tomorrow', at: v.r2 }, { text: 'how to fold a fitted sheet', at: v.r3 }]} />
      </Shot>

      {/* ── MINI-CLIMAX 1 (twist): the chaos guy is the most boring ── */}
      <Shot a={t.c_flop} b={t.c_pri} push={0.08} origin="50% 40%" shake={(x) => (x < t.c_flop + 10 ? 8 : 0)}>
        <AbsoluteFill style={{ background: 'radial-gradient(70% 50% at 50% 42%, #2f6a50 0%, #0e0526 75%)' }} />
        <CloseUp name="sam" w={1080} h={1920} s={1.15} cx={540} cy={1250} seed={206} cues={[{ at: 0, face: 'sad' }]} />
      </Shot>

      {/* ── PRIYA'S TURN: the stakes, then her searches; the third one freezes blurred (mini-climax 2) ── */}
      <Shot a={t.c_pri} b={t.c_plist} push={0.06} origin="50% 45%">
        <AbsoluteFill style={{ background: 'radial-gradient(70% 50% at 50% 42%, #7a2a5e 0%, #1a0430 75%)' }} />
        <CloseUp name="priya" w={1080} h={1920} s={1.15} cx={540} cy={1250} seed={207} cues={[{ at: 0, face: 'smug' }]} />
      </Shot>
      <Shot a={t.c_plist} b={t.c_win} push={0.05} shake={(x) => (x >= t.reveal && x < t.reveal + 16 ? 12 : 0)}>
        <Plate file="t15_pregame" blur={16} dim={0.45} />
        <SearchList who="priya" label="PRIYA'S LAST 3 SEARCHES" color="#a8326e" seed={208} top={420} rows={priyaRows(true)}
          face={[{ at: 0, face: 'master' }, { at: t.reveal, face: 'laughing' }]} dim={inR(f, t.c_freeze, t.reveal)} />
        <Heart a={t.c_freeze} b={t.reveal} period={18} k={0.5} />
      </Shot>

      {/* ── WIN: the whole pregame loses it ── */}
      <Shot a={t.c_win} b={t.c_pay} push={0.06} origin="50% 60%" shake={(x) => lin(x, t.c_win, t.c_win + 14, 14, 0)}>
        <Living cues={{ priya: [{ at: 0, face: 'laughing' }], maya: [{ at: 0, face: 'laughing' }], sam: [{ at: 0, face: 'shocked' }, { at: t.c_win + 30, face: 'laughing' }], jordan: [{ at: 0, face: 'shocked' }, { at: t.c_win + 36, face: 'laughing' }], leo: [{ at: 0, face: 'shocked' }, { at: t.c_win + 26, face: 'laughing' }], ava: [{ at: 0, face: 'laughing' }] }} />
      </Shot>

      {/* ── PAYOFF on the real app (Maya tops the standings in the real screenshot) ── */}
      <Shot a={t.c_pay} b={t.end} push={0.05}>
        <Plate file="t15_pregame" blur={16} dim={0.3} />
        <AppPhone screen="f2_the-upset" y0={-50} push={lin(f, t.c_pay, t.end, 1, 1.05)} />
      </Shot>

      {/* ── CAPTIONS ── */}
      <HookCap lines={HOOK_LINES} to={t.c_room} top={262} />
      <Say id="s1" text="in *Underdog*, two friends go *head to head*" px={64} top={262} until={t.card} />
      <Say id="s3a" text="*Sam* is pure chaos. *Priya* is the quiet one." px={64} top={262} until={t.c_call} />
      <Say id="s4" text="which friend *wins this?*" px={72} top={1290} until={v.s5} />
      <Say id="s5" text="*you decide* who you back 👇" px={72} top={1290} until={t.c_bets} />
      <Say id="s6" text="everyone bets on *Sam*" px={72} top={1290} until={v.s7} />
      <Say id="s7" text="except *Maya*." px={84} top={1290} until={t.c_rule} />
      <Say id="s8m" text="a third of the vote or less? *underdog.* *triple points.*" px={60} top={262} until={t.c_sam} />
      <Say id="s10" text="the most *boring* searches *ever* 😐" px={76} top={262} until={t.c_pri} />
      <Say id="s11" text="*Priya's turn.* if hers are worse, *Maya wins triple.*" px={68} top={262} until={t.c_plist} />
      <Say id="s12" text="one search *left…*" px={84} top={1400} until={t.reveal} />
      <Say id="s13" text="*Priya wins!* the quiet one proved them *all wrong*" px={66} top={262} until={t.c_pay} />
      <Say id="s14" text="Maya *called it: triple points!* everyone who bet on Sam… *sips* 🥤" px={60} top={262} until={t.end} />

      <EndCard at={t.end} question={END_Q[cut]} seed="t20-end" glow="#8a1a4a" qpx={60} />

      {/* ── SOUND ── */}
      <Audio src={staticFile('music/t20_bed.wav')} volume={ducked} name="score" />
      <Audio src={staticFile(`vo/t20_${cut}.wav`)} volume={1} name="voice-over" />
      <Audio src={staticFile('music/t20_heart.wav')} volume={0.55} name="heartbeat" />
      {[t.c_room, t.c_face, t.c_rule, t.c_sam, t.c_pri, t.c_plist, t.c_pay].map((a) => <Sfx key={`w${a}`} name="whoosh" at={a} volume={0.3} />)}
      <Fx n="wheelticks" at={t.wheel[0] + 4} v={0.55} />
      <Sfx name="reveal" at={t.card} volume={0.6} />
      <Sfx name="pop" at={v.s3a} volume={0.45} />
      <Sfx name="pop" at={v.s3b} volume={0.5} />
      {[0, 1, 2].map((k) => <Fx key={`p${k}`} n="tick2" at={t.pause[0] + Math.round(k * (t.c_bets - t.pause[0]) / 3)} v={0.6} />)}
      {t.bets.map((a: number, i: number) => <Sfx key={`c${a}`} name="ding" at={a} volume={0.45 + i * 0.1} />)}
      <Sfx name="drumroll" at={t.hover} volume={0.45} />
      <Fx n="scratch" at={t.land} v={0.6} />
      <Sfx name="land" at={t.land} volume={0.7} />
      <Sfx name="drumroll" at={t.c_rule + 4} volume={0.4} />
      <Sfx name="underdog" at={t.alert} volume={0.75} />
      {[v.r1, v.r2, v.r3, v.p1, v.p2].map((a) => <Sfx key={`r${a}`} name="pop" at={a} volume={0.55} />)}
      <Fx n="scratch" at={t.c_flop} v={0.7} />
      <Sfx name="lose" at={t.c_flop + 4} volume={0.5} />
      <Fx n="freeze" at={t.c_freeze} v={0.7} />
      <Fx n="boom" at={t.reveal} v={0.8} />
      <Sfx name="fanfare" at={t.c_win} volume={0.7} />
      <Sfx name="jackpot" at={t.c_win + 2} volume={0.6} />
      <Sfx name="reveal" at={t.c_pay} volume={0.6} />
      <Sfx name="coin" at={v.s14 + Math.round(D.s14 * 0.6)} volume={0.7} />
      <Fx n="gulp" at={v.s15 + D.s15 - 6} v={0.6} />
      <Sfx name="pop" at={t.end} volume={0.6} />
    </AbsoluteFill>
  );
};
