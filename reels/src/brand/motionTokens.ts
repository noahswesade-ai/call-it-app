// Underdog motion tokens (REEL_PLAYBOOK Part B). Every Claude-built reel uses these values, not new ones.
// Measured from competitor hits with OpenCV (reel-research/meta/motion), fitted to Remotion springs at 30 fps,
// then checked in the calibration renders (reel-research/calibration). Mirror: reel-research/motion-tokens.json.
import { Easing } from 'remotion';

export const FPS = 30;

/** Springs (Remotion spring() config). Comments: frames to reach 1 / peak overshoot / settle (±3%). */
export const SPRING = {
  /** Hook/title lines that snap on (calibration v2, PadConsole 276K lines reach full size in ~3 frames): 3f / +10% / 7f. */
  snap: { stiffness: 720, damping: 31, mass: 1 },
  /** Default entrance for characters, icons, labels, chips: 5f / +13% / 12f. (NextRound 148K, PadConsole 276K titles) */
  pop: { stiffness: 220, damping: 16, mass: 1 },
  /** Speech bubbles and "big moment" callouts: 7f / +20% / 24f. (PadConsole "¡TENGO UNA IDEA!") */
  bubble: { stiffness: 100, damping: 9, mass: 1 },
  /** Things that fly or fall in and land (players dropping into seats): 7f / +16% / 16f. (Social Gamebox 6.6M) */
  land: { stiffness: 120, damping: 11, mass: 1 },
  /** Calm settle with almost no overshoot (end-card blocks, large panels): 9f / +3% / 14f. */
  soft: { stiffness: 120, damping: 16, mass: 1 },
} as const;

/** Bezier easings for tweens (use with interpolate(..., { easing })). */
export const EASE = {
  /** Hook tags / stamps that slam in without bounce (Night Claw "IT'S BORING", 233 ms). */
  slam: Easing.bezier(0.16, 1, 0.3, 1),
  /** End-card elements and UI panels (PadConsole end card, about 266 ms). */
  out: Easing.bezier(0.33, 1, 0.68, 1),
  /** Exits: fast start, quick out. */
  exit: Easing.bezier(0.32, 0, 0.67, 0),
  /** Camera moves (push-in / pull-out) are linear and continuous. */
  camera: Easing.linear,
} as const;

/** Durations in frames at 30 fps. */
export const DUR = {
  slam: 7, // 233 ms
  panelIn: 8, // 266 ms
  exit: 6, // 200 ms
  /** Between characters popping into a group (NextRound: ~90 ms). */
  staggerGroup: 3,
  /** Between stacked hook lines ("4 AMIGOS. / 1 SOFÁ. / 0 PLANES." = 0.5 s apart). */
  staggerHookLine: 15,
  /** Exact stacked-hook rhythm (calibration v3, PadConsole frame-by-frame): lines land at these frames, speeding up. */
  hookLineFrames: [0, 20, 31] as const,
  /** Frame 0 must already show the first hook line fully (no blank or fade-in first frame). */
  hookFirstLineAt: 0,
  /** Whole group assembled and readable by this frame (calibration v2: NextRound group complete by ~frame 16). First pop starts by frame 2. */
  groupReadyBy: 16,
  groupFirstPop: 2,
  /** Minimum hold of any text: about 2.5 words/sec read speed at 30 fps (frames = words * 12, min 30). */
  textFramesPerWord: 12,
  textMinFrames: 30,
  /** Crossfades between scenes. Hits use hard cuts or continuous single-shot canvases; keep fades short. */
  crossfade: 6,
  /** Whip / slide transition. */
  whip: 8,
} as const;

/** Camera: continuous, linear, while the voiceover explains (Insight 11.5M: +13.5% over 3 s). */
export const CAMERA = {
  pushInPerSecond: 0.045, // +4.5% scale per second
  pullOutPerSecond: 0.02, // Social Gamebox 6.6M: about -2%/s
  /** Small punch-in on a reveal or impact. */
  punchScale: 1.08,
  punchFrames: 4,
  shake: { amplitudePx: 14, frames: 8 },
} as const;

/** Character puppet timings (code-rigged ChatGPT avatars). */
export const CHARACTER = {
  /** Blink: every 2.5–5 s per character, randomized, never all at once. Eyes closed for 3 frames. */
  blinkEveryFrames: [75, 150] as [number, number],
  blinkClosedFrames: 3,
  /** Idle breathing bob (scaleY) and sway. */
  breathe: { amount: 0.012, seconds: 3.2 },
  sway: { degrees: 1.5, seconds: 4.2 },
  /** Someone is always acting: a new micro-action (glance, brow, yawn) somewhere in the group every 0.7–1.5 s. */
  microActionEveryFrames: [21, 45] as [number, number],
  /** Expression swap: instant (part swap), plus a 4-frame squash on the head. */
  squash: { scaleY: 0.94, scaleX: 1.04, frames: 4 },
  /** Reaction delay after the event that causes it (a beat so the viewer sees cause, then effect). */
  reactionDelayFrames: 4,
  /** Head tilt for "thinking" / "smug". */
  headTiltDeg: 6,
  /** Talk: alternate mouth open/neutral every 3 frames while that character's line is on screen. */
  talkSwapFrames: 3,
  /** Jump: anticipation squash 4f, airborne 10f, land with SPRING.land. */
  jump: { anticipationFrames: 4, airFrames: 10, heightPx: 120 },
} as const;

/** Kinetic typography. */
export const TYPE = {
  /** Word-by-word voiceover captions (Insight / NextRound / Social Gamebox): show 1–4 words, swap instantly on the VO word timestamps. */
  captionMaxWords: 4,
  /** Active-word highlight colour (brand gold). */
  captionActive: '#FFC23D',
  /** Hook text sizes at 1080×1920: hook title 96–120 px Bricolage 800; native caption bar 54–60 px; word caption 64–72 px Jakarta 800. */
  hookTitlePx: 108,
  nativeBarPx: 56,
  captionPx: 68,
  bubblePx: 46,
  /** Outline/shadow for text over busy art: 8 px dark stroke or soft shadow 0 6 0 rgba(0,0,0,.35). */
  strokePx: 8,
} as const;

/** Audio mix (dB relative to full scale; master normalized afterwards). */
export const AUDIO = {
  voicePeakDb: -14,
  /** Music bed sits about 10 dB under voice peaks (measured on 3 hits: 10.0–10.2 dB). */
  musicUnderVoiceDb: -24,
  musicNoVoiceDb: -16,
  sfxDb: -12,
  /** SFX land on the frame the motion starts (0 offset); impacts may lead by 1 frame. */
  sfxOffsetFrames: 0,
  /** Music tempo range of the hits: 90–135 bpm (median 117). */
  tempoBpm: [95, 130] as [number, number],
} as const;
