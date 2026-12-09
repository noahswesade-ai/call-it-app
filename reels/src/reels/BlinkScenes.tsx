// Test 12 blink trivia, SCENES version (owner, 9 Dec: "every reel looks practically identical… a single colour
// screen with two heads in two boxes"). Same story, timeline (B) and voice-over v2 as BlinkGuess, but told in
// real places with shot changes: the kitchen before the party, the phone in your hand, the living room, close-ups.
// New ChatGPT art (9 Dec): Ava + Jordan kits, kitchen set, phone-in-hand, Leo shrug, Maya facepalm.
import { AbsoluteFill, Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { Puppet, type CastName, type Cue, type Pose } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { Rays, UnderdogBurst } from '../components/UnderdogBurst';
import { colors, fonts } from '../brand/theme';
import { SPRING } from '../brand/motionTokens';
import { ChallengeCard, CloseUp, EndCard, Fx, INK, Line, NativeHook, StaccatoHook, WheelMoment, lin, stroke } from './kit';
import { B, BLINK_VARIANTS, duckedMusic, type Persp } from './BlinkGuess';

const cast = (f: string) => staticFile(`cast/${f}.png`);
type R = readonly [number, number];
const inR = (f: number, [a, b]: R) => f >= a && f < b;

/** Art is 1024×1536; "cover" a 1080×1920 frame (scale 1.25, centred). */
const BG_S = 1.25;
const BG_L = (1080 - 1024 * BG_S) / 2;
const Plate: React.FC<{ file: string; blur?: number; dim?: number }> = ({ file, blur = 0, dim = 0 }) => (
  <>
    <Img src={cast(file)} style={{ position: 'absolute', left: BG_L, top: 0, width: 1024 * BG_S, height: 1536 * BG_S, filter: blur ? `blur(${blur}px)` : undefined, transform: blur ? 'scale(1.06)' : undefined }} />
    {dim > 0 && <AbsoluteFill style={{ background: `rgba(16,4,36,${dim})` }} />}
  </>
);

/** A shot: hard cut in, slow push-in (REEL_PLAYBOOK B3), optional whip-in. */
const Shot: React.FC<{ r: R; push?: number; origin?: string; children: React.ReactNode }> = ({ r, push = 0.05, origin = '50% 45%', children }) => {
  const f = useCurrentFrame();
  if (!inR(f, r)) return null;
  const s = lin(f, r[0], r[1], 1, 1 + push);
  return <AbsoluteFill style={{ overflow: 'hidden', transform: `scale(${s})`, transformOrigin: origin }}>{children}</AbsoluteFill>;
};

/** Little name/label pill that pops on. */
const Pill: React.FC<{ text: string; at: number; x: number; y: number; bg?: string; px?: number; rot?: number }> = ({ text, at, x, y, bg = '#fff', px = 60, rot = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.pop });
  return (
    <div style={{ position: 'absolute', left: x - 400, top: y, width: 800, textAlign: 'center', transform: `scale(${s}) rotate(${rot}deg)` }}>
      <span style={{ background: bg, border: `5px solid ${INK}`, borderRadius: 18, padding: '2px 22px', fontFamily: fonts.display, fontWeight: 800, fontSize: px, color: INK, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.35)' }}>{text}</span>
    </div>
  );
};

/** A bet landing: "Sam → MAYA" chip. */
const BetPop: React.FC<{ who: string; on: 'MAYA' | 'LEO'; at: number; you?: boolean }> = ({ who, on, at, you }) => (
  <Pill text={`${who}${you ? ' (you)' : ''} bets on ${on}`} at={at} x={540} y={1200} bg={on === 'MAYA' ? '#FFC23D' : '#FF8FA3'} px={56} rot={-3} />
);

/** Close-up on one friend over a blurred room. */
const CU: React.FC<{ name: CastName; bg: string; cues: Cue[]; seed: number; talk?: [number, number][]; s?: number; glow?: boolean }> = ({ name, bg, cues, seed, talk, s = 1.12, glow }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Plate file={bg} blur={14} dim={0.15} />
      {glow && <AbsoluteFill style={{ background: `radial-gradient(50% 40% at 50% 48%, rgba(255,194,61,${0.45 + 0.1 * Math.sin(f / 4)}) 0%, rgba(255,194,61,0) 70%)` }} />}
      <CloseUp name={name} w={1080} h={1920} s={s} cx={540} cy={760} cues={cues} talk={talk} seed={seed} />
    </>
  );
};

