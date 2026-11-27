// Brand-coloured confetti. "burst" shoots out of a point; "rain" falls from the top.
import { random, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../brand/theme';

const PALETTE = [colors.gold, colors.pink, colors.cyan, colors.green, colors.magenta, colors.white];

export const Confetti: React.FC<{
  mode?: 'burst' | 'rain';
  count?: number;
  /** Burst origin in pixels. */
  x?: number;
  y?: number;
  seed?: string;
}> = ({ mode = 'burst', count = 140, x, y, seed = 'confetti' }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const ox = x ?? width / 2;
  const oy = y ?? height * 0.45;
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {Array.from({ length: count }).map((_, i) => {
        const r = (k: string) => random(`${seed}-${k}-${i}`);
        const w = 14 + r('w') * 16;
        const h = w * (0.5 + r('h') * 0.9);
        let px: number;
        let py: number;
        if (mode === 'burst') {
          const ang = r('a') * Math.PI * 2;
          const speed = 900 + r('s') * 1700;
          const drag = 1 - Math.exp(-2.2 * t);
          px = ox + (Math.cos(ang) * speed * drag) / 2.2 + Math.sin(t * 6 + i) * 20;
          py = oy + (Math.sin(ang) * speed * drag) / 2.2 - 500 * drag + 900 * t * t * 0.55;
        } else {
          const delay = r('d') * 1.2;
          const tt = Math.max(0, t - delay);
          px = r('x') * width + Math.sin(tt * 3 + i) * 50;
          py = -60 + tt * (500 + r('s') * 500);
        }
        const rot = (r('r') * 360 + t * (300 + r('rs') * 500)) % 360;
        const flip = Math.abs(Math.cos(t * (5 + r('f') * 6) + i));
        return (
          <div key={i} style={{
            position: 'absolute', left: px, top: py, width: w, height: h,
            background: PALETTE[i % PALETTE.length], borderRadius: i % 5 === 0 ? '50%' : 3,
            transform: `rotate(${rot}deg) scaleY(${0.2 + 0.8 * flip})`,
          }} />
        );
      })}
    </div>
  );
};
