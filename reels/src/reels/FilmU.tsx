import {
  AbsoluteFill, Img, Sequence, Series,
  staticFile, useCurrentFrame, useVideoConfig, Video,
} from 'remotion';
import { z } from 'zod';
import { pop, ramp } from '../brand/motion';
import { colors, SAFE } from '../brand/theme';
import {
  ChallengeCard, Chip, Confetti, EndCard, SafeZones, Scene, Sfx,
  UnderdogBurst, Wheel, type WheelProps,
} from '../components';

const footage = {
  still0: () => staticFile('footage/still0.webp'),
  clipA: () => staticFile('footage/clip-a.mp4'),
  clipB: () => staticFile('footage/clip-b.mp4'),
  clipC: () => staticFile('footage/clip-c.mp4'),
};

export const FILMU_TIMELINE = {
  hook: 135,      // 4.5s — still + hook text, time to read
  clipA: 180,     // 6s — wheel spins, lands, beat, bets appear, hold
  clipB: 180,     // 6s — challenge card holds for reading, then Sam misses
  clipC: 180,     // 6s — Priya catches, beat, THEN ×3 burst
  end: 105,       // 3.5s — end card with CTA
};
export const FILMU_DURATION = Object.values(FILMU_TIMELINE).reduce((a, b) => a + b, 0);

export const filmUSchema = z.object({
  hook: z.string().describe('Hook text shown over the opening still'),
  showSafeZones: z.boolean().describe('Show safe zone overlay (preview only)'),
  clipATrim: z.number().describe('Frames to skip at the start of Clip A').default(0),
});
export type FilmUProps = z.infer<typeof filmUSchema>;

const PREMOUNT = 30;

export const FilmUReel: React.FC<FilmUProps> = ({ hook, showSafeZones, clipATrim = 0 }) => {
  const T = FILMU_TIMELINE;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Series>
        <Series.Sequence durationInFrames={T.hook} premountFor={PREMOUNT} name="1 Hook">
          <HookScene text={hook} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={T.clipA} premountFor={PREMOUNT} name="2 Clip A + Wheel/Bets">
          <ClipAScene trim={clipATrim} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={T.clipB} premountFor={PREMOUNT} name="3 Clip B + Challenge">
          <ClipBScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={T.clipC} premountFor={PREMOUNT} name="4 Clip C + Burst">
          <ClipCScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={T.end} premountFor={PREMOUNT} name="5 End Card">
          <EndScene />
        </Series.Sequence>
      </Series>
      {showSafeZones && <SafeZones />}
    </AbsoluteFill>
  );
};

const FullVideo: React.FC<{
  src: string;
  startFrom?: number;
  playbackRate?: number;
}> = ({ src, startFrom = 0, playbackRate = 1 }) => (
  <Video
    src={src}
    startFrom={startFrom}
    playbackRate={playbackRate}
    volume={0}
    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
  />
);

/* ─── Scene 1: Hook (4.5s) ─── */
const HookScene: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const zoom = 1 + frame * 0.001;
  const textIn = ramp(frame, 12, 24);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <Img src={footage.still0()} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>
      <AbsoluteFill style={{
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 40%, transparent 70%, rgba(0,0,0,0.3) 100%)',
      }} />
      <div style={{
        position: 'absolute', top: SAFE.top + 40, left: SAFE.left, right: SAFE.right,
        display: 'flex', justifyContent: 'center',
      }}>
        <div style={{
          fontFamily: "system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif",
          fontWeight: 700, fontSize: 68, color: '#FFFFFF', textAlign: 'center', lineHeight: 1.2,
          textShadow: '0 2px 12px rgba(0,0,0,0.7), 0 0 24px rgba(0,0,0,0.3)',
          maxWidth: 820,
          opacity: textIn,
          transform: `translateY(${(1 - textIn) * 16}px)`,
        }}>
          {text}
        </div>
      </div>
      <Sfx name="whoosh" at={0} volume={0.4} />
    </AbsoluteFill>
  );
};

/* ─── Scene 2: Clip A (6s) — wheel spins, lands, beat, bets appear ─── */
const WHEEL_CFG: WheelProps = { land: 'physical', spinStart: 10, spinEnd: 70, turns: 3, size: 420 };

