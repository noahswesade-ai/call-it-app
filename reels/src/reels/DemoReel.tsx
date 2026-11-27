// DEMO REEL (about 19 s): "Your friends are betting AGAINST you"
// Beats: hook → wheel spins → Fox vs Panda, room bets 28/72 (challenge: Cookie face) → underdog wins ×3 → end card.
// Timings are in frames (30 frames = 1 second).
import { AbsoluteFill, Img, Sequence, Series, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { art } from '../brand/assets';
import { pop } from '../brand/motion';
import { colors, fonts, SAFE } from '../brand/theme';
import {
  Avatar, Background, BetBar, Captions, Chip, Confetti, EndCard, FaceOff, Rays, SafeZones, Scene, Sfx,
  UnderdogBurst, Wheel, wheelTickFrames, type WheelProps,
} from '../components';

export const DEMO_TIMELINE = { hook: 84, wheel: 150, faceoff: 150, win: 105, end: 90 };
export const DEMO_DURATION = Object.values(DEMO_TIMELINE).reduce((a, b) => a + b, 0);

/** Options you can tick in the Studio's right-hand panel. */
export const demoReelSchema = z.object({
  showSafeZones: z.boolean().describe('Shade the areas TikTok/Reels/Shorts cover (preview only, turn off to render)'),
});
export type DemoReelProps = z.infer<typeof demoReelSchema>;

/** Loads each scene's images a second early so the Studio preview never flashes a blank frame. */
const PREMOUNT = 30;

export const DemoReel: React.FC<DemoReelProps> = ({ showSafeZones }) => {
  const T = DEMO_TIMELINE;
  return (
    <AbsoluteFill style={{ background: colors.bg }}>
      <Series>
        <Series.Sequence durationInFrames={T.hook} premountFor={PREMOUNT} name="1 Hook"><Hook /></Series.Sequence>
        <Series.Sequence durationInFrames={T.wheel} premountFor={PREMOUNT} name="2 Wheel"><WheelScene /></Series.Sequence>
        <Series.Sequence durationInFrames={T.faceoff} premountFor={PREMOUNT} name="3 Face-off + bets"><FaceOffScene /></Series.Sequence>
        <Series.Sequence durationInFrames={T.win} premountFor={PREMOUNT} name="4 Underdog wins"><WinScene /></Series.Sequence>
        <Series.Sequence durationInFrames={T.end} premountFor={PREMOUNT} name="5 End card"><EndScene /></Series.Sequence>
      </Series>
      {showSafeZones && <SafeZones />}
    </AbsoluteFill>
  );
};

/* 5 ─ End card */
export const EndScene: React.FC = () => (
  <>
    <Scene><EndCard /></Scene>
    <Sfx name="whoosh" at={0} volume={0.6} />
    <Sfx name="ding" at={41} volume={0.7} />
  </>
);

/* 1 ─ Hook: Fox gets bet against by the room */
const FRIENDS = [
  { animal: 'cat' as const, x: 230, chip: 'Panda. Easy.', rot: -6, at: 22 },
  { animal: 'frog' as const, x: 540, chip: 'Sorry Fox', rot: 4, at: 32 },
  { animal: 'owl' as const, x: 790, chip: 'No chance', rot: -3, at: 42 },
];
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Scene flash={false}>
      <Background seed="hook" />
      <Captions text="Your friends are betting *AGAINST* you" start={-6} stagger={4} fontSize={112} />
      <div style={{ position: 'absolute', left: 540 - 230, top: 640 }}>
        <Avatar animal="fox" mood={frame < 36 ? 'neutral' : 'sad'} size={460} swayDegrees={frame < 36 ? 3 : 7} />
      </div>
      {FRIENDS.map((f, i) => {
        const s = pop(frame, fps, f.at - 6);
        const c = pop(frame, fps, f.at);
        return (
          <div key={f.animal} style={{ position: 'absolute', left: f.x, top: 1150, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ transform: `scale(${c})`, marginBottom: -10, zIndex: 2 }}>
              <Chip fontSize={40} rotate={f.rot} bg={i === 1 ? colors.gold : colors.white}>{f.chip}</Chip>
            </div>
            <div style={{ transform: `scale(${s})` }}>
              <Avatar animal={f.animal} mood="happy" size={190} offset={i * 0.8} />
            </div>
          </div>
        );
      })}
      <Sfx name="whoosh" at={0} volume={0.6} />
      {FRIENDS.map((f) => <Sfx key={f.animal} name="pop" at={f.at} />)}
      <Sfx name="lose" at={37} volume={0.55} />
    </Scene>
  );
};

