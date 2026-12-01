// COOKIE FACE story reel: the generated painterly film with the real Underdog layer on top.
// Variants (see story/cookie-face/AB-TESTS.md): A story hook, B explain-the-game hook,
// C Tess's point of view, D1 cliffhanger (part 1), D2 the result (part 2).
// The films are the owner's character art as cut-out puppets (CookieStage.tsx). If AI videos are made later,
// put them in public/story/cookie-face/film1.mp4 (A, B, D) and film2.mp4 (C) and switch on `useFootage`.
import { Video } from '@remotion/media';
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { pop } from '../brand/motion';
import { colors, fonts, SAFE } from '../brand/theme';
import { CookieStage } from './CookieStage';
import { Captions, ChallengeCard, Chip, Confetti, EndCard, SafeZones, Scene, Sfx } from '../components';

/** Key moments in the 15 s films, in frames (30 = 1 s). Matches MASTER-PROMPTS.md. */
export const FILM = {
  length: 450,
  bets: 60, // 2 s: everyone taps a secret bet
  duel: 120, // 4 s: cookies go on foreheads
  drop: 285, // 9.5 s: Jonah's cookie falls (D part 1 ends here)
  catch: 315, // 10.5 s: Maya catches hers
  payoff: 360, // 12 s: Tess holds up the gold phone
};
const END = 90; // end card
const D1_HOLD = 45; // the "comment your bet" freeze at the end of part 1

export const cookieFaceSchema = z.object({
  variant: z.enum(['A', 'B', 'C', 'D1', 'D2']),
  useFootage: z.boolean().describe('Off = the cut-out puppet films (your character art). On = AI videos film1.mp4 / film2.mp4 in public/story/cookie-face/'),
  showSafeZones: z.boolean(),
});
export type CookieFaceProps = z.infer<typeof cookieFaceSchema>;

export const cookieFaceDuration = (v: CookieFaceProps['variant']) =>
  v === 'D1' ? FILM.drop + D1_HOLD : v === 'D2' ? FILM.length - FILM.drop + END : FILM.length + END;

const HOOK: Record<CookieFaceProps['variant'], { text: string; size: number }> = {
  A: { text: 'Nobody bet on *her.*', size: 120 },
  B: { text: 'Everyone bets on who wins. Back the *underdog* = ×3 points.', size: 84 },
  C: { text: "POV: you're the only one who backed the *quiet* one.", size: 90 },
  D1: { text: 'Maya or Jonah? *Comment* your bet.', size: 100 },
  D2: { text: "Here's who *won.*", size: 120 },
};

export const CookieFace: React.FC<CookieFaceProps> = ({ variant, useFootage, showSafeZones }) => {
  const film = variant === 'C' ? 2 : 1;
  const start = variant === 'D2' ? FILM.drop : 0; // where in the film this cut begins
  const filmFrames = variant === 'D1' ? FILM.drop : FILM.length - start;
  return (
    <AbsoluteFill style={{ background: colors.bgDeep }}>
      <Sequence durationInFrames={filmFrames} name={`Film ${film}`}>
        <Footage film={film} useFootage={useFootage} trimBefore={start} />
        <GameLayer variant={variant} offset={start} />
      </Sequence>
      {variant === 'D1' ? (
        <Sequence from={FILM.drop} durationInFrames={D1_HOLD} name="Comment your bet">
          <Footage film={1} useFootage={useFootage} trimBefore={FILM.drop - 1} freeze />
          <CommentFreeze />
        </Sequence>
      ) : (
        <Sequence from={filmFrames} durationInFrames={END} name="End card" premountFor={30}>
          <Scene><EndCard /></Scene>
          <Sfx name="whoosh" at={0} volume={0.6} />
          <Sfx name="ding" at={41} volume={0.7} />
        </Sequence>
      )}
      {showSafeZones && <SafeZones />}
    </AbsoluteFill>
  );
};

/** The film: the owner's characters as cut-out puppets (default), or an AI-generated video file. */
const Footage: React.FC<{ film: 1 | 2; useFootage: boolean; trimBefore: number; freeze?: boolean }> = ({ film, useFootage, trimBefore, freeze }) => {
  const fill: React.CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' };
  if (useFootage) {
    const src = staticFile(`story/cookie-face/film${film}.mp4`);
    return freeze
      ? <Video src={src} trimBefore={trimBefore} trimAfter={trimBefore + 1} muted style={fill} />
      : <Video src={src} trimBefore={trimBefore || undefined} volume={0.85} style={fill} />;
  }
  return <CookieStage film={film} offset={trimBefore} freezeAt={freeze ? trimBefore : undefined} />;
};

