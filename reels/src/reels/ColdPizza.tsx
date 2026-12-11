// Test 16 "cold pizza" (11 Dec 2026, daily agent). HOOK-FIRST (REEL_PLAYBOOK A0), family / game-night concept
// (the rotation: Test 15 was party). Classic only, no drinks, end card audience="family" (reason in TEST16_coldpizza.md).
// Hook (direction 1, not an ad): Sam's face in extreme close-up, a 5-second ring draining, ticks speeding up,
// "Five seconds. Name a breakfast food. He eats breakfast every single day." → freeze on "1" + record scratch.
// Story: a real Turns round from the bank ("Name breakfast foods."), real rule from the app ("stall for 5 seconds and
// you lose"). Everyone backs Sam (the food guy), only Leo backs Priya (the quiet one). Turns duel, "shakshuka",
// then Sam's last turn calls back the hook, freeze, "…COLD PIZZA?!" → buzzer → Priya wins → Leo ×3 points.
// Warm ending: Sam still says cold pizza counts. Family line over the grandma's-80th plate. End question = debate.
// Variable: narrator voice only. A = Kokoro af_heart (female), B = Kokoro am_michael (male). Same timeline.
import { AbsoluteFill, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig, getInputProps } from 'remotion';
import { Audio } from '@remotion/media';
import { Puppet, type CastName, type Cue } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { colors, fonts } from '../brand/theme';
import { SPRING } from '../brand/motionTokens';
import { AppReveal } from './AppReveal';
import { ANIMAL, AppPhone, BetChip, CallIt, ChallengeCard, CloseUp, EndCard, Fx, HoverChip, INK, WheelMoment, lin, stroke } from './kit';
import TL from './t16_timeline.json';

type T = typeof TL;
const t = TL as T;
const v = t.vo as Record<string, number>;
const D = t.dur as Record<string, number>;
const cast = (f: string) => staticFile(`cast/${f}.png`);
const inR = (f: number, a: number, b: number) => f >= a && f < b;

export const PIZZA_IDS: Record<string, 'A' | 'B'> = { 'T16A-ColdPizza-Her': 'A', 'T16B-ColdPizza-Him': 'B' };
export const PIZZA_TOTAL = t.total;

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

/** The 5-second turn timer: a draining ring with the seconds left (the app's own stall rule). */
const Ring: React.FC<{ a: number; b: number; x: number; y: number; r?: number; frozen?: boolean }> = ({ a, b, x, y, r = 130, frozen }) => {
  const f = useCurrentFrame();
  const p = lin(f, a, b, 0, 1);
  const left = Math.max(1, 5 - Math.floor(p * 4.999));
  const c = 2 * Math.PI * r;
  const col = left <= 2 ? colors.red : left === 3 ? colors.gold : '#3DDC97';
  const thump = 1 + 0.08 * Math.max(0, 1 - ((p * 4.999) % 1) * 4);
  return (
    <div style={{ position: 'absolute', left: x - r - 24, top: y - r - 24, width: 2 * r + 48, height: 2 * r + 48, transform: `scale(${frozen ? 1.04 : thump})` }}>
      <svg width={2 * r + 48} height={2 * r + 48}>
        <circle cx={r + 24} cy={r + 24} r={r} fill="rgba(14,3,32,.88)" stroke={INK} strokeWidth={30} />
        <circle cx={r + 24} cy={r + 24} r={r} fill="none" stroke={col} strokeWidth={20} strokeDasharray={c} strokeDashoffset={c * p} strokeLinecap="round" transform={`rotate(-90 ${r + 24} ${r + 24})`} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: r * 1.15, color: '#fff', ...stroke(8) }}>{left}</div>
    </div>
  );
};

/** Ring tick frames: one per second shown (5 → 1), the gap shrinking (the clock feels faster as it drains). */
const ringTicks = (a: number, b: number) => [0, 1, 2, 3, 4].map((k) => Math.round(a + ((b - a) * k) / 5));

