// Test 11: "Nobody bet on her." — the alphabet-backwards race (bank prompt physical-0v2umw8,
// "Who can say the alphabet backwards the fastest?"), with the ChatGPT cast.
// Its own look: an arcade speed-run HUD — two neon race lanes (face close-up, big letter tile, letter trail, timer,
// Z→A progress bar) and the app's bet board underneath.
// Story: Sam (the cocky favourite: "easy.") vs Priya (the quiet underdog). Maya, Jordan and Ava bet on Sam; only Leo
// backs Priya (25% -> UNDERDOG x3). Sam blazes Z→Q, blanks, panics and sings the alphabet song. Priya never stops.
// Leo called it: Priya and Leo x3. Classic mode, points only: paid-safe.
// 6 Dec: the backing beat is now an animated build-up and reveal in second person (owner feedback, DESIRE_PLAYBOOK §4),
// and every ×3 says points. The ONE thing the variants change: how the reel invites the VIEWER in (none / play along / place a bet) —
// the 2.5 s countdown line and the end-card question. Plan: reel-research/tests/TEST11_invite.md
import { AbsoluteFill, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import type { Cue } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { Rays, UnderdogBurst } from '../components/UnderdogBurst';
import { colors, fonts } from '../brand/theme';
import { DUR, EASE, SPRING } from '../brand/motionTokens';
import { BetChip, CallIt, ChallengeCard, Cheer, HoverChip, CloseUp, EndCard, Fx, INK, Line, StaccatoHook, WheelMoment, lin, stroke } from './kit';

export const ALPHA_VARIANTS: Record<string, { label: string; countLine?: string; question: string }> = {
  'T11A-NoInvite': { label: 'No invite', question: 'Who in your group could actually do it?' },
  'T11B-PlayAlong': { label: 'Play along', countLine: '*say it with them* 🗣️', question: 'What was YOUR time? ⏱️👇' },
  'T11C-PlaceBet': { label: 'Place your bet', countLine: 'your bet? *Sam* or *Priya* 👇', question: 'Who did you bet on? 👇' },
};

// Beats (frames, 30 fps). Identical in all three variants.
export const T = {
  hookEnd: 90, wheel: [90, 182] as const, card: [182, 296] as const,
  // the backing beat (DESIRE_PLAYBOOK §4 sequence A): ask YOU -> you decide -> pile-on -> the lone believer -> the stakes
  ask: [296, 362] as const, decide: [362, 437] as const, pile: [437, 497] as const, except: [497, 557] as const,
  betAt: { Maya: 443, Jordan: 457, Ava: 471, Leo: 537 } as Record<string, number>,
  rule: [557, 668] as const, count: [668, 743] as const, go: 743,
  flying: [780, 848] as const, stall: 806, song: [848, 893] as const, singLine: [850, 936] as const,
  restart: 893, finish: 968, noStop: [938, 1004] as const, burst: [1004, 1054] as const, payoff: [1054, 1159] as const,
  end: 1159, total: 1309,
};
export const ALPHA_DURATION = T.total;

const LETTERS = 'ZYXWVUTSRQPONMLKJIHGFEDCBA'.split('');
const LANE = { left: 40, w: 880, h: 350, top: { sam: 540, priya: 905 } as Record<'sam' | 'priya', number> };
const BOARD_TOP = 1270;
const PRIYA_TIME = (T.finish - T.go) / 30; // 7.5 s

/** What a racer is saying at frame f: index into LETTERS (or a stall / the song). */
type Said = { trail: { ch: string; bad?: boolean }[]; tile: string; tileBad?: boolean; progress: number };
function priyaSaid(f: number): Said {
  if (f < T.go) return { trail: [], tile: '', progress: 0 };
  const n = Math.min(26, Math.floor(lin(f, T.go, T.finish - 4, 0, 26)) + 1);
  return { trail: LETTERS.slice(Math.max(0, n - 5), n - 1).map((ch) => ({ ch })), tile: LETTERS[n - 1], progress: n / 26 };
}
const SONG = ['L', 'M', 'N', 'O', 'P'];
function samSaid(f: number): Said {
  if (f < T.go) return { trail: [], tile: '', progress: 0 };
  if (f < T.stall) { // Z..Q fast
    const n = Math.min(10, Math.floor(lin(f, T.go, T.stall - 2, 0, 10)) + 1);
    return { trail: LETTERS.slice(Math.max(0, n - 5), n - 1).map((ch) => ({ ch })), tile: LETTERS[n - 1], progress: n / 26 };
  }
  if (f < T.song[0]) return { trail: LETTERS.slice(6, 10).map((ch) => ({ ch })), tile: '?', progress: 10 / 26 };
  if (f < T.restart) { // sings the song forwards: wrong
    const k = Math.min(5, Math.floor(lin(f, T.song[0], T.song[1] - 4, 0, 5)) + 1);
    return { trail: SONG.slice(Math.max(0, k - 5), k - 1).map((ch) => ({ ch, bad: true })), tile: SONG[k - 1], tileBad: true, progress: 10 / 26 };
  }
  // restarts slowly from P: P, O, N, M…
  const n = Math.min(14, 10 + Math.floor(lin(f, T.restart, T.finish, 0, 4)) + 1);
  return { trail: LETTERS.slice(Math.max(10, n - 4), n - 1).map((ch) => ({ ch })), tile: LETTERS[n - 1], progress: n / 26 };
}

const Lane: React.FC<{ who: 'sam' | 'priya' }> = ({ who }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sam = who === 'sam';
  const top = LANE.top[who];
  const neon = sam ? '#3DDC97' : '#4CC9F0';
  const enter = 1; // on screen from frame 0: the hook needs faces (proof-check §2)
  const said = sam ? samSaid(f) : priyaSaid(f);
  const dog = !sam && f >= T.rule[0] + 4;
  const done = !sam && f >= T.finish;
  const lost = sam && f >= T.finish;
  const running = f >= T.go && f < T.finish;
  const time = f < T.go ? 0 : Math.min(f, T.finish) - T.go;
  const stamp = lin(f, T.rule[0] + 4, T.rule[0] + 4 + DUR.slam, 0, 1, EASE.slam);
  const finS = spring({ frame: f - T.finish, fps, config: SPRING.snap });
  const cues: Cue[] = sam
    ? [{ at: 0, face: 'smug' }, { at: T.hookEnd, face: 'master' }, { at: T.ask[0] + 10, face: 'smug' }, { at: T.decide[0], face: 'master' }, { at: T.betAt.Maya + 4, face: 'smug' }, { at: T.rule[0] + 30, face: 'master' }, { at: T.stall + 4, face: 'shocked' }, { at: T.song[0], face: 'happy' }, { at: T.restart, face: 'master' }, { at: T.finish + 2, face: 'shocked' }, { at: T.payoff[0], face: 'sad' }]
    : [{ at: 0, face: 'master' }, { at: T.ask[0] + 14, face: 'shocked' }, { at: T.ask[0] + 40, face: 'master' }, { at: T.pile[0] + 30, face: 'sad' }, { at: T.betAt.Leo + 3, face: 'happy' }, { at: T.rule[0] + 40, face: 'master' }, { at: T.finish + 2, face: 'happy' }, { at: T.finish + 30, face: 'laughing' }];
  const talk: [number, number][] = sam ? [[T.go + 2, T.stall - 2], [T.song[0] + 2, T.song[1] - 4], [T.restart + 6, T.finish - 2]] : [[T.go + 2, T.finish - 2]];
  const shake = sam && f >= T.stall && f < T.stall + 10 ? Math.sin(f * 9) * 10 : 0;
  const glow = dog ? `0 0 ${30 + 12 * Math.sin(f / 4)}px rgba(255,194,61,.8)` : `0 0 26px ${neon}88`;
  const fmt = (fr: number) => `${(fr / 30).toFixed(1)}s`;
  return (
    <>
    <div style={{ position: 'absolute', left: LANE.left, top, width: LANE.w, height: LANE.h, transform: `translateX(${shake}px) scale(${enter})`, borderRadius: 34, border: `7px solid ${dog ? colors.gold : neon}`, background: 'linear-gradient(180deg, #1d1146 0%, #120a30 100%)', boxShadow: glow, overflow: 'hidden', filter: lost && f >= T.payoff[0] ? 'saturate(0.55)' : undefined }}>
      {/* scanlines */}
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(180deg, rgba(255,255,255,.035) 0 2px, transparent 2px 6px)' }} />
      {/* face */}
      <div style={{ position: 'absolute', left: 18, top: 18, width: 300, height: 300, borderRadius: '50%', overflow: 'hidden', border: `7px solid ${INK}`, background: `radial-gradient(circle at 50% 40%, ${neon} 0%, ${sam ? '#1f9a63' : '#2a7fb0'} 80%)` }}>
        <CloseUp name={who} w={300} h={300} s={0.53} cx={150} cy={162} cues={cues} talk={talk} seed={sam ? 11 : 12} />
      </div>
      {/* name + type */}
      <div style={{ position: 'absolute', left: 340, top: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ background: '#fff', border: `5px solid ${INK}`, borderRadius: 999, padding: '0 24px', fontFamily: fonts.display, fontWeight: 800, fontSize: 52, color: INK }}>{sam ? 'Sam' : 'Priya'}</span>
        <span style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: neon }}>{sam ? '“easy.” 😎' : 'the quiet one'}</span>
      </div>
      {/* big letter tile */}
      <div style={{ position: 'absolute', left: 600, top: 86, width: 150, height: 150, borderRadius: 24, border: `6px solid ${INK}`, background: said.tileBad ? colors.red : said.tile === '?' ? '#ffffff' : said.tile ? neon : 'rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 0 rgba(0,0,0,.45)', transform: `rotate(${said.tile === '?' ? Math.sin(f / 2) * 6 : 0}deg)` }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 118, color: said.tileBad ? '#fff' : INK, lineHeight: 1 }}>{said.tile || '·'}</span>
      </div>
      {/* trail of the last letters said */}
      <div style={{ position: 'absolute', left: 340, top: 112, width: 245, display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'flex-end' }}>
        {said.trail.slice(-3).map((t, i, arr) => (
          <span key={i} style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 76, color: t.bad ? '#ff8a8a' : '#fff', opacity: 1 - (arr.length - 1 - i) * 0.25, textDecoration: t.bad ? 'line-through' : undefined, ...stroke(4) }}>{t.ch}</span>
        ))}
        </div>
      {said.tileBad && <div style={{ position: 'absolute', left: 764, top: 120, fontSize: 72 }}>🎵</div>}
      {/* timer */}
      <div style={{ position: 'absolute', right: 24, top: 262, fontFamily: fonts.display, fontWeight: 800, fontSize: 50, color: done ? colors.gold : running ? '#fff' : 'rgba(255,255,255,.5)', ...stroke(5) }}>⏱ {fmt(time)}</div>
      {/* Z→A progress */}
      <div style={{ position: 'absolute', left: 340, top: 262, width: 300, height: 50, display: 'flex', gap: 3, alignItems: 'center' }}>
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: '#fff', marginRight: 6 }}>Z</span>
        {LETTERS.map((_, i) => <div key={i} style={{ flex: 1, height: 34, borderRadius: 4, background: i < Math.round(said.progress * 26) ? (dog ? colors.gold : neon) : 'rgba(255,255,255,.14)' }} />)}
        <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: '#fff', marginLeft: 6 }}>A</span>
      </div>
    </div>
    {/* stamps sit on the shoulders at the bottom of the face circle: never over the letters, the timer or a face */}
    <div style={{ position: 'absolute', left: LANE.left + 8, top: top + 268, width: 320, display: 'flex', justifyContent: 'center' }}>
      {dog && !done && <div style={{ transform: `scale(${2 - stamp}) rotate(8deg)`, opacity: stamp, background: colors.gold, border: `5px solid ${INK}`, borderRadius: 14, padding: '2px 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 46, color: INK, whiteSpace: 'nowrap' }}>UNDERDOG</div>}
      {done && <div style={{ transform: `scale(${finS}) rotate(8deg)`, background: colors.gold, border: `5px solid ${INK}`, borderRadius: 16, padding: '2px 18px', fontFamily: fonts.display, fontWeight: 800, fontSize: 54, color: INK, whiteSpace: 'nowrap' }}>{f >= T.payoff[0] ? 'WINS ×3 PTS' : 'DONE! 🏁'}</div>}
      {lost && <div style={{ transform: `scale(${finS}) rotate(-8deg)`, background: colors.red, border: `5px solid ${INK}`, borderRadius: 16, padding: '2px 18px', fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: '#fff', whiteSpace: 'nowrap' }}>STUCK ON M</div>}
    </div>
    </>
  );
};

/** The app's bet board: who backed whom, with the share of the vote. */
const Board: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sides: { who: 'Sam' | 'Priya'; left: number; backers: string[]; color: string }[] = [
    { who: 'Sam', left: 40, backers: ['Maya', 'Jordan', 'Ava'], color: '#3DDC97' },
    { who: 'Priya', left: 490, backers: ['Leo'], color: '#4CC9F0' },
  ];
  const all = Object.values(T.betAt).filter((a) => f >= a).length;
  const racing = f >= T.go && f < T.finish;
  if (f < T.pile[0]) return null;
  const head = spring({ frame: f - T.pile[0], fps, config: SPRING.pop });
  return (
    <>
      {sides.map((s) => {
        const n = s.backers.filter((b) => f >= T.betAt[b]).length;
        const dog = s.who === 'Priya' && f >= T.rule[0] + 4;
        const won = s.who === 'Priya' && f >= T.payoff[0];
        return (
          <div key={s.who} style={{ position: 'absolute', left: s.left, top: BOARD_TOP, width: 430, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {!racing && (
              <div style={{ transform: `scale(${head})`, background: dog ? colors.gold : s.color, border: `5px solid ${INK}`, borderRadius: 18, padding: '0 20px', fontFamily: fonts.display, fontWeight: 800, fontSize: 46, color: INK, whiteSpace: 'nowrap' }}>
                {all > 0 ? `${Math.round((n / all) * 100)}% ` : ''}on {s.who}
              </div>
            )}
            {racing && <div style={{ height: 66 }} />}
            <div style={{ display: 'flex', gap: 18, marginTop: 14 }}>
              {s.backers.map((b, i) => <BetChip key={b} who={b} at={T.betAt[b]} i={i} cheer={racing} sad={s.who === 'Sam' && f >= T.payoff[0]} x3At={won ? T.payoff[0] + 2 : undefined} maybeAt={s.who === 'Priya' ? [T.rule[0] + 24, T.go] : undefined} />)}
            </div>
          </div>
        );
      })}
      <HoverChip who="Leo" from={T.except[0]} land={T.betAt.Leo} xA={490} xB={630} xTo={705} top={BOARD_TOP + 80} />
      <Cheer lines={['GO SAM! 📣', 'EASY, SAM!']} from={T.go} to={T.finish} color="#1f9a63" left={40} top={BOARD_TOP - 4} width={430} tilt={-3} />
      <Cheer lines={['C\'MON PRIYA! 📣', 'DON\'T STOP!']} from={T.go} to={T.finish} color="#2a7fb0" left={490} top={BOARD_TOP - 4} width={430} tilt={3} />
    </>
  );
};

/** 3 · 2 · 1 · GO! in the top band, with the variant's viewer line under it. */
const Countdown: React.FC<{ line?: string }> = ({ line }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [a, b] = T.count;
  if (f < a || f >= b + 30) return null;
  const steps = [a, a + 20, a + 40, a + 60];
  const k = steps.filter((s) => f >= s).length - 1;
  const s = spring({ frame: f - steps[k], fps, config: SPRING.snap });
  const out = lin(f, b + 30 - DUR.exit, b + 30, 1, 0, EASE.exit);
  const word = ['3', '2', '1', 'GO!'][k];
  return (
    <>
      <div style={{ position: 'absolute', top: 252, left: 70, width: 850, textAlign: 'center', opacity: out }}>
        <span style={{ display: 'inline-block', transform: `scale(${s})`, fontFamily: fonts.display, fontWeight: 800, fontSize: line ? 150 : 200, lineHeight: 1, color: k === 3 ? colors.green : '#fff', ...stroke(10), textShadow: '0 10px 0 rgba(0,0,0,.4)' }}>{word}</span>
      </div>
      {line && f < b && <Line text={line} from={a} to={b} top={430} px={64} />}
    </>
  );
};

export const AlphabetRace: React.FC<{ variant: string }> = ({ variant }) => {
  const v = ALPHA_VARIANTS[variant] ?? ALPHA_VARIANTS['T11A-NoInvite'];
  const f = useCurrentFrame();
  const pk = (a: number, k: number) => lin(f, a, a + 4, 1, k) * lin(f, a + 4, a + 12, 1, 1 / k);
  const punch = pk(T.finish, 1.04) * pk(T.betAt.Leo, 1.06);
  return (
    <AbsoluteFill style={{ background: '#0d0624', overflow: 'hidden' }}>
      {f < T.end && (
        <>
          {/* arcade backdrop: neon perspective grid */}
          <AbsoluteFill style={{ background: 'radial-gradient(90% 55% at 50% 45%, #2b145f 0%, #140a33 60%, #08031a 100%)' }} />
          <div style={{ position: 'absolute', left: -540, top: 1180, width: 2160, height: 900, transform: 'perspective(600px) rotateX(62deg)', transformOrigin: '50% 0', backgroundImage: 'linear-gradient(rgba(255,95,162,.45) 2px, transparent 2px), linear-gradient(90deg, rgba(76,201,240,.45) 2px, transparent 2px)', backgroundSize: '90px 90px', backgroundPosition: `0 ${(f * 3) % 90}px` }} />
          <AbsoluteFill style={{ transform: `scale(${punch})`, transformOrigin: '480px 900px' }}>
            <Lane who="sam" />
            <Lane who="priya" />
            <div style={{ position: 'absolute', left: 400, top: 862, width: 120, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 62, color: colors.gold, ...stroke(8), transform: `rotate(-6deg) scale(${1 + 0.05 * Math.sin(f / 5)})` }}>VS</div>
            <CallIt r={[T.ask[0] + 10, T.pile[0]]} top={BOARD_TOP} sides={[{ name: 'SAM', color: '#3DDC97', left: 40, w: 430 }, { name: 'PRIYA', color: '#4CC9F0', left: 490, w: 430 }]} />
            <Board />
          </AbsoluteFill>
          <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(8,3,20,.8) 0%, rgba(8,3,20,.35) 25%, rgba(8,3,20,0) 28%)' }} />
        </>
      )}

      {/* Words (one block at a time in the top band) */}
      <StaccatoHook lines={['NOBODY BET', 'ON HER.']} end={T.hookEnd} px={112} />
      <WheelMoment r={[...T.wheel]} land="physical" />
      <ChallengeCard r={[...T.card]} cat="physical" prompt="Who can say the alphabet backwards the fastest?" />
      <Line text="Which friend wins this? 🤔" from={T.ask[0]} to={T.ask[1]} px={80} />
      <Line text="*You* decide who you back. 👇" from={T.decide[0]} to={T.decide[1]} px={80} />
      <Line text="Everyone backs *Sam*… 👀" from={T.pile[0]} to={T.pile[1]} px={80} />
      <Line text="…except *Leo*. 😳" from={T.except[0]} to={T.except[1]} px={92} />
      <Line text="33% of the vote or less = *UNDERDOG ×3 points*" from={T.rule[0]} to={T.rule[1]} />
      <Countdown line={v.countLine} />
      <Line text="*Sam* is flying… 👀" from={T.flying[0]} to={T.flying[1]} px={76} />
      <Line text="wait… is he *singing the song?* 🎵" from={T.singLine[0]} to={T.singLine[1]} />
      <Line text="*Priya* hasn't stopped once 😳" from={T.noStop[0]} to={T.noStop[1]} />
      {f >= T.burst[0] && f < T.payoff[0] && (
        <div style={{ position: 'absolute', left: 70, top: 230, width: 850, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', transform: 'scale(0.5)' }}><Rays size={1200} opacity={0.25} /><Sequence from={T.burst[0]} layout="none"><UnderdogBurst multiplier="×3 POINTS" /></Sequence></div>
        </div>
      )}
      <Line text="Leo called it! *Priya and Leo ×3 points* 🎉" from={T.payoff[0]} to={T.end} />

      <EndCard at={T.end} question={v.question} seed="alpha-end" />

      {/* Sound */}
      <Audio src={staticFile('music/alpha_bed.wav')} volume={0.17} name="score" />
      <Sfx name="pop" at={0} volume={0.5} />
      <Sfx name="pop" at={20} volume={0.55} />
      <Sfx name="pop" at={31} volume={0.6} />
      <Sfx name="whoosh" at={T.wheel[0]} volume={0.5} />
      <Fx n="wheelticks" at={T.wheel[0] + 4} v={0.55} />
      <Sfx name="ding" at={T.wheel[0] + 50} volume={0.7} />
      <Sfx name="reveal" at={T.card[0]} volume={0.6} />
      <Sfx name="whoosh" at={T.ask[0]} volume={0.45} />
      <Sfx name="pop" at={T.ask[0] + 16} volume={0.5} />
      <Sfx name="pop" at={T.ask[0] + 20} volume={0.5} />
      {[0, 15, 30, 45].map((d) => <Sfx key={`t${d}`} name="tick" at={T.decide[0] + d} volume={0.5} />)}
      {Object.values(T.betAt).map((a, i) => <Sfx key={i} name="coin" at={a} volume={0.6} />)}
      {[T.betAt.Maya, T.betAt.Jordan, T.betAt.Ava].map((a, i) => <Sfx key={`d${i}`} name="ding" at={a + 2} volume={0.35 + i * 0.12} />)}
      <Sfx name="drumroll" at={T.except[0] + 2} volume={0.55} />
      <Sfx name="land" at={T.betAt.Leo} volume={0.8} />
      <Sfx name="underdog" at={T.rule[0] + 4} volume={0.8} />
      {[0, 20, 40].map((d) => <Fx key={d} n="beep_lo" at={T.count[0] + d} v={0.7} />)}
      <Fx n="beep_hi" at={T.count[0] + 60} v={0.8} />
      <Fx n="letters_race" at={T.go} v={0.45} />
      <Fx n="scratch" at={T.stall} v={0.8} />
      <Fx n="buzzer" at={T.song[1] - 6} v={0.6} />
      <Sfx name="jackpot" at={T.finish} volume={0.8} />
      <Sfx name="lose" at={T.finish + 8} volume={0.45} />
      <Sfx name="fanfare" at={T.burst[0] + 4} volume={0.6} />
      {[0, 1].map((i) => <Sfx key={`x${i}`} name="coin" at={T.payoff[0] + 2 + i * 4} volume={0.6} />)}
      <Sfx name="pop" at={T.end} volume={0.6} />
    </AbsoluteFill>
  );
};