/** Kitchen two-shot: Maya and Leo behind the counter. */
const Kitchen: React.FC<{ maya: Cue[]; leo: Cue[]; mayaTalk?: [number, number][]; leoTalk?: [number, number][] }> = ({ maya, leo, mayaTalk, leoTalk }) => (
  <>
    <Plate file="bg_kitchen_back" />
    <Puppet name="maya" x={290} y={1720} scale={0.86} cues={maya} talk={mayaTalk} seed={31} />
    <Puppet name="leo" x={800} y={1720} scale={0.86} cues={leo} talk={leoTalk} seed={32} flip />
    <Plate file="bg_kitchen_counter" />
  </>
);

/** Living room wide: the six friends on the sofa (default seating, CAST.md). */
const SEATS: { n: CastName; x: number }[] = [{ n: 'jordan', x: 70 }, { n: 'maya', x: 262 }, { n: 'sam', x: 446 }, { n: 'priya', x: 632 }, { n: 'leo', x: 820 }, { n: 'ava', x: 1010 }];
const Living: React.FC<{ cues?: Partial<Record<CastName, Cue[]>>; poses?: Partial<Record<CastName, Pose>>; hide?: CastName[]; children?: React.ReactNode }> = ({ cues = {}, poses = {}, hide = [], children }) => (
  <>
    <Img src={cast('bg_night_back')} style={{ position: 'absolute', left: BG_L, top: 0, width: 1024 * BG_S, height: 1536 * BG_S }} />
    <Img src={cast('bg_night_sofa')} style={{ position: 'absolute', left: BG_L, top: 0, width: 1024 * BG_S, height: 1536 * BG_S }} />
    {SEATS.filter((s) => !hide.includes(s.n)).map((s, i) => (
      <Puppet key={s.n} name={s.n} x={s.x} y={1640} scale={0.5} seed={40 + i} flip={s.x > 540}
        cues={poses[s.n] ? [{ at: 0, pose: poses[s.n] }] : cues[s.n] ?? [{ at: 0 }]} />
    ))}
    {children}
    <Img src={cast('bg_night_front')} style={{ position: 'absolute', left: BG_L, top: 0, width: 1024 * BG_S, height: 1536 * BG_S }} />
  </>
);

/** Point of view: your own phone, showing the real app UI (code-drawn) inside the screen. */
const PHONE = { k: 1.6, x0: -289, y0: -142, scr: { x: 277, y: 189, w: 483, h: 1008 } };
const Phone: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg = 'bg_night_back' }) => {
  const { k, x0, y0, scr } = PHONE;
  const sw = scr.w * k, sh = scr.h * k, sx = x0 + scr.x * k, sy = y0 + scr.y * k;
  const inner = sw / 1080; // the app frame is 1080 wide, scaled into the screen
  const vh = sh / inner; // virtual height of the screen in app pixels
  return (
    <>
      <Plate file={bg} blur={16} dim={0.25} />
      <Img src={cast('prop_hand_phone')} style={{ position: 'absolute', left: x0, top: y0, width: 1024 * k, height: 1536 * k }} />
      <div style={{ position: 'absolute', left: sx, top: sy, width: sw, height: sh, overflow: 'hidden', borderRadius: 46, background: 'linear-gradient(180deg,#2A0B4E,#120328)' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: vh, transform: `scale(${inner})`, transformOrigin: '0 0' }}>
          <div style={{ position: 'absolute', left: 0, top: (vh - 1920) / 2, width: 1080, height: 1920 }}>{children}</div>
        </div>
      </div>
    </>
  );
};

