// Code-rigged ChatGPT cast puppet (REEL_PLAYBOOK B9). Art: reel-research/avatars/assets → public/cast.
// Body = the master image; the head is swapped from the expression files (pixel-aligned, measured 4 Dec:
// 0 px offset on every variant), so the body never shimmers when the face changes.
// Every timing comes from CHARACTER / SPRING in src/brand/motionTokens.ts.
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CHARACTER, EASE, SPRING } from '../brand/motionTokens';

export type CastName = 'sam' | 'priya' | 'leo' | 'maya' | 'ava' | 'jordan';
export type Face = 'master' | 'happy' | 'laughing' | 'shocked' | 'smug' | 'sad';
/** Full-body pose files (replace the whole puppet while active). */
export type Pose = 'popcorn' | 'jump' | 'point' | 'shrug' | 'facepalm';

/** Source art is 1024×1536. Neck line (y) where the head layer meets the body layer, measured per character. */
export const CAST_ART = { w: 1024, h: 1536 } as const;
const NECK: Record<CastName, number> = { sam: 570, priya: 620, leo: 620, maya: 620, ava: 590, jordan: 525 }; // ava/jordan measured 9 Dec
/** Head centre x in the art (for the squash/tilt pivot). */
const HEAD_X: Record<CastName, number> = { sam: 432, priya: 494, leo: 472, maya: 470, ava: 450, jordan: 420 };
const FEATHER = 36;
/** Pose files drawn at a different size: scale `s` and map pose point `p` (neck) onto master point `m` (measured 4 Dec). */
const POSE_FIT: Partial<Record<string, { s: number; p: [number, number]; m: [number, number] }>> = {
  leo_jump: { s: 1.35, p: [445, 480], m: [472, 639] },
}; // px of soft blend at the neck seam

const src = (n: CastName, f: string) => staticFile(`cast/${n}_${f}.png`);

export type Cue = { at: number; face?: Face; pose?: Pose | null };

export type PuppetProps = {
  name: CastName;
  /** Bottom-centre of the art in the scene (px). */
  x: number;
  y: number;
  scale: number;
  /** Timeline of faces / poses (sorted by `at`). The first cue should be at 0. */
  cues?: Cue[];
  /** Frame ranges [start, end) when this character is speaking (mouth swaps every CHARACTER.talkSwapFrames). */
  talk?: [number, number][];
  /** Frame the jump starts (anticipation squash, then airborne, then lands with SPRING.land). */
  jumpAt?: number;
  /** Per-character seed so blinks and idle phases never line up. */
  seed: number;
  /** Mirror horizontally. */
  flip?: boolean;
};

const current = (cues: Cue[], f: number) => {
  let face: Face = 'master';
  let pose: Pose | null = null;
  let changedAt = -999;
  for (const c of cues) {
    if (c.at > f) break;
    if (c.face && c.face !== face) { face = c.face; changedAt = c.at; }
    if (c.pose !== undefined && c.pose !== pose) { pose = c.pose; changedAt = c.at; }
  }
  return { face, pose, changedAt };
};

/** Deterministic blink schedule: every 75–150 frames, offset per seed. */
const isBlinking = (f: number, seed: number) => {
  const [lo, hi] = CHARACTER.blinkEveryFrames;
  let t = Math.floor(random(`blink0-${seed}`) * (hi - lo)) + 20;
  let i = 0;
  while (t <= f) {
    if (f < t + CHARACTER.blinkClosedFrames) return true;
    t += lo + Math.floor(random(`blink-${seed}-${i++}`) * (hi - lo));
  }
  return false;
};

