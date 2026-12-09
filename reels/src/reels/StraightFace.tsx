// Test 14: "The poker face vs the giggler" — a party-led PREGAME reel (owner's 1-in-3 party-led slot), ChatGPT cast.
// Real bank prompt (Party, Easy): "Keep a straight face while the room tells terrible jokes — first to laugh loses."
// Its own look: a warm pregame flat (magenta/orange glow, string lights, plain cups on the table, "18+" on screen).
// Story: Leo ("never laughs", the favourite) vs Priya ("laughs at everything", the underdog). Sam, Jordan and Ava back
// Leo; only Maya backs Priya (25% -> UNDERDOG). Sam tells the worst egg joke… Leo cracks, Priya holds.
// Party scoring as the app does it (src/game/scoring.ts): right calls score ×3 points, wrong calls sip ×3 (Party mode,
// 18+, organic only). Drinking implied, never named: plain cups, "sips", "any drink counts" (PARTY_POSITIONING §3/§5).
// Voice-over on both cuts (Kokoro af_heart, VOICE.md), starting at 0.0 s.
// The ONE thing the variants change (DESIRE_PLAYBOOK D-T4): B shows a small "Underdog · free app" name tag from 5 s
// to the end card; A has no tag. Everything else is identical. Plan: reel-research/tests/TEST14_nametag.md
import { AbsoluteFill, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import type { Cue } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { Rays, UnderdogBurst } from '../components/UnderdogBurst';
import { colors, fonts } from '../brand/theme';
import { DUR, EASE, SPRING } from '../brand/motionTokens';
import { BetChip, CallIt, Cheer, HoverChip, CloseUp, EndCard, Fx, INK, Line, Quote, StaccatoHook, WheelMoment, lin } from './kit';

type V = { label: string; tag: boolean };
export const STRAIGHT_VARIANTS: Record<string, V> = {
  'T14A-NoTag': { label: 'No name tag (control)', tag: false },
  'T14B-NameTag': { label: '"Underdog · free app" tag from 5 s', tag: true },
};

export const S = {
  hookEnd: 133, opener: 226, wheel: [226, 311] as const, card: [311, 471] as const,
  ask: [471, 537] as const, decide: [537, 612] as const, pile: [612, 672] as const, except: [672, 732] as const,
  betAt: { Sam: 618, Jordan: 632, Ava: 646, Maya: 712 } as Record<string, number>,
  rule: [732, 876] as const, joke: [876, 986] as const, reveal: [986, 1071] as const, crack: 1012, verdict: 1040,
  burst: [1071, 1116] as const, payoff: [1116, 1236] as const, end: 1236, total: 1376, tagFrom: 150,
};
export const STRAIGHT_DURATION = S.total;

// voice-over line spans (frames), from public/vo/t14.json — music ducks under these
const VO_SPANS: number[][] = [[0, 29], [40, 75], [135, 178], [228, 256], [313, 441], [473, 508], [539, 574], [614, 649], [676, 703], [734, 776], [786, 809], [818, 873], [898, 964], [988, 1021], [1118, 1168], [1180, 1224], [1240, 1300]];
const duckedMusic = (f: number) => (VO_SPANS.some(([a, b]) => f >= a - 4 && f <= b + 6) ? 0.075 : 0.17);

const CARD = { top: 832, h: 440, w: 410, left: { leo: 60, priya: 490 } as Record<'leo' | 'priya', number> };
const BETS_TOP = 1286;
const SAM = { left: 80, top: 596, w: 170, h: 160 };
const CHIP = { left: 266, top: 596, w: 644 };

const Card: React.FC<{ who: 'leo' | 'priya' }> = ({ who }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leo = who === 'leo';
  const left = CARD.left[who];
  const dog = !leo && f >= S.rule[0] + 4;
  const verdict = f >= S.verdict;
  const vS = spring({ frame: f - S.verdict, fps, config: SPRING.snap });
  const stamp = lin(f, S.rule[0] + 4, S.rule[0] + 4 + DUR.slam, 0, 1, EASE.slam);
  const cues: Cue[] = leo
    ? [{ at: 0, face: 'smug' }, { at: 60, face: 'master' }, { at: 100, face: 'smug' }, { at: S.ask[0] + 10, face: 'smug' }, { at: S.betAt.Jordan + 4, face: 'happy' }, { at: S.rule[0] + 30, face: 'smug' }, { at: S.joke[0] + 6, face: 'master' }, { at: S.crack - 10, face: 'shocked' }, { at: S.crack, face: 'laughing' }, { at: S.payoff[0] + 30, face: 'happy' }]
    : [{ at: 0, face: 'laughing' }, { at: 50, face: 'happy' }, { at: 96, face: 'laughing' }, { at: S.opener, face: 'master' }, { at: S.ask[0] + 14, face: 'shocked' }, { at: S.betAt.Ava + 4, face: 'sad' }, { at: S.betAt.Maya + 4, face: 'happy' }, { at: S.joke[0] + 6, face: 'master' }, { at: S.verdict + 10, face: 'smug' }, { at: S.burst[0], face: 'laughing' }];
  const bg = leo ? 'radial-gradient(circle at 50% 35%, #a6e9ff 0%, #4CC9F0 70%)' : 'radial-gradient(circle at 50% 35%, #ffc2e6 0%, #FF6FB5 70%)';
  const label = !verdict ? null : leo ? 'LAUGHED ✗' : f >= S.payoff[0] ? 'WINS ×3 PTS' : 'STRAIGHT FACE ✓';
  return (
    <>
      <div style={{ position: 'absolute', left, top: CARD.top, width: CARD.w, height: CARD.h, borderRadius: 40, border: `8px solid ${dog ? colors.gold : INK}`, background: bg, overflow: 'hidden', boxShadow: dog ? `0 0 ${30 + 12 * Math.sin(f / 4)}px rgba(255,194,61,.9), 0 14px 0 ${INK}` : `0 14px 0 ${INK}` }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.22) 3px, transparent 3px)', backgroundSize: '40px 40px' }} />
        <CloseUp name={who} w={CARD.w} h={CARD.h} s={0.64} cx={CARD.w / 2} cy={222} cues={cues} seed={leo ? 41 : 42} />
        <div style={{ position: 'absolute', top: 18, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ background: INK, color: '#fff', fontFamily: fonts.body, fontWeight: 800, fontSize: 40, padding: '4px 18px', borderRadius: 14, whiteSpace: 'nowrap' }}>{leo ? 'never laughs 😐' : 'laughs at everything'}</span>
        </div>
        <div style={{ position: 'absolute', bottom: 18, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ background: '#fff', border: `5px solid ${INK}`, borderRadius: 999, padding: '2px 26px', fontFamily: fonts.display, fontWeight: 800, fontSize: 54, color: INK, whiteSpace: 'nowrap' }}>{leo ? 'Leo' : 'Priya'}</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left, top: CARD.top - 62, width: CARD.w, display: 'flex', justifyContent: 'center' }}>
        {dog && !verdict && <div style={{ transform: `scale(${2 - stamp}) rotate(-6deg)`, opacity: stamp, background: colors.gold, border: `5px solid ${INK}`, borderRadius: 14, padding: '2px 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 48, color: INK, whiteSpace: 'nowrap' }}>UNDERDOG</div>}
      </div>
      {label && (
        <div style={{ position: 'absolute', left, top: CARD.top - 96, width: CARD.w, display: 'flex', justifyContent: 'center', transform: `scale(${0.9 + 0.1 * vS}) rotate(${(leo ? 4 : -4) * vS}deg)` }}>
          <span style={{ background: leo ? colors.red : colors.gold, border: `6px solid ${INK}`, borderRadius: 24, padding: '0 22px', fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: leo ? '#fff' : INK, boxShadow: '0 8px 0 rgba(0,0,0,.35)', whiteSpace: 'nowrap' }}>{label}</span>
        </div>
      )}
    </>
  );
};

/** Sam, the joke teller, with the app's rule chip ("FIRST TO LAUGH LOSES"), from the joke to the burst. */
const JokeRow: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < S.joke[0] || f >= S.verdict) return null;
  const s = spring({ frame: f - S.joke[0], fps, config: SPRING.pop });
  const out = lin(f, S.verdict - DUR.exit, S.verdict, 1, 0, EASE.exit);
  const cues: Cue[] = [{ at: 0, face: 'smug' }, { at: S.joke[0] + 70, face: 'happy' }, { at: S.crack, face: 'laughing' }];
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: out }}>
      <div style={{ position: 'absolute', left: SAM.left, top: SAM.top, width: SAM.w, height: SAM.h, transform: `scale(${s})`, borderRadius: 30, border: `7px solid ${INK}`, background: 'radial-gradient(circle at 50% 35%, #9ff5cf 0%, #3DDC97 70%)', overflow: 'hidden', boxShadow: `0 10px 0 ${INK}` }}>
        <CloseUp name="sam" w={SAM.w} h={SAM.h} s={0.27} cx={SAM.w / 2} cy={84} cues={cues} talk={[[S.joke[0] + 6, S.joke[0] + 70]]} seed={43} />
        <div style={{ position: 'absolute', bottom: 6, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ background: '#fff', border: `4px solid ${INK}`, borderRadius: 999, padding: '0 16px', fontFamily: fonts.display, fontWeight: 800, fontSize: 40, color: INK }}>Sam</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: CHIP.left, top: CHIP.top, width: CHIP.w, minHeight: SAM.h, boxSizing: 'border-box', transform: `scale(${s})`, background: 'rgba(255,255,255,.95)', border: `6px solid ${INK}`, borderRadius: 28, padding: '12px 22px', boxShadow: `0 10px 0 ${INK}` }}>
        <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#c2187a', letterSpacing: '0.04em' }}>😐 FIRST TO LAUGH LOSES</div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 48, color: INK, lineHeight: 1.06 }}>Sam's worst joke… 🤡</div>
      </div>
    </div>
  );
};

