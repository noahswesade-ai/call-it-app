// The list of reels. Each <Composition> is one video you can preview and render.
import { Composition } from 'remotion';
import { loadBrandFonts } from './brand/Fonts';
import { VIDEO } from './brand/theme';
import { DEMO_DURATION, DemoReel } from './reels/DemoReel';

loadBrandFonts();

export const Root: React.FC = () => (
  <>
    <Composition
      id="DemoReel"
      component={DemoReel}
      durationInFrames={DEMO_DURATION}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
      defaultProps={{ showSafeZones: false }}
    />
  </>
);