/** Captions, bet chip, challenge card, ×3 payoff and the game's own sounds, timed to the film. */
const GameLayer: React.FC<{ variant: CookieFaceProps['variant']; offset: number }> = ({ variant, offset }) => {
  const local = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = local + offset; // time in the film
  const hook = HOOK[variant];
  const fadeHook = interpolate(local, variant === 'D2' ? [50, 62] : [95, 110], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const chipIn = pop(f, fps, FILM.bets + 6);
  const chipOut = interpolate(f, [FILM.duel - 4, FILM.duel + 6], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const card = pop(f, fps, FILM.duel + 4, { damping: 9, stiffness: 150 });
  const cardOut = interpolate(f, [FILM.duel + 100, FILM.duel + 112], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const x3 = pop(f, fps, FILM.payoff + 4, { damping: 6, stiffness: 170, mass: 0.7 });
  const who = variant === 'C' ? 'You' : 'Tess';
  const at = (filmFrame: number) => filmFrame - offset; // sound cue in this cut's frames

  return (
    <AbsoluteFill>
      {/* Soft top gradient so captions read over any footage */}
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(18,3,40,0.55) 0%, rgba(18,3,40,0) 28%)' }} />
      <div style={{ opacity: fadeHook }}>
        <Captions text={hook.text} start={2} stagger={4} fontSize={hook.size} />
      </div>
      {f < FILM.duel + 10 && f >= FILM.bets && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', opacity: chipOut }}>
          <div style={{ scale: String(chipIn) }}>
            <Chip fontSize={46} rotate={-2} bg={colors.white}>
              4 bet on <span style={{ color: colors.cyanLip }}>Jonah</span> · 1 on <span style={{ color: colors.pinkLip }}>Maya</span>
            </Chip>
          </div>
        </div>
      )}
      {f >= FILM.duel && f < FILM.duel + 115 && (
        <div style={{ position: 'absolute', left: SAFE.left, right: SAFE.left, top: SAFE.top + 10, display: 'flex', justifyContent: 'center', opacity: cardOut }}>
          <ChallengeCard scale={card} />
        </div>
      )}
      {f >= FILM.payoff && (
        <>
          <div style={{ position: 'absolute', left: 0, right: 0, top: SAFE.top, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <div style={{
              scale: String(x3), rotate: `${-6 + Math.sin(f / 4) * 4}deg`, background: colors.magenta, borderRadius: 50,
              padding: '6px 48px 18px', boxShadow: '0 16px 0 #9c2a7e, 0 28px 50px rgba(0,0,0,0.5)',
              fontFamily: fonts.display, fontWeight: 800, fontSize: 190, lineHeight: 1, color: colors.white,
            }}>×3</div>
          </div>
          <Sequence from={at(FILM.payoff + 8)} layout="none">
            <Captions text={`${who} backed the underdog. *Triple* points.`} stagger={4} fontSize={78} bottom={SAFE.bottom} />
          </Sequence>
          <Sequence from={at(FILM.payoff)} layout="none">
            <Confetti mode="burst" x={540} y={620} count={150} seed="cookie-x3" />
          </Sequence>
        </>
      )}
      {/* The game's own sounds, under the film's room sound */}
      {offset === 0 && <Sfx name="whoosh" at={0} volume={0.5} />}
      {offset === 0 && <Sfx name="pop" at={at(FILM.bets + 6)} volume={0.6} />}
      {offset === 0 && <Sfx name="reveal" at={at(FILM.duel + 4)} volume={0.6} />}
      {offset === 0 && <Sfx name="tick" at={at(87)} volume={0.6} />}
      {offset === 0 && <Sfx name="pop" at={at(147)} volume={0.7} />}
      {offset === 0 && <Sfx name="drumroll" at={at(FILM.duel + 70)} volume={0.45} />}
      {variant !== 'D1' && <Sfx name="lose" at={at(FILM.drop)} volume={0.35} />}
      {variant !== 'D1' && <Sfx name="pop" at={at(FILM.catch)} volume={0.7} />}
      {variant !== 'D1' && <Sfx name="underdog" at={at(FILM.payoff)} volume={0.8} />}
      {variant !== 'D1' && <Sfx name="jackpot" at={at(FILM.payoff + 10)} volume={0.6} />}
    </AbsoluteFill>
  );
};

/** End of part 1: frozen on the duel, asking viewers to bet in the comments. */
const CommentFreeze: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = pop(frame, fps, 0, { damping: 9, stiffness: 160 });
  const s2 = pop(frame, fps, 8);
  return (
    <AbsoluteFill style={{ background: 'rgba(18,3,40,0.45)', alignItems: 'center', justifyContent: 'center', gap: 34 }}>
      <div style={{ scale: String(s), display: 'flex', gap: 28, alignItems: 'center' }}>
        <Name text="MAYA" bg={colors.pink} lip={colors.pinkLip} color={colors.white} />
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 80, color: colors.gold, WebkitTextStroke: `8px ${colors.ink}`, paintOrder: 'stroke fill' }}>or</div>
        <Name text="JONAH" bg={colors.cyan} lip={colors.cyanLip} color={colors.ink} />
      </div>
      <div style={{ scale: String(s2), textAlign: 'center' }}>
        <Chip fontSize={52} bg={colors.gold}>Comment your bet</Chip>
        <div style={{ marginTop: 26, fontFamily: fonts.body, fontWeight: 800, fontSize: 44, color: colors.white, textShadow: '0 4px 12px rgba(0,0,0,0.7)' }}>
          Result in part 2
        </div>
      </div>
      <Sfx name="ding" at={0} volume={0.7} />
    </AbsoluteFill>
  );
};

const Name: React.FC<{ text: string; bg: string; lip: string; color: string }> = ({ text, bg, lip, color }) => (
  <div style={{
    background: bg, color, borderRadius: 40, padding: '14px 40px', boxShadow: `0 12px 0 ${lip}, 0 22px 40px rgba(0,0,0,0.45)`,
    fontFamily: fonts.display, fontWeight: 800, fontSize: 96, lineHeight: 1,
  }}>{text}</div>
);
