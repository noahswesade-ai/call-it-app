// Test 19 "poker face" (12 Dec 2026, daily agent). HOOK-FIRST (REEL_PLAYBOOK A0), family / game-night concept
// (the rotation: Test 18 was party). Classic only, no drinks, EndCard audience="family" (reason in TEST19_pokerface.md).
// The owner's parked idea (reel-research/IDEAS.md, 11 Dec): Leo "never laughs" (the favourite) vs Priya "laughs at
// everything" (the underdog, only Maya backs her). Real bank prompt (Physical · Easy): "No-laugh stare-down: face each
// other — first to smile or laugh loses." Sam's worst joke, Priya almost cracks (freeze, stakes), then LEO snorts
// (the hook's close-up comes back) → buzzer → Priya wins → Maya ×3 points (the real payoff screen shows Maya on top).
// VARIABLE = the opener's words (voice + caption, 0–5.9 s). Picture, music, SFX and everything after are identical.
//   A = story hook ("He has never laughed at a joke. Not once. Tonight, everyone's betting on it.")
//   B = "In this game…" opener ("In this game, you bet on which friend wins. Back the one nobody picks… triple points.")
import { AbsoluteFill, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig, getInputProps } from 'remotion';
import { Audio } from '@remotion/media';
import { Puppet, type CastName, type Cue } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { colors, fonts } from '../brand/theme';
import { SPRING } from '../brand/motionTokens';
import { AppReveal } from './AppReveal';
import { ANIMAL, AppPhone, BetChip, CallIt, ChallengeCard, CloseUp, EndCard, Fx, HoverChip, INK, WheelMoment, lin, stroke } from './kit';
import TL from './t19_timeline.json';

type T = typeof TL;
const t = TL as T;
const v = t.vo as Record<string, number>;
const D = t.dur as Record<string, number>;
const cast = (f: string) => staticFile(`cast/${f}.png`);
const inR = (f: number, a: number, b: number) => f >= a && f < b;

export const POKER_IDS: Record<string, 'A' | 'B'> = { 'T19A-PokerFace-Story': 'A', 'T19B-PokerFace-InThisGame': 'B' };
export const POKER_TOTAL = t.total;

/** ChatGPT plates are 1024×1536: cover the 1080×1920 frame. */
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

const Pill: React.FC<{ text: string; at: number; to?: number; x: number; y: number; bg?: string; px?: number; rot?: number }> = ({ text, at, to = 1e9, x, y, bg = '#fff', px = 60, rot = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at || f >= to) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left: x - 450, top: y, width: 900, textAlign: 'center', transform: `scale(${s}) rotate(${rot}deg)` }}>
      <span style={{ background: bg, border: `5px solid ${INK}`, borderRadius: 18, padding: '2px 22px', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color: INK, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.35)' }}>{text}</span>
    </div>
  );
};

/** Readable caption on a solid dark box (owner, 10 Dec). *word* = gold. */
const Caption: React.FC<{ text: string; from: number; to: number; top?: number; px?: number }> = ({ text, from, to, top = 270, px = 72 }) => {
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
          {text.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith('*') ? <span key={i} style={{ color: '#FFC23D' }}>{p.slice(1, -1)}</span> : p))}
        </span>
      </div>
    </div>
  );
};

/** Caption for a voice line: from its first word until its end + hold (≥ the reading-time rule, checked in the proof-check). */
const Say: React.FC<{ id: string; text: string; px?: number; top?: number; hold?: number; until?: number }> = ({ id, text, px = 72, top = 270, hold = 10, until }) => {
  const at = v[id];
  if (at === undefined) return null;
  return <Caption text={text} from={at} to={until ?? at + D[id] + hold} top={top} px={px} />;
};

