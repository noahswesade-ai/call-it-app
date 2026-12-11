// Test 17 "who knows Sam?" (11 Dec 2026): hook-first rebuild of Test 13 in the Test 15 style (owner OK, 11 Dec).
// Classic mode (points only; the rotation after T15's party reel). Know Your Friends: Sam secretly locks in his go-to
// 2am snack; Maya (10-year best friend, the favourite) vs Priya (3 months, the underdog). The room backs Maya, only Leo
// backs Priya. Maya: pizza. Priya: dry cereal. Sam: dry cereal. Real bank prompt "What's {S}'s go-to snack at 2am?".
//   A · Tag:   ends "So, who knows you best? Tag them." (comment/tag driver)
//   B · HowTo: ends "It's free. One phone hosts, and friends join with the app or a browser." (download driver)
// Scenes = ChatGPT art (free). Phones = real app screenshots fitted to the glass. Timeline + voice: t17_build_vo.py.
import { AbsoluteFill, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig, getInputProps } from 'remotion';
import { Audio } from '@remotion/media';
import { Puppet, type CastName, type Cue } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { colors, fonts } from '../brand/theme';
import { SPRING } from '../brand/motionTokens';
import { AppReveal } from './AppReveal';
import { ANIMAL, AppPhone, ChallengeCard, EndCard, Fx, INK, WheelMoment, lin, stroke } from './kit';
import TL from './t17_timeline.json';

type Cut = 'A' | 'B' | 'C'; // C = Spanish version of A (never mix languages)
type T = (typeof TL)['A'];
const cast = (f: string) => staticFile(`cast/${f}.png`);
const inR = (f: number, a: number, b: number) => f >= a && f < b;

export const SAM_IDS: Record<string, Cut> = { 'T17A-Tag': 'A', 'T17B-HowTo': 'B', 'T17C-ES': 'C' };
export const samTotal = (id: string) => (TL[SAM_IDS[id] ?? 'A'] as T).total;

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


/** Sam's phone-glow close-up: the plate darkened to "lights low", a cool glow pulsing on his face with each heartbeat. */
const GlowCU: React.FC<{ beats: number[]; freeze?: [number, number] }> = ({ beats, freeze }) => {
  const f = useCurrentFrame();
  const frozen = freeze && inR(f, freeze[0], freeze[1]);
  const ff = frozen ? freeze![0] : f;
  const pulse = beats.reduce((m, b) => Math.max(m, ff >= b && ff < b + 14 ? lin(ff, b, b + 14, 1, 0) : 0), 0);
  return (
    <>
      <Plate file="t17_hook" style={{ filter: `brightness(${0.62 + 0.08 * pulse}) saturate(${frozen ? 0.35 : 1})` }} />
      <AbsoluteFill style={{ background: `radial-gradient(28% 18% at 52% 50%, rgba(120,200,255,${0.22 + 0.25 * pulse}) 0%, rgba(120,200,255,0) 100%)`, mixBlendMode: 'screen' }} />
      <AbsoluteFill style={{ background: 'radial-gradient(65% 50% at 50% 48%, rgba(0,0,0,0) 45%, rgba(8,0,20,.75) 100%)' }} />
      {frozen && <AbsoluteFill style={{ background: 'rgba(120,180,255,.12)' }} />}
    </>
  );
};

