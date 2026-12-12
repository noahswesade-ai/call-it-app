// Test 18 "text your ex" (Sat 12 Dec 2026): party reel (Party mode 18+, sips, plain cups), owner OK 11 Dec.
// Persona: Pregame Crew. Bank prompt (spicy, word for word): Text your last ex "hey" — whoever gets a reply first wins.
// Refusing = loss. Maya (dumped 2 weeks ago, ex texts every weekend, the favourite) vs Leo (2 years of silence, the
// underdog, only Ava backs him). Maya's typing dots stop; Leo's phone: "hey stranger 👀". Ava ×3, Maya's backers 3 sips.
// The variable is the HOOK only (plan: reel-research/tests/TEST18_textyourex.md):
//   A · Challenge-first: the app's Spicy card IS the hook.   C · Spicy shock statement: "We made two friends text their ex."
//   B (owner OK 12 Dec, v3) · a different FORMAT: the "In this game…" walkthrough (WalkB below), modelled on the hit
//   Insight / NextRound scripts. Spicy is a moment, never the theme: the voice never says "spicy"
// Scenes = ChatGPT art (free). The Underdog phone = real app screenshots; the chat screens are a generic messenger drawn
// in code (not our app). Timeline + voice: reel-research/tools/t18_build_vo.py.
import { AbsoluteFill, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig, getInputProps } from 'remotion';
import { Audio } from '@remotion/media';
import { Sfx } from '../components/Sfx';
import { colors, fonts } from '../brand/theme';
import { SPRING } from '../brand/motionTokens';
import { AppReveal } from './AppReveal';
import { ANIMAL, AppPhone, EndCard, Fx, INK, lin, stroke } from './kit';
import TL from './t18_timeline.json';

type Cut = 'A' | 'B' | 'C';
type T = (typeof TL)['A'];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TB = any; // cut B's walkthrough timeline has its own keys (t18_build_vo.py timeline_b)
export const EX_IDS: Record<string, Cut> = { 'T18A-Card': 'A', 'T18B-InThisGame': 'B', 'T18C-Shock': 'C' };
export const exTotal = (id: string) => (TL[EX_IDS[id] ?? 'A'] as T).total;

const cast = (f: string) => staticFile(`cast/${f}.png`);
const inR = (f: number, a: number, b: number) => f >= a && f < b;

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

const Say: React.FC<{ t: T | TB; id: string; text: string; px?: number; top?: number; hold?: number }> = ({ t, id, text, px = 72, top = 300, hold = 8 }) => {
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

const ducked = (t: T | TB) => (f: number) => ((t.spans as number[][]).some(([a, b]) => f >= a - 4 && f <= b + 6) ? 0.06 : 0.15);

const SPICY = '#E0245E'; // the app's Spicy category colour (src/content/categories.ts)
const PROMPT = 'Text your last ex "hey" — whoever gets a reply first wins. Refusing = loss.';

/** The app's challenge card for the Spicy category (same build as kit ChallengeCard; the app shows 🌶️ for Spicy). */
const PARTY = '#FF4D4D'; // the app's Party category colour (src/content/categories.ts)
const ICE = 'Hold an ice cube in your open palm. First to drop it loses.'; // bank, party category, word for word

/** The app's challenge card for the Party category (drawn like SpicyCard; 🎉 instead of the app's 🍻, PARTY_POSITIONING §3). */
const PartyCard: React.FC<{ r: [number, number]; top?: number }> = ({ r, top = 262 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < r[0] || f >= r[1]) return null;
  const s = spring({ frame: f - r[0], fps, config: SPRING.pop });
  const out = lin(f, r[1] - 5, r[1], 1, 0);
  return (
    <div style={{ position: 'absolute', left: 70, top, width: 850, transform: `scale(${s})`, opacity: out, background: '#fff', borderRadius: 34, border: `8px solid ${PARTY}`, padding: '22px 30px', boxShadow: `0 12px 0 ${INK}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontSize: 70 }}>🎉</span>
        <span style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 36, color: PARTY, letterSpacing: '0.12em' }}>PARTY · PARTY MODE 18+</span>
      </div>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 62, color: colors.ink, lineHeight: 1.08, marginTop: 8 }}>{ICE}</div>
    </div>
  );
};

const SpicyCard: React.FC<{ r: [number, number]; top?: number; big?: boolean }> = ({ r, top = 262, big }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < r[0] || f >= r[1]) return null;
  const s = spring({ frame: f - r[0], fps, config: SPRING.pop });
  const out = lin(f, r[1] - 5, r[1], 1, 0);
  return (
    <div style={{ position: 'absolute', left: 70, top, width: 850, transform: `scale(${s})`, opacity: out, background: '#fff', borderRadius: 34, border: `8px solid ${SPICY}`, padding: '22px 30px', boxShadow: `0 12px 0 ${INK}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontSize: big ? 84 : 70 }}>🌶️</span>
        <span style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 36, color: SPICY, letterSpacing: '0.12em' }}>SPICY · PARTY MODE 18+</span>
      </div>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: big ? 68 : 58, color: colors.ink, lineHeight: 1.08, marginTop: 8 }}>{PROMPT}</div>
    </div>
  );
};

