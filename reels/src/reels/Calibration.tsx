// Calibration motion studies (REEL_PLAYBOOK Part B). Plain shapes + placeholder text only, no competitor art.
// Each study applies the motion tokens so its frame strip can be compared with a measured competitor hit.
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors, fonts } from '../brand/theme';
import { CAMERA, DUR, EASE, SPRING, TYPE } from '../brand/motionTokens';

const bg = `linear-gradient(180deg, ${colors.bg2} 0%, ${colors.bg} 55%, ${colors.bgDeep} 100%)`;
const SEAT_COLORS = [colors.pink, colors.green, colors.gold, colors.cyan, colors.magenta, colors.red];

const Blob: React.FC<{ color: string; size: number }> = ({ color, size }) => (
  <div style={{ width: size, height: size * 1.15, borderRadius: `${size / 2}px ${size / 2}px ${size * 0.3}px ${size * 0.3}px`, background: color, position: 'relative', boxShadow: '0 10px 0 rgba(0,0,0,.25)' }}>
    {[0.3, 0.62].map((x) => (
      <div key={x} style={{ position: 'absolute', left: size * x - size * 0.09, top: size * 0.3, width: size * 0.2, height: size * 0.24, borderRadius: '50%', background: '#fff' }}>
        <div style={{ position: 'absolute', left: '35%', top: '35%', width: '45%', height: '45%', borderRadius: '50%', background: colors.ink }} />
      </div>
    ))}
  </div>
);

/** Word-by-word caption: swaps instantly every `every` frames, active word in gold. */
const WordCaption: React.FC<{ words: string[]; start: number; every: number; y: number }> = ({ words, start, every, y }) => {
  const f = useCurrentFrame();
  const i = Math.floor((f - start) / every);
  if (i < 0) return null;
  const chunk = Math.floor(i / 3) * 3;
  const shown = words.slice(chunk, chunk + 3);
  return (
    <div style={{ position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: fonts.body, fontWeight: 800, fontSize: TYPE.captionPx, color: '#fff', textShadow: '0 6px 0 rgba(0,0,0,.35)' }}>
      {shown.map((w, k) => (
        <span key={k} style={{ color: chunk + k === Math.min(i, words.length - 1) ? TYPE.captionActive : '#fff', marginRight: 18 }}>{w}</span>
      ))}
    </div>
  );
};

/** Study 1: group pops in around a table (compare NextRound 148K hook). */
export const CalibGroupPop: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const table = spring({ frame: f, fps, config: SPRING.soft });
  const label = spring({ frame: f - 1, fps, config: SPRING.snap });
  const R = 300;
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: 'absolute', left: 540 - 220, top: 760 - 220, width: 440, height: 440, borderRadius: '50%', background: '#fff', transform: `scale(${0.35 + 0.65 * table})`, boxShadow: '0 18px 0 rgba(0,0,0,.25)' }} />
      <div style={{ position: 'absolute', top: 330, width: '100%', textAlign: 'center' }}>
        <span style={{ display: 'inline-block', padding: '14px 34px', background: colors.gold, color: colors.ink, borderRadius: 22, fontFamily: fonts.display, fontWeight: 800, fontSize: 64, transform: `scale(${label}) rotate(-4deg)` }}>LABEL</span>
      </div>
      {SEAT_COLORS.slice(0, 5).map((c, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const s = spring({ frame: f - DUR.groupFirstPop - i * DUR.staggerGroup, fps, config: SPRING.pop });
        return (
          <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * R - 70, top: 760 + Math.sin(a) * R - 80, transform: `scale(${s})` }}>
            <Blob color={c} size={140} />
          </div>
        );
      })}
      <WordCaption words={'placeholder words land here one by one'.split(' ')} start={0} every={8} y={1230} />
    </AbsoluteFill>
  );
};

/** Study 2: staccato hook lines, a climbing meter and a bubble (compare PadConsole 276K hook). */
export const CalibStaccato: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lines = ['LINE ONE.', 'LINE TWO.', 'LINE THREE.'];
  const meterIn = interpolate(f, [70, 70 + DUR.panelIn], [0, 1], { easing: EASE.out, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pct = Math.round(interpolate(f, [78, 118], [38, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const bubble = spring({ frame: f - 60, fps, config: SPRING.bubble });
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: 'absolute', top: 280, width: '100%', textAlign: 'center' }}>
        {lines.map((l, i) => {
          const s = i === 0 ? 1 : spring({ frame: f - DUR.hookLineFrames[i] + 2, fps, config: SPRING.snap });
          return (
            <div key={l} style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: TYPE.hookTitlePx, lineHeight: 1.05, color: i === 2 ? colors.pink : '#fff', opacity: s > 0.01 ? 1 : 0, transform: `scale(${s}) translateY(${(1 - Math.min(s, 1)) * 30}px)` }}>{l}</div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 120, right: 200, top: 680, height: 90, borderRadius: 24, background: colors.surface, opacity: meterIn, transform: `translateY(${(1 - meterIn) * -30}px)`, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 20 }}>
        <span style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 34, color: '#fff' }}>METER</span>
        <div style={{ flex: 1, height: 28, borderRadius: 14, background: colors.bgDeep, overflow: 'hidden' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: colors.gold }} />
        </div>
        <span style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 34, color: '#fff' }}>{pct}%</span>
      </div>
      <div style={{ position: 'absolute', left: 250, top: 980, transform: `scale(${bubble})`, transformOrigin: '30% 100%' }}>
        <div style={{ padding: '22px 34px', background: '#fff', borderRadius: 34, fontFamily: fonts.body, fontWeight: 800, fontSize: TYPE.bubblePx, color: colors.ink }}>Bubble line?</div>
      </div>
      <div style={{ position: 'absolute', left: 140, right: 140, top: 1180, display: 'flex', justifyContent: 'space-between' }}>
        {SEAT_COLORS.slice(0, 4).map((c) => <Blob key={c} color={c} size={170} />)}
      </div>
    </AbsoluteFill>
  );
};

/** Study 3: players land in seats while the camera pushes in, with word captions (compare Insight 11.5M / Social Gamebox 6.6M). */
export const CalibPushIn: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cam = 1 + CAMERA.pushInPerSecond * (f / fps);
  const R = 330;
  return (
    <AbsoluteFill style={{ background: colors.bgDeep }}>
      <AbsoluteFill style={{ transform: `scale(${cam})` }}>
        {SEAT_COLORS.map((c, i) => {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
          const s = spring({ frame: f - 6 - i * DUR.staggerGroup, fps, config: SPRING.land });
          const x = 540 + Math.cos(a) * R;
          const y = 900 + Math.sin(a) * R;
          return (
            <div key={i} style={{ position: 'absolute', left: x - 60, top: y - 70 - (1 - s) * 500, opacity: s > 0.02 ? 1 : 0 }}>
              <Blob color={c} size={120} />
            </div>
          );
        })}
      </AbsoluteFill>
      <WordCaption words={'everyone sits in a circle one gets picked'.split(' ')} start={0} every={7} y={880} />
    </AbsoluteFill>
  );
};
