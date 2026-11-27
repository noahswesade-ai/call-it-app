// Small animation helpers shared by every component.
import { interpolate, spring, type SpringConfig } from 'remotion';
import { POP_SPRING } from './theme';

/** 0 → 1 with a bouncy overshoot, starting at `delay` frames. */
export const pop = (frame: number, fps: number, delay = 0, config: Partial<SpringConfig> = POP_SPRING) =>
  spring({ frame: frame - delay, fps, config });

/** Gentle up/down float like the website's `bob` keyframes. */
export const bob = (frame: number, fps: number, amount = 14, seconds = 3.2, offset = 0) =>
  Math.sin(((frame / fps + offset) / seconds) * Math.PI * 2) * amount;

/** Gentle side-to-side tilt in degrees. */
export const sway = (frame: number, fps: number, degrees = 4, seconds = 2.6, offset = 0) =>
  Math.sin(((frame / fps + offset) / seconds) * Math.PI * 2) * degrees;

/** Linear 0→1 between two frames, clamped. */
export const ramp = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
