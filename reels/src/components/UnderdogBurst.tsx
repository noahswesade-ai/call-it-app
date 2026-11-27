// The big payoff moment: spinning gold rays, "UNDERDOG WINS" and a wobbling "×3".
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../brand/motion';
import { colors, fonts } from '../brand/theme';

export const Rays: React.FC<{ size?: number; color?: string; opacity?: number }> = ({ size = 1800, color = colors.gold, opacity = 0.22 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{
      position: 'absolute', left: '50%', top: '50%', width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2,
      borderRadius: '50%', opacity,
      background: `repeating-conic-gradient(${color} 0deg 9deg, transparent 9deg 22.5deg)`,
      maskImage: 'radial-gradient(circle, black 15%, transparent 68%)',
      WebkitMaskImage: 'radial-gradient(circle, black 15%, transparent 68%)',
      transform: `rotate(${frame * 0.8}deg)`,
    }} />
  );
};

export const UnderdogBurst: React.FC<{ title?: string; line2?: string; multiplier?: string }> = ({
  title = 'UNDERDOG', line2 = 'WINS', multiplier = '×3',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t1 = pop(frame, fps, 0, { damping: 9, stiffness: 180, mass: 0.6 });
  const t2 = pop(frame, fps, 5, { damping: 9, stiffness: 180, mass: 0.6 });
  const x3 = pop(frame, fps, 12, { damping: 6, stiffness: 170, mass: 0.7 });
  const wobble = Math.sin(frame / 4) * 4;
  const word = (text: string, s: number, size: number, color: string, rot: number) => (
    <div style={{
      fontFamily: fonts.display, fontWeight: 800, fontSize: size, lineHeight: 0.92, color, letterSpacing: '-0.02em',
      WebkitTextStroke: `${size * 0.07}px ${colors.ink}`, paintOrder: 'stroke fill',
      textShadow: `0 ${size * 0.07}px 0 ${colors.ink}, 0 ${size * 0.15}px ${size * 0.2}px rgba(0,0,0,0.45)`,
      transform: `scale(${s}) rotate(${rot}deg)`, opacity: Math.min(1, s * 3),
    }}>{text}</div>
  );
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {word(title, t1, 170, colors.white, -4)}
      {word(line2, t2, 170, colors.gold, -4)}
      <div style={{
        marginTop: 30, transform: `scale(${interpolate(x3, [0, 1], [0, 1])}) rotate(${-6 + wobble}deg)`,
        background: colors.magenta, borderRadius: 60, padding: '10px 60px 22px',
        boxShadow: `0 18px 0 #9c2a7e, 0 30px 60px rgba(0,0,0,0.5)`,
        fontFamily: fonts.display, fontWeight: 800, fontSize: 230, lineHeight: 1, color: colors.white,
      }}>{multiplier}</div>
    </div>
  );
};
