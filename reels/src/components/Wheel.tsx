// The category wheel (same colours, icons and look as the app's wheel), spinning to land on a chosen slice.
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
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

  // OWNER (10 Dec 2026): the wheel is the app's wheel with the Underdog wordmark in the hub (public/wheel/wheel_logo.png,
  // made in ChatGPT, approved). The whole picture spins, so the logo is a blur while fast and becomes readable as it stops.
  // Picture geometry: slices end at 525/627 of its half-width, the hub at 211/627; geography is centred at 0° (right)
  // while this component's geography slice is centred at -67.5°, hence the -67.5° offset.
  const IMG = size * (627 / 525);
  const hubR = R * (211 / 525);
  const sector = (i: number) => {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const p = (r: number, t: number) => `${R + r * Math.cos(t)} ${R + r * Math.sin(t)}`;
    return `M ${p(hubR, a0)} L ${p(R, a0)} A ${R} ${R} 0 0 1 ${p(R, a1)} L ${p(hubR, a1)} A ${hubR} ${hubR} 0 0 0 ${p(hubR, a0)} Z`;
  };
  void icon; void ring; void bulbs; void blinkFast;
  const finalImg = wheelAngle(spinEnd, props) - 67.5;
  const corr = -((((finalImg % 360) + 540) % 360) - 180);
  const settle = interpolate(frame, [spinEnd - 24, spinEnd], [0, 1], { easing: Easing.inOut(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const logoAngle = angle - 67.5 + corr * settle;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <div style={{ position: 'absolute', inset: 0, transform: `rotate(${angle}deg)`, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.45))' }}>
        <div style={{ position: 'absolute', left: R - IMG / 2, top: R - IMG / 2, width: IMG, height: IMG, borderRadius: '50%', overflow: 'hidden', transform: 'rotate(-67.5deg)' }}>
          <Img src={staticFile('wheel/wheel_logo.png')} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
      {/* The hub (with the wordmark) spins with the wheel, then eases upright over the last ~0.8 s so it stops readable. */}
      <div style={{ position: 'absolute', left: R - hubR, top: R - hubR, width: hubR * 2, height: hubR * 2, borderRadius: '50%', overflow: 'hidden', transform: `rotate(${logoAngle}deg)` }}>
        <Img src={staticFile('wheel/wheel_logo.png')} style={{ position: 'absolute', left: hubR - IMG / 2, top: hubR - IMG / 2, width: IMG, height: IMG }} />
      </div>
      <div style={{ position: 'absolute', inset: 0, transform: `rotate(${angle}deg)`, pointerEvents: 'none' }}>
        {landed && landIdx >= 0 && (
          <svg width={size} height={size} style={{ position: 'absolute', inset: 0 }}>
            {slices.map((s, i) => (i === landIdx ? null : <path key={s + i} d={sector(i)} fill="rgba(10,4,26,0.55)" />))}
            <path d={sector(landIdx)} fill="none" stroke={colors.gold} strokeWidth={size * 0.02} strokeLinejoin="round" opacity={0.6 + 0.4 * glow} />
          </svg>
        )}
      </div>
      {/* Pointer (top) */}
      <svg width={size * 0.11} height={size * 0.12} viewBox="0 0 44 46"
        style={{ position: 'absolute', left: R - size * 0.055, top: -size * 0.075, filter: 'drop-shadow(0 4px 0 rgba(0,0,0,0.35))' }}>
        <polygon points="4,4 40,4 22,42" fill={colors.white} stroke={colors.ink} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={22} cy={14} r={5} fill={colors.pink} />
      </svg>
    </div>
  );
};
