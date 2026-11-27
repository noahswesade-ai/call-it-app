// Two challengers slide in and a big "VS" slams down between them.
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type { Animal, Mood } from '../brand/assets';
import { pop } from '../brand/motion';
import { A, B, colors, fonts } from '../brand/theme';
import { Avatar } from './Avatar';

export interface Challenger { animal: Animal; name: string; mood?: Mood; accessories?: string[] }

export const NamePill: React.FC<{ name: string; side: 'a' | 'b'; fontSize?: number }> = ({ name, side, fontSize = 52 }) => {
  const c = side === 'a' ? A : B;
  return (
    <div style={{
      background: c.face, color: c.text, fontFamily: fonts.display, fontWeight: 800, fontSize, lineHeight: 1,
      padding: `${fontSize * 0.3}px ${fontSize * 0.6}px`, borderRadius: fontSize * 0.5,
      boxShadow: `0 ${fontSize * 0.16}px 0 ${c.lip}, 0 ${fontSize * 0.4}px ${fontSize * 0.5}px rgba(0,0,0,0.35)`,
    }}>{name}</div>
  );
};

export const FaceOff: React.FC<{
  a: Challenger;
  b: Challenger;
  /** Frame the VS slams in. */
  vsAt?: number;
  avatarSize?: number;
}> = ({ a, b, vsAt = 10, avatarSize = 400 }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const inA = pop(frame, fps, 0, { damping: 13, stiffness: 120 });
  const inB = pop(frame, fps, 3, { damping: 13, stiffness: 120 });
  const vs = pop(frame, fps, vsAt, { damping: 8, stiffness: 200, mass: 0.6 });
  const shake = frame >= vsAt && frame < vsAt + 8 ? Math.sin(frame * 9) * (vsAt + 8 - frame) * 2 : 0;
  const vsScale = interpolate(vs, [0, 1], [3, 1]);

  const col = (c: Challenger, side: 'a' | 'b', t: number) => (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28,
      transform: `translateX(${(1 - t) * (side === 'a' ? -width : width)}px) rotate(${side === 'a' ? -4 : 4}deg)`,
    }}>
      <Avatar animal={c.animal} mood={c.mood} accessories={c.accessories} size={avatarSize} offset={side === 'a' ? 0 : 1.3} />
      <NamePill name={c.name} side={side} />
    </div>
  );

  return (
    <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transform: `translateX(${shake}px)` }}>
      {col(a, 'a', inA)}
      {col(b, 'b', inB)}
      <div style={{
        position: 'absolute', left: '50%', top: '38%', transform: `translate(-50%, -50%) scale(${vsScale}) rotate(-8deg)`,
        opacity: frame >= vsAt ? 1 : 0,
        fontFamily: fonts.display, fontWeight: 800, fontSize: 200, color: colors.gold, lineHeight: 1,
        WebkitTextStroke: `14px ${colors.ink}`, paintOrder: 'stroke fill',
        textShadow: `0 14px 0 ${colors.goldLip}, 0 26px 40px rgba(0,0,0,0.5)`,
      }}>VS</div>
    </div>
  );
};
