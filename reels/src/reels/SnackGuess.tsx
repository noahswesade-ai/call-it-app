// Test 13: "Who knows Sam better?" — a Know Your Friends round (bank prompt "What's {friend}'s go-to snack at 2am?",
// type SUBJECT_JUDGED: the friend secretly locks in the real answer, best guess wins), with the ChatGPT cast.
// Its own look: a 2 AM kitchen (navy night, fridge glow, tiled wall, neon clock) instead of the sofa or quiz set.
// Story: Maya (Sam's 10-year best mate, the favourite) vs Priya (a 3-month friend, the underdog). Sam is the subject and
// locks in his answer. Sam, Jordan and Ava back Maya; only Leo backs Priya (25% -> UNDERDOG ×3 points).
// Maya: "Pizza. Obviously." Priya: "Dry cereal. From the box." Sam's locked answer: dry cereal, straight from the box.
// Priya and Leo ×3 points; Maya and Sam laugh it off (warm ending, DESIRE D8). Classic mode, points only: paid-ad-safe.
// The ONE thing the variants change: the OPENER (first 6.7 s): story hook vs "In this game…" vs story hook + the promise.
// Pictures, timing, sound and everything after 6.7 s are identical. Plan: reel-research/tests/TEST13_opener.md
import { AbsoluteFill, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import type { Cue } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { Rays, UnderdogBurst } from '../components/UnderdogBurst';
import { colors, fonts } from '../brand/theme';
import { DUR, EASE, SPRING } from '../brand/motionTokens';
import { BetChip, CallIt, ChallengeCard, Cheer, HoverChip, CloseUp, EndCard, Fx, INK, Line, Quote, StaccatoHook, WheelMoment, lin } from './kit';

type Opener = { label: string; hook: string[]; px: number; second: string };
const STORY = ['10 YEARS', 'VS', '3 MONTHS.'];
const PROMISE = 'Back the one nobody picks: *×3 points.*';
export const SNACK_VARIANTS: Record<string, Opener> = {
  'T13A-Story': { label: 'Story hook, then "who knows Sam better?"', hook: STORY, px: 120, second: 'Who knows *Sam* better? 🤔' },
  'T13B-InThisGame': { label: '"In this game…" opener, then the promise', hook: ['IN THIS GAME,', 'YOU BET ON', 'YOUR FRIENDS.'], px: 104, second: PROMISE },
  'T13C-StoryPromise': { label: 'Story hook, then the promise', hook: STORY, px: 120, second: PROMISE },
};

export const S = {
  hookEnd: 133, opener: 226, wheel: [226, 311] as const, card: [311, 411] as const, secret: [411, 495] as const, lock: 446,
  ask: [495, 561] as const, decide: [561, 636] as const, pile: [636, 696] as const, except: [696, 756] as const,
  betAt: { Sam: 642, Jordan: 656, Ava: 670, Leo: 736 } as Record<string, number>,
  rule: [756, 876] as const, maya: [876, 938] as const, priya: [938, 1018] as const, mayaSays: 882, priyaSays: 944,
  reveal: [1018, 1103] as const, flip: 1046, verdict: 1073, burst: [1103, 1148] as const,
  payoff: [1148, 1250] as const, end: 1250, total: 1390,
};
export const SNACK_DURATION = S.total;

const CARD = { top: 832, h: 440, w: 410, left: { maya: 60, priya: 490 } as Record<'maya' | 'priya', number> };
const BETS_TOP = 1286;
const SAM = { left: 80, top: 520, w: 210, h: 200 };
const CHIP = { left: 306, top: 520, w: 604 };

const Card: React.FC<{ who: 'maya' | 'priya' }> = ({ who }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const maya = who === 'maya';
  const left = CARD.left[who];
  const dog = !maya && f >= S.rule[0] + 4;
  const verdict = f >= S.verdict;
  const vS = spring({ frame: f - S.verdict, fps, config: SPRING.snap });
  const stamp = lin(f, S.rule[0] + 4, S.rule[0] + 4 + DUR.slam, 0, 1, EASE.slam);
  const says = maya ? S.mayaSays : S.priyaSays;
  const sayS = spring({ frame: f - says, fps, config: SPRING.pop });
  const cues: Cue[] = maya
    ? [{ at: 0, face: 'smug' }, { at: 40, face: 'laughing' }, { at: 90, face: 'smug' }, { at: S.opener, face: 'master' }, { at: S.ask[0] + 10, face: 'smug' }, { at: S.decide[0], face: 'master' }, { at: S.betAt.Jordan + 4, face: 'happy' }, { at: S.rule[0] + 30, face: 'master' }, { at: S.mayaSays, face: 'smug' }, { at: S.verdict, face: 'shocked' }, { at: S.payoff[0] + 10, face: 'laughing' }]
    : [{ at: 0, face: 'master' }, { at: 48, face: 'shocked' }, { at: 96, face: 'master' }, { at: S.ask[0] + 14, face: 'shocked' }, { at: S.ask[0] + 40, face: 'master' }, { at: S.betAt.Ava + 4, face: 'sad' }, { at: S.betAt.Leo + 4, face: 'happy' }, { at: S.rule[0] + 40, face: 'master' }, { at: S.priyaSays + 20, face: 'smug' }, { at: S.flip, face: 'shocked' }, { at: S.verdict, face: 'laughing' }, { at: S.payoff[0] + 40, face: 'happy' }];
  const talk: [number, number][] = maya ? [[S.mayaSays + 2, S.mayaSays + 30]] : [[S.priyaSays + 2, S.priyaSays + 40]];
  const bg = maya ? 'radial-gradient(circle at 50% 35%, #ffe08a 0%, #FFC23D 70%)' : 'radial-gradient(circle at 50% 35%, #a6e9ff 0%, #4CC9F0 70%)';
  return (
    <>
      <div style={{ position: 'absolute', left, top: CARD.top, width: CARD.w, height: CARD.h, borderRadius: 40, border: `8px solid ${dog ? colors.gold : INK}`, background: bg, overflow: 'hidden', boxShadow: dog ? `0 0 ${30 + 12 * Math.sin(f / 4)}px rgba(255,194,61,.9), 0 14px 0 ${INK}` : `0 14px 0 ${INK}` }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.18) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.18) 2px, transparent 2px)', backgroundSize: '58px 58px' }} />
        <CloseUp name={who} w={CARD.w} h={CARD.h} s={0.64} cx={CARD.w / 2} cy={222} cues={cues} talk={talk} seed={maya ? 31 : 32} />
        <div style={{ position: 'absolute', top: 18, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ background: INK, color: '#fff', fontFamily: fonts.body, fontWeight: 800, fontSize: 40, padding: '4px 18px', borderRadius: 14, whiteSpace: 'nowrap' }}>{maya ? '10-year best mate' : '3-month friend'}</span>
        </div>
        <div style={{ position: 'absolute', bottom: 18, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ background: '#fff', border: `5px solid ${INK}`, borderRadius: 999, padding: '2px 26px', fontFamily: fonts.display, fontWeight: 800, fontSize: 54, color: INK, whiteSpace: 'nowrap' }}>{maya ? 'Maya' : 'Priya'}</span>
        </div>
      </div>
      {/* UNDERDOG stamp on the card's top edge until the guesses (never over a face) */}
      <div style={{ position: 'absolute', left, top: CARD.top - 62, width: CARD.w, display: 'flex', justifyContent: 'center' }}>
        {dog && f < says && <div style={{ transform: `scale(${2 - stamp}) rotate(-6deg)`, opacity: stamp, background: colors.gold, border: `5px solid ${INK}`, borderRadius: 14, padding: '2px 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 48, color: INK, whiteSpace: 'nowrap' }}>UNDERDOG</div>}
      </div>
      {/* the guess sits above the card; at the verdict it turns red ✗ / gold ✓ (then WINS ×3 PTS) */}
      {f >= says && (
        <div style={{ position: 'absolute', left, top: CARD.top - 96, width: CARD.w, display: 'flex', justifyContent: 'center', transform: `scale(${sayS * (verdict ? 0.9 + 0.1 * vS : 1)}) rotate(${verdict ? (maya ? 4 : -4) * vS : 0}deg)` }}>
          <span style={{ background: verdict ? (maya ? colors.red : colors.gold) : '#fff', border: `6px solid ${INK}`, borderRadius: 24, padding: '0 22px', fontFamily: fonts.display, fontWeight: 800, fontSize: 60, color: verdict && maya ? '#fff' : INK, boxShadow: '0 8px 0 rgba(0,0,0,.35)', whiteSpace: 'nowrap' }}>{!verdict ? (maya ? 'pizza 🍕' : 'dry cereal 🥣') : maya ? 'pizza ✗' : f >= S.payoff[0] ? 'WINS ×3 PTS' : 'dry cereal ✓'}</span>
        </div>
      )}
    </>
  );
};

/** Sam (the friend the question is about) + the question chip; Sam locks in his answer, revealed later. */
const SubjectRow: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const on = f >= S.secret[0] && f < S.burst[0];
  if (!on) return null;
  const s = spring({ frame: f - S.secret[0], fps, config: SPRING.pop });
  const out = lin(f, S.burst[0] - DUR.exit, S.burst[0], 1, 0, EASE.exit);
  const lockS = spring({ frame: f - S.lock, fps, config: SPRING.snap });
  const flipped = f >= S.flip;
  const flipS = spring({ frame: f - S.flip, fps, config: SPRING.pop });
  const cues: Cue[] = [{ at: 0, face: 'master' }, { at: S.secret[0] + 8, face: 'smug' }, { at: S.lock + 20, face: 'master' }, { at: S.betAt.Sam + 4, face: 'happy' }, { at: S.rule[0], face: 'master' }, { at: S.priyaSays + 16, face: 'shocked' }, { at: S.flip, face: 'laughing' }];
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out }}>
      <div style={{ position: 'absolute', left: SAM.left, top: SAM.top, width: SAM.w, height: SAM.h, transform: `scale(${s})`, borderRadius: 30, border: `7px solid ${INK}`, background: 'radial-gradient(circle at 50% 35%, #9ff5cf 0%, #3DDC97 70%)', overflow: 'hidden', boxShadow: `0 10px 0 ${INK}` }}>
        <CloseUp name="sam" w={SAM.w} h={SAM.h} s={0.33} cx={SAM.w / 2} cy={104} cues={cues} talk={[[S.secret[0] + 10, S.secret[0] + 34]]} seed={33} />
        <div style={{ position: 'absolute', bottom: 6, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ background: '#fff', border: `4px solid ${INK}`, borderRadius: 999, padding: '0 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: INK }}>Sam</span>
        </div>
      </div>
      {f >= S.lock && !flipped && <div style={{ position: 'absolute', left: SAM.left + SAM.w - 64, top: SAM.top - 26, transform: `scale(${lockS}) rotate(10deg)`, fontSize: 64 }}>🔒</div>}
      <div style={{ position: 'absolute', left: CHIP.left, top: CHIP.top, width: CHIP.w, minHeight: SAM.h, boxSizing: 'border-box', transform: `scale(${s * (flipped ? 0.94 + 0.06 * flipS : 1)})`, background: flipped ? colors.gold : 'rgba(255,255,255,.95)', border: `6px solid ${INK}`, borderRadius: 28, padding: '10px 22px', boxShadow: `0 10px 0 ${INK}` }}>
        {!flipped ? (
          <>
            <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#b8860b', letterSpacing: '0.04em' }}>🤫 BEST GUESS WINS</div>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 46, color: INK, lineHeight: 1.06 }}>What's Sam's go-to snack at 2am?</div>
          </>
        ) : (
          <>
            <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: INK, letterSpacing: '0.04em' }}>🔓 SAM'S ANSWER</div>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: INK, lineHeight: 1.04 }}>dry cereal, straight from the box 🥣</div>
          </>
        )}
      </div>
    </div>
  );
};

