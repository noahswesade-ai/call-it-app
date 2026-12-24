// Saves a single frame as a PNG (handy for thumbnails/cover images).
//   npm run still -- DemoReel 300   -> out/DemoReel-300.png
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const reels = join(dirname(fileURLToPath(import.meta.url)), '..');
const [id = 'DemoReel', ...frames] = process.argv.slice(2);
mkdirSync(join(reels, 'out'), { recursive: true });
const serveUrl = await bundle({ entryPoint: join(reels, 'src/index.ts'), publicDir: join(reels, 'public') });
const composition = await selectComposition({ serveUrl, id });
for (const f of frames.length ? frames.map(Number) : [Math.floor(composition.durationInFrames / 2)]) {
  const output = join(process.env.STILL_DIR || join(reels, 'out'), `${id}-${f}.png`);
  await renderStill({ composition, serveUrl, frame: f, output, chromiumOptions: { gl: 'angle' } });
  console.log(`✓ ${output}`);
}
