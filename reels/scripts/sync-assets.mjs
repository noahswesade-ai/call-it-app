// Copies the game's real brand files (logo, avatars, accessories, category icons,
// sounds, fonts) into reels/public so videos use the exact same art as the app.
// The app's own folders stay the single source of truth; this runs before every
// preview and render, so you never need to run it by hand.
import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const reels = join(dirname(fileURLToPath(import.meta.url)), '..');
const app = join(reels, '..');
const pub = join(reels, 'public');

const copies = [
  ['assets/brand', 'brand'],
  ['assets/avatars', 'avatars'],
  ['assets/accessories', 'accessories'],
  ['assets/categories', 'categories'],
  ['assets/sounds', 'sounds'],
  ['website/assets/fonts', 'fonts'],
  // The ChatGPT cast (characters, rooms, props). Source of truth: reels/reel-research/avatars/assets.
  ['reels/reel-research/avatars/assets', 'cast'],
];

for (const [from, to] of copies) {
  const src = join(app, from);
  if (!existsSync(src)) {
    console.warn(`! missing ${from} (skipped)`);
    continue;
  }
  mkdirSync(join(pub, to), { recursive: true });
  cpSync(src, join(pub, to), { recursive: true });
}
const n = copies.reduce((s, [, to]) => s + (existsSync(join(pub, to)) ? readdirSync(join(pub, to)).length : 0), 0);
console.log(`Brand assets ready (${n} files in reels/public).`);
