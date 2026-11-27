// The list of reels. Each <Composition> is one video you can preview and render.
// The "DemoReel-Scenes" folder holds each scene on its own, handy for tweaking one part at a time.
import { Composition, Folder } from 'remotion';
import { cookieFaceDuration, CookieFace, cookieFaceSchema, type CookieFaceProps } from './reels/CookieFace';
import { loadBrandFonts } from './brand/Fonts';
import { VIDEO } from './brand/theme';
import {
  DEMO_DURATION, DEMO_TIMELINE, DemoReel, demoReelSchema, EndScene, FaceOffScene, Hook, WheelScene, WinScene,
} from './reels/DemoReel';

loadBrandFonts();

const v = { fps: VIDEO.fps, width: VIDEO.width, height: VIDEO.height };

export const Root: React.FC = () => (
  <>
    <Composition id="DemoReel" component={DemoReel} durationInFrames={DEMO_DURATION} {...v}
      schema={demoReelSchema} defaultProps={{ showSafeZones: false }} />
    <Folder name="DemoReel-Scenes">
      <Composition id="Demo-1-Hook" component={Hook} durationInFrames={DEMO_TIMELINE.hook} {...v} />
      <Composition id="Demo-2-Wheel" component={WheelScene} durationInFrames={DEMO_TIMELINE.wheel} {...v} />
      <Composition id="Demo-3-FaceOff" component={FaceOffScene} durationInFrames={DEMO_TIMELINE.faceoff} {...v} />
      <Composition id="Demo-4-Win" component={WinScene} durationInFrames={DEMO_TIMELINE.win} {...v} />
      <Composition id="Demo-5-End" component={EndScene} durationInFrames={DEMO_TIMELINE.end} {...v} />
    </Folder>
    <Folder name="CookieFace">
      {(['A', 'B', 'C', 'D1', 'D2'] as const).map((variant) => (
        <Composition key={variant} id={`CookieFace-${variant}`} component={CookieFace} schema={cookieFaceSchema}
          durationInFrames={cookieFaceDuration(variant)} {...v}
          defaultProps={{ variant, useFootage: false, showSafeZones: false } satisfies CookieFaceProps} />
      ))}
    </Folder>
  </>
);
