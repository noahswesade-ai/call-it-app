// A phone like the one on the website hero, with whatever you put inside on its screen.
import { colors } from '../brand/theme';

export const PhoneFrame: React.FC<{ width?: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ width = 620, children, style }) => {
  const height = width * 1.93;
  const pad = width * 0.04;
  return (
    <div style={{
      position: 'relative', width, height, borderRadius: width * 0.16, padding: pad,
      background: 'linear-gradient(160deg, #3c2266, #120328)', border: `${width * 0.007}px solid rgba(255,255,255,0.18)`,
      boxShadow: `0 ${width * 0.13}px ${width * 0.26}px rgba(0,0,0,0.55), inset 0 0 0 ${width * 0.02}px #0b0118`,
      ...style,
    }}>
      <div style={{
        position: 'relative', width: '100%', height: '100%', borderRadius: width * 0.125, overflow: 'hidden',
        background: `radial-gradient(120% 70% at 50% 0%, #4b1690, ${colors.bg2} 60%)`,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>
        {children}
      </div>
      <div style={{ position: 'absolute', top: pad * 0.9, left: '50%', transform: 'translateX(-50%)', width: width * 0.31, height: width * 0.08, background: '#0b0118', borderRadius: width * 0.07 }} />
    </div>
  );
};
