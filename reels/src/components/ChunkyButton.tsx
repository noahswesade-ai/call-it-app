import { colors, fonts } from '../brand/theme';

/** The brand's chunky button: flat face with a darker bottom "lip". */
export const ChunkyButton: React.FC<{
  children: React.ReactNode;
  face?: string;
  lip?: string;
  text?: string;
  fontSize?: number;
  /** 0 = resting, 1 = fully pressed down onto its lip. */
  pressed?: number;
  style?: React.CSSProperties;
}> = ({ children, face = colors.gold, lip = colors.goldLip, text = colors.ink, fontSize = 64, pressed = 0, style }) => {
  const lipH = Math.round(fontSize * 0.2);
  const down = lipH * pressed;
  return (
    <div
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: fontSize * 0.3,
        padding: `${fontSize * 0.36}px ${fontSize * 0.8}px`,
        borderRadius: fontSize * 0.55,
        background: face, color: text,
        fontFamily: fonts.display, fontWeight: 800, fontSize, lineHeight: 1, letterSpacing: '-0.01em',
        transform: `translateY(${down}px)`,
        boxShadow: `0 ${lipH - down}px 0 ${lip}, 0 ${fontSize * 0.4}px ${fontSize * 0.6}px rgba(0,0,0,0.35)`,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
