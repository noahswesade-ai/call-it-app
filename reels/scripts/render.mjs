// Renders reels to MP4 files in reels/out/.
//   npm run render              -> renders every reel (not the single-scene previews like Demo-1-Hook)
//   npm run render -- DemoReel  -> renders just that one
import { bundle } from '@remotion/bundler';
import { getCompositions, renderMedia } from '@remotion/renderer';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const reels = join(dirname(fileURLToPath(import.meta.url)), '..');
const wanted = process.argv.slice(2);
const outDir = join(reels, 'out');
mkdirSync(outDir, { recursive: true });

console.log('Bundling…');
const serveUrl = await bundle({ entryPoint: join(reels, 'src/index.ts'), publicDir: join(reels, 'public') });
const all = await getCompositions(serveUrl);
const isScene = (id) => /^[A-Za-z]+-\d+-/.test(id);
const list = wanted.length ? all.filter((c) => wanted.includes(c.id)) : all.filter((c) => !isScene(c.id));
if (!list.length) {
  console.error(`No reel called ${wanted.join(', ')}. Reels: ${all.map((c) => c.id).join(', ')}`);
  process.exit(1);
}

for (const composition of list) {
  const file = join(outDir, `${composition.id}.mp4`);
  let last = -1;
  await renderMedia({
    composition,
    serveUrl,
    codec: 'h264',
    crf: 16,
    // remotion.config.ts only applies to the CLI, so set frame quality here too (default would be 80).
    imageFormat: 'jpeg',
    jpegQuality: 95,
    audioCodec: 'aac',
    outputLocation: file,
    // WebGL (three.js reels, Test 35) needs ANGLE in headless Chrome; harmless for 2D reels.
    chromiumOptions: { gl: 'angle' },
    onProgress: ({ progress }) => {
      const p = Math.floor(progress * 10);
      if (p !== last) { last = p; process.stdout.write(`\r${composition.id}: ${p * 10}%  `); }
    },
  });
  console.log(`\n✓ ${file}`);
}
