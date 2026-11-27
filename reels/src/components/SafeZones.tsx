// Preview-only overlay: shades the areas TikTok/Reels/Shorts cover with their buttons and captions.
import { AbsoluteFill } from 'remotion';
import { SAFE } from '../brand/theme';

export const SafeZones: React.FC = () => {
  const shade = 'rgba(255, 0, 80, 0.22)';
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: SAFE.top, background: shade }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: SAFE.bottom, background: shade }} />
      <div style={{ position: 'absolute', top: SAFE.top, bottom: SAFE.bottom, left: 0, width: SAFE.left, background: shade }} />
      <div style={{ position: 'absolute', top: SAFE.top, bottom: SAFE.bottom, right: 0, width: SAFE.right, background: shade }} />
    </AbsoluteFill>
  );
};
