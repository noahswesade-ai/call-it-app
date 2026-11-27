// Word-by-word pop-in captions that stay inside the social-app safe zone.
// Wrap a word in *stars* to colour it (e.g. "Your friends are betting *AGAINST* you").
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../brand/motion';
import { colors, fonts, SAFE } from '../brand/theme';

export const Captions: React.FC<{
  text: string;
  /** Frames between words. */
  stagger?: number;
  start?: number;
  fontSize?: number;
  /** Distance from the top of the frame (defaults to just inside the safe zone). */
  top?: number;
  /** Or place it from the bottom (inside the safe zone). */
  bottom?: number;
  highlight?: string;
  color?: string;
}> = ({ text, stagger = 4, start = 0, fontSize = 104, top, bottom, highlight = colors.gold, color = colors.white }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const words = text.split(/\s+/).filter(Boolean);
  const place: React.CSSProperties = bottom !== undefined ? { bottom: Math.max(bottom, SAFE.bottom) } : { top: top ?? SAFE.top };
  return (
    <div style={{
      position: 'absolute', left: SAFE.left, width: width - SAFE.left - SAFE.right, ...place,
      display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignContent: 'flex-start',
      columnGap: fontSize * 0.26, rowGap: fontSize * 0.02,
    }}>
      {words.map((raw, i) => {
        const hot = raw.startsWith('*') && raw.endsWith('*');
        const w = hot ? raw.slice(1, -1) : raw;
        const s = pop(frame, fps, start + i * stagger, { damping: 10, stiffness: 220, mass: 0.5 });
        return (
          <span key={i} style={{
            display: 'inline-block', fontFamily: fonts.display, fontWeight: 800, fontSize, lineHeight: 1.04,
            letterSpacing: '-0.02em', color: hot ? highlight : color,
            WebkitTextStroke: `${fontSize * 0.1}px ${colors.ink}`, paintOrder: 'stroke fill',
            textShadow: `0 ${fontSize * 0.07}px 0 ${colors.ink}, 0 ${fontSize * 0.14}px ${fontSize * 0.25}px rgba(0,0,0,0.5)`,
            transform: `translateY(${(1 - s) * 40}px) scale(${0.6 + 0.4 * s}) rotate(${hot ? -3 : 0}deg)`,
            opacity: Math.min(1, s * 2.5),
          }}>{w}</span>
        );
      })}
    </div>
  );
};