/** A generic messenger screen (drawn, not our app): contact name, a sent "hey", optional typing dots / reply. */
const Chat: React.FC<{ x: number; y: number; w: number; who: string; contact: string; sentAt: number; typing?: [number, number]; replyAt?: number; reply?: string; glow?: boolean }> = ({ x, y, w, who, contact, sentAt, typing, replyAt, reply, glow }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = w / 420;
  const h = 640 * k;
  const pop = (at: number) => spring({ frame: f - at, fps, config: SPRING.pop });
  const showTyping = typing && f >= typing[0] && f < typing[1];
  const buzz = replyAt !== undefined && f >= replyAt && f < replyAt + 14 ? Math.sin(f * 2.4) * 10 : 0;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, transform: `translateX(${buzz}px)` }}>
      <div style={{ textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 46 * k, color: '#fff', marginBottom: 10 * k, ...stroke(5) }}>{who}</div>
      <div style={{ height: h, background: '#0f0f14', borderRadius: 54 * k, border: `${10 * k}px solid #222`, boxShadow: glow ? `0 0 ${60 * k}px rgba(255,194,61,.85)` : '0 14px 0 rgba(0,0,0,.4)', overflow: 'hidden', position: 'relative' }}>
        <div style={{ background: '#1c1c24', padding: `${22 * k}px 0 ${16 * k}px`, textAlign: 'center' }}>
          <div style={{ width: 64 * k, height: 64 * k, borderRadius: 99, background: '#555', margin: '0 auto', fontSize: 38 * k, lineHeight: `${64 * k}px` }}>👤</div>
          <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 30 * k, color: '#ddd', marginTop: 6 * k }}>{contact}</div>
        </div>
        {f >= sentAt && (
          <div style={{ position: 'absolute', right: 24 * k, top: 200 * k, transform: `scale(${pop(sentAt)})`, transformOrigin: 'right center', textAlign: 'right' }}>
            <div style={{ display: 'inline-block', background: '#2f7cff', borderRadius: 34 * k, padding: `${14 * k}px ${30 * k}px`, fontFamily: fonts.body, fontWeight: 700, fontSize: 44 * k, color: '#fff' }}>hey</div>
            <div style={{ fontFamily: fonts.body, fontSize: 22 * k, color: '#888', marginTop: 6 * k }}>Delivered</div>
          </div>
        )}
        {showTyping && (
          <div style={{ position: 'absolute', left: 24 * k, top: 330 * k, background: '#2a2a33', borderRadius: 34 * k, padding: `${20 * k}px ${28 * k}px`, display: 'flex', gap: 12 * k }}>
            {[0, 1, 2].map((i) => <div key={i} style={{ width: 18 * k, height: 18 * k, borderRadius: 99, background: '#bbb', opacity: 0.35 + 0.65 * Math.max(0, Math.sin((f - i * 4) / 4)) }} />)}
          </div>
        )}
        {replyAt !== undefined && f >= replyAt && (
          <div style={{ position: 'absolute', left: 24 * k, top: 330 * k, transform: `scale(${pop(replyAt)})`, transformOrigin: 'left center', background: '#2a2a33', borderRadius: 34 * k, padding: `${14 * k}px ${30 * k}px`, fontFamily: fonts.body, fontWeight: 700, fontSize: 44 * k, color: '#fff' }}>{reply}</div>
        )}
      </div>
    </div>
  );
};