/** The answer on a number line (inside the phone). */
const Answer: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - B.reveal[0], fps, config: SPRING.pop });
  const pin = spring({ frame: f - B.pin, fps, config: SPRING.land });
  const x = (v: number) => 110 + (760 * v) / 25000;
  const y = 980;
  return (
    <AbsoluteFill style={{ opacity: s }}>
      <div style={{ position: 'absolute', top: 560, left: 60, width: 960, textAlign: 'center', fontFamily: fonts.display, fontWeight: 800, fontSize: 78, color: '#fff', ...stroke(6) }}>THE ANSWER</div>
      <div style={{ position: 'absolute', top: 680, left: 60, width: 960, textAlign: 'center', transform: `scale(${pin})` }}>
        <span style={{ background: colors.green, border: `7px solid ${INK}`, borderRadius: 26, padding: '6px 30px', fontFamily: fonts.display, fontWeight: 800, fontSize: 96, color: INK }}>15–20k</span>
      </div>
      <div style={{ position: 'absolute', left: x(0), top: y, width: x(25000) - x(0), height: 12, background: '#fff', borderRadius: 6 }} />
      <div style={{ position: 'absolute', left: x(15000), top: y - 18, width: x(20000) - x(15000), height: 48, background: colors.green, borderRadius: 12, opacity: pin }} />
      {[{ v: 1200, n: 'Maya 1,200', c: '#FFC23D' }, { v: 20000, n: 'Leo 20,000', c: '#FF8FA3' }].map((m, i) => (
        <div key={m.n} style={{ position: 'absolute', left: x(m.v) - 160, top: y + (i ? -110 : 50), width: 320, textAlign: 'center' }}>
          <span style={{ background: m.c, border: `5px solid ${INK}`, borderRadius: 14, padding: '0 14px', fontFamily: fonts.body, fontWeight: 800, fontSize: 58, color: INK, whiteSpace: 'nowrap' }}>{m.n}</span>
        </div>
      ))}
    </AbsoluteFill>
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
    <div style={{ position: 'absolute', top: 330, left: 70, width: 940, textAlign: 'center', opacity: out }}>
      <span style={{ display: 'inline-block', transform: `scale(${s})`, fontFamily: fonts.display, fontWeight: 800, fontSize: 170, lineHeight: 1, color: k === 3 ? colors.green : '#fff', ...stroke(10), textShadow: '0 10px 0 rgba(0,0,0,.35)' }}>{['3', '2', '1', 'SAY IT!'][k]}</span>
    </div>
  );
};

/** Speech bubble with the guess. */
const Bubble: React.FC<{ text: string; at: number; x: number; y: number; bg?: string }> = ({ text, at, x, y, bg = '#fff' }) => (
  <Pill text={text} at={at} x={x} y={y} bg={bg} px={80} rot={x < 540 ? -4 : 4} />
);

/** Ava's celebration jump (full-body art, bounces). */
const AvaJump: React.FC<{ at: number; x: number; y: number; s: number }> = ({ at, x, y, s }) => {
  const f = useCurrentFrame();
  const k = Math.max(0, f - at);
  const hop = Math.abs(Math.sin((k / 14) * Math.PI)) * 60;
  return <Img src={cast('ava_jump')} style={{ position: 'absolute', left: x - 512 * s, top: y - 1536 * s - hop, width: 1024 * s, height: 1536 * s }} />;
};

export const BLINK_SCENE_IDS: Record<string, string> = {
  'T12C1-Underdog-Title-Scenes': 'T12C1-Underdog-Title',
  'T12B1-Backer-Title-Scenes': 'T12B1-Backer-Title',
  'T12A2-Narrator-Bar-Scenes': 'T12A2-Narrator-Bar',
  'T12A1-Narrator-Title-Scenes': 'T12A1-Narrator-Title',
  'T12C2-Underdog-Bar-Scenes': 'T12C2-Underdog-Bar',
  'T12B2-Backer-Bar-Scenes': 'T12B2-Backer-Bar',
};

