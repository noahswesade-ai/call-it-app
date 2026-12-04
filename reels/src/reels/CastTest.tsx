// Rig test (5 s): the Phase 1 ChatGPT cast on the night sofa, animated only with the motion tokens.
// Purpose: check blink / breathe / sway / talk / face swap + squash / pose swap / jump against PadConsole
// (reel-research/avatars/compare/). Not a finished reel.
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Puppet, type CastName, type Cue, CAST_ART } from '../components/Puppet';
import { Sfx } from '../components/Sfx';
import { colors, fonts } from '../brand/theme';
import { CAMERA, CHARACTER, DUR, EASE, SPRING, TYPE } from '../brand/motionTokens';

export const CAST_TEST_DURATION = 150;

const S = 0.5; // character scale on screen
const FLOOR = 1760; // bottom of the character art (hidden behind the coffee table)
const R = CHARACTER.reactionDelayFrames;

// Story beats (frames)
const TOSS = 40; // Sam throws a popcorn piece
const CATCH = 58; // it lands in Priya's mouth
const JUMP = 96; // Leo leaps up cheering

const SEATS: { name: CastName; x: number; seed: number; cues: Cue[]; talk?: [number, number][]; jumpAt?: number; label: string; color: string }[] = [
  { name: 'maya', x: 150, seed: 4, label: 'Maya', color: colors.gold,
    cues: [{ at: 0 }, { at: 24, face: 'smug' }, { at: 36, face: 'master' }, { at: CATCH + R + 2, face: 'shocked' }, { at: JUMP + 8, pose: 'point' }] },
  { name: 'sam', x: 410, seed: 1, label: 'Sam', color: colors.green, talk: [[6, 34]],
    cues: [{ at: 0 }, { at: TOSS, pose: 'popcorn' }, { at: CATCH + 14, pose: null, face: 'happy' }, { at: JUMP + R, face: 'laughing' }] },
  { name: 'priya', x: 670, seed: 2, label: 'Priya', color: colors.cyan, talk: [[CATCH + 20, CATCH + 34]],
    cues: [{ at: 0 }, { at: TOSS + R, face: 'shocked' }, { at: CATCH - 8, pose: 'popcorn' }, { at: CATCH + 16, pose: null, face: 'smug' }, { at: JUMP + R + 2, face: 'laughing' }] },
  { name: 'leo', x: 930, seed: 3, label: 'Leo', color: colors.pink, jumpAt: JUMP,
    cues: [{ at: 0 }, { at: 14, face: 'happy' }, { at: 28, face: 'master' }, { at: CATCH + R, face: 'shocked' }, { at: JUMP, pose: 'jump' }, { at: JUMP + CHARACTER.jump.anticipationFrames + CHARACTER.jump.airFrames, pose: null, face: 'laughing' }] },
];

/** Art point → screen point for a seated puppet (ignores idle sway). */
const toScreen = (x: number, ax: number, ay: number) => ({ x: x - (CAST_ART.w * S) / 2 + ax * S, y: FLOOR - CAST_ART.h * S + ay * S });

const Room: React.FC<{ layer: 'back' | 'sofa' | 'front' }> = ({ layer }) => (
  // Plates are 1024×1536; cover 1080×1920 at 1.25× (1280 wide, 100 px cropped each side).
  <Img src={staticFile(`cast/bg_night_${layer}.png`)} style={{ position: 'absolute', left: -100, top: 0, width: 1280, height: 1920 }} />
);

