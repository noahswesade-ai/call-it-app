// Closing card: logo, tagline, "Play free" button and the App Store line (plain text, no Apple logo).
import { Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { art, type Animal } from '../brand/assets';
import { pop } from '../brand/motion';
import { colors, fonts } from '../brand/theme';
import { Avatar } from './Avatar';
import { Background } from './Background';
import { ChunkyButton } from './ChunkyButton';
import { Rays } from './UnderdogBurst';

const CROWD: { animal: Animal; x: number; y: number; size: number; acc?: string[] }[] = [
  { animal: 'frog', x: 60, y: 300, size: 210, acc: ['partyhat'] },
  { animal: 'cat', x: 800, y: 270, size: 200 },
  { animal: 'owl', x: 70, y: 1520, size: 200 },
  { animal: 'koala', x: 800, y: 1500, size: 210, acc: ['heartglasses'] },
  { animal: 'axolotl', x: 435, y: 1600, size: 210 },
];

export const EndCard: React.FC<{
  tagline?: string;
  cta?: string;
  storeLine?: string;
}> = ({ tagline = 'Bet on your friends.\nBack the underdog.', cta = 'Play free', storeLine = 'Download on the App Store' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = pop(frame, fps, 0, { damping: 9, stiffness: 150 });
  const tag = pop(frame, fps, 8);
  const btn = pop(frame, fps, 14);
  const store = pop(frame, fps, 20);
  const press = frame > 40 && frame < 48 ? interpolate(frame, [40, 43, 48], [0, 1, 0]) : 0;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Background glow="#5a1a9e" seed="end" />
      <Rays size={1700} opacity={0.12} />
      {CROWD.map((c, i) => {
        const s = pop(frame, fps, 4 + i * 3);
        return (
          <div key={c.animal} style={{ position: 'absolute', left: c.x, top: c.y, transform: `scale(${s})` }}>
            <Avatar animal={c.animal} mood="happy" size={c.size} accessories={c.acc} offset={i * 0.7} />
          </div>
        );
      })}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36, paddingBottom: 120 }}>
        <Img src={art.logo()} style={{ width: 600, transform: `scale(${logo}) rotate(${(1 - logo) * -12}deg)`, filter: 'drop-shadow(0 24px 30px rgba(0,0,0,0.45))' }} />
        <div style={{
          fontFamily: fonts.body, fontWeight: 800, fontSize: 54, color: colors.white, textAlign: 'center', lineHeight: 1.2, whiteSpace: 'pre-line',
          maxWidth: 800, transform: `translateY(${(1 - tag) * 30}px)`, opacity: tag,
        }}>{tagline}</div>
        <div style={{ transform: `scale(${btn})`, marginTop: 10 }}>
          <ChunkyButton fontSize={84} pressed={press}>{cta}</ChunkyButton>
        </div>
        <div style={{
          transform: `scale(${store})`, marginTop: 10, background: '#0b0b0f', color: colors.white,
          border: '3px solid rgba(255,255,255,0.35)', borderRadius: 28, padding: '20px 44px',
          fontFamily: fonts.body, fontWeight: 700, fontSize: 40, boxShadow: '0 10px 0 #000',
        }}>{storeLine}</div>
      </div>
    </div>
  );
};