export const ExScenes: React.FC<{ variant: string }> = ({ variant }) => {
  const cut: Cut = EX_IDS[variant] ?? 'A';
  if (cut === 'B') return <WalkB />;
  const t = TL[cut] as T;
  const f = useCurrentFrame();
  const v = t.vo as Record<string, number>;
  const hookBeats = beatsFrom(0, 9, 2, 30, 0.82);
  const waitBeats = beatsFrom(t.c_wait, 14, 6, 26, 0.9).filter((b) => b < t.c_win);
  // Duel plate (1024×1536 source): Maya's and Leo's phones ≈ frame (380,1056) and (695,1083); Ava's face ≈ (970,905).
  const MAYA_ZOOM: React.CSSProperties = { transformOrigin: '188px 1015px', transform: 'translate(352px, -320px) scale(2.2)' }; // Maya's face in t18_twist
  const phones = { transformOrigin: '540px 1070px', transform: 'scale(1.9)' };
  const onAva = { transformOrigin: '970px 905px', transform: 'translate(-430px, 0px) scale(2)' };
  const chats = (glowLeo = false) => (
    <>
      <Chat x={80} y={560} w={400} who="MAYA" contact="ex 💔" sentAt={t.sent} typing={t.typing as [number, number]} />
      <Chat x={520} y={560} w={400} who="LEO" contact="ex (2 yrs) 🦗" sentAt={t.sent} replyAt={t.buzz} reply="hey stranger 👀" glow={glowLeo} />
    </>
  );
  return (
    <AbsoluteFill style={{ background: '#120328', overflow: 'hidden' }}>
      {/* ── HOOK (the only thing that differs between cuts) ── */}
      <Shot a={0} b={t.c_intro} push={0.07} origin="50% 55%">
        {cut === 'A' && (<><Plate file="t18_duel" blur={14} dim={0.45} /><SpicyCard r={[2, t.c_intro]} top={640} big /></>)}
        {cut === 'C' && <Plate file="t18_duel" style={phones} />}
      </Shot>

      {/* ── STORY (identical in every cut) ── */}
      <Shot a={t.c_intro} b={t.c_duel} push={0.04}>
        <Plate file="t18_duel" blur={16} dim={0.4} />
        <SpicyCard r={[t.c_intro + 2, t.c_duel]} top={700} />
        <Pill text="🐶 UNDERDOG · bet on your friends" at={v.s2 + 30} x={540} y={1380} bg={colors.gold} px={50} rot={-3} />
      </Shot>
      <Shot a={t.c_duel} b={t.c_bets} push={0.06} origin="50% 55%">
        <Plate file="t18_duel" />
        <Pill text="MAYA · dumped 2 weeks ago 💔" at={v.s3b + 4} x={540} y={1430} bg="#FFC23D" px={46} rot={-4} />
        <Pill text="LEO · 2 years of silence 🦗" at={v.s3c + 4} x={540} y={1560} bg="#7FE3FF" px={46} rot={3} />
      </Shot>
      <Shot a={t.c_bets} b={t.c_ava} push={0.05} origin="50% 45%">
        <Plate file="t18_duel" />
        {([['Jordan', 270, 640], ['Sam', 480, 540], ['Priya', 710, 640]] as const).map(([n, x, y], i) => <Pill key={n} text={`${n} → MAYA`} at={t.bets[i]} x={x} y={y} bg="#FFC23D" px={42} rot={i % 2 ? 4 : -4} />)}
      </Shot>
      <Shot a={t.c_ava} b={t.c_reveal} push={0.06}>
        <Plate file="t18_duel" style={onAva} />
        <Pill text="Ava → LEO 🤞" at={t.ava_bet} x={540} y={1300} bg="#7FE3FF" px={72} rot={-4} />
      </Shot>
      <Shot a={t.c_reveal} b={t.c_send} push={0.03}>
        <Plate file="t18_duel" blur={16} dim={0.3} />
        <AppPhone screen="f1_bet-on-your-friends" push={lin(f, t.c_reveal, t.c_send, 1.04, 1.07)}>
          <AppReveal at={t.c_reveal} alertAt={t.alert} width={(494 - 4) * 1.6} party
            a={{ name: 'Leo', animal: ANIMAL.Leo }} b={{ name: 'Maya', animal: ANIMAL.Maya }}
            backA={[{ name: 'Ava', animal: ANIMAL.Ava }]}
            backB={[{ name: 'Sam', animal: ANIMAL.Sam }, { name: 'Priya', animal: ANIMAL.Priya }, { name: 'Jordan', animal: ANIMAL.Jordan }]} />
        </AppPhone>
      </Shot>
      <Shot a={t.c_send} b={t.c_wait} push={0.08}>
        <Plate file="t18_duel" style={phones} />
      </Shot>
      <Shot a={t.c_wait} b={t.c_party} push={0.05} shake={(x) => (inR(x, t.freeze[0], t.freeze[1]) ? 0 : x >= t.buzz && x < t.buzz + 12 ? 6 : 0)}>
        <Plate file="t18_duel" blur={18} dim={inR(f, t.freeze[0], t.freeze[1]) ? 0.7 : 0.5} />
        {chats(f >= t.buzz)}
      </Shot>
      <Shot a={t.c_party} b={t.c_pay} push={0.1} origin="50% 35%" shake={(x) => lin(x, t.c_party, t.c_party + 16, 18, 0)}>
        <Plate file="t18_twist" />
      </Shot>
      <Shot a={t.c_pay} b={t.c_sips} push={0.05}>
        <Plate file="t18_twist" blur={16} dim={0.3} />
        <AppPhone screen="f2_the-upset" y0={-50} push={lin(f, t.c_pay, t.c_sips, 1, 1.05)} />
      </Shot>
      <Shot a={t.c_sips} b={t.c_maya2} push={0.06}>
        <Plate file="t18_twist" blur={10} dim={0.35} />
        <Pill text="🎉 AVA: ×3 POINTS" at={t.c_sips + 2} x={540} y={1150} bg={colors.gold} px={64} rot={-3} />
        <Pill text="🥤 Sam, Priya, Jordan: 3 sips each" at={v.s12c + 20} x={540} y={1320} bg="#fff" px={50} rot={3} />
      </Shot>
      <Shot a={t.c_maya2} b={t.end} push={0.08} origin="50% 40%">
        <Plate file="t18_twist" style={MAYA_ZOOM} />
      </Shot>

      {/* ── CAPTIONS (every voice line, word for word) ── */}
      {cut === 'A' && <Say t={t} id="hookA" text={'text your ex *"hey".* first reply *wins.*'} px={72} top={262} hold={40} />}
      {cut === 'C' && <Say t={t} id="hookC" text="we made two friends *text their ex* 😳" px={72} top={1300} hold={50} />}
      <Say t={t} id="s2" text="this is a *real challenge* in *Underdog*, the party game where you *bet on your friends*" px={52} top={262} />
      <Say t={t} id="s3" text="each round, *two players* go head to head. tonight: *Maya vs Leo*" px={56} top={262} />
      <Say t={t} id="s3b" text="Maya got *dumped 2 weeks ago*. her ex still texts her *every weekend*" px={54} top={262} />
      <Say t={t} id="s3c" text="Leo hasn't spoken to his ex in *2 years*" px={62} top={262} />
      <Say t={t} id="s4" text="so the whole room bets on *Maya*" px={64} top={262} />
      <Say t={t} id="s5" text="except *Ava*. she backs the *underdog* 🐶" px={64} top={262} />
      <Say t={t} id="s6" text="back the one *nobody picks*, and you win *triple points*" px={58} top={262} />
      <Say t={t} id="s6b" text="and in *Party mode*, if Leo wins, everyone who bet on Maya drinks *3 sips*" px={52} top={262} />
      <Say t={t} id="s7" text="both of them *send it*" px={72} top={262} hold={4} />
      <Say t={t} id="s7b" text={'*"hey."*'} px={96} top={262} />
      <Say t={t} id="s8" text="nothing…" px={80} top={262} hold={16} />
      <Say t={t} id="s8b" text="then, *Maya's phone*. she's typing…" px={64} top={262} hold={20} />
      <Say t={t} id="s9" text="and she *stopped.*" px={76} top={262} hold={12} />
      <Say t={t} id="s10" text="and then…" px={80} top={262} hold={30} />
      <Say t={t} id="s11" text="*LEO'S PHONE!*" px={100} top={262} hold={4} />
      <Say t={t} id="s11b" text={'*"hey stranger"* 👀'} px={84} top={262} />
      <Say t={t} id="s12" text="2 years of silence, and he *proved them all wrong.*" px={60} top={262} />
      <Say t={t} id="s12b" text="Ava *called it.* *triple points!*" px={72} top={262} />
      <Say t={t} id="s12c" text="and everyone who bet on Maya? *3 sips each.* 🥤" px={58} top={262} />
      <Say t={t} id="s13" text="Maya? *still waiting.* ⏳" px={72} top={262} />

      <EndCard at={t.end} question="Who'd get a reply first? Tag them 👇" seed="t18-end" glow="#7a0f3a" />

      {/* ── SOUND ── */}
      <Audio src={staticFile('music/party_bed.wav')} volume={(x) => (x < t.c_intro ? 0 : inR(x, t.c_wait, t.c_party) ? 0 : ducked(t)(x))} name="score" />
      <Audio src={staticFile(`vo/t18_${cut}.wav`)} volume={1} name="voice-over" />
      {hookBeats.map((b, i) => <Fx key={`hb${b}`} n="thunk" at={b} v={0.4 + i * 0.05} />)}
      {cut === 'A' && <Sfx name="pop" at={2} volume={0.7} />}
      {[t.c_intro, t.c_duel, t.c_bets, t.c_ava, t.c_reveal, t.c_send, t.c_wait, t.c_pay, t.c_sips, t.c_maya2].map((a) => <Sfx key={`w${a}`} name="whoosh" at={a} volume={0.32} />)}
      <Sfx name="reveal" at={t.c_intro + 2} volume={0.5} />
      {t.bets.map((a: number) => <Sfx key={`c${a}`} name="coin" at={a} volume={0.6} />)}
      <Sfx name="land" at={t.ava_bet} volume={0.8} />
      <Sfx name="drumroll" at={t.c_reveal} volume={0.45} />
      <Sfx name="underdog" at={t.alert} volume={0.75} />
      <Sfx name="whoosh" at={t.sent} volume={0.6} />
      <Sfx name="pop" at={t.sent + 2} volume={0.6} />
      {waitBeats.map((b, i) => <Fx key={`wb${b}`} n="thunk" at={b} v={0.4 + i * 0.03} />)}
      <Sfx name="tick" at={t.typing[0]} volume={0.5} />
      <Sfx name="lose" at={t.typing[1]} volume={0.4} />
      <Fx n="freeze" at={t.freeze[0]} v={0.7} />
      <Sfx name="riser" at={t.freeze[1] - 30} volume={0.6} />
      <Sfx name="ding" at={t.buzz} volume={0.8} />
      <Sfx name="fanfare" at={t.c_party} volume={0.7} />
      <Sfx name="jackpot" at={t.c_party + 2} volume={0.7} />
      <Sfx name="reveal" at={t.c_pay} volume={0.6} />
      <Sfx name="coin" at={v.s12b + 20} volume={0.7} />
      <Fx n="rimshot" at={v.s13 + 24} v={0.5} />
      <Sfx name="pop" at={t.end} volume={0.6} />
    </AbsoluteFill>
  );
};