const ClipAScene: React.FC<{ trim: number }> = ({ trim }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wheelScale = pop(frame, fps, 6, { damping: 10, stiffness: 160 });
  const wheelOut = ramp(frame, 90, 100);
  const betIn = pop(frame, fps, 110, { damping: 9, stiffness: 150 });
  return (
    <Scene>
      <FullVideo src={footage.clipA()} startFrom={trim} playbackRate={0.9} />
      <AbsoluteFill style={{ background: 'rgba(0,0,0,0.15)' }} />
      <div style={{
        position: 'absolute', left: 540 - 210, top: SAFE.top + 20,
        transform: `scale(${wheelScale * (1 - wheelOut * 0.6)})`,
        opacity: 1 - wheelOut,
      }}>
        <Wheel {...WHEEL_CFG} />
      </div>
      <div style={{
        position: 'absolute', bottom: SAFE.bottom + 40, left: 0, right: 0,
        display: 'flex', justifyContent: 'center', gap: 24,
        transform: `scale(${betIn})`, opacity: Math.min(1, betIn * 2),
      }}>
        <Chip fontSize={42} rotate={-3} bg={colors.pink}>3 on Sam</Chip>
        <Chip fontSize={42} rotate={3} bg={colors.cyan}>1 on Priya</Chip>
      </div>
      <Sfx name="tick" at={20} volume={0.4} />
      <Sfx name="tick" at={35} volume={0.4} />
      <Sfx name="tick" at={50} volume={0.45} />
      <Sfx name="land" at={70} volume={0.6} />
      <Sfx name="coin" at={112} volume={0.5} />
      <Sfx name="coin" at={120} volume={0.5} />
    </Scene>
  );
};

/* ─── Scene 3: Clip B (6s) — challenge card holds, then Sam misses ─── */
const ClipBScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = pop(frame, fps, 10, { damping: 8, stiffness: 160 });
  const cardOut = ramp(frame, 120, 135);
  return (
    <Scene>
      <FullVideo src={footage.clipB()} playbackRate={0.9} />
      <AbsoluteFill style={{ background: 'rgba(0,0,0,0.1)' }} />
      <div style={{
        position: 'absolute', left: SAFE.left, right: SAFE.left, top: SAFE.top + 20,
        display: 'flex', justifyContent: 'center',
        opacity: cardIn * (1 - cardOut),
        transform: `scale(${cardIn * (1 - cardOut * 0.3)})`,
      }}>
        <ChallengeCard
          category="physical"
          title="Popcorn toss!"
          detail="Throw a piece up and catch it in your mouth."
          scale={0.85}
        />
      </div>
      <Sfx name="reveal" at={10} volume={0.6} />
      <Sfx name="lose" at={150} volume={0.5} />
    </Scene>
  );
};

/* ─── Scene 4: Clip C (6s) — Priya catches, beat, THEN ×3 burst ─── */
const ClipCScene: React.FC = () => {
  const burstDelay = 100;
  return (
    <Scene>
      <FullVideo src={footage.clipC()} playbackRate={0.9} />
      <Sequence from={burstDelay} layout="none">
        <AbsoluteFill style={{ background: 'rgba(0,0,0,0.25)' }} />
        <div style={{
          position: 'absolute', left: 0, right: 0, top: SAFE.top + 60,
          display: 'flex', justifyContent: 'center',
        }}>
          <UnderdogBurst />
        </div>
        <Confetti mode="burst" x={540} y={700} count={120} seed="u-burst" />
      </Sequence>
      <Sfx name="underdog" at={burstDelay} />
      <Sfx name="jackpot" at={burstDelay + 10} volume={0.7} />
    </Scene>
  );
};

/* ─── Scene 5: End card (3.5s) ─── */
const EndScene: React.FC = () => (
  <Scene>
    <EndCard
      tagline={'Bet on your friends.\nBack the underdog.'}
      cta="Play free"
      storeLine="Download on the App Store"
    />
    <Sfx name="whoosh" at={0} volume={0.5} />
    <Sfx name="ding" at={40} volume={0.6} />
  </Scene>
);

export { HookScene, ClipAScene, ClipBScene, ClipCScene, EndScene as FilmUEndScene };