export const Puppet: React.FC<PuppetProps> = ({ name, x, y, scale, cues = [{ at: 0 }], talk = [], jumpAt, seed, flip }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { face, pose, changedAt } = current(cues, f);
  const talking = talk.some(([a, b]) => f >= a && f < b);
  const mouthOpen = talking && Math.floor((f - (talk.find(([a, b]) => f >= a && f < b)?.[0] ?? 0)) / CHARACTER.talkSwapFrames) % 2 === 0;
  const blink = !talking && !pose && face === 'master' && isBlinking(f, seed);
  const headFile = mouthOpen ? 'talk' : blink ? 'blink' : face;

  // Idle: breathing (scaleY) and sway, phases offset per character.
  const t = f / fps;
  const ph = random(`ph-${seed}`) * Math.PI * 2;
  const breathe = 1 + CHARACTER.breathe.amount * Math.sin((2 * Math.PI * t) / CHARACTER.breathe.seconds + ph);
  const sway = CHARACTER.sway.degrees * Math.sin((2 * Math.PI * t) / CHARACTER.sway.seconds + ph * 1.7);

  // Head squash for 4 frames after any face change (instant swap + squash).
  const k = f - changedAt;
  const sq = k >= 0 && k < CHARACTER.squash.frames
    ? interpolate(k, [0, CHARACTER.squash.frames], [0, 1], { easing: EASE.out })
    : 1;
  const headSY = CHARACTER.squash.scaleY + (1 - CHARACTER.squash.scaleY) * sq;
  const headSX = CHARACTER.squash.scaleX + (1 - CHARACTER.squash.scaleX) * sq;
  const tilt = face === 'smug' && !pose ? CHARACTER.headTiltDeg * (flip ? 1 : -1) : 0;

  // Jump: anticipation squash, airborne arc, land with SPRING.land.
  let jumpY = 0, bodySY = 1, bodySX = 1;
  if (jumpAt !== undefined && f >= jumpAt) {
    const { anticipationFrames: A, airFrames: AIR, heightPx } = CHARACTER.jump;
    const j = f - jumpAt;
    if (j < A) {
      const p = interpolate(j, [0, A], [0, 1]);
      bodySY = 1 - 0.1 * p; bodySX = 1 + 0.06 * p;
    } else if (j < A + AIR) {
      const p = (j - A) / AIR;
      jumpY = -heightPx * Math.sin(Math.PI * p) / scale;
      bodySY = 1.05; bodySX = 0.97;
    } else {
      const s = spring({ frame: j - A - AIR, fps, config: SPRING.land });
      bodySY = 0.9 + 0.1 * s; bodySX = 1.06 - 0.06 * s;
    }
  }

  const W = CAST_ART.w, H = CAST_ART.h, neck = NECK[name];
  const bodyMask = `linear-gradient(to bottom, transparent ${neck - FEATHER}px, #000 ${neck}px)`;
  // Head stays fully opaque down to the neck; the body fades in on top across the feather band, so the seam has no see-through gap.
  const headMask = `linear-gradient(to bottom, #000 ${neck}px, transparent ${neck}px)`;
  const layer: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: W, height: H };

  return (
    <div style={{
      position: 'absolute', left: x - W / 2, top: y - H, width: W, height: H, // scaled about its bottom centre = (x, y)
      transformOrigin: '50% 100%',
      transform: `scale(${scale}) translateY(${jumpY}px) rotate(${sway}deg) scale(${bodySX * (flip ? -1 : 1)}, ${bodySY * breathe})`,
    }}>
      {pose ? (
        (() => {
          const fit = POSE_FIT[`${name}_${pose}`];
          const t = fit ? `translate(${fit.m[0] - fit.s * fit.p[0]}px, ${fit.m[1] - fit.s * fit.p[1]}px) scale(${fit.s})` : undefined;
          return <Img src={src(name, pose)} style={{ ...layer, transformOrigin: '0 0', transform: t }} />;
        })()
      ) : (
        <>
          {/* Head layer goes first so the body's feathered top covers the neck seam. */}
          <div style={{ ...layer, transformOrigin: `${HEAD_X[name]}px ${neck}px`, transform: `rotate(${tilt}deg) scale(${headSX}, ${headSY})` }}>
            <Img src={src(name, headFile)} style={{ ...layer, WebkitMaskImage: headMask, maskImage: headMask }} />
          </div>
          <Img src={src(name, 'master')} style={{ ...layer, WebkitMaskImage: bodyMask, maskImage: bodyMask }} />
        </>
      )}
      {/* Preload every file this puppet may swap to, so swaps never wait on a network fetch. */}
      <AbsoluteFill style={{ opacity: 0, pointerEvents: 'none' }}>
        {(['talk', 'blink', ...new Set(cues.map((c) => c.face).filter(Boolean)), ...new Set(cues.map((c) => c.pose).filter(Boolean))] as string[])
          .map((file) => <Img key={file} src={src(name, file)} style={{ width: 1, height: 1 }} />)}
      </AbsoluteFill>
    </div>
  );
};
