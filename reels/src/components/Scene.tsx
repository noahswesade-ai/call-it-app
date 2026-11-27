// Wrap each scene in this for a snappy "punch-in" cut (quick zoom + flash), the way reels usually cut.
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const Scene: React.FC<{ children: React.ReactNode; flash?: boolean }> = ({ children, flash = true }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 7], [1.08, 1], { extrapolateRight: 'clamp' });
  const white = interpolate(frame, [0, 5], [0.45, 0], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>{children}</AbsoluteFill>
      {flash && <AbsoluteFill style={{ background: '#fff', opacity: white, pointerEvents: 'none' }} />}
    </AbsoluteFill>
  );
};