const Bubble: React.FC<{ text: string; at: number; until: number; x: number; y: number; tail: 'left' | 'right' }> = ({ text, at, until, x, y, tail }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at || f >= until) return null;
  const s = spring({ frame: f - at, fps, config: SPRING.bubble });
  return (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${s})`, transformOrigin: tail === 'left' ? '20% 100%' : '80% 100%' }}>
      <div style={{ padding: '22px 34px', background: '#fff', borderRadius: 34, fontFamily: fonts.body, fontWeight: 800, fontSize: TYPE.bubblePx, color: colors.ink, whiteSpace: 'nowrap', boxShadow: '0 6px 0 rgba(0,0,0,.35)' }}>{text}</div>
      <div style={{ position: 'absolute', bottom: -18, [tail]: 48, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: '22px solid #fff' } as React.CSSProperties} />
    </div>
  );
};

const NamePill: React.FC<{ label: string; color: string; x: number; i: number }> = ({ label, color, x, i }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - DUR.groupFirstPop - i * DUR.staggerGroup, fps, config: SPRING.pop });
  const out = interpolate(f, [52, 52 + DUR.exit], [1, 0], { easing: EASE.exit, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', left: x, top: 1650, transform: `translateX(-50%) scale(${s * out})` }}>
      <span style={{ padding: '8px 22px', borderRadius: 999, background: color, color: colors.ink, fontFamily: fonts.body, fontWeight: 800, fontSize: 34, boxShadow: '0 5px 0 rgba(0,0,0,.35)' }}>{label}</span>
    </div>
  );
};

/** Popcorn piece: Sam's raised hand → arc → Priya's mouth. */
const Popcorn: React.FC = () => {
  const f = useCurrentFrame();
  if (f < TOSS + 2 || f >= CATCH) return null;
  const from = toScreen(410, 880, 500);
  const to = toScreen(670, 597, 470);
  const p = (f - TOSS - 2) / (CATCH - TOSS - 2);
  const x = from.x + (to.x - from.x) * p;
  const y = from.y + (to.y - from.y) * p - 260 * Math.sin(Math.PI * p);
  return <Img src={staticFile('cast/prop_popcorn_piece.png')} style={{ position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, transform: `rotate(${p * 540}deg)` }} />;
};

/** Native caption bar (STRATEGY R1n hook style). On screen from frame 0. */
const NativeBar: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: 'absolute', top: 300, left: 90, right: 170, textAlign: 'center' }}>
    <span style={{ display: 'inline', padding: '6px 18px', lineHeight: 1.5, background: '#fff', color: '#000', fontFamily: fonts.body, fontWeight: 700, fontSize: TYPE.nativeBarPx, borderRadius: 14, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>{text}</span>
  </div>
);

export const CastTest: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cam = 1 + CAMERA.pushInPerSecond * (f / fps);
  // Small punch-in on the catch (reveal/impact).
  const punch = interpolate(f, [CATCH, CATCH + CAMERA.punchFrames, CATCH + CAMERA.punchFrames * 3], [1, CAMERA.punchScale, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // Leo is drawn last while jumping so he overlaps his neighbours.
  const order = f >= JUMP ? [0, 1, 2, 3] : [0, 3, 1, 2];
  return (
    <AbsoluteFill style={{ background: colors.bgDeep, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${cam * punch})`, transformOrigin: '540px 1300px' }}>
        <Room layer="back" />
        <Room layer="sofa" />
        {order.map((i) => <Puppet key={SEATS[i].name} {...SEATS[i]} y={FLOOR} scale={S} />)}
        <Popcorn />
        <Room layer="front" />
        {SEATS.map((s, i) => <NamePill key={s.name} label={s.label} color={s.color} x={s.x} i={i} />)}
      </AbsoluteFill>
      <Bubble text="Bet you can't catch this" at={6} until={TOSS} x={470} y={960} tail="left" />
      <Bubble text="Too easy." at={CATCH + 20} until={JUMP} x={720} y={980} tail="left" />
      <NativeBar text="POV: you backed the friend nobody believed in." />
      <Sfx name="pop" at={6} volume={0.6} />
      <Sfx name="whoosh" at={TOSS} volume={0.7} />
      <Sfx name="ding" at={CATCH} volume={0.7} />
      <Sfx name="pop" at={CATCH + 20} volume={0.6} />
      <Sfx name="land" at={JUMP + CHARACTER.jump.anticipationFrames + CHARACTER.jump.airFrames} volume={0.8} />
    </AbsoluteFill>
  );
};