export const SamScenes: React.FC<{ variant: string }> = ({ variant }) => {
  const cut: Cut = SAM_IDS[variant] ?? 'A';
  const es = cut === 'C';
  const L = (en: string, sp: string) => (es ? sp : en);
  const t = TL[cut] as T;
  const f = useCurrentFrame();
  const v = t.vo as Record<string, number>;
  const hookBeats = beatsFrom(0, 9, 0, 30, 0.82);
  const samBeats = beatsFrom(t.c_sam, 10, 4, 18, 0.85).filter((b) => b < t.c_win);
  return (
    <AbsoluteFill style={{ background: '#120328', overflow: 'hidden' }}>
      {/* ── HOOK: lights low, Sam secretly locks in his answer ── */}
      <Shot a={0} b={t.c_intro} push={0.07} origin="50% 45%">
        <GlowCU beats={hookBeats} />
      </Shot>

      {/* ── STORY ─────────────────────────────────────────────── */}
      <Shot a={t.c_intro} b={t.c_room} push={0.06} origin="50% 40%">
        <Plate file="t17_faceoff" />
        <Pill text={L("MAYA · 10 YEARS 👯", "MAYA · 10 AÑOS 👯")} at={v.s2 + 6} x={300} y={1420} bg="#FFC23D" px={54} rot={-4} />
        <Pill text={L("PRIYA · 3 MONTHS 🤷‍♀️", "PRIYA · 3 MESES 🤷‍♀️")} at={v.s2b + 4} x={780} y={1520} bg="#7FE3FF" px={54} rot={3} />
      </Shot>
      <Shot a={t.c_room} b={t.c_lock} push={0.04} origin="50% 60%">
        <Living cues={{ maya: [{ at: 0, face: 'smug' }], priya: [{ at: 0, face: 'shocked' }], sam: [{ at: 0, face: 'smug' }], leo: [{ at: 0, face: 'happy' }], ava: [{ at: 0, face: 'happy' }], jordan: [{ at: 0, face: 'happy' }] }} />
        {/* the logo wheel spins and the real question card pops under "Each round, two players go head to head" */}
        <WheelMoment r={[t.wheel[0], t.wheel[1]]} land="kyf" text="" />
        <ChallengeCard r={[t.card, t.c_lock]} cat="kyf" prompt={L("What's Sam's go-to snack at 2am?", "¿Cuál es el snack favorito de Sam a las 2 de la madrugada?")} label={es ? '¿Conoces a tus amigos?' : undefined} top={262} />
      </Shot>
      <Shot a={t.c_lock} b={t.c_bets} push={0.04}>
        <Plate file="t17_hook" blur={16} dim={0.35} />
        {es ? (
          <><GlowCU beats={[t.c_lock + 6, t.c_lock + 30]} /><Pill text="🤫 RESPUESTA SECRETA" at={t.c_lock + 8} x={540} y={1380} bg="#fff" px={64} rot={-3} /></>
        ) : (
          <AppPhone screen="f5a_know-your-friends" push={lin(f, t.c_lock, t.c_bets, 1, 1.05)} />
        )}
      </Shot>
      <Shot a={t.c_bets} b={t.c_leo} push={0.05} origin="50% 60%">
        <Living cues={{ maya: [{ at: 0, face: 'master' }], priya: [{ at: 0, face: 'sad' }], sam: [{ at: 0, face: 'smug' }], leo: [{ at: 0, face: 'happy' }], ava: [{ at: 0, face: 'smug' }], jordan: [{ at: 0, face: 'smug' }] }}>
          {(['Jordan', 'Ava'] as const).map((n, i) => <Pill key={n} text={`${n} → MAYA`} at={t.bets[i]} x={i ? 700 : 340} y={i ? 860 : 760} bg="#FFC23D" px={50} rot={i % 2 ? 4 : -4} />)}
        </Living>
      </Shot>
      <Shot a={t.c_leo} b={t.c_rule} push={0.1} origin="50% 40%">
        <Plate file="bg_night_back" blur={14} dim={0.15} />
        <AbsoluteFill style={{ background: `radial-gradient(50% 40% at 50% 48%, rgba(255,194,61,${0.4 + 0.1 * Math.sin(f / 4)}) 0%, rgba(255,194,61,0) 70%)` }} />
        <Puppet name="leo" x={540} y={1960} scale={1.05} seed={71} cues={[{ at: 0, face: 'smug' }]} />
        <Pill text="Leo → PRIYA 😏" at={t.leo_bet} x={540} y={1230} bg="#7FE3FF" px={72} rot={-4} />
      </Shot>
      <Shot a={t.c_rule} b={t.c_reveal} push={0.04}>
        <Plate file="bg_night_back" blur={16} dim={0.25} />
        {es ? (
          <><Plate file="t17_faceoff" blur={10} dim={0.35} /><Pill text="🎲 APUESTA POR TUS AMIGOS" at={t.c_rule + 6} x={540} y={1150} bg={colors.gold} px={62} rot={-3} /><Pill text="🐶 EL UNDERDOG = ×3 PUNTOS" at={v.s6 - 30} x={540} y={1320} bg="#7FE3FF" px={58} rot={3} /></>
        ) : (
          <AppPhone screen="f1_bet-on-your-friends" push={lin(f, t.c_rule, t.c_reveal, 1, 1.04)} />
        )}
      </Shot>
      <Shot a={t.c_reveal} b={t.c_maya} push={0.03}>
        <Plate file="bg_night_back" blur={16} dim={0.25} />
        <AppPhone screen="f1_bet-on-your-friends" push={lin(f, t.c_reveal, t.c_maya, 1.04, 1.07)}>
          <AppReveal at={t.c_reveal} alertAt={t.alert} width={(494 - 4) * 1.6} party={false} lang={es ? 'es' : 'en'}
            a={{ name: 'Priya', animal: ANIMAL.Priya }} b={{ name: 'Maya', animal: ANIMAL.Maya }}
            backA={[{ name: 'Leo', animal: ANIMAL.Leo }]}
            backB={[{ name: 'Ava', animal: ANIMAL.Ava }, { name: 'Jordan', animal: ANIMAL.Jordan }]} />
        </AppPhone>
      </Shot>
      <Shot a={t.c_maya} b={t.c_priya} push={0.08} origin="50% 35%">
        <Plate file="t17_maya" />
        <Pill text="🍕 PIZZA" at={t.pizza + 4} x={540} y={1400} bg="#FFC23D" px={84} rot={-4} />
      </Shot>
      <Shot a={t.c_priya} b={t.c_sam} push={0.08} origin="50% 35%">
        <Plate file="t17_priya" />
        <Pill text={L("🐶 THE UNDERDOG", "🐶 EL UNDERDOG")} at={v.s8b + 4} x={540} y={1400} bg="#7FE3FF" px={70} rot={-3} />
        {f >= t.cereal && <Pill text={L("🥣 DRY CEREAL", "🥣 CEREALES SECOS")} at={t.cereal} x={540} y={1520} bg="#fff" px={78} rot={3} />}
      </Shot>
      <Shot a={t.c_sam} b={t.c_win} push={0.12} origin="52% 45%" shake={(x) => (inR(x, t.freeze[0], t.freeze[1]) ? 0 : 2)}>
        <GlowCU beats={samBeats} freeze={t.freeze as [number, number]} />
      </Shot>
      <Shot a={t.c_win} b={t.c_pay} push={0.1} origin="50% 35%" shake={(x) => lin(x, t.c_win, t.c_win + 16, 18, 0)}>
        <Plate file="t17_reveal" />
        <Pill text={L("🥣 DRY CEREAL ✅", "🥣 CEREALES SECOS ✅")} at={t.c_win + 4} x={540} y={1400} bg={colors.gold} px={78} rot={-4} />
      </Shot>
      <Shot a={t.c_pay} b={t.c_maya2} push={0.05}>
        <Plate file="t17_reveal" blur={16} dim={0.3} />
        {es ? (
          <Pill text="🎉 PRIYA Y LEO: ×3 PUNTOS" at={t.c_pay + 6} x={540} y={1250} bg={colors.gold} px={64} rot={-3} />
        ) : (
          <AppPhone screen="f2_the-upset" y0={-50} push={lin(f, t.c_pay, t.c_maya2, 1, 1.05)} />
        )}
      </Shot>
      <Shot a={t.c_maya2} b={t.end} push={0.08} origin="50% 40%">
        {/* close on Maya (top-left of the reveal art): jaw dropped, hands on her head */}
        <Plate file="t17_reveal" style={{ transformOrigin: '218px 300px', transform: 'translate(422px, -80px) scale(2.3)' }} />
      </Shot>

      {/* ── CAPTIONS (every voice line, word for word) ────────── */}
      <Caption text={L("ten years of friendship… *on the line.*", "diez años de amistad… *en juego.*")} from={4} to={t.c_intro} px={72} top={252} />
      <Say t={t} id="s2" text={L("*Maya* has been Sam's best friend for *10 years*", "*Maya* es la mejor amiga de Sam desde hace *10 años*")} px={56} top={252} />
      <Say t={t} id="s2b" text={L("*Priya* met him *3 months ago*", "*Priya* lo conoció hace *3 meses*")} px={64} top={252} />
      <Say t={t} id="s3" text={L("each round, *two players* go *head to head*", "en cada ronda, *dos jugadores* se *enfrentan*")} px={64} top={252} />
      <Say t={t} id="s3b" text={L("this round: *who knows Sam better?*", "esta ronda: *¿quién conoce mejor a Sam?*")} px={64} top={720} />
      <Say t={t} id="s3c" text={L("Sam *secretly locks in* the real answer 🤫", "Sam elige *en secreto* la respuesta real 🤫")} px={56} top={252} />
      <Say t={t} id="s4" text={L("so the whole room bets on *Maya*", "así que todo el grupo apuesta por *Maya*")} px={64} top={720} />
      <Say t={t} id="s5" text={L("except *Leo*. he backs the *underdog* 🐶", "menos *Leo*. él apuesta por el *underdog* 🐶")} px={60} top={262} />
      <Say t={t} id="s6a" text={L("in Underdog, you *bet on your friends*… and picking right *matters*", "en Underdog *apuestas por tus amigos*… y acertar *importa*")} px={54} top={252} />
      <Say t={t} id="s6" text={L("back the one *nobody picks*, and you win *triple points*", "apuesta por quien *nadie elige*, y ganas el *triple de puntos*")} px={58} top={252} />
      <Say t={t} id="s7" text={L("Maya goes first.", "empieza Maya.")} px={72} top={252} hold={6} />
      <Say t={t} id="s7b" text={L("*pizza.* obviously. 😎", "*pizza.* obviamente. 😎")} px={80} top={252} />
      <Say t={t} id="s8" text={L("now it's *Priya's turn*", "ahora le toca a *Priya*")} px={72} top={252} hold={4} />
      <Say t={t} id="s8b" text={L("the *underdog*… and only *Leo* believes in her", "es el *underdog*… y solo *Leo* cree en ella")} px={58} top={252} />
      <Say t={t} id="s9" text={L("if she's right… she and Leo win *triple points*", "si acierta… ella y Leo ganan el *triple de puntos*")} px={58} top={252} />
      <Say t={t} id="s9b" text={L("she says… *dry cereal.* straight from the box 🥣", "ella dice… *cereales secos.* directamente de la caja 🥣")} px={58} top={252} />
      <Say t={t} id="s10" text={L("and Sam's *real answer* is…", "y la *respuesta real* de Sam es…")} px={76} top={252} hold={30} />
      <Say t={t} id="s11" text={L("*DRY CEREAL!*", "*¡CEREALES SECOS!*")} px={110} top={252} hold={4} />
      <Say t={t} id="s11b" text={L("*3 months* beat *10 years!*", "*¡3 meses* ganan a *10 años!*")} px={84} top={252} />
      <Say t={t} id="s12" text={L("she *proved them all wrong.*", "les demostró a todos *que se equivocaban.*")} px={72} top={252} />
      <Say t={t} id="s12b" text={L("and Leo *called it.* *triple points!*", "y Leo *lo vio venir.* *¡triple de puntos!*")} px={68} top={252} />
      <Say t={t} id="s13" text={L("and Maya? she's *still not over it* 😅", "¿y Maya? *todavía no lo supera* 😅")} px={64} top={252} />
      {cut === 'B' && <Say t={t} id="e2" text="it's *free*. one phone hosts, friends join with the *app or a browser*" px={52} top={262} hold={60} />}

      <EndCard at={t.end} question={es ? '¿Quién te conoce MEJOR? Etiquétalo 👇' : cut === 'A' ? 'Who knows YOU best? Tag them 👇' : 'Free on the App Store & Google Play 📲'} seed="t17-end" glow="#5a1a9e" audience="family" lang={es ? 'es' : 'en'} />

      {/* ── SOUND ────────────────────────────────────────────── */}
      <Audio src={staticFile('music/snack_bed.wav')} volume={(x) => (x < t.c_intro ? 0 : inR(x, t.freeze[0], t.freeze[1]) ? 0 : ducked(t)(x))} name="score" />
      <Audio src={staticFile(`vo/t17_${cut}.wav`)} volume={1} name="voice-over" />
      {hookBeats.map((b, i) => <Fx key={`hb${b}`} n="thunk" at={b} v={0.45 + i * 0.05} />)}
      <Sfx name="tick" at={96} volume={0.7} />
      {[t.c_intro, t.c_room, t.c_lock, t.c_bets, t.c_leo, t.c_rule, t.c_reveal, t.c_maya, t.c_priya, t.c_pay, t.c_maya2].map((a) => <Sfx key={`w${a}`} name="whoosh" at={a} volume={0.32} />)}
      <Sfx name="whoosh" at={t.wheel[0]} volume={0.4} />
      <Fx n="wheelticks" at={t.wheel[0] + 4} v={0.55} />
      <Sfx name="reveal" at={t.card} volume={0.6} />
      {t.bets.map((a: number) => <Sfx key={`c${a}`} name="coin" at={a} volume={0.6} />)}
      <Sfx name="land" at={t.leo_bet} volume={0.8} />
      <Sfx name="drumroll" at={t.c_reveal} volume={0.45} />
      <Sfx name="underdog" at={t.alert} volume={0.75} />
      <Sfx name="pop" at={t.pizza + 4} volume={0.6} />
      <Sfx name="underdog" at={v.s8b + 4} volume={0.5} />
      <Sfx name="pop" at={t.cereal} volume={0.6} />
      {samBeats.map((b, i) => <Fx key={`sb${b}`} n="thunk" at={b} v={0.4 + i * 0.04} />)}
      <Sfx name="drumroll" at={t.c_sam} volume={0.55} />
      <Fx n="freeze" at={t.freeze[0]} v={0.7} />
      <Sfx name="riser" at={t.freeze[1] - 30} volume={0.6} />
      <Sfx name="fanfare" at={t.c_win} volume={0.7} />
      <Sfx name="jackpot" at={t.c_win + 2} volume={0.7} />
      <Sfx name="reveal" at={t.c_pay} volume={0.6} />
      <Sfx name="coin" at={v.s12b + 20} volume={0.7} />
      <Fx n="rimshot" at={v.s13 + 30} v={0.5} />
      <Sfx name="pop" at={t.end} volume={0.6} />
    </AbsoluteFill>
  );
};
