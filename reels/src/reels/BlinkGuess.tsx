// Test 12: "Closest number wins" — a trivia showdown (bank prompt basic-14st9od, SPOKEN_CLOSEST:
// "How many times does the average person blink in a day?" answer "About 15,000–20,000"), with the ChatGPT cast.
// Its own look: a bright pop-art quiz set (warm halftone, chunky colour cards), and a NUMBER LINE that makes
// "closest wins" visible at a glance.
// Story: Maya (the favourite: "knows every fact") vs Leo (the underdog: "guesses everything"). Sam, Priya and Jordan
// bet on Maya; only Ava backs Leo (25% -> UNDERDOG x3). 3-2-1: Maya says 1,200. Leo says 20,000?
// The answer is about 17,000, so Leo is closest. Leo and Ava x3. Classic mode, points only: paid-safe.
// 6 Dec: the backing beat is now an animated build-up and reveal in second person (owner feedback, DESIRE_PLAYBOOK §4),
// and every ×3 says points. The ONE thing the variants change: WHOSE STORY it is (perspective) — the hook and four caption lines. Pictures,
// timing, sound and the facts are identical. Plan: reel-research/tests/TEST12_perspective.md
import { AbsoluteFill, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import type { Cue } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { Rays, UnderdogBurst } from '../components/UnderdogBurst';
import { colors, fonts } from '../brand/theme';
import { DUR, EASE, SPRING } from '../brand/motionTokens';
import { BetChip, CallIt, ChallengeCard, Cheer, HoverChip, CloseUp, EndCard, Fx, INK, Line, NativeHook, StaccatoHook, WheelMoment, lin, stroke } from './kit';

export type Persp = { k: 'A' | 'B' | 'C'; vo: string; label: string; hook: { native?: string; staccato?: string[]; px?: number }; pile: string; except: string; guess: string; payoff: string; question: string; you?: 'Ava' | 'Leo' };
/** 3 perspectives x 2 hook styles. Same words in both styles of a perspective. */
const P = {
  A: { label: 'Narrator', bar: 'she never loses trivia.', title: ['SHE NEVER', 'LOSES TRIVIA.'], px: 108, pile: 'Everyone backs *Maya*… 👀', except: '…except *Ava*. 😳', guess: 'who\'s closer? 👀', payoff: 'Ava called it! *Leo and Ava ×3 points* 🎉', question: 'Who\'s the know-it-all in your group?' },
  B: { label: 'Backer POV', bar: 'POV: you\'re the only one who bet on Leo', title: ['POV: YOU\'RE THE', 'ONLY ONE WHO', 'BET ON LEO.'], px: 92, pile: 'Everyone backs *Maya*… 👀', except: '…except *me*. 😬', guess: 'please be close, Leo 🙏', payoff: 'told you. *Leo and me ×3 points* 😌', question: 'Who would YOU have bet on? 👇', you: 'Ava' as const },
  C: { label: 'Underdog POV', bar: 'POV: nobody bet on you.', title: ['POV: NOBODY', 'BET ON YOU.'], px: 108, pile: 'Everyone backs *Maya*… 😶', except: '…except *Ava*. 🥹', guess: 'i just guessed 😅', payoff: 'me and my one believer: *×3 points* 🎉', question: 'Who in your group would nobody bet on? 👇', you: 'Leo' as const },
};
// vo: day-1 cuts (posted 8 Dec) keep v1; day-2 cuts use v2 (owner 8 Dec: pauses + emphasis, e.g. '…or less? … Underdog! … Triple points.')
const mk = (k: keyof typeof P, style: 'Title' | 'Bar', vo = `t12_${k}`): Persp => {
  const p = P[k];
  return { k, vo, label: `${p.label}, ${style === 'Title' ? 'big title' : 'native bar'}`, hook: style === 'Title' ? { staccato: p.title, px: p.px } : { native: p.bar }, pile: p.pile, except: p.except, guess: p.guess, payoff: p.payoff, question: p.question, you: 'you' in p ? p.you : undefined };
};
export const BLINK_VARIANTS: Record<string, Persp> = {
  'T12A1-Narrator-Title': mk('A', 'Title'), 'T12A2-Narrator-Bar': mk('A', 'Bar', 't12_A_v2'),
  'T12B1-Backer-Title': mk('B', 'Title', 't12_B_v2'), 'T12B2-Backer-Bar': mk('B', 'Bar'),
  'T12C1-Underdog-Title': mk('C', 'Title', 't12_C_v2'), 'T12C2-Underdog-Bar': mk('C', 'Bar'),
};

export const B = {
  hookEnd: 150, wheel: [150, 242] as const, card: [242, 375] as const,
  // the backing beat (DESIRE_PLAYBOOK §4 sequence A): ask YOU -> you decide -> pile-on -> the lone believer -> the stakes
  ask: [375, 441] as const, decide: [441, 516] as const, pile: [516, 576] as const, except: [576, 636] as const,
  betAt: { Sam: 522, Priya: 536, Jordan: 550, Ava: 616 } as Record<string, number>,
  rule: [636, 747] as const, closest: [747, 817] as const, count: [757, 777, 797, 817], mayaSays: 821, leoSays: 831,
  guessLine: [833, 901] as const, reveal: [901, 1011] as const, pin: 913, verdict: 953, burst: [1011, 1061] as const,
  payoff: [1061, 1166] as const, end: 1166, total: 1316,
};
// voice-over line spans (frames), from public/vo/t12_*.json — music ducks under these
export const VO_SPANS: Record<string, number[][]> = {"t12_A": [[6, 47], [70, 150], [154, 197], [250, 331], [379, 414], [445, 480], [520, 554], [580, 605], [640, 733], [749, 784], [835, 859], [905, 979], [1013, 1044], [1063, 1143], [1170, 1259]], "t12_B": [[6, 56], [70, 150], [154, 197], [250, 331], [379, 414], [445, 480], [520, 554], [580, 603], [640, 733], [749, 784], [835, 871], [905, 979], [1013, 1044], [1063, 1130], [1170, 1244]], "t12_C": [[6, 36], [70, 150], [154, 197], [250, 331], [379, 414], [445, 480], [520, 554], [580, 605], [640, 733], [749, 784], [835, 859], [905, 979], [1013, 1044], [1063, 1127], [1170, 1268]], "t12_A_v2": [[6, 51], [66, 107], [113, 158], [165, 207], [250, 331], [379, 420], [445, 480], [520, 555], [590, 616], [635, 679], [693, 717], [730, 757], [770, 805], [835, 859], [903, 978], [1013, 1048], [1063, 1088], [1100, 1151], [1170, 1214], [1236, 1278]], "t12_B_v2": [[6, 56], [66, 107], [113, 158], [165, 207], [250, 331], [379, 420], [445, 480], [520, 555], [590, 615], [635, 679], [693, 717], [730, 757], [770, 805], [835, 873], [903, 978], [1013, 1048], [1063, 1083], [1093, 1142], [1170, 1206], [1236, 1278]], "t12_C_v2": [[6, 40], [66, 107], [113, 158], [165, 207], [250, 331], [379, 420], [445, 480], [520, 555], [590, 619], [635, 679], [693, 717], [730, 757], [770, 805], [835, 860], [903, 978], [1013, 1048], [1063, 1106], [1114, 1141], [1170, 1223], [1236, 1278]]};
export const duckedMusic = (vo: string) => (f: number) => (VO_SPANS[vo].some(([a, b]) => f >= a - 4 && f <= b + 6) ? 0.075 : 0.17);

export const BLINK_DURATION = B.total;

const CARD = { top: 832, h: 440, w: 410, left: { maya: 60, leo: 490 } as Record<'maya' | 'leo', number> };
const BETS_TOP = 1286;
const NL = { x0: 110, x1: 870, top: 556, max: 25000 };
const nx = (v: number) => NL.x0 + ((NL.x1 - NL.x0) * v) / NL.max;

const Card: React.FC<{ who: 'maya' | 'leo'; you?: string }> = ({ who, you }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const maya = who === 'maya';
  const left = CARD.left[who];
  const dog = !maya && f >= B.rule[0] + 4;
  const verdict = f >= B.verdict;
  const vS = spring({ frame: f - B.verdict, fps, config: SPRING.snap });
  const stamp = lin(f, B.rule[0] + 4, B.rule[0] + 4 + DUR.slam, 0, 1, EASE.slam);
  const says = maya ? B.mayaSays : B.leoSays;
  const sayS = spring({ frame: f - says, fps, config: SPRING.pop });
  const cues: Cue[] = maya
    ? [{ at: 0, face: 'smug' }, { at: 56, face: 'laughing' }, { at: 104, face: 'smug' }, { at: B.hookEnd, face: 'master' }, { at: B.ask[0] + 10, face: 'smug' }, { at: B.decide[0], face: 'master' }, { at: B.betAt.Priya + 4, face: 'smug' }, { at: B.rule[0] + 30, face: 'master' }, { at: B.mayaSays + 14, face: 'smug' }, { at: B.pin + 6, face: 'shocked' }, { at: B.payoff[0], face: 'sad' }]
    : [{ at: 0, face: 'master' }, { at: 66, face: 'shocked' }, { at: 112, face: 'sad' }, { at: B.hookEnd, face: 'master' }, { at: B.ask[0] + 14, face: 'shocked' }, { at: B.ask[0] + 40, face: 'master' }, { at: B.betAt.Jordan + 4, face: 'sad' }, { at: B.betAt.Ava + 4, face: 'happy' }, { at: B.rule[0] + 40, face: 'master' }, { at: B.pin + 6, face: 'shocked' }, { at: B.verdict, face: 'laughing' }, { at: B.payoff[0] + 40, face: 'happy' }];
  const talk: [number, number][] = [[says + 2, says + 16]];
  const bg = maya ? 'radial-gradient(circle at 50% 35%, #ffe08a 0%, #FFC23D 70%)' : 'radial-gradient(circle at 50% 35%, #ff9db0 0%, #FF5C7A 70%)';
  const won = !maya && f >= B.payoff[0];
  return (
    <>
      <div style={{ position: 'absolute', left, top: CARD.top, width: CARD.w, height: CARD.h, borderRadius: 40, border: `8px solid ${dog ? colors.gold : INK}`, background: bg, overflow: 'hidden', boxShadow: dog ? `0 0 ${30 + 12 * Math.sin(f / 4)}px rgba(255,194,61,.9), 0 14px 0 ${INK}` : `0 14px 0 ${INK}`, filter: maya && f >= B.payoff[0] ? 'saturate(0.6)' : undefined }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.09) 22%, transparent 24%)', backgroundSize: '22px 22px' }} />
        <CloseUp name={who} w={CARD.w} h={CARD.h} s={0.64} cx={CARD.w / 2} cy={222} cues={cues} talk={talk} seed={maya ? 21 : 22} />
        <div style={{ position: 'absolute', top: 18, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ background: INK, color: '#fff', fontFamily: fonts.body, fontWeight: 800, fontSize: 40, padding: '4px 18px', borderRadius: 14, whiteSpace: 'nowrap' }}>{maya ? 'knows every fact' : 'guesses everything'}</span>
        </div>
        <div style={{ position: 'absolute', bottom: 18, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ background: '#fff', border: `5px solid ${INK}`, borderRadius: 999, padding: '2px 26px', fontFamily: fonts.display, fontWeight: 800, fontSize: 54, color: INK, whiteSpace: 'nowrap' }}>{maya ? 'Maya' : 'Leo'}{you === 'Leo' && !maya ? ' (you)' : ''}</span>
        </div>
      </div>
      {/* UNDERDOG stamp on the card's top edge until the guesses (never over a face) */}
      <div style={{ position: 'absolute', left, top: CARD.top - 62, width: CARD.w, display: 'flex', justifyContent: 'center' }}>
        {dog && f < says && <div style={{ transform: `scale(${2 - stamp}) rotate(-6deg)`, opacity: stamp, background: colors.gold, border: `5px solid ${INK}`, borderRadius: 14, padding: '2px 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 48, color: INK, whiteSpace: 'nowrap' }}>UNDERDOG</div>}
      </div>
      {/* the guess sits above the card; at the verdict it turns red ✗ / gold ✓ (then WINS ×3) */}
      {f >= says && (
        <div style={{ position: 'absolute', left, top: CARD.top - 100, width: CARD.w, display: 'flex', justifyContent: 'center', transform: `scale(${sayS * (verdict ? 0.9 + 0.1 * vS : 1)}) rotate(${verdict ? (maya ? 4 : -4) * vS : 0}deg)` }}>
          <span style={{ background: verdict ? (maya ? colors.red : colors.gold) : '#fff', border: `6px solid ${INK}`, borderRadius: 24, padding: '0 24px', fontFamily: fonts.display, fontWeight: 800, fontSize: 72, color: verdict && maya ? '#fff' : INK, boxShadow: '0 8px 0 rgba(0,0,0,.35)', whiteSpace: 'nowrap' }}>{!verdict ? (maya ? '1,200!' : '20,000?') : maya ? '1,200 ✗' : won ? 'WINS ×3 PTS' : '20,000 ✓'}</span>
        </div>
      )}
    </>
  );
};

/** The answer on a number line: 0 → 25,000, the true range glows, both guesses marked. */
const NumberLine: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < B.reveal[0]) return null;
  const s = spring({ frame: f - B.reveal[0], fps, config: SPRING.pop });
  const pin = spring({ frame: f - B.pin, fps, config: SPRING.land });
  const arrows = lin(f, B.verdict - 20, B.verdict, 0, 1, EASE.slam);
  const y = NL.top + 70;
  const mark = (v: number, who: string, color: string, below: boolean) => (
    <div style={{ position: 'absolute', left: nx(v) - 80, top: below ? y + 18 : y - 74, width: 160, textAlign: 'center' }}>
      <span style={{ background: color, border: `4px solid ${INK}`, borderRadius: 12, padding: '0 10px', fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: INK, whiteSpace: 'nowrap' }}>{who}</span>
    </div>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: s }}>
      <div style={{ position: 'absolute', left: NL.x0 - 30, top: NL.top - 20, width: NL.x1 - NL.x0 + 60, height: 172, borderRadius: 30, background: 'rgba(255,255,255,.92)', border: `6px solid ${INK}`, boxShadow: `0 10px 0 ${INK}` }} />
      {/* the true range */}
      <div style={{ position: 'absolute', left: nx(15000), top: y - 16, width: nx(20000) - nx(15000), height: 32, borderRadius: 10, background: colors.green, opacity: pin }} />
      <div style={{ position: 'absolute', left: NL.x0, top: y - 4, width: NL.x1 - NL.x0, height: 8, background: INK, borderRadius: 4 }} />
      {[0, 5000, 10000, 15000, 20000, 25000].map((v) => <div key={v} style={{ position: 'absolute', left: nx(v) - 3, top: y - 14, width: 6, height: 28, background: INK }} />)}
      {/* distance bars from each guess to the answer */}
      <div style={{ position: 'absolute', left: nx(1200), top: y + 4, width: (nx(17000) - nx(1200)) * arrows, height: 10, background: colors.red, borderRadius: 5 }} />
      <div style={{ position: 'absolute', left: nx(17000), top: y + 4, width: (nx(20000) - nx(17000)) * arrows, height: 10, background: '#c58a00', borderRadius: 5 }} />
      {mark(1200, 'Maya', '#FFC23D', true)}
      {mark(20000, 'Leo', '#FF5C7A', true)}
      {/* answer pin */}
      <div style={{ position: 'absolute', left: nx(17000) - 130, top: y - 84 - (1 - pin) * 60, width: 260, textAlign: 'center', opacity: pin }}>
        <span style={{ background: colors.green, border: `5px solid ${INK}`, borderRadius: 14, padding: '0 14px', fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK, whiteSpace: 'nowrap' }}>≈17,000 ✓</span>
      </div>
    </div>
  );
};

