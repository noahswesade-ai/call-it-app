import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../brand/theme';

/** Deep-purple stage with a soft spotlight and slowly drifting sparkles. */
export const Background: React.FC<{ glow?: string; sparkles?: number; seed?: string }> = ({
  glow = '#4b1690',
  sparkles = 26,
  seed = 'bg',
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 65% at 50% 30%, ${glow} 0%, ${colors.bg2} 45%, ${colors.bg} 75%, ${colors.bgDeep} 100%)`,
      }}
    >
      {Array.from({ length: sparkles }).map((_, i) => {
        const x = random(`${seed}-x-${i}`) * width;
        const y0 = random(`${seed}-y-${i}`) * height;
        const speed = 10 + random(`${seed}-s-${i}`) * 30;
        const y = (((y0 - (frame / fps) * speed) % height) + height) % height;
        const size = 4 + random(`${seed}-r-${i}`) * 8;
        const twinkle = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(frame / 12 + i));
        const c = [colors.gold, colors.pink, colors.cyan, colors.white][i % 4];
        return (
          <div
            key={i}
            style={{
              position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%',
              background: c, opacity: twinkle, boxShadow: `0 0 ${size * 2}px ${c}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