/* 2 ─ The wheel picks the challenge */
const WHEEL: WheelProps = { land: 'physical', spinStart: 10, spinEnd: 72, turns: 5, size: 700 };
export const WheelScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = pop(frame, fps, 0, { damping: 12, stiffness: 140 });
  const card = pop(frame, fps, 80, { damping: 9, stiffness: 150 });
  return (
    <Scene>
      <Background seed="wheel" glow="#3b1a8a" />
      <Captions text="The wheel picks the *challenge*" stagger={4} fontSize={100} />
      <div style={{ position: 'absolute', left: 540 - 350, top: 560, transform: `scale(${enter})` }}>
        <Wheel {...WHEEL} />
      </div>
      <div style={{ position: 'absolute', left: SAFE.left, right: SAFE.left, top: 1310, display: 'flex', justifyContent: 'center' }}>
        <div style={{
          transform: `scale(${card})`, background: colors.white, borderRadius: 34, border: '8px solid #2ED18B',
          padding: '18px 34px', display: 'flex', alignItems: 'center', gap: 22, boxShadow: '0 12px 0 #1f9a63, 0 24px 40px rgba(0,0,0,0.4)',
        }}>
          <Img src={art.category('physical')} style={{ width: 120, height: 120, flexShrink: 0 }} />
          <div style={{ maxWidth: 560 }}>
            <div style={{ fontFamily: fonts.body, fontWeight: 800, fontSize: 30, color: '#1f9a63', letterSpacing: '0.12em' }}>PHYSICAL</div>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 68, color: colors.ink, lineHeight: 1 }}>Cookie face!</div>
            <div style={{ fontFamily: fonts.body, fontWeight: 700, fontSize: 34, color: '#4B3D73', marginTop: 8, lineHeight: 1.2 }}>
              Cookie on your forehead, into your mouth. No hands!
            </div>
          </div>
        </div>
      </div>
      {wheelTickFrames(WHEEL, 2).map((f) => <Sfx key={f} name="tick" at={f} volume={0.5} />)}
      <Sfx name="land" at={WHEEL.spinEnd!} />
      <Sfx name="reveal" at={80} volume={0.7} />
    </Scene>
  );
};

/* 3 ─ Fox vs Panda, the room bets 28 / 72 */
export const FaceOffScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chip = pop(frame, fps, 100, { damping: 8, stiffness: 180 });
  const nervous = frame > 100;
  return (
    <Scene>
      <Background seed="vs" glow="#5a1670" />
      <Captions text="Everyone else bets in *secret*" start={20} stagger={4} fontSize={100} />
      <div style={{ position: 'absolute', left: SAFE.left - 20, right: SAFE.left - 20, top: 560 }}>
        <FaceOff
          a={{ animal: 'fox', name: 'Fox', mood: nervous ? 'sad' : 'neutral' }}
          b={{ animal: 'panda', name: 'Panda', mood: nervous ? 'happy' : 'neutral', accessories: ['tophat'] }}
          avatarSize={380}
        />
      </div>
      <Sequence from={46} layout="none">
        <div style={{ position: 'absolute', left: 90, top: 1120 }}>
          <BetBar percentA={28} animalA="fox" animalB="panda" width={830} />
        </div>
      </Sequence>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1390, display: 'flex', justifyContent: 'center' }}>
        <div style={{ transform: `scale(${chip})` }}>
          <Chip fontSize={46} rotate={-3} bg={colors.gold}>
            Fox is the <span style={{ color: colors.magenta }}>UNDERDOG</span> · pays ×3
          </Chip>
        </div>
      </div>
      <Sfx name="whoosh" at={0} volume={0.6} />
      <Sfx name="reveal" at={10} />
      {[56, 66, 76, 86].map((f) => <Sfx key={f} name="coin" at={f} volume={0.5} />)}
      <Sfx name="ding" at={100} volume={0.7} />
      <Sfx name="drumroll" at={104} volume={0.7} />
    </Scene>
  );
};

/* 4 ─ The underdog wins: ×3, confetti */
export const WinScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const jump = pop(frame, fps, 4, { damping: 8, stiffness: 150 });
  return (
    <Scene>
      <Background seed="win" glow="#7a2a9e" />
      <Rays size={2200} opacity={0.18} />
      <div style={{ position: 'absolute', left: 820, top: 1010, opacity: 0.85 }}>
        <Avatar animal="panda" mood="sad" size={230} accessories={['tophat']} swayDegrees={2} offset={1} />
      </div>
      <div style={{ position: 'absolute', left: 540 - 230, top: 860, transform: `translateY(${(1 - jump) * 300}px) scale(${0.7 + 0.3 * jump})` }}>
        <Avatar animal="fox" mood="happy" size={460} accessories={['crown']} bobAmount={22} swayDegrees={7} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: SAFE.top, display: 'flex', justifyContent: 'center' }}>
        <UnderdogBurst />
      </div>
      <Captions text="Backed the Fox? *Triple* points." start={30} stagger={4} fontSize={76} bottom={SAFE.bottom} />
      <Confetti mode="burst" x={540} y={760} count={160} seed="win-burst" />
      <Sequence from={10} layout="none"><Confetti mode="rain" count={70} seed="win-rain" /></Sequence>
      <Sfx name="underdog" at={0} />
      <Sfx name="jackpot" at={12} volume={0.7} />
    </Scene>
  );
};
