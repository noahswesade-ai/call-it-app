// Loads the brand fonts (self-hosted woff2 copies from the website) before any frame renders.
// @remotion/fonts waits for the fonts itself, so no frame is ever drawn in a fallback font.
import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';

const FACES: [family: string, file: string, weight: string][] = [
  ['Bricolage', 'bricolage-800.woff2', '800'],
  ['Bricolage', 'bricolage-700.woff2', '700'],
  ['Jakarta', 'jakarta-500.woff2', '500'],
  ['Jakarta', 'jakarta-600.woff2', '600'],
  ['Jakarta', 'jakarta-700.woff2', '700'],
  ['Jakarta', 'jakarta-800.woff2', '800'],
];

let started = false;
export function loadBrandFonts() {
  if (started) return;
  started = true;
  Promise.all(
    FACES.map(([family, file, weight]) => loadFont({ family, url: staticFile(`fonts/${file}`), weight, format: 'woff2' })),
  ).catch((e) => console.error('Font load failed', e));
}