/** Who backed whom, with the share of the vote; cheers while they answer. */
const Bets: React.FC<{ you?: string }> = ({ you }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < B.pile[0]) return null;
  const sides: { on: 'maya' | 'leo'; backers: string[] }[] = [{ on: 'maya', backers: ['Sam', 'Priya', 'Jordan'] }, { on: 'leo', backers: ['Ava'] }];
  const all = Object.values(B.betAt).filter((a) => f >= a).length;
  const cheering = f >= B.count[0] && f < B.reveal[0];
  const head = spring({ frame: f - B.pile[0], fps, config: SPRING.pop });
  return (
    <>
      {sides.map((s) => {
        const n = s.backers.filter((b) => f >= B.betAt[b]).length;
        const dog = s.on === 'leo' && f >= B.rule[0] + 4;
        return (
          <div key={s.on} style={{ position: 'absolute', left: CARD.left[s.on], top: BETS_TOP, width: CARD.w, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {!cheering ? (
              <div style={{ transform: `scale(${head})`, background: dog ? colors.gold : '#fff', border: `5px solid ${INK}`, borderRadius: 18, padding: '0 20px', fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK, whiteSpace: 'nowrap' }}>{all > 0 ? `${Math.round((n / all) * 100)}% ` : ''}on {s.on === 'maya' ? 'Maya' : 'Leo'}</div>
            ) : <div style={{ height: 62 }} />}
            <div style={{ display: 'flex', gap: 18, marginTop: 12 }}>
              {s.backers.map((b, i) => (
                <div key={b} style={{ position: 'relative' }}>
                  <BetChip who={b} at={B.betAt[b]} i={i} cheer={cheering} sad={s.on === 'maya' && f >= B.payoff[0]} x3At={s.on === 'leo' && f >= B.payoff[0] ? B.payoff[0] + 2 : undefined} maybeAt={s.on === 'leo' ? [B.rule[0] + 24, B.count[0]] : undefined} />
                  {you === b && f >= B.betAt[b] && <div style={{ position: 'absolute', top: 34, left: -62, background: '#fff', border: `4px solid ${INK}`, borderRadius: 12, padding: '0 10px', fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: INK, transform: 'rotate(-8deg)' }}>you</div>}
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <HoverChip who="Ava" from={B.except[0]} land={B.betAt.Ava} xA={495} xB={635} xTo={CARD.left.leo + CARD.w / 2} top={BETS_TOP + 76} />
      <Cheer lines={['C\'MON MAYA! 📣', 'EASY ONE!']} from={B.count[0]} to={B.reveal[0]} color="#c58a00" left={CARD.left.maya} top={BETS_TOP - 4} width={CARD.w} tilt={-3} />
      <Cheer lines={['GO LEO! 📣', 'TRUST YOUR GUT!']} from={B.count[0]} to={B.reveal[0]} color="#e0446a" left={CARD.left.leo} top={BETS_TOP - 4} width={CARD.w} tilt={3} />
    </>
  );
};

/** Keeps the question on screen (middle zone) while the bets land and while they guess. */
const QuestionChip: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const on = (f >= B.card[1] && f < B.count[0]) || (f >= B.guessLine[0] && f < B.reveal[0]);
  if (!on) return null;
  const start = f < B.count[0] ? B.card[1] : B.guessLine[0];
  const s = spring({ frame: f - start, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left: 90, top: 536, width: 810, transform: `scale(${s})`, background: 'rgba(255,255,255,.94)', border: `6px solid ${INK}`, borderRadius: 28, padding: '10px 24px', boxShadow: `0 10px 0 ${INK}` }}>
      <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 34, color: '#6b4fd8', letterSpacing: '0.1em' }}>🔢 CLOSEST NUMBER WINS</div>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 46, color: INK, lineHeight: 1.06 }}>How many times does the average person blink in a day?</div>
    </div>
  );
};

const Countdown: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = B.count;
  if (f < c[0] || f >= c[3] + 14) return null;
  const k = c.filter((s) => f >= s).length - 1;
  const s = spring({ frame: f - c[k], fps, config: SPRING.snap });
  const out = lin(f, c[3] + 4, c[3] + 14, 1, 0);
  return (
    <div style={{ position: 'absolute', top: 560, left: 70, width: 850, textAlign: 'center', opacity: out }}>
      <span style={{ display: 'inline-block', transform: `scale(${s})`, fontFamily: fonts.display, fontWeight: 800, fontSize: 170, lineHeight: 1, color: k === 3 ? colors.green : '#fff', ...stroke(10), textShadow: '0 10px 0 rgba(0,0,0,.35)' }}>{['3', '2', '1', 'SAY IT!'][k]}</span>
    </div>
  );
};

export const BlinkGuess: React.FC<{ variant: string }> = ({ variant }) => {
  const v = BLINK_VARIANTS[variant] ?? BLINK_VARIANTS['T12A1-Narrator-Title'];
  const f = useCurrentFrame();
  const pk = (a: number, k: number) => lin(f, a, a + 4, 1, k) * lin(f, a + 4, a + 12, 1, 1 / k);
  const punch = pk(B.verdict, 1.04) * pk(B.betAt.Ava, 1.06);
  return (
    <AbsoluteFill style={{ background: '#ff7a59', overflow: 'hidden' }}>
      {f < B.end && (
        <>
          {/* pop-art quiz set: warm sunburst + halftone */}
          <AbsoluteFill style={{ background: 'radial-gradient(80% 60% at 50% 55%, #ffb45c 0%, #ff7a59 55%, #e2456a 100%)' }} />
          <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * 0.3}deg at 50% 62%, rgba(255,255,255,.10) 0deg 10deg, rgba(255,255,255,0) 10deg 20deg)` }} />
          <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(120,20,60,.16) 20%, transparent 22%)', backgroundSize: '26px 26px' }} />
          <AbsoluteFill style={{ transform: `scale(${punch * lin(f, 0, B.hookEnd, 1.06, 1)})`, transformOrigin: '495px 1000px' }}>
            <Card who="maya" you={v.you} />
            <Card who="leo" you={v.you} />
            <div style={{ position: 'absolute', left: 495 - 70, top: CARD.top + 180, width: 140, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 84, color: '#fff', ...stroke(9), transform: `rotate(-6deg) scale(${1 + 0.05 * Math.sin(f / 5)})` }}>VS</div>
            <CallIt r={[B.ask[0] + 10, B.pile[0]]} top={BETS_TOP - 6} sides={[{ name: 'MAYA', color: '#FFC23D', left: CARD.left.maya, w: CARD.w }, { name: 'LEO', color: '#FF8FA3', left: CARD.left.leo, w: CARD.w }]} />
            <Bets you={v.you} />
            <QuestionChip />
            <NumberLine />
          </AbsoluteFill>
          <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(60,8,40,.55) 0%, rgba(60,8,40,.15) 24%, rgba(60,8,40,0) 28%)' }} />
        </>
      )}

      {/* Words: one block at a time in the top band */}
      {v.hook.staccato ? <StaccatoHook lines={v.hook.staccato} end={B.hookEnd} px={v.hook.px} /> : <NativeHook text={v.hook.native!} end={B.hookEnd} />}
      <WheelMoment r={[...B.wheel]} land="basic" />
      <ChallengeCard r={[...B.card]} cat="basic" prompt="How many times does the average person blink in a day?" />
      <Line text="Which friend wins this? 🤔" from={B.ask[0]} to={B.ask[1]} px={80} />
      <Line text="*You* decide who you back. 👇" from={B.decide[0]} to={B.decide[1]} px={80} />
      <Line text={v.pile} from={B.pile[0]} to={B.pile[1]} px={80} />
      <Line text={v.except} from={B.except[0]} to={B.except[1]} px={92} />
      <Line text="33% of the vote or less = *UNDERDOG ×3 points*" from={B.rule[0]} to={B.rule[1]} />
      <Line text="*closest number* wins 🔢" from={B.closest[0]} to={B.closest[1]} px={78} />
      <Countdown />
      <Line text={v.guess} from={B.guessLine[0]} to={B.guessLine[1]} px={76} />
      <Line text="the answer: about *15,000–20,000*" from={B.reveal[0]} to={B.reveal[1]} />
      {f >= B.burst[0] && f < B.payoff[0] && (
        <div style={{ position: 'absolute', left: 70, top: 230, width: 850, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', transform: 'scale(0.5)' }}><Rays size={1200} opacity={0.3} /><Sequence from={B.burst[0]} layout="none"><UnderdogBurst multiplier="×3 POINTS" /></Sequence></div>
        </div>
      )}
      <Line text={v.payoff} from={B.payoff[0]} to={B.end} />

      <EndCard at={B.end} question={v.question} seed="blink-end" glow="#9e1a5a" />

      {/* Sound */}
      <Audio src={staticFile('music/blink_bed.wav')} volume={duckedMusic(v.vo)} name="score" />
      <Audio src={staticFile(`vo/${v.vo}.wav`)} volume={1} name="voice-over" />
      <Sfx name="pop" at={0} volume={0.5} />
      {v.hook.staccato && <Sfx name="pop" at={20} volume={0.6} />}
      {v.hook.staccato?.length === 3 && <Sfx name="pop" at={31} volume={0.6} />}
      <Sfx name="whoosh" at={B.wheel[0]} volume={0.5} />
      <Fx n="wheelticks" at={B.wheel[0] + 4} v={0.55} />
      <Sfx name="ding" at={B.wheel[0] + 50} volume={0.7} />
      <Sfx name="reveal" at={B.card[0]} volume={0.6} />
      <Sfx name="whoosh" at={B.ask[0]} volume={0.45} />
      <Sfx name="pop" at={B.ask[0] + 16} volume={0.5} />
      <Sfx name="pop" at={B.ask[0] + 20} volume={0.5} />
      {[0, 15, 30, 45].map((d) => <Sfx key={`t${d}`} name="tick" at={B.decide[0] + d} volume={0.5} />)}
      {Object.values(B.betAt).map((a, i) => <Sfx key={i} name="coin" at={a} volume={0.6} />)}
      {[B.betAt.Sam, B.betAt.Priya, B.betAt.Jordan].map((a, i) => <Sfx key={`d${i}`} name="ding" at={a + 2} volume={0.35 + i * 0.12} />)}
      <Sfx name="drumroll" at={B.except[0] + 2} volume={0.55} />
      <Sfx name="land" at={B.betAt.Ava} volume={0.8} />
      <Sfx name="underdog" at={B.rule[0] + 4} volume={0.8} />
      {B.count.slice(0, 3).map((a) => <Fx key={a} n="beep_lo" at={a} v={0.7} />)}
      <Fx n="beep_hi" at={B.count[3]} v={0.8} />
      <Sfx name="pop" at={B.mayaSays} volume={0.7} />
      <Sfx name="pop" at={B.leoSays} volume={0.7} />
      <Sfx name="drumroll" at={B.guessLine[0] + 10} volume={0.6} />
      <Sfx name="reveal" at={B.reveal[0]} volume={0.6} />
      <Sfx name="ding" at={B.pin} volume={0.8} />
      <Fx n="buzzer" at={B.verdict} v={0.45} />
      <Sfx name="jackpot" at={B.verdict + 2} volume={0.8} />
      <Sfx name="fanfare" at={B.burst[0] + 4} volume={0.6} />
      {[0, 1].map((i) => <Sfx key={`x${i}`} name="coin" at={B.payoff[0] + 2 + i * 4} volume={0.6} />)}
      <Sfx name="pop" at={B.end} volume={0.6} />
    </AbsoluteFill>
  );
};