const Bets: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < S.pile[0]) return null;
  const sides: { on: 'leo' | 'priya'; backers: string[] }[] = [{ on: 'leo', backers: ['Sam', 'Jordan', 'Ava'] }, { on: 'priya', backers: ['Maya'] }];
  const all = Object.values(S.betAt).filter((a) => f >= a).length;
  const cheering = f >= S.joke[0] && f < S.reveal[0];
  const head = spring({ frame: f - S.pile[0], fps, config: SPRING.pop });
  return (
    <>
      {sides.map((s) => {
        const n = s.backers.filter((b) => f >= S.betAt[b]).length;
        const dog = s.on === 'priya' && f >= S.rule[0] + 4;
        return (
          <div key={s.on} style={{ position: 'absolute', left: CARD.left[s.on], top: BETS_TOP, width: CARD.w, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {s.on === 'leo' && f >= S.payoff[0] + 20 ? (
              <div style={{ transform: `scale(${spring({ frame: f - S.payoff[0] - 20, fps, config: SPRING.pop })}) rotate(-3deg)`, background: '#ff5d5d', border: `5px solid ${INK}`, borderRadius: 18, padding: '0 20px', fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: '#fff', whiteSpace: 'nowrap' }}>🥤 ×3 sips each</div>
            ) : !cheering ? (
              <div style={{ transform: `scale(${head})`, background: dog ? colors.gold : '#fff', border: `5px solid ${INK}`, borderRadius: 18, padding: '0 20px', fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK, whiteSpace: 'nowrap' }}>{all > 0 ? `${Math.round((n / all) * 100)}% ` : ''}on {s.on === 'leo' ? 'Leo' : 'Priya'}</div>
            ) : <div style={{ height: 62 }} />}
            <div style={{ display: 'flex', gap: 18, marginTop: 12 }}>
              {s.backers.map((b, i) => (
                <BetChip key={b} who={b} at={S.betAt[b]} i={i} cheer={cheering || (s.on === 'priya' && f >= S.burst[0])} sad={s.on === 'leo' && f >= S.verdict} x3At={s.on === 'priya' && f >= S.payoff[0] ? S.payoff[0] + 2 : undefined} maybeAt={s.on === 'priya' ? [S.rule[0] + 24, S.joke[0]] : undefined} />
              ))}
            </div>
          </div>
        );
      })}
      <HoverChip who="Maya" from={S.except[0]} land={S.betAt.Maya} xA={495} xB={635} xTo={CARD.left.priya + CARD.w / 2} top={BETS_TOP + 76} />
      <Cheer lines={['HOLD IT LEO! 📣', 'POKER FACE!']} from={S.joke[0]} to={S.reveal[0]} color="#1f8fb8" left={CARD.left.leo} top={BETS_TOP - 4} width={CARD.w} tilt={-3} />
      <Cheer lines={['DON\'T LAUGH! 📣', 'STAY STRONG!']} from={S.joke[0]} to={S.reveal[0]} color="#c2187a" left={CARD.left.priya} top={BETS_TOP - 4} width={CARD.w} tilt={3} />
    </>
  );
};

/** The pregame flat: warm magenta/orange glow, a string of lights, a table with plain cups (no bottles, no brands). */
const Flat: React.FC = () => {
  const f = useCurrentFrame();
  const bulbs = Array.from({ length: 13 }, (_, i) => i);
  return (
    <>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, #2a0f3f 0%, #4a1450 50%, #5c1d3c 100%)' }} />
      <AbsoluteFill style={{ background: 'radial-gradient(55% 40% at 15% 30%, rgba(255,140,60,.28) 0%, rgba(255,140,60,0) 70%)' }} />
      <AbsoluteFill style={{ background: 'radial-gradient(55% 40% at 90% 55%, rgba(255,80,190,.26) 0%, rgba(255,80,190,0) 70%)' }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <path d="M -20 470 Q 540 600 1100 470" stroke="#1a0a24" strokeWidth={5} fill="none" opacity={0.7} />
        {bulbs.map((i) => {
          const x = -20 + (i * 1120) / 12;
          const t = x / 1080;
          const y = 470 + 4 * 130 * t * (1 - t) * 0.25 * 4 * 0.5;
          const on = 0.6 + 0.4 * Math.max(0, Math.sin(f / 7 + i * 1.3));
          const col = ['#ffd166', '#ff6fb5', '#7fdcf7', '#3ddc97'][i % 4];
          return <g key={i}><circle cx={x} cy={y + 14} r={22} fill={col} opacity={0.25 * on} /><circle cx={x} cy={y + 14} r={10} fill={col} opacity={on} /></g>;
        })}
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1540, height: 380, background: 'linear-gradient(180deg, #6b2a55 0%, #2a0f2a 100%)', borderTop: '10px solid #a8497a' }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        {[150, 420, 700, 930].map((x, i) => (
          <g key={x}>
            <path d={`M ${x - 38} ${1580} L ${x - 30} ${1660} L ${x + 30} ${1660} L ${x + 38} ${1580} Z`} fill={['#ff5d5d', '#3b6fd8', '#3ddc97', '#ffb020'][i]} stroke={INK} strokeWidth={5} />
            <ellipse cx={x} cy={1580} rx={38} ry={9} fill="#fff" stroke={INK} strokeWidth={4} />
          </g>
        ))}
      </svg>
      <div style={{ position: 'absolute', right: 60, top: 1690, fontFamily: fonts.display, fontWeight: 800, fontSize: 96, color: '#ffd166', textShadow: '0 0 18px #ffb020, 0 0 40px #ff7a00', opacity: 0.5 }}>PREGAME</div>
    </>
  );
};

/** Variant B only: the persistent name tag (D-T4). Small, top band, above everything except the end card. */
const NameTag: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < S.tagFrom || f >= S.end || (f >= S.burst[0] && f < S.payoff[0])) return null;
  const s = spring({ frame: f - S.tagFrom, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left: 70, top: 248, display: 'flex', transform: `scale(${s})`, transformOrigin: '0 50%' }}>
      <span style={{ background: colors.gold, border: `5px solid ${INK}`, borderRadius: 999, padding: '0 20px', fontFamily: fonts.display, fontWeight: 800, fontSize: 36, color: INK, boxShadow: '0 5px 0 rgba(0,0,0,.35)', whiteSpace: 'nowrap' }}>📱 Underdog · free app</span>
    </div>
  );
};

