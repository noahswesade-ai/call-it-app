import { colors, fonts } from '../brand/theme';

/** Small tilted label like the website's "Underdog pays ×3" chips. */
export const Chip: React.FC<{
  children: React.ReactNode;
  bg?: string;
  color?: string;
  fontSize?: number;
  rotate?: number;
  style?: React.CSSProperties;
}> = ({ children, bg = colors.white, color = colors.ink, fontSize = 44, rotate = 0, style }) => (
  <div
    style={{
      display: 'inline-block', background: bg, color,
      fontFamily: fonts.body, fontWeight: 800, fontSize, lineHeight: 1.1,
      padding: `${fontSize * 0.36}px ${fontSize * 0.5}px`, borderRadius: fontSize * 0.5,
      boxShadow: `0 ${fontSize * 0.25}px ${fontSize * 0.55}px rgba(0,0,0,0.35)`,
      transform: `rotate(${rotate}deg)`, whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </div>
);