/** Who backed whom, with the share of the vote; cheers while they answer. */
const Bets: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < S.pile[0]) return null;
  const sides: { on: 'maya' | 'priya'; backers: string[] }[] = [{ on: 'maya', backers: ['Sam', 'Jordan', 'Ava'] }, { on: 'priya', backers: ['Leo'] }];
  const all = Object.values(S.betAt).filter((a) => f >= a).length;
  const cheering = f >= S.maya[0] && f < S.reveal[0];
  const head = spring({ frame: f - S.pile[0], fps, config: SPRING.pop });
  return (
    <>
      {sides.map((s) => {
        const n = s.backers.filter((b) => f >= S.betAt[b]).length;
        const dog = s.on === 'priya' && f >= S.rule[0] + 4;
        return (
          <div key={s.on} style={{ position: 'absolute', left: CARD.left[s.on], top: BETS_TOP, width: CARD.w, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {!cheering ? (
              <div style={{ transform: `scale(${head})`, background: dog ? colors.gold : '#fff', border: `5px solid ${INK}`, borderRadius: 18, padding: '0 20px', fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK, whiteSpace: 'nowrap' }}>{all > 0 ? `${Math.round((n / all) * 100)}% ` : ''}on {s.on === 'maya' ? 'Maya' : 'Priya'}</div>
            ) : <div style={{ height: 62 }} />}
            <div style={{ display: 'flex', gap: 18, marginTop: 12 }}>
              {s.backers.map((b, i) => (
                <BetChip key={b} who={b} at={S.betAt[b]} i={i} cheer={cheering || (s.on === 'priya' && f >= S.burst[0])} x3At={s.on === 'priya' && f >= S.payoff[0] ? S.payoff[0] + 2 : undefined} maybeAt={s.on === 'priya' ? [S.rule[0] + 24, S.maya[0]] : undefined} />
              ))}
            </div>
          </div>
        );
      })}
      <HoverChip who="Leo" from={S.except[0]} land={S.betAt.Leo} xA={495} xB={635} xTo={CARD.left.priya + CARD.w / 2} top={BETS_TOP + 76} />
      <Cheer lines={['C\'MON MAYA! 📣', 'YOU KNOW HIM!']} from={S.maya[0]} to={S.reveal[0]} color="#c58a00" left={CARD.left.maya} top={BETS_TOP - 4} width={CARD.w} tilt={-3} />
      <Cheer lines={['GO PRIYA! 📣', 'TRUST IT!']} from={S.maya[0]} to={S.reveal[0]} color="#1f8fb8" left={CARD.left.priya} top={BETS_TOP - 4} width={CARD.w} tilt={3} />
    </>
  );
};

/** 2 AM kitchen: navy night, tiled wall, fridge glow from the right, a neon 2:00 clock low on the wall (decor only). */
const Kitchen: React.FC = () => {
  const f = useCurrentFrame();
  const flick = 0.85 + 0.15 * Math.max(0, Math.sin(f / 9) * Math.sin(f / 23));
  return (
    <>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0d1640 0%, #18235e 55%, #241a52 100%)' }} />
      <AbsoluteFill style={{ backgroundImage: 'linear-gradient(rgba(140,170,255,.10) 3px, transparent 3px), linear-gradient(90deg, rgba(140,170,255,.10) 3px, transparent 3px)', backgroundSize: '90px 90px', opacity: 0.9 }} />
      <AbsoluteFill style={{ background: `radial-gradient(60% 45% at 100% 62%, rgba(190,235,255,${0.32 * flick}) 0%, rgba(120,200,255,0) 70%)` }} />
      <AbsoluteFill style={{ background: 'radial-gradient(50% 30% at 0% 20%, rgba(255,120,200,.18) 0%, rgba(255,120,200,0) 70%)' }} />
      {/* counter top under the cards */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1540, height: 380, background: 'linear-gradient(180deg, #3a2a6e 0%, #1c1440 100%)', borderTop: '10px solid #5b49a8' }} />
      <div style={{ position: 'absolute', left: 120, top: 1600, fontFamily: fonts.display, fontWeight: 800, fontSize: 110, color: '#ff6fb5', textShadow: `0 0 ${18 * flick}px #ff6fb5, 0 0 ${40 * flick}px #ff2f93`, opacity: 0.55 }}>2:00 AM</div>
    </>
  );
};