export const StraightFace: React.FC<{ variant: string }> = ({ variant }) => {
  const v = STRAIGHT_VARIANTS[variant] ?? STRAIGHT_VARIANTS['T14A-NoTag'];
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pk = (a: number, k: number) => lin(f, a, a + 4, 1, k) * lin(f, a + 4, a + 12, 1, 1 / k);
  const punch = pk(S.crack, 1.05) * pk(S.betAt.Maya, 1.06);
  const cardS = spring({ frame: f - S.card[0], fps, config: SPRING.pop });
  const cardOut = lin(f, S.card[1] - DUR.exit, S.card[1], 1, 0, EASE.exit);
  return (
    <AbsoluteFill style={{ background: '#2a0f3f', overflow: 'hidden' }}>
      {f < S.end && (
        <>
          <Flat />
          <AbsoluteFill style={{ transform: `scale(${punch * lin(f, 0, S.opener, 1.06, 1)})`, transformOrigin: '495px 1000px' }}>
            <Card who="leo" />
            <Card who="priya" />
            <div style={{ position: 'absolute', left: 495 - 70, top: CARD.top + 180, width: 140, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 84, color: '#fff', WebkitTextStroke: `9px ${colors.ink}`, paintOrder: 'stroke fill', transform: `rotate(-6deg) scale(${1 + 0.05 * Math.sin(f / 5)})` }}>VS</div>
            <CallIt r={[S.ask[0] + 10, S.pile[0]]} top={BETS_TOP - 6} sides={[{ name: 'LEO', color: '#7fdcf7', left: CARD.left.leo, w: CARD.w }, { name: 'PRIYA', color: '#ff8fc8', left: CARD.left.priya, w: CARD.w }]} />
            <Bets />
            <JokeRow />
          </AbsoluteFill>
          <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(20,5,30,.6) 0%, rgba(20,5,30,.15) 24%, rgba(20,5,30,0) 28%)', pointerEvents: 'none' }} />
        </>
      )}

      {/* Words: one block at a time in the top band */}
      <StaccatoHook lines={['THE POKER FACE', 'VS', 'THE GIGGLER.']} end={S.hookEnd} px={108} />
      <Line text="*Pregame* (18+). Who cracks first? 😶" from={S.hookEnd} to={S.opener} px={80} />
      <WheelMoment r={[...S.wheel]} land="random" text="*pregame:* the app spins… 📱" />
      {f >= S.card[0] && f < S.card[1] && (
        <div style={{ position: 'absolute', left: 70, top: 322, width: 850, transform: `scale(${cardS})`, opacity: cardOut, background: '#fff', borderRadius: 34, border: '8px solid #ff5d5d', padding: '18px 28px', boxShadow: `0 12px 0 ${INK}` }}>
          <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 40, color: '#d8343f', letterSpacing: '0.08em' }}>🥤 PARTY MODE · 18+</div>
          <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 60, color: colors.ink, lineHeight: 1.05 }}>Keep a straight face while the room tells terrible jokes. First to laugh loses.</div>
        </div>
      )}
      <Line text="Which friend wins this? 🤔" from={S.ask[0]} to={S.ask[1]} px={80} />
      <Line text="*You* decide who you back. 👇" from={S.decide[0]} to={S.decide[1]} px={80} />
      <Line text="Everyone backs *Leo*… 👀" from={S.pile[0]} to={S.pile[1]} px={80} />
      <Line text="…except *Maya*. 😳" from={S.except[0]} to={S.except[1]} px={92} />
      <Line text="33% of the vote or less = *UNDERDOG.* ×3 points… or ×3 sips 🥤" from={S.rule[0]} to={S.rule[1]} />
      <Quote who="Sam" text="Why can't eggs tell jokes? They'd crack up. 🥚" from={S.joke[0] + 20} to={S.joke[1]} />
      <Line text="Who cracks first…? 😶" from={S.reveal[0]} to={S.reveal[1]} px={84} />
      {f >= S.burst[0] && f < S.payoff[0] && (
        <div style={{ position: 'absolute', left: 70, top: 230, width: 850, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', transform: 'scale(0.5)' }}><Rays size={1200} opacity={0.3} /><Sequence from={S.burst[0]} layout="none"><UnderdogBurst multiplier="×3 POINTS" /></Sequence></div>
        </div>
      )}
      <Line text="Maya called it! *×3 points.* The doubters sip ×3 🥤" from={S.payoff[0]} to={S.end} />
      {v.tag && <NameTag />}

      <EndCard at={S.end} question="Who's the giggler in your group? Tag them 👇" seed="straight-end" glow="#9e1a6a" />

      {/* Sound */}
      <Audio src={staticFile('music/straight_bed.wav')} volume={duckedMusic} name="score" />
      <Audio src={staticFile('vo/t14.wav')} volume={1} name="voice-over" />
      <Sfx name="pop" at={0} volume={0.5} />
      <Sfx name="pop" at={20} volume={0.6} />
      <Sfx name="pop" at={31} volume={0.6} />
      <Sfx name="whoosh" at={S.hookEnd} volume={0.4} />
      {v.tag && <Sfx name="pop" at={S.tagFrom} volume={0.35} />}
      <Sfx name="whoosh" at={S.wheel[0]} volume={0.5} />
      <Fx n="wheelticks" at={S.wheel[0] + 4} v={0.55} />
      <Sfx name="ding" at={S.wheel[0] + 50} volume={0.7} />
      <Sfx name="reveal" at={S.card[0]} volume={0.6} />
      <Sfx name="whoosh" at={S.ask[0]} volume={0.45} />
      <Sfx name="pop" at={S.ask[0] + 16} volume={0.5} />
      <Sfx name="pop" at={S.ask[0] + 20} volume={0.5} />
      {[0, 15, 30, 45].map((d) => <Sfx key={`t${d}`} name="tick" at={S.decide[0] + d} volume={0.5} />)}
      {Object.values(S.betAt).map((a, i) => <Sfx key={i} name="coin" at={a} volume={0.6} />)}
      {[S.betAt.Sam, S.betAt.Jordan, S.betAt.Ava].map((a, i) => <Sfx key={`d${i}`} name="ding" at={a + 2} volume={0.35 + i * 0.12} />)}
      <Sfx name="drumroll" at={S.except[0] + 2} volume={0.55} />
      <Sfx name="land" at={S.betAt.Maya} volume={0.8} />
      <Sfx name="underdog" at={S.rule[0] + 4} volume={0.8} />
      <Sfx name="pop" at={S.joke[0] + 20} volume={0.6} />
      <Fx n="rimshot" at={S.joke[0] + 88} v={0.6} />
      <Sfx name="drumroll" at={S.reveal[0] + 2} volume={0.6} />
      <Fx n="crack" at={S.crack} v={0.5} />
      <Fx n="boing" at={S.crack + 4} v={0.45} />
      <Fx n="buzzer" at={S.verdict} v={0.45} />
      <Sfx name="jackpot" at={S.verdict + 2} volume={0.8} />
      <Sfx name="fanfare" at={S.burst[0] + 4} volume={0.6} />
      {[0, 1].map((i) => <Sfx key={`x${i}`} name="coin" at={S.payoff[0] + 2 + i * 4} volume={0.6} />)}
      <Sfx name="pop" at={S.end} volume={0.6} />
    </AbsoluteFill>
  );
};
