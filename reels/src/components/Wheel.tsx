// The category wheel (same colours, icons and look as the app's wheel), spinning to land on a chosen slice.
import { Easing, Img, interpolate, useCurrentFrame } from 'remotion';
import { art, CATEGORY_INFO, type CategoryId } from '../brand/assets';
import { colors } from '../brand/theme';

export const CLASSIC_WHEEL: CategoryId[] = [
  'geography', 'history', 'basic', 'popculture', 'sports', 'physical', 'kyf', 'random',
];

export interface WheelProps {
  size?: number;
  slices?: CategoryId[];
  /** Which slice it lands on. */
  land: CategoryId;
  /** Frame (inside its Sequence) the spin starts / ends. */
  spinStart?: number;
  spinEnd?: number;
  /** Full turns before landing. */
  turns?: number;
}

const ease = Easing.bezier(0.18, 0.55, 0.12, 1);

/** Wheel rotation (degrees) at a frame. */
export function wheelAngle(frame: number, { slices = CLASSIC_WHEEL, land, spinStart = 0, spinEnd = 60, turns = 5 }: WheelProps) {
  const seg = 360 / slices.length;
  const i = Math.max(0, slices.indexOf(land));
  const final = turns * 360 - (i + 0.5) * seg;
  const windUp = interpolate(frame, [spinStart - 8, spinStart], [0, -14], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const spin = interpolate(frame, [spinStart, spinEnd], [-14, final], { easing: ease, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return frame < spinStart ? windUp : spin;
}

/** Frames where a slice edge passes the pointer: put a tick sound on each. */
export function wheelTickFrames(props: WheelProps, minGap = 2) {
  const { slices = CLASSIC_WHEEL, spinStart = 0, spinEnd = 60 } = props;
  const seg = 360 / slices.length;
  const out: number[] = [];
  let prev = Math.floor(wheelAngle(spinStart, props) / seg);
  for (let f = spinStart + 1; f <= spinEnd; f++) {
    const cur = Math.floor(wheelAngle(f, props) / seg);
    if (cur !== prev && (out.length === 0 || f - out[out.length - 1] >= minGap)) out.push(f);
    prev = cur;
  }
  return out;
}

const arc = (i: number, n: number, r: number) => {
  const a0 = (i / n) * 2 * Math.PI - Math.PI / 2;
  const a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M ${r} ${r} L ${r + r * Math.cos(a0)} ${r + r * Math.sin(a0)} A ${r} ${r} 0 ${large} 1 ${r + r * Math.cos(a1)} ${r + r * Math.sin(a1)} Z`;
};

export const Wheel: React.FC<WheelProps> = (props) => {
  const { size = 800, slices = CLASSIC_WHEEL, land, spinEnd = 60 } = props;
  const frame = useCurrentFrame();
  const n = slices.length;
  const R = size / 2;
  const angle = wheelAngle(frame, props);
  const landed = frame >= spinEnd;
  const landIdx = slices.indexOf(land);
  const icon = size * 0.15;
  const ring = size * 0.06;
  const bulbs = 20;
  const blinkFast = Math.floor(frame / 3) % 2;
  const glow = landed ? 0.5 + 0.5 * Math.sin((frame - spinEnd) / 3) : 0;

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      {/* Gold rim with blinking bulbs */}
      <svg width={size + ring * 2} height={size + ring * 2} style={{ position: 'absolute', left: -ring, top: -ring, overflow: 'visible' }}>
        <circle cx={R + ring} cy={R + ring} r={R + ring * 0.55} fill="none" stroke={colors.goldLip} strokeWidth={ring * 1.5} />
        <circle cx={R + ring} cy={R + ring} r={R + ring * 0.55} fill="none" stroke={colors.gold} strokeWidth={ring} />
        {Array.from({ length: bulbs }).map((_, i) => {
          const a = (i / bulbs) * Math.PI * 2;
          const lit = landed ? Math.floor(frame / 6) % 2 === 0 : i % 2 === blinkFast;
          return (
            <circle key={i} cx={R + ring + (R + ring * 0.55) * Math.cos(a)} cy={R + ring + (R + ring * 0.55) * Math.sin(a)}
              r={ring * 0.24} fill={lit ? '#FFFFFF' : '#FFE7A8'} opacity={lit ? 1 : 0.55}
              style={{ filter: lit ? `drop-shadow(0 0 ${ring * 0.3}px #fff)` : undefined }} />
          );
        })}
      </svg>
      {/* Spinning face */}
      <div style={{ position: 'absolute', inset: 0, transform: `rotate(${angle}deg)`, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.45))' }}>
        <svg width={size} height={size} style={{ position: 'absolute', inset: 0 }}>
          <circle cx={R} cy={R} r={R} fill={colors.ink} />
          {slices.map((s, i) => (
            <path key={s + i} d={arc(i, n, R)} fill={CATEGORY_INFO[s].color} stroke={colors.ink} strokeWidth={size * 0.007}
              opacity={landed && i !== landIdx ? 0.3 : 1} />
          ))}
          {landed && landIdx >= 0 && (
            <path d={arc(landIdx, n, R)} fill="none" stroke={colors.gold} strokeWidth={size * 0.02} strokeLinejoin="round" opacity={0.6 + 0.4 * glow} />
          )}
        </svg>
        {slices.map((s, i) => {
          const m = ((i + 0.5) / n) * 2 * Math.PI - Math.PI / 2;
          return (
            <Img key={s + i} src={art.category(s)}
              style={{
                position: 'absolute', width: icon, height: icon,
                left: R + R * 0.66 * Math.cos(m) - icon / 2, top: R + R * 0.66 * Math.sin(m) - icon / 2,
                transform: `rotate(${(m + Math.PI / 2) * (180 / Math.PI)}deg)`,
                opacity: landed && i !== landIdx ? 0.35 : 1,
              }} />
          );
        })}
      </div>
      {/* Hub */}
      <svg width={size} height={size} style={{ position: 'absolute', inset: 0 }}>
        <circle cx={R} cy={R} r={size * 0.075} fill={colors.ink} stroke={colors.gold} strokeWidth={size * 0.012} />
        <circle cx={R} cy={R} r={size * 0.03} fill={colors.gold} />
      </svg>
      {/* Pointer (top) */}
      <svg width={size * 0.11} height={size * 0.12} viewBox="0 0 44 46"
        style={{ position: 'absolute', left: R - size * 0.055, top: -size * 0.075, filter: 'drop-shadow(0 4px 0 rgba(0,0,0,0.35))' }}>
        <polygon points="4,4 40,4 22,42" fill={colors.white} stroke={colors.ink} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={22} cy={14} r={5} fill={colors.pink} />
      </svg>
    </div>
  );
};