export const SnackGuess: React.FC<{ variant: string }> = ({ variant }) => {
  const v = SNACK_VARIANTS[variant] ?? SNACK_VARIANTS['T13A-Story'];
  const f = useCurrentFrame();
  const pk = (a: number, k: number) => lin(f, a, a + 4, 1, k) * lin(f, a + 4, a + 12, 1, 1 / k);
  const punch = pk(S.verdict, 1.04) * pk(S.betAt.Leo, 1.06);
  return (
    <AbsoluteFill style={{ background: '#0d1640', overflow: 'hidden' }}>
      {f < S.end && (
        <>
          <Kitchen />
          <AbsoluteFill style={{ transform: `scale(${punch * lin(f, 0, S.opener, 1.06, 1)})`, transformOrigin: '495px 1000px' }}>
            <Card who="maya" />
            <Card who="priya" />
            <div style={{ position: 'absolute', left: 495 - 70, top: CARD.top + 180, width: 140, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 84, color: '#fff', WebkitTextStroke: `9px ${colors.ink}`, paintOrder: 'stroke fill', transform: `rotate(-6deg) scale(${1 + 0.05 * Math.sin(f / 5)})` }}>VS</div>
            <CallIt r={[S.ask[0] + 10, S.pile[0]]} top={BETS_TOP - 6} sides={[{ name: 'MAYA', color: '#FFC23D', left: CARD.left.maya, w: CARD.w }, { name: 'PRIYA', color: '#7fdcf7', left: CARD.left.priya, w: CARD.w }]} />
            <Bets />
            <SubjectRow />
          </AbsoluteFill>
          <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(5,8,30,.6) 0%, rgba(5,8,30,.15) 24%, rgba(5,8,30,0) 28%)', pointerEvents: 'none' }} />
        </>
      )}

      {/* Words: one block at a time in the top band */}
      <StaccatoHook lines={v.hook} end={S.hookEnd} px={v.px} />
      <Line text={v.second} from={S.hookEnd} to={S.opener} px={80} />
      <WheelMoment r={[...S.wheel]} land="kyf" />
      <ChallengeCard r={[...S.card]} cat="kyf" prompt="What's Sam's go-to snack at 2am?" />
      <Line text="*Sam* secretly locks in the answer. 🤫" from={S.secret[0]} to={S.secret[1]} px={74} />
      <Line text="Which friend wins this? 🤔" from={S.ask[0]} to={S.ask[1]} px={80} />
      <Line text="*You* decide who you back. 👇" from={S.decide[0]} to={S.decide[1]} px={80} />
      <Line text="Everyone backs *Maya*… 👀" from={S.pile[0]} to={S.pile[1]} px={80} />
      <Line text="…except *Leo*. 😳" from={S.except[0]} to={S.except[1]} px={92} />
      <Line text="33% of the vote or less = *UNDERDOG ×3 points*" from={S.rule[0]} to={S.rule[1]} />
      <Quote who="Maya" text="Pizza. Obviously. 🍕" from={S.maya[0]} to={S.maya[1]} />
      <Quote who="Priya" text="Dry cereal. From the box. 🥣" from={S.priya[0]} to={S.priya[1]} />
      <Line text="Sam's locked answer… 🔒" from={S.reveal[0]} to={S.reveal[1]} px={80} />
      {f >= S.burst[0] && f < S.payoff[0] && (
        <div style={{ position: 'absolute', left: 70, top: 230, width: 850, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', transform: 'scale(0.5)' }}><Rays size={1200} opacity={0.3} /><Sequence from={S.burst[0]} layout="none"><UnderdogBurst multiplier="×3 POINTS" /></Sequence></div>
        </div>
      )}
      <Line text="Leo called it! *Priya and Leo ×3 points* 🎉" from={S.payoff[0]} to={S.end} />

      <EndCard at={S.end} question="Who knows YOU best? Tag them 👇" seed="snack-end" glow="#1a3a9e" />

      {/* Sound */}
      <Audio src={staticFile('music/snack_bed.wav')} volume={0.17} name="score" />
      <Sfx name="pop" at={0} volume={0.5} />
      <Sfx name="pop" at={20} volume={0.6} />
      <Sfx name="pop" at={31} volume={0.6} />
      <Sfx name="whoosh" at={S.hookEnd} volume={0.4} />
      <Sfx name="whoosh" at={S.wheel[0]} volume={0.5} />
      <Fx n="wheelticks" at={S.wheel[0] + 4} v={0.55} />
      <Sfx name="ding" at={S.wheel[0] + 50} volume={0.7} />
      <Sfx name="reveal" at={S.card[0]} volume={0.6} />
      <Sfx name="pop" at={S.secret[0]} volume={0.5} />
      <Fx n="thunk" at={S.lock} v={0.7} />
      <Sfx name="whoosh" at={S.ask[0]} volume={0.45} />
      <Sfx name="pop" at={S.ask[0] + 16} volume={0.5} />
      <Sfx name="pop" at={S.ask[0] + 20} volume={0.5} />
      {[0, 15, 30, 45].map((d) => <Sfx key={`t${d}`} name="tick" at={S.decide[0] + d} volume={0.5} />)}
      {Object.values(S.betAt).map((a, i) => <Sfx key={i} name="coin" at={a} volume={0.6} />)}
      {[S.betAt.Sam, S.betAt.Jordan, S.betAt.Ava].map((a, i) => <Sfx key={`d${i}`} name="ding" at={a + 2} volume={0.35 + i * 0.12} />)}
      <Sfx name="drumroll" at={S.except[0] + 2} volume={0.55} />
      <Sfx name="land" at={S.betAt.Leo} volume={0.8} />
      <Sfx name="underdog" at={S.rule[0] + 4} volume={0.8} />
      <Sfx name="pop" at={S.mayaSays} volume={0.7} />
      <Sfx name="pop" at={S.priyaSays} volume={0.7} />
      <Fx n="boing" at={S.priyaSays + 24} v={0.45} />
      <Sfx name="drumroll" at={S.reveal[0] + 2} volume={0.6} />
      <Sfx name="reveal" at={S.flip} volume={0.7} />
      <Fx n="buzzer" at={S.verdict} v={0.45} />
      <Sfx name="jackpot" at={S.verdict + 2} volume={0.8} />
      <Sfx name="fanfare" at={S.burst[0] + 4} volume={0.6} />
      {[0, 1].map((i) => <Sfx key={`x${i}`} name="coin" at={S.payoff[0] + 2 + i * 4} volume={0.6} />)}
      <Sfx name="pop" at={S.end} volume={0.6} />
    </AbsoluteFill>
  );
};
