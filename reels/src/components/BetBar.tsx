// "How the room bet": a split bar that fills from 50/50 to the final split, with counting percentages.
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Animal } from '../brand/assets';
import { pop } from '../brand/motion';
import { A, B, colors, fonts } from '../brand/theme';
import { Avatar } from './Avatar';

export const BetBar: React.FC<{
  /** % of the room backing challenger A (left, pink). B gets the rest. */
  percentA: number;
  animalA: Animal;
  animalB: Animal;
  label?: string;
  /** Frames to fill. */
  fillFrom?: number;
  fillTo?: number;
  width?: number;
}> = ({ percentA, animalA, animalB, label = 'THE ROOM BETS', fillFrom = 8, fillTo = 38, width = 900 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = pop(frame, fps, 0);
  const p = interpolate(frame, [fillFrom, fillTo], [50, percentA], {
    easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const h = 130;
  const lip = 14;
  const pct = (v: number) => `${Math.round(v)}%`;
  return (
    <div style={{ width, transform: `scale(${enter})`, opacity: Math.min(1, enter * 2) }}>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 48, color: colors.dim, letterSpacing: '0.12em', textAlign: 'center', marginBottom: 22 }}>
        {label}
      </div>
      <div style={{ position: 'relative', height: h + lip, borderRadius: h / 2, background: colors.ink, boxShadow: '0 20px 40px rgba(0,0,0,0.45)' }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: h / 2, overflow: 'hidden', display: 'flex' }}>
          <div style={{ width: `${p}%`, background: A.face, boxShadow: `inset 0 -${lip}px 0 ${A.lip}` }} />
          <div style={{ flex: 1, background: B.face, boxShadow: `inset 0 -${lip}px 0 ${B.lip}` }} />
        </div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 30px ${lip}px` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Avatar animal={animalA} size={100} bobAmount={0} swayDegrees={0} flat />
            <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 68, color: A.text }}>{pct(p)}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 68, color: B.text }}>{pct(100 - p)}</span>
            <Avatar animal={animalB} size={100} bobAmount={0} swayDegrees={0} flat />
          </div>
        </div>
      </div>
    </div>
  );
};