/** An answer bubble over a player's column (Turns duel). */
const Answer: React.FC<{ text: string; at: number; to: number; x: number; y: number; gold?: boolean; px?: number }> = ({ text, at, to, x, y, gold, px = 76 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at || f >= to) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.bubble });
  return (
    <div style={{ position: 'absolute', left: x - 260, top: y, width: 520, display: 'flex', justifyContent: 'center', transform: `scale(${s})`, transformOrigin: '50% 100%' }}>
      <div style={{ background: gold ? colors.gold : '#fff', border: `6px solid ${INK}`, borderRadius: 34, padding: '10px 30px', boxShadow: '0 10px 0 rgba(0,0,0,.35)', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color: INK, whiteSpace: 'nowrap' }}>{text}</div>
    </div>
  );
};

const SEATS: { n: CastName; x: number }[] = [{ n: 'jordan', x: 70 }, { n: 'maya', x: 262 }, { n: 'sam', x: 446 }, { n: 'priya', x: 632 }, { n: 'leo', x: 820 }, { n: 'ava', x: 1010 }];
const Living: React.FC<{ cues?: Partial<Record<CastName, Cue[]>> }> = ({ cues = {} }) => (
  <>
    <Plate file="bg_night_back" />
    <Plate file="bg_night_sofa" />
    {SEATS.map((s, i) => <Puppet key={s.n} name={s.n} x={s.x} y={1640} scale={0.5} seed={190 + i} flip={s.x > 540} cues={cues[s.n] ?? [{ at: 0 }]} />)}
    <div style={{ position: 'absolute', left: 0, top: 1560, width: 1080, height: 360, background: 'linear-gradient(180deg, rgba(18,3,40,0) 0%, #120328 45%)' }} />
  </>
);

/** A head-and-shoulders card for the bet board. */
const FaceCard: React.FC<{ name: CastName; label: string; x: number; y: number; color: string; cues: Cue[]; seed: number; flip?: boolean }> = ({ name, label, x, y, color, cues, seed, flip }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 400, height: 500, borderRadius: 36, border: `8px solid ${INK}`, background: color, overflow: 'hidden', boxShadow: `0 12px 0 ${INK}` }}>
    <CloseUp name={name} w={400} h={500} s={0.6} cx={200} cy={230} cues={cues} seed={seed} flip={flip} />
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: INK, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 56, color: '#fff', padding: '2px 0 6px' }}>{label}</div>
  </div>
);