/** A sweat drop sliding down the face. */
const Sweat: React.FC<{ from: number; x: number; y: number }> = ({ from, x, y }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  const d = ((f - from) % 50) / 50;
  return <div style={{ position: 'absolute', left: x, top: y + d * 140, width: 34, height: 48, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: 'rgba(170,220,255,.95)', border: `4px solid ${INK}`, opacity: 1 - d * 0.6 }} />;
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
    {SEATS.map((s, i) => <Puppet key={s.n} name={s.n} x={s.x} y={1640} scale={0.5} seed={160 + i} flip={s.x > 540} cues={cues[s.n] ?? [{ at: 0 }]} />)}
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

const ducked = (f: number) => (t.spans.some(([a, b]) => f >= a - 4 && f <= b + 6) ? 0.07 : 0.16);

export const ColdPizza: React.FC<{ variant: string }> = ({ variant }) => {
  const cut = PIZZA_IDS[variant] ?? 'A';
  const f = useCurrentFrame();
  const hookTicks = ringTicks(0, t.hook_freeze);
  const turnTicks = ringTicks(t.c_turn, t.freeze[0]);
  const frozen = inR(f, t.freeze[0], t.pizza);
  const hookFrozen = inR(f, t.hook_freeze, t.c_room);
  const ans = t.answers;
  const BOARD_Y = 560, CHIP_Y = 1090;
  return (
    <AbsoluteFill style={{ background: '#120328', overflow: 'hidden' }}>
      {/* ── HOOK: Sam's face, the 5-second ring, a freeze on "1" ── */}
      <Shot a={0} b={t.c_room} push={0.1} origin="50% 40%" shake={(x) => (hookFrozen ? 0 : lin(x, 0, t.hook_freeze, 0.5, 6))}>
        <AbsoluteFill style={{ background: `radial-gradient(70% 50% at 50% 42%, #5a1440 0%, #1a0430 75%)` }} />
        <AbsoluteFill style={{ background: `rgba(255,40,60,${hookFrozen ? 0 : 0.18 * Math.max(0, 1 - ((f - hookTicks.filter((k) => k <= f).slice(-1)[0]) / 10))})` }} />
        <div style={{ position: 'absolute', inset: 0, filter: hookFrozen ? 'saturate(0.3) brightness(0.85)' : undefined }}>
          <CloseUp name="sam" w={1080} h={1920} s={1.3} cx={540} cy={820} cues={[{ at: 0, face: 'shocked' }]} seed={161} />
          <Sweat from={20} x={720} y={620} />
        </div>
        <Ring a={0} b={t.hook_freeze} x={540} y={1370} r={104} frozen={hookFrozen} />
      </Shot>

      {/* ── THE ROUND: wheel + the real question card over the sofa ── */}
      <Shot a={t.c_room} b={t.c_face} push={0.04} origin="50% 60%">
        <Living cues={{ sam: [{ at: 0, face: 'smug' }], priya: [{ at: 0, face: 'master' }], leo: [{ at: 0, face: 'happy' }], maya: [{ at: 0, face: 'laughing' }], jordan: [{ at: 0, face: 'master' }], ava: [{ at: 0, face: 'happy' }] }} />
        <WheelMoment r={[t.wheel[0], t.wheel[1]]} land="basic" text="" />
        <ChallengeCard r={[t.card, t.c_face]} cat="basic" prompt="Name breakfast foods." top={262} />
      </Shot>

      {/* ── FACE-OFF: Sam (top) vs Priya (bottom) ── */}
      <Shot a={t.c_face} b={t.c_call} push={0.04}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 960, overflow: 'hidden', background: '#2a6f55' }}>
          <CloseUp name="sam" w={1080} h={960} s={0.78} cx={540} cy={640} cues={[{ at: 0, face: 'smug' }]} seed={162} />
        </div>
        <div style={{ position: 'absolute', left: 0, top: 960, width: 1080, height: 960, overflow: 'hidden', background: '#245f86' }}>
          <CloseUp name="priya" w={1080} h={960} s={0.78} cx={540} cy={520} cues={[{ at: 0, face: 'master' }]} seed={163} />
        </div>
        <div style={{ position: 'absolute', left: 0, top: 948, width: 1080, height: 24, background: INK }} />
        <Pill text="VS" at={t.c_face + 4} x={540} y={905} bg={colors.gold} px={84} rot={-6} />
        <Pill text="SAM 🍳 the food guy" at={t.c_face + 16} x={430} y={770} bg="#3DDC97" px={52} rot={-3} />
        <Pill text="PRIYA 🤫 the quiet one" at={t.c_face + 30} x={430} y={1070} bg="#4CC9F0" px={52} rot={3} />
      </Shot>

      {/* ── THE BACKING BEAT: you decide → pile-on → Leo hovers → lands alone ── */}
      <Shot a={t.c_call} b={t.c_rule} push={0.03}>
        <Plate file="bg_night_back" blur={14} dim={0.3} />
        <FaceCard name="sam" label="SAM" x={90} y={BOARD_Y} color="#2a6f55" seed={164} cues={[{ at: 0, face: 'master' }, { at: t.bets[0], face: 'smug' }]} />
        <FaceCard name="priya" label="PRIYA" x={590} y={BOARD_Y} color="#245f86" seed={165} cues={[{ at: 0, face: 'master' }, { at: t.bets[1], face: 'shocked' }, { at: t.land, face: 'happy' }]} />
        <CallIt r={[t.c_call, t.c_bets]} top={262} sides={[]} />
        {f >= t.pause[0] && f < t.c_bets && (
          <div style={{ position: 'absolute', top: 360, left: 70, width: 850, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 130, color: colors.gold, ...stroke(9) }}>
            {3 - Math.min(2, Math.floor((f - t.pause[0]) / Math.ceil((t.c_bets - t.pause[0]) / 3)))}
          </div>
        )}
        <div style={{ position: 'absolute', left: 90, top: CHIP_Y, width: 400, display: 'flex', justifyContent: 'center', gap: 8 }}>
          {(['Jordan', 'Maya', 'Ava'] as const).map((w, i) => <BetChip key={w} who={w} at={t.bets[i]} i={i} size={84} />)}
        </div>
        <div style={{ position: 'absolute', left: 590, top: CHIP_Y, width: 400, display: 'flex', justifyContent: 'center' }}>
          <BetChip who="Leo" at={t.land} size={84} cheer maybeAt={[t.land + 10, t.c_rule]} />
        </div>
        <HoverChip who="Leo" from={t.hover} land={t.land} xA={440} xB={640} xTo={790} top={CHIP_Y} size={84} />
      </Shot>

      {/* ── THE RULE on the real app: who backs who + UNDERDOG takeover ── */}
      <Shot a={t.c_rule} b={t.c_duel} push={0.03}>
        <Plate file="bg_night_back" blur={16} dim={0.25} />
        <AppPhone screen="f1_bet-on-your-friends" push={lin(f, t.c_rule, t.c_duel, 1.02, 1.06)}>
          <AppReveal party={false} at={t.c_rule + 4} alertAt={t.alert} width={(494 - 4) * 1.6}
            a={{ name: 'Priya', animal: ANIMAL.Priya }} b={{ name: 'Sam', animal: ANIMAL.Sam }}
            backA={[{ name: 'Leo', animal: ANIMAL.Leo }]}
            backB={[{ name: 'Jordan', animal: ANIMAL.Jordan }, { name: 'Maya', animal: ANIMAL.Maya }, { name: 'Ava', animal: ANIMAL.Ava }]} />
        </AppPhone>
      </Shot>

      {/* ── THE TURNS DUEL ── */}
      <Shot a={t.c_duel} b={t.c_turn} push={0.05}>
        <Plate file="bg_night_back" dim={0.2} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: 540, height: 1920, overflow: 'hidden' }}>
          <CloseUp name="sam" w={540} h={1920} s={0.8} cx={290} cy={1000} seed={166}
            cues={[{ at: 0, face: 'smug' }, { at: ans[1] + 6, face: 'shocked' }]}
            talk={[[ans[0], ans[0] + 14]]} />
        </div>
        <div style={{ position: 'absolute', left: 540, top: 0, width: 540, height: 1920, overflow: 'hidden' }}>
          <CloseUp name="priya" w={540} h={1920} s={0.8} cx={250} cy={1000} seed={167} flip
            cues={[{ at: 0, face: 'master' }, { at: ans[1] + 2, face: 'smug' }]}
            talk={[[ans[1], ans[1] + 18]]} />
        </div>
        <div style={{ position: 'absolute', left: 532, top: 0, width: 16, height: 1920, background: INK }} />
        <Answer text="Eggs!" at={ans[0]} to={ans[1]} x={290} y={560} />
        <Answer text="Shakshuka." at={ans[1]} to={t.c_turn} x={760} y={560} gold />
        {ans.map((a, i) => <Ring key={a} a={a} b={a + 39} x={i % 2 ? 810 : 270} y={1420} r={70} />)}
      </Shot>

      {/* ── SAM'S LAST TURN: the hook comes back, now with stakes ── */}
      <Shot a={t.c_turn} b={t.c_win} push={0.1} origin="50% 40%" shake={(x) => (inR(x, t.freeze[0], t.c_win) ? (x >= t.buzz && x < t.buzz + 12 ? 14 : 0) : lin(x, t.c_turn, t.freeze[0], 1, 7))}>
        <AbsoluteFill style={{ background: `radial-gradient(70% 50% at 50% 42%, #5a1440 0%, #1a0430 75%)` }} />
        <div style={{ position: 'absolute', inset: 0, filter: frozen ? 'saturate(0.3) brightness(0.85)' : undefined }}>
          <CloseUp name="sam" w={1080} h={1920} s={1.3} cx={540} cy={820} seed={168}
            cues={[{ at: 0, face: 'shocked' }, { at: t.pizza, face: 'smug' }, { at: t.buzz, face: 'sad' }]} talk={[[t.pizza, t.pizza + 16]]} />
          {f < t.pizza && <Sweat from={t.c_turn + 10} x={720} y={620} />}
        </div>
        {frozen && <AbsoluteFill style={{ background: 'rgba(120,180,255,.12)' }} />}
        {f < t.pizza && <Ring a={t.c_turn} b={t.freeze[0]} x={540} y={1370} r={104} frozen={frozen} />}
        <Answer text="…COLD PIZZA?! 🍕" at={t.pizza} to={t.c_win} x={540} y={1220} gold px={84} />
        {f >= t.buzz && (
          <div style={{ position: 'absolute', left: 540 - 130, top: 1110, width: 260, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${spring({ frame: f - t.buzz, fps: 30, config: SPRING.pop })}) rotate(-8deg)`, fontSize: 230, lineHeight: 1, opacity: 0.95 }}>❌</div>
        )}
      </Shot>

      {/* ── WIN: the room ── */}
      <Shot a={t.c_win} b={t.c_pay} push={0.06} origin="50% 60%" shake={(x) => lin(x, t.c_win, t.c_win + 14, 14, 0)}>
        {/* D8 warm ending: the shock turns into laughter, Sam included */}
        <Living cues={{ priya: [{ at: 0, face: 'laughing' }], leo: [{ at: 0, face: 'laughing' }], sam: [{ at: 0, face: 'shocked' }, { at: t.c_win + 40, face: 'laughing' }], jordan: [{ at: 0, face: 'shocked' }, { at: t.c_win + 34, face: 'laughing' }], maya: [{ at: 0, pose: 'facepalm' }, { at: t.c_win + 44, face: 'laughing' }], ava: [{ at: 0, face: 'shocked' }, { at: t.c_win + 30, face: 'laughing' }] }} />
      </Shot>

      {/* ── PAYOFF on the real app ── */}
      <Shot a={t.c_pay} b={t.c_fam} push={0.05}>
        <Plate file="bg_night_back" blur={16} dim={0.3} />
        <AppPhone screen="f2_the-upset" y0={-50} push={lin(f, t.c_pay, t.c_fam, 1, 1.05)} />
      </Shot>

      {/* ── FAMILY LINE: the same game at grandma's 80th ── */}
      <Shot a={t.c_fam} b={t.end} push={0.06}>
        <Plate file="t15_grandma" />
      </Shot>

      {/* ── CAPTIONS: every voice line, word for word ── */}
      {/* h1 + h2 share one caption (the second half lands with its voice line) so it gets its 6-word hold */}
      <Say id="h1" text="*5 seconds:*" px={96} top={262} until={v.h2} />
      <Say id="h2" text="*5 seconds:* name a *breakfast food.*" px={84} top={262} until={v.h3} />
      <Say id="h3" text="he eats breakfast *every single day.*" px={72} top={262} until={t.c_room} />
      <Say id="s1n" text="in *Underdog*, two friends go *head to head*" px={64} top={262} until={t.card} />
      <Say id="s2n" text="*stall for 5 seconds* and you lose ⏱️" px={64} top={560} until={t.c_face} />
      <Say id="s3m" text="this round: *Sam vs Priya*" px={72} top={262} until={t.c_call} />
      <Say id="s4" text="which friend *wins this?*" px={72} top={1290} until={v.s5} />
      <Say id="s5" text="*you decide* who you back 👇" px={72} top={1290} until={t.c_bets} />
      <Say id="s6" text="everyone bets on *Sam*" px={72} top={1290} until={v.s7} />
      <Say id="s7" text="except *Leo*." px={84} top={1290} until={t.c_rule} />
      <Say id="s8m" text="a third of the vote or less? *underdog.* *triple points.*" px={60} top={262} until={t.c_duel} />
      <Say id="s13m" text="Sam's turn. if he blanks, *Leo scores triple points*" px={60} top={262} until={t.pizza} />
      <Say id="s16m" text="*Priya wins!* she proved them *all wrong*" px={68} top={262} until={t.c_pay} />
      <Say id="s18m" text="Leo *called it.* *triple points!*" px={76} top={262} until={t.c_fam} />
      <Say id="s21n" text="*game night*… or *grandma's 80th* 🎂" px={68} top={262} until={t.end} />

      <EndCard at={t.end} question="Does cold pizza count? 🍕👇" seed="t16-end" glow="#5a1a9e" audience="family" />

      {/* ── SOUND ── */}
      <Audio src={staticFile('music/t16_bed.wav')} volume={(x) => (x < t.c_room ? 0 : ducked(x))} name="score" />
      <Audio src={staticFile(`vo/t16_${cut}.wav`)} volume={1} name="voice-over" />
      {hookTicks.map((k, i) => <Fx key={`ht${k}`} n="beep_hi" at={k} v={0.35 + i * 0.07} />)}
      {hookTicks.slice(0, -1).map((k, i) => <Fx key={`hh${k}`} n="tick2" at={Math.round((k + hookTicks[i + 1]) / 2)} v={0.4} />)}
      <Fx n="scratch" at={t.hook_freeze} v={0.7} />
      {[t.c_room, t.c_face, t.c_call, t.c_rule, t.c_duel, t.c_turn, t.c_pay, t.c_fam].map((a) => <Sfx key={`w${a}`} name="whoosh" at={a} volume={0.3} />)}
      <Sfx name="whoosh" at={t.wheel[0]} volume={0.4} />
      <Fx n="wheelticks" at={t.wheel[0] + 4} v={0.55} />
      <Sfx name="reveal" at={t.card} volume={0.6} />
      <Fx n="rimshot" at={t.c_face + 4} v={0.5} />
      {[0, 1, 2].map((k) => <Fx key={`p${k}`} n="tick2" at={t.pause[0] + Math.round(k * (t.c_bets - t.pause[0]) / 3)} v={0.6} />)}
      {t.bets.map((a: number, i: number) => <Sfx key={`c${a}`} name="ding" at={a} volume={0.45 + i * 0.1} />)}
      <Sfx name="drumroll" at={t.hover} volume={0.45} />
      <Fx n="scratch" at={t.land} v={0.6} />
      <Sfx name="land" at={t.land} volume={0.7} />
      <Sfx name="drumroll" at={t.c_rule + 4} volume={0.4} />
      <Sfx name="underdog" at={t.alert} volume={0.75} />
      {ans.map((a, i) => <Sfx key={`a${a}`} name="pop" at={a} volume={0.5 + i * 0.05} />)}
      {ans.map((a) => <Fx key={`at${a}`} n="tick2" at={a + 20} v={0.3} />)}
      <Fx n="rimshot" at={ans[1] + 8} v={0.55} />
      {turnTicks.map((k, i) => <Fx key={`tt${k}`} n="beep_hi" at={k} v={0.35 + i * 0.07} />)}
      <Fx n="freeze" at={t.freeze[0]} v={0.7} />
      <Fx n="boing" at={t.pizza} v={0.7} />
      <Fx n="buzzer" at={t.buzz} v={0.75} />
      <Sfx name="fanfare" at={t.c_win} volume={0.7} />
      <Sfx name="jackpot" at={t.c_win + 2} volume={0.6} />
      <Sfx name="reveal" at={t.c_pay} volume={0.6} />
      <Sfx name="coin" at={v.s18m + Math.round(D.s18m * 0.6)} volume={0.7} />
      <Sfx name="pop" at={t.end} volume={0.6} />
    </AbsoluteFill>
  );
};