/** Cut B: "In this game…" walkthrough. Order and time split follow the hits: the rule in one sentence (0–2 s), how a
 *  round works with examples, the bet + a play-along pause, the stakes ("here's where it gets dangerous"), the round,
 *  the payoff, then the game's name at the very end. */
const WalkB: React.FC = () => {
  const t = TL.B as TB;
  const f = useCurrentFrame();
  const v = t.vo as Record<string, number>;
  const waitBeats = beatsFrom(t.c_wait, 14, 6, 26, 0.9).filter((b) => b < t.c_win);
  const phones = { transformOrigin: '540px 1070px', transform: 'scale(1.9)' };
  const onAva = { transformOrigin: '970px 905px', transform: 'translate(-430px, 0px) scale(2)' };
  const BETTORS = [['Jordan', 270, 640], ['Sam', 480, 540], ['Priya', 710, 640]] as const;
  return (
    <AbsoluteFill style={{ background: '#120328', overflow: 'hidden' }}>
      {/* 1 · the rule in one sentence */}
      <Shot a={0} b={t.c_round} push={0.07} origin="50% 50%">
        <Plate file="t18_duel" />
        {BETTORS.map(([n, x, y], i) => <Pill key={n} text={`${n} → MAYA`} at={t.bets0[i]} x={x} y={y} bg="#FFC23D" px={42} rot={i % 2 ? 4 : -4} />)}
      </Shot>
      {/* 2 · how a round works (real app screens) */}
      <Shot a={t.c_round} b={t.c_quiz} push={0.03}>
        <Plate file="t18_duel" blur={16} dim={0.3} />
        <AppPhone screen="f3_the-wheel" push={lin(f, t.c_round, t.c_quiz, 1.0, 1.04)} />
      </Shot>
      <Shot a={t.c_quiz} b={t.c_phys} push={0.03}>
        <Plate file="t18_duel" blur={16} dim={0.3} />
        <AppPhone screen="f6b_trivia" push={lin(f, t.c_quiz, t.c_phys, 1.0, 1.03)} />
      </Shot>
      <Shot a={t.c_phys} b={t.c_dare} push={0.03}>
        <Plate file="t18_duel" blur={16} dim={0.3} />
        <AppPhone screen="f6a_stunt" push={lin(f, t.c_phys, t.c_dare, 1.0, 1.03)} />
      </Shot>
      <Shot a={t.c_dare} b={t.c_tonight} push={0.04}>
        <Plate file="t18_duel" blur={16} dim={0.4} />
        <PartyCard r={[t.c_dare + 1, t.c_tonight]} top={700} />
      </Shot>
      {/* 3 · tonight's challenge */}
      <Shot a={t.c_tonight} b={t.c_duel} push={0.05}>
        <Plate file="t18_duel" blur={16} dim={0.4} />
        <SpicyCard r={[t.card, t.c_duel]} top={700} />
      </Shot>
      {/* 4 · the bet + play-along pause */}
      <Shot a={t.c_duel} b={t.c_bets} push={0.06} origin="50% 55%">
        <Plate file="t18_duel" />
        <Pill text="MAYA · her ex texts every weekend 💬" at={v.b7 + 4} x={540} y={1430} bg="#FFC23D" px={42} rot={-4} />
        <Pill text="LEO · 2 years of silence 🦗" at={v.s3c + 4} x={540} y={1560} bg="#7FE3FF" px={46} rot={3} />
      </Shot>
      <Shot a={t.c_bets} b={t.c_ava} push={0.05} origin="50% 45%">
        <Plate file="t18_duel" />
        {BETTORS.map(([n, x, y], i) => <Pill key={n} text={`${n} → MAYA`} at={t.bets[i]} x={x} y={y} bg="#FFC23D" px={42} rot={i % 2 ? 4 : -4} />)}
      </Shot>
      <Shot a={t.c_ava} b={t.c_reveal} push={0.06}>
        <Plate file="t18_duel" style={onAva} />
        <Pill text="Ava → LEO 🤞" at={t.ava_bet} x={540} y={1300} bg="#7FE3FF" px={72} rot={-4} />
      </Shot>
      {/* 5 · the stakes */}
      <Shot a={t.c_reveal} b={t.c_send} push={0.03}>
        <Plate file="t18_duel" blur={16} dim={0.3} />
        <AppPhone screen="f1_bet-on-your-friends" push={lin(f, t.c_reveal, t.c_send, 1.04, 1.07)}>
          <AppReveal at={t.c_reveal} alertAt={t.alert} width={(494 - 4) * 1.6} party
            a={{ name: 'Leo', animal: ANIMAL.Leo }} b={{ name: 'Maya', animal: ANIMAL.Maya }}
            backA={[{ name: 'Ava', animal: ANIMAL.Ava }]}
            backB={[{ name: 'Sam', animal: ANIMAL.Sam }, { name: 'Priya', animal: ANIMAL.Priya }, { name: 'Jordan', animal: ANIMAL.Jordan }]} />
        </AppPhone>
      </Shot>
      {/* 6 · the round (same as the story cuts) */}
      <Shot a={t.c_send} b={t.c_wait} push={0.08}>
        <Plate file="t18_duel" style={phones} />
      </Shot>
      <Shot a={t.c_wait} b={t.c_party} push={0.05} shake={(x) => (inR(x, t.freeze[0], t.freeze[1]) ? 0 : x >= t.buzz && x < t.buzz + 12 ? 6 : 0)}>
        <Plate file="t18_duel" blur={18} dim={inR(f, t.freeze[0], t.freeze[1]) ? 0.7 : 0.5} />
        <Chat x={80} y={560} w={400} who="MAYA" contact="ex 💔" sentAt={t.sent} typing={t.typing as [number, number]} />
        <Chat x={520} y={560} w={400} who="LEO" contact="ex (2 yrs) 🦗" sentAt={t.sent} replyAt={t.buzz} reply="hey stranger 👀" glow={f >= t.buzz} />
      </Shot>
      {/* 7 · payoff */}
      <Shot a={t.c_party} b={t.c_pay} push={0.1} origin="50% 35%" shake={(x) => lin(x, t.c_party, t.c_party + 16, 18, 0)}>
        <Plate file="t18_twist" />
      </Shot>
      <Shot a={t.c_pay} b={t.c_sips} push={0.05}>
        <Plate file="t18_twist" blur={16} dim={0.3} />
        <AppPhone screen="f2_the-upset" y0={-50} push={lin(f, t.c_pay, t.c_sips, 1, 1.05)} />
      </Shot>
      <Shot a={t.c_sips} b={t.c_close} push={0.06}>
        <Plate file="t18_twist" blur={10} dim={0.35} />
        <Pill text="🎉 AVA: ×3 POINTS" at={t.c_sips + 2} x={540} y={1150} bg={colors.gold} px={64} rot={-3} />
        <Pill text="🥤 Sam, Priya, Jordan: 3 sips each" at={v.b16 + 16} x={540} y={1320} bg="#fff" px={50} rot={3} />
      </Shot>
      {/* 8 · every round + the name at the very end */}
      <Shot a={t.c_close} b={t.end} push={0.03}>
        <Plate file="t18_twist" blur={16} dim={0.35} />
        <AppPhone screen="f3_the-wheel" push={lin(f, t.c_close, t.end, 1.0, 1.05)} />
      </Shot>

      {/* captions: every line word for word (b18 is said over the end card, which shows the name + stores) */}
      <Say t={t} id="b1" text="in this game, you *bet on your friends* 👀" px={70} top={262} hold={6} />
      <Say t={t} id="b2" text="every round, *two of them* face off in a *challenge*" px={60} top={262} />
      <Say t={t} id="b3" text="it could be a *quiz question*, a *physical duel*, a *party dare*…" px={56} top={262} hold={4} />
      <Say t={t} id="b4" text="like: hold an *ice cube* in your open palm. *first to drop it loses*" px={56} top={262} />
      <Say t={t} id="b5" text="tonight, *Maya and Leo* got this one:" px={64} top={262} hold={4} />
      <Say t={t} id="hookA" text={'text your ex *"hey".* first reply *wins.*'} px={68} top={262} hold={12} />
      <Say t={t} id="b7" text="Maya's ex still texts her *every weekend*" px={62} top={262} />
      <Say t={t} id="s3c" text="Leo hasn't spoken to his ex in *2 years*" px={62} top={262} />
      <Say t={t} id="b9" text="think about it… *who would you bet on?* 🤔" px={64} top={262} hold={30} />
      <Say t={t} id="s4" text="so the whole room bets on *Maya*" px={64} top={262} />
      <Say t={t} id="s5" text="except *Ava*. she backs the *underdog* 🐶" px={64} top={262} />
      <Say t={t} id="b11" text="and here's where it gets *dangerous* 😈" px={64} top={262} />
      <Say t={t} id="b12" text="if *a third of the room or less* backs you, you're the *underdog*, and your backers win *triple points*" px={50} top={262} />
      <Say t={t} id="b13" text="and in *Party mode*, everyone who bet wrong… *sips* 🥤" px={56} top={262} />
      <Say t={t} id="s7" text="both of them *send it*" px={72} top={262} hold={4} />
      <Say t={t} id="s7b" text={'*"hey."*'} px={96} top={262} />
      <Say t={t} id="s8" text="nothing…" px={80} top={262} hold={16} />
      <Say t={t} id="s8b" text="then, *Maya's phone*. she's typing…" px={64} top={262} hold={20} />
      <Say t={t} id="s9" text="and she *stopped.*" px={76} top={262} hold={12} />
      <Say t={t} id="s10" text="and then…" px={80} top={262} hold={30} />
      <Say t={t} id="s11" text="*LEO'S PHONE!*" px={100} top={262} hold={4} />
      <Say t={t} id="s11b" text={'*"hey stranger"* 👀'} px={84} top={262} />
      <Say t={t} id="s12" text="2 years of silence, and he *proved them all wrong.*" px={60} top={262} />
      <Say t={t} id="b15" text="Ava gets *triple points* 🎉" px={72} top={262} />
      <Say t={t} id="b16" text="everyone else? *3 sips each* 🥤" px={68} top={262} />
      <Say t={t} id="b17" text="every round, a *new challenge*, and a new chance to *prove your friends wrong*" px={54} top={262} />

      <EndCard at={t.end} question="Who'd get a reply first? Tag them 👇" seed="t18b-end" glow="#7a0f3a" />

      <Audio src={staticFile('music/party_bed.wav')} volume={(x) => (inR(x, t.c_wait, t.c_party) ? 0 : ducked(t)(x))} name="score" />
      <Audio src={staticFile('vo/t18_B.wav')} volume={1} name="voice-over" />
      {(t.bets0 as number[]).map((a) => <Sfx key={`c0${a}`} name="coin" at={a} volume={0.6} />)}
      {[t.c_round, t.c_quiz, t.c_phys, t.c_dare, t.c_tonight, t.c_duel, t.c_bets, t.c_ava, t.c_reveal, t.c_send, t.c_wait, t.c_pay, t.c_sips, t.c_close].map((a: number) => <Sfx key={`w${a}`} name="whoosh" at={a} volume={0.3} />)}
      <Sfx name="pop" at={t.c_dare + 1} volume={0.6} />
      <Sfx name="reveal" at={t.card} volume={0.6} />
      <Sfx name="tick" at={t.c_think} volume={0.4} />
      {(t.bets as number[]).map((a) => <Sfx key={`c${a}`} name="coin" at={a} volume={0.6} />)}
      <Sfx name="land" at={t.ava_bet} volume={0.8} />
      <Sfx name="drumroll" at={t.c_reveal} volume={0.45} />
      <Sfx name="underdog" at={t.alert} volume={0.75} />
      <Sfx name="whoosh" at={t.sent} volume={0.6} />
      <Sfx name="pop" at={t.sent + 2} volume={0.6} />
      {waitBeats.map((b, i) => <Fx key={`wb${b}`} n="thunk" at={b} v={0.4 + i * 0.03} />)}
      <Sfx name="tick" at={t.typing[0]} volume={0.5} />
      <Sfx name="lose" at={t.typing[1]} volume={0.4} />
      <Fx n="freeze" at={t.freeze[0]} v={0.7} />
      <Sfx name="riser" at={t.freeze[1] - 30} volume={0.6} />
      <Sfx name="ding" at={t.buzz} volume={0.8} />
      <Sfx name="fanfare" at={t.c_party} volume={0.7} />
      <Sfx name="jackpot" at={t.c_party + 2} volume={0.7} />
      <Sfx name="reveal" at={t.c_pay} volume={0.6} />
      <Sfx name="coin" at={v.b15 + 14} volume={0.7} />
      <Sfx name="pop" at={t.end} volume={0.6} />
    </AbsoluteFill>
  );
};