/** The opener: ONE caption box that grows line by line with the voice (the only part that differs between the cuts). */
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
          return (
            <div key={l.id} style={{ transform: `scale(${p})`, fontFamily: fonts.display, fontWeight: 800, fontSize: 92, lineHeight: 1.08, color: '#fff', ...stroke(6) }}>
              {l.text.split(/(\*[^*]+\*)/).map((q, i) => (q.startsWith('*') ? <span key={i} style={{ color: '#FFC23D' }}>{q.slice(1, -1)}</span> : q))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const HOOK_LINES: Record<'A' | 'B', { id: string; text: string }[]> = {
  A: [
    { id: 'hA1', text: 'he has *never laughed* at a joke.' },
    { id: 'hA2', text: '*not once.*' },
    { id: 'hA3', text: "tonight, *everyone's betting* on it." },
  ],
  B: [
    { id: 'hB1', text: 'in this game, you *bet on which friend wins.*' },
    { id: 'hB2', text: 'back the one *nobody picks…*' },
    { id: 'hB3', text: '*triple points.*' },
  ],
};

/** The heartbeat: a soft red vignette that thumps (lub-dub) every `period` frames. */
const Heart: React.FC<{ a: number; b: number; period?: number; k?: number }> = ({ a, b, period = 26, k = 0.35 }) => {
  const f = useCurrentFrame();
  if (!inR(f, a, b)) return null;
  const ph = (f - a) % period;
  const beat = Math.max(0, 1 - ph / 6) + 0.6 * Math.max(0, 1 - Math.abs(ph - 8) / 5);
  return <AbsoluteFill style={{ background: `radial-gradient(60% 45% at 50% 45%, rgba(0,0,0,0) 40%, rgba(180,20,50,${k * beat}) 100%)` }} />;
};
export const heartBeats = (a: number, b: number, period = 26) => {
  const out: number[] = [];
  for (let x = a; x < b; x += period) out.push(x);
  return out;
};

/** Sam's joke bubble (wide, on top of the stare-down). */
const JokeBubble: React.FC<{ text: string; at: number; to: number; top?: number }> = ({ text, at, to, top = 290 }) => {
  if ((getInputProps() as { noCap?: boolean }).noCap) return null;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at || f >= to) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.bubble });
  return (
    <div style={{ position: 'absolute', left: 70, top, width: 850, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${s})`, transformOrigin: '50% 0%' }}>
      <div style={{ background: colors.gold, border: `5px solid ${INK}`, borderRadius: 16, padding: '0 18px', fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: INK, marginBottom: -8, zIndex: 1 }}>SAM 🐻</div>
      <div style={{ background: '#fff', border: `6px solid ${INK}`, borderRadius: 34, padding: '12px 30px', boxShadow: '0 10px 0 rgba(0,0,0,.35)', fontFamily: fonts.display, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: INK, textAlign: 'center' }}>{text}</div>
    </div>
  );
};

export const PokerFace: React.FC<{ variant: string }> = ({ variant }) => {
  const cut = POKER_IDS[variant] ?? 'A';
  const f = useCurrentFrame();
  const spans = (t.spans as Record<string, number[][]>)[cut];
  const ducked = (x: number) => (spans.some(([a, b]) => x >= a - 4 && x <= b + 6) ? 0.07 : 0.16);
  const frozen = inR(f, t.c_freeze, t.c_crack);
  const BOARD_Y = 560, CHIP_Y = 1090;
  const twitch = inR(f, t.wobble, t.c_freeze) && Math.floor((f - t.wobble) / 5) % 3 === 1;
  return (
    <AbsoluteFill style={{ background: '#120328', overflow: 'hidden' }}>
      {/* ── HOOK: Leo's stone face, extreme close-up, a heartbeat. Same picture in both cuts ── */}
      <Shot a={0} b={t.c_room} push={0.12} origin="50% 40%">
        <AbsoluteFill style={{ background: 'radial-gradient(70% 50% at 50% 42%, #24406a 0%, #0e0526 75%)' }} />
        <CloseUp name="leo" w={1080} h={1920} s={1.3} cx={540} cy={1180} cues={[{ at: 0, face: 'smug' }]} seed={191} />
        <Heart a={0} b={t.c_room} />
      </Shot>

      {/* ── THE ROUND: wheel lands on Physical, the real bank card ── */}
      <Shot a={t.c_room} b={t.c_face} push={0.04} origin="50% 60%">
        <Living cues={{ sam: [{ at: 0, face: 'laughing' }], priya: [{ at: 0, face: 'laughing' }], leo: [{ at: 0, face: 'smug' }], maya: [{ at: 0, face: 'happy' }], jordan: [{ at: 0, face: 'smug' }], ava: [{ at: 0, face: 'happy' }] }} />
        <WheelMoment r={[t.wheel[0], t.wheel[1]]} land="physical" text="" />
        <ChallengeCard r={[t.card, t.c_face]} cat="physical" prompt="No-laugh stare-down: face each other — first to smile or laugh loses." top={262} />
      </Shot>

      {/* ── FACE-OFF: Leo (top) vs Priya (bottom) ── */}
      <Shot a={t.c_face} b={t.c_call} push={0.04}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 960, overflow: 'hidden', background: '#245f86' }}>
          <CloseUp name="leo" w={1080} h={960} s={0.78} cx={540} cy={660} cues={[{ at: 0, face: 'smug' }]} seed={192} />
        </div>
        <div style={{ position: 'absolute', left: 0, top: 960, width: 1080, height: 960, overflow: 'hidden', background: '#a8326e' }}>
          <CloseUp name="priya" w={1080} h={960} s={0.78} cx={540} cy={560} cues={[{ at: 0, face: 'laughing' }]} seed={193} />
        </div>
        <div style={{ position: 'absolute', left: 0, top: 948, width: 1080, height: 24, background: INK }} />
        <Pill text="VS" at={t.c_face + 4} x={540} y={905} bg={colors.gold} px={84} rot={-6} />
        <Pill text="LEO 😐" at={v.s3a} x={300} y={800} bg="#4CC9F0" px={56} rot={-3} />
        <Pill text="PRIYA 😂" at={v.s3b} x={300} y={1040} bg="#FF8FC7" px={56} rot={3} />
      </Shot>

      {/* ── THE BACKING BEAT: you decide → pile-on → Maya hovers → lands alone ── */}
      <Shot a={t.c_call} b={t.c_rule} push={0.03}>
        <Plate file="bg_night_back" blur={14} dim={0.3} />
        <FaceCard name="leo" label="LEO" x={90} y={BOARD_Y} color="#245f86" seed={194} cues={[{ at: 0, face: 'smug' }]} />
        <FaceCard name="priya" label="PRIYA" x={590} y={BOARD_Y} color="#a8326e" seed={195} cues={[{ at: 0, face: 'master' }, { at: t.bets[1], face: 'shocked' }, { at: t.land, face: 'happy' }]} />
        <CallIt r={[t.c_call, t.c_bets]} top={262} sides={[]} />
        {f >= t.pause[0] && f < t.c_bets && (
          <div style={{ position: 'absolute', top: 360, left: 70, width: 850, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 130, color: colors.gold, ...stroke(9) }}>
            {3 - Math.min(2, Math.floor((f - t.pause[0]) / Math.ceil((t.c_bets - t.pause[0]) / 3)))}
          </div>
        )}
        <div style={{ position: 'absolute', left: 90, top: CHIP_Y, width: 400, display: 'flex', justifyContent: 'center', gap: 8 }}>
          {(['Jordan', 'Sam', 'Ava'] as const).map((w, i) => <BetChip key={w} who={w} at={t.bets[i]} i={i} size={84} />)}
        </div>
        <div style={{ position: 'absolute', left: 590, top: CHIP_Y, width: 400, display: 'flex', justifyContent: 'center' }}>
          <BetChip who="Maya" at={t.land} size={84} cheer maybeAt={[t.land + 10, t.c_rule]} />
        </div>
        <HoverChip who="Maya" from={t.hover} land={t.land} xA={440} xB={640} xTo={790} top={CHIP_Y} size={84} />
      </Shot>

      {/* ── THE RULE on the real app: who backs who + UNDERDOG takeover ── */}
      <Shot a={t.c_rule} b={t.c_duel} push={0.03}>
        <Plate file="bg_night_back" blur={16} dim={0.25} />
        <AppPhone screen="f1_bet-on-your-friends" push={lin(f, t.c_rule, t.c_duel, 1.02, 1.06)}>
          <AppReveal party={false} at={t.c_rule + 4} alertAt={t.alert} width={(494 - 4) * 1.6}
            a={{ name: 'Priya', animal: ANIMAL.Priya }} b={{ name: 'Leo', animal: ANIMAL.Leo }}
            backA={[{ name: 'Maya', animal: ANIMAL.Maya }]}
            backB={[{ name: 'Jordan', animal: ANIMAL.Jordan }, { name: 'Sam', animal: ANIMAL.Sam }, { name: 'Ava', animal: ANIMAL.Ava }]} />
        </AppPhone>
      </Shot>

      {/* ── THE STARE-DOWN: face to face, Sam's worst joke, Priya's lips twitch ── */}
      <Shot a={t.c_duel} b={t.c_freeze} push={0.06} shake={(x) => (inR(x, t.wobble, t.c_freeze) ? 3 : 0)}>
        <Plate file="bg_night_back" dim={0.2} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: 540, height: 1920, overflow: 'hidden' }}>
          <CloseUp name="leo" w={540} h={1920} s={0.8} cx={300} cy={1080} seed={196} cues={[{ at: 0, face: 'smug' }]} />
        </div>
        <div style={{ position: 'absolute', left: 540, top: 0, width: 540, height: 1920, overflow: 'hidden' }}>
          <CloseUp name="priya" w={540} h={1920} s={0.8} cx={240} cy={1080} seed={197} flip
            cues={twitch ? [{ at: 0, face: 'happy' }] : [{ at: 0, face: 'master' }]} />
        </div>
        <div style={{ position: 'absolute', left: 532, top: 0, width: 16, height: 1920, background: INK }} />
        <JokeBubble text="why can't eggs tell jokes? 🥚" at={t.joke[0]} to={t.joke[1]} />
        <JokeBubble text="…they'd crack each other up!" at={t.joke[1]} to={t.c_freeze} />
      </Shot>

      {/* ── MINI-CLIMAX 1: freeze on Priya, about to crack ── */}
      <Shot a={t.c_freeze} b={t.c_crack} push={0.1} origin="50% 45%">
        <AbsoluteFill style={{ background: 'radial-gradient(70% 50% at 50% 42%, #7a2a5e 0%, #1a0430 75%)' }} />
        <div style={{ position: 'absolute', inset: 0, filter: 'saturate(0.35) brightness(0.9)' }}>
          <CloseUp name="priya" w={1080} h={1920} s={1.25} cx={540} cy={900} seed={198} cues={[{ at: 0, face: 'happy' }]} />
        </div>
        <AbsoluteFill style={{ background: 'rgba(120,180,255,.12)' }} />
        <Heart a={t.c_freeze} b={t.c_crack} period={20} k={0.45} />
      </Shot>

      {/* ── MINI-CLIMAX 2 (reversal): the hook's close-up comes back, and LEO cracks ── */}
      <Shot a={t.c_crack} b={t.c_win} push={0.1} origin="50% 40%" shake={(x) => (x >= t.snort && x < t.snort + 14 ? 12 : x >= t.buzz && x < t.buzz + 10 ? 8 : 0)}>
        <AbsoluteFill style={{ background: 'radial-gradient(70% 50% at 50% 42%, #24406a 0%, #0e0526 75%)' }} />
        <CloseUp name="leo" w={1080} h={1920} s={1.3} cx={540} cy={1180} seed={199} cues={[{ at: 0, face: 'smug' }, { at: t.snort, face: 'laughing' }]} />
        <Heart a={t.c_crack} b={t.snort} period={20} k={0.45} />
        <Answer text="*SNORT* 🐽" at={t.snort} to={v.s11} x={540} y={400} gold px={90} />
        {f >= t.buzz && (
          <div style={{ position: 'absolute', left: 800, top: 560, width: 200, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${spring({ frame: f - t.buzz, fps: 30, config: SPRING.pop })}) rotate(-8deg)`, fontSize: 170, lineHeight: 1 }}>❌</div>
        )}
      </Shot>

      {/* ── WIN: the room, everyone laughing, Leo included (D8 warm ending) ── */}
      <Shot a={t.c_win} b={t.c_pay} push={0.06} origin="50% 60%" shake={(x) => lin(x, t.c_win, t.c_win + 14, 14, 0)}>
        <Living cues={{ priya: [{ at: 0, face: 'laughing' }], maya: [{ at: 0, face: 'laughing' }], leo: [{ at: 0, face: 'laughing' }], sam: [{ at: 0, face: 'shocked' }, { at: t.c_win + 30, face: 'laughing' }], jordan: [{ at: 0, face: 'shocked' }, { at: t.c_win + 36, face: 'laughing' }], ava: [{ at: 0, face: 'shocked' }, { at: t.c_win + 26, face: 'laughing' }] }} />
      </Shot>

      {/* ── PAYOFF on the real app (Maya tops the standings in the real screenshot) ── */}
      <Shot a={t.c_pay} b={t.c_fam} push={0.05}>
        <Plate file="bg_night_back" blur={16} dim={0.3} />
        <AppPhone screen="f2_the-upset" y0={-50} push={lin(f, t.c_pay, t.c_fam, 1, 1.05)} />
      </Shot>

      {/* ── FAMILY LINE: the same game at grandma's 80th ── */}
      <Shot a={t.c_fam} b={t.end} push={0.06}>
        <Plate file="t15_grandma" />
      </Shot>

      {/* ── CAPTIONS ── */}
      <HookCap lines={HOOK_LINES[cut]} to={t.c_room} top={262} />
      <Say id="s1n" text="in *Underdog*, two friends go *head to head*" px={64} top={262} until={t.card} />
      <Say id="s2n" text="first to *smile or laugh* loses 😐" px={64} top={1290} until={t.c_face} />
      <Say id="s3a" text="*Leo* never laughs. *Priya* laughs at *everything.*" px={64} top={262} until={t.c_call} />
      <Say id="s4" text="which friend *wins this?*" px={72} top={1290} until={v.s5} />
      <Say id="s5" text="*you decide* who you back 👇" px={72} top={1290} until={t.c_bets} />
      <Say id="s6" text="everyone bets on *Leo*" px={72} top={1290} until={v.s7} />
      <Say id="s7" text="except *Maya*." px={84} top={1290} until={t.c_rule} />
      <Say id="s8m" text="a third of the vote or less? *underdog.* *triple points.*" px={60} top={262} until={t.c_duel} />
      <Say id="s10" text="if *Priya* laughs first, *Maya loses*" px={68} top={262} until={t.c_crack} />
      <Say id="s11" text="*Leo* never laughs… *until now.*" px={72} top={262} until={t.c_win} />
      <Say id="s12" text="*Priya wins!* she proved them *all wrong*" px={68} top={262} until={t.c_pay} />
      <Say id="s13" text="Maya *called it.* *triple points!*" px={76} top={262} until={t.c_fam} />
      <Say id="s14" text="*game night*… or *grandma's 80th* 🎂" px={68} top={262} until={t.end} />

      <EndCard at={t.end} question="Who in your family never laughs? 😐👇" seed="t19-end" glow="#1f4a8a" audience="family" />

      {/* ── SOUND ── */}
      <Audio src={staticFile('music/t19_bed.wav')} volume={ducked} name="score" />
      <Audio src={staticFile(`vo/t19_${cut}.wav`)} volume={1} name="voice-over" />
      <Audio src={staticFile('music/t19_heart.wav')} volume={0.55} name="heartbeat" />
      {[t.c_room, t.c_face, t.c_call, t.c_rule, t.c_duel, t.c_pay, t.c_fam].map((a) => <Sfx key={`w${a}`} name="whoosh" at={a} volume={0.3} />)}
      <Sfx name="whoosh" at={t.wheel[0]} volume={0.4} />
      <Fx n="wheelticks" at={t.wheel[0] + 4} v={0.55} />
      <Sfx name="reveal" at={t.card} volume={0.6} />
      <Fx n="rimshot" at={t.c_face + 4} v={0.5} />
      <Sfx name="pop" at={v.s3a} volume={0.45} />
      <Sfx name="pop" at={v.s3b} volume={0.5} />
      {[0, 1, 2].map((k) => <Fx key={`p${k}`} n="tick2" at={t.pause[0] + Math.round(k * (t.c_bets - t.pause[0]) / 3)} v={0.6} />)}
      {t.bets.map((a: number, i: number) => <Sfx key={`c${a}`} name="ding" at={a} volume={0.45 + i * 0.1} />)}
      <Sfx name="drumroll" at={t.hover} volume={0.45} />
      <Fx n="scratch" at={t.land} v={0.6} />
      <Sfx name="land" at={t.land} volume={0.7} />
      <Sfx name="drumroll" at={t.c_rule + 4} volume={0.4} />
      <Sfx name="underdog" at={t.alert} volume={0.75} />
      <Sfx name="pop" at={t.joke[0]} volume={0.5} />
      <Sfx name="pop" at={t.joke[1]} volume={0.55} />
      <Fx n="rimshot" at={t.joke[1] + Math.round(D.j2 * 0.9)} v={0.6} />
      <Fx n="freeze" at={t.c_freeze} v={0.7} />
      <Fx n="boing" at={t.snort} v={0.75} />
      <Fx n="buzzer" at={t.buzz} v={0.75} />
      <Sfx name="fanfare" at={t.c_win} volume={0.7} />
      <Sfx name="jackpot" at={t.c_win + 2} volume={0.6} />
      <Sfx name="reveal" at={t.c_pay} volume={0.6} />
      <Sfx name="coin" at={v.s13 + Math.round(D.s13 * 0.6)} volume={0.7} />
      <Sfx name="pop" at={t.end} volume={0.6} />
    </AbsoluteFill>
  );
};