export const BlinkScenes: React.FC<{ variant: string }> = ({ variant }) => {
  const base: Persp = BLINK_VARIANTS[BLINK_SCENE_IDS[variant] ?? variant] ?? BLINK_VARIANTS['T12A2-Narrator-Bar'];
  const v: Persp = { ...base, vo: `t12_${base.k}_v2` }; // the scene look always uses the paced v2 voice
  const f = useCurrentFrame();
  const youAva = v.you === 'Ava';
  const youLeo = v.you === 'Leo';
  return (
    <AbsoluteFill style={{ background: '#120328', overflow: 'hidden' }}>
      {/* 1 · Kitchen, before the party: the two of them */}
      <Shot r={[0, 66]} push={0.06}>
        <Kitchen maya={[{ at: 0, face: 'smug' }, { at: 40, face: 'laughing' }]} leo={[{ at: 0, face: 'master' }, { at: 44, face: 'shocked' }]} />
      </Shot>
      {/* 2 · CU Maya: "Maya knows every fact." */}
      <Shot r={[66, 113]} push={0.06} origin="50% 40%">
        <CU name="maya" bg="bg_kitchen_back" seed={21} cues={[{ at: 0, face: 'smug' }]} />
        <Pill text="Maya · knows every fact 🧠" at={70} x={540} y={1180} bg="#FFC23D" />
      </Shot>
      {/* 3 · CU Leo shrugging with a crisp: "And Leo… just guesses." */}
      <Shot r={[113, 165]} push={0.06} origin="50% 40%">
        <Plate file="bg_kitchen_back" blur={14} dim={0.15} />
        <Puppet name="leo" x={540} y={1980} scale={1.05} seed={22} cues={[{ at: 0, pose: 'shrug' }]} />
        <Pill text={`Leo${youLeo ? ' (you)' : ''} · guesses everything 🤷`} at={116} x={540} y={1180} bg="#FF8FA3" />
      </Shot>
      {/* 4 · Your phone: the wheel, then the question */}
      <Shot r={[165, 375]} push={0.04}>
        <Phone>
          <WheelMoment r={[150, B.wheel[1]]} land="basic" text="*game night* 🎉" />
          <ChallengeCard r={[...B.card]} cat="basic" prompt="How many times does the average person blink in a day?" top={700} />
        </Phone>
      </Shot>
      {/* 5 · Living room: Maya vs Leo, everyone picks */}
      <Shot r={[375, 516]} push={0.05} origin="50% 60%">
        <Living cues={{ maya: [{ at: 0, face: 'smug' }], leo: [{ at: 0, face: 'shocked' }, { at: 420, face: 'master' }], sam: [{ at: 0, face: 'happy' }], jordan: [{ at: 0, face: 'smug' }] }}>
          <Pill text="MAYA" at={385} x={262} y={830} bg="#FFC23D" px={64} rot={-4} />
          <Pill text="LEO" at={390} x={820} y={830} bg="#FF8FA3" px={64} rot={4} />
          <Pill text="VS" at={395} x={540} y={830} bg="#fff" px={64} />
        </Living>
        <Line text="Which friend wins this? 🤔" from={B.ask[0]} to={B.ask[1]} top={300} px={76} />
        <Line text="*You* decide who you back 👇" from={B.decide[0]} to={B.decide[1]} top={300} px={76} />
      </Shot>
      {/* 6 · The bets, one face at a time */}
      <Shot r={[516, 536]} push={0.04}><CU name="sam" bg="bg_night_back" seed={23} cues={[{ at: 0, face: 'smug' }]} /><BetPop who="Sam" on="MAYA" at={B.betAt.Sam} /></Shot>
      <Shot r={[536, 550]} push={0.04}><CU name="priya" bg="bg_night_back" seed={24} cues={[{ at: 0, face: 'happy' }]} /><BetPop who="Priya" on="MAYA" at={B.betAt.Priya} /></Shot>
      <Shot r={[550, 576]} push={0.04}><CU name="jordan" bg="bg_night_back" seed={25} cues={[{ at: 0, face: 'smug' }]} /><BetPop who="Jordan" on="MAYA" at={B.betAt.Jordan} /></Shot>
      <Line text={v.pile} from={B.pile[0]} to={576} top={300} px={76} />
      {/* 7 · Ava, last to pick… */}
      <Shot r={[576, 636]} push={0.07} origin="50% 40%">
        <CU name="ava" bg="bg_night_back" seed={26} cues={[{ at: 0, face: 'master' }, { at: 596, face: 'smug' }, { at: B.betAt.Ava, face: 'happy' }]} />
        <BetPop who="Ava" on="LEO" at={B.betAt.Ava} you={youAva} />
        <Line text={v.except} from={B.except[0]} to={B.except[1]} top={300} px={88} />
      </Shot>
      {/* 8 · Leo becomes the UNDERDOG */}
      <Shot r={[636, 747]} push={0.08} origin="50% 40%">
        <CU name="leo" bg="bg_night_back" seed={27} glow cues={[{ at: 0, face: 'shocked' }, { at: 690, face: 'happy' }]} />
        <Pill text="3 on Maya · 1 on Leo" at={640} x={540} y={1250} bg="#fff" px={50} />
        <Pill text="UNDERDOG ×3 POINTS" at={693} x={540} y={1360} bg={colors.gold} px={72} rot={-5} />
        <Line text="a third of the vote or less = *UNDERDOG*" from={B.rule[0]} to={B.rule[1]} top={300} px={70} />
      </Shot>
      {/* 9 · Kitchen: 3, 2, 1… say your number */}
      <Shot r={[747, 901]} push={0.05}>
        <Kitchen
          maya={[{ at: 0, face: 'smug' }, { at: B.mayaSays + 14, face: 'smug' }]}
          leo={[{ at: 0, face: 'master' }, { at: B.leoSays - 4, face: 'shocked' }]}
          mayaTalk={[[B.mayaSays + 2, B.mayaSays + 16]]} leoTalk={[[B.leoSays + 2, B.leoSays + 16]]} />
        <Line text="*closest number* wins 🔢" from={B.closest[0]} to={B.count[0]} top={300} px={76} />
        <Countdown />
        <Bubble text="1,200!" at={B.mayaSays} x={290} y={560} bg="#FFC23D" />
        <Bubble text="20,000?" at={B.leoSays} x={800} y={560} bg="#FF8FA3" />
        <Line text={v.guess} from={B.guessLine[0]} to={B.guessLine[1]} top={300} px={74} />
      </Shot>
      {/* 10 · The answer, on your phone */}
      <Shot r={[901, 985]} push={0.04}>
        <Phone bg="bg_kitchen_back"><Answer /></Phone>
      </Shot>
      {/* 11 · Maya can't believe it */}
      <Shot r={[985, 1011]} push={0.08} origin="50% 40%">
        <CU name="maya" bg="bg_kitchen_back" seed={28} cues={[{ at: 0, face: 'shocked' }]} />
        <Pill text="1,200 ✗" at={986} x={540} y={1330} bg={colors.red} px={70} rot={4} />
      </Shot>
      {/* 12 · The underdog wins: the room erupts */}
      <Shot r={[1011, B.end]} push={0.04} origin="50% 60%">
        <Living hide={['ava']} poses={{ maya: 'facepalm' }} cues={{ sam: [{ at: 0, face: 'sad' }], jordan: [{ at: 0, face: 'shocked' }], priya: [{ at: 0, face: 'laughing' }], leo: [{ at: 0, face: 'laughing' }, { at: B.payoff[0], pose: 'jump' }] }}>
          {f >= B.payoff[0] && <AvaJump at={B.payoff[0]} x={930} y={1720} s={0.62} />}
        </Living>
        {f < B.payoff[0] && (
          <div style={{ position: 'absolute', left: 70, top: 260, width: 940, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'relative', transform: 'scale(0.55)' }}><Rays size={1200} opacity={0.3} /><Sequence from={B.burst[0]} layout="none"><UnderdogBurst multiplier="×3 POINTS" /></Sequence></div>
          </div>
        )}
        <Line text={v.payoff} from={B.payoff[0]} to={B.end} top={300} px={70} />
      </Shot>

      {/* Hook text from frame 0 (the test variable: big title vs native bar) */}
      {v.hook.staccato ? <StaccatoHook lines={v.hook.staccato} end={B.hookEnd} px={v.hook.px} /> : <NativeHook text={v.hook.native!} end={B.hookEnd} />}

      <EndCard at={B.end} question={v.question} seed="blink-scenes-end" glow="#5a1a9e" />

      {/* Sound (same as BlinkGuess, plus a whoosh on every cut) */}
      <Audio src={staticFile('music/blink_bed.wav')} volume={duckedMusic(v.vo)} name="score" />
      <Audio src={staticFile(`vo/${v.vo}.wav`)} volume={1} name="voice-over" />
      <Sfx name="pop" at={0} volume={0.5} />
      {v.hook.staccato && <Sfx name="pop" at={20} volume={0.6} />}
      {v.hook.staccato?.length === 3 && <Sfx name="pop" at={31} volume={0.6} />}
      {[66, 113, 375, 576, 636, 747, 985, 1011].map((a) => <Sfx key={`w${a}`} name="whoosh" at={a} volume={0.32} />)}
      <Sfx name="whoosh" at={165} volume={0.5} />
      <Fx n="wheelticks" at={B.wheel[0] + 19} v={0.55} />
      <Sfx name="ding" at={B.wheel[0] + 50} volume={0.7} />
      <Sfx name="reveal" at={B.card[0]} volume={0.6} />
      <Sfx name="pop" at={385} volume={0.5} />
      <Sfx name="pop" at={390} volume={0.5} />
      {[0, 15, 30, 45].map((d) => <Sfx key={`t${d}`} name="tick" at={B.decide[0] + d} volume={0.5} />)}
      {Object.values(B.betAt).map((a, i) => <Sfx key={i} name="coin" at={a} volume={0.6} />)}
      {[B.betAt.Sam, B.betAt.Priya, B.betAt.Jordan].map((a, i) => <Sfx key={`d${i}`} name="ding" at={a + 2} volume={0.35 + i * 0.12} />)}
      <Sfx name="drumroll" at={B.except[0] + 2} volume={0.55} />
      <Sfx name="land" at={B.betAt.Ava} volume={0.8} />
      <Sfx name="underdog" at={693} volume={0.8} />
      {B.count.slice(0, 3).map((a) => <Fx key={a} n="beep_lo" at={a} v={0.7} />)}
      <Fx n="beep_hi" at={B.count[3]} v={0.8} />
      <Sfx name="pop" at={B.mayaSays} volume={0.7} />
      <Sfx name="pop" at={B.leoSays} volume={0.7} />
      <Sfx name="drumroll" at={B.guessLine[0] + 10} volume={0.6} />
      <Sfx name="reveal" at={B.reveal[0]} volume={0.6} />
      <Sfx name="ding" at={B.pin} volume={0.8} />
      <Fx n="buzzer" at={986} v={0.45} />
      <Sfx name="jackpot" at={B.burst[0] + 2} volume={0.8} />
      <Sfx name="fanfare" at={B.burst[0] + 4} volume={0.6} />
      {[0, 1].map((i) => <Sfx key={`x${i}`} name="coin" at={B.payoff[0] + 2 + i * 4} volume={0.6} />)}
      <Sfx name="pop" at={B.end} volume={0.6} />
    </AbsoluteFill>
  );
};

