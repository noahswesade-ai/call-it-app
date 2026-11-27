// Loads the brand fonts (self-hosted woff2 copies from the website) before any frame renders.
import { continueRender, delayRender, staticFile } from 'remotion';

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
  if (started || typeof document === 'undefined') return;
  started = true;
  const handle = delayRender('Loading Underdog fonts');
  Promise.all(
    FACES.map(([family, file, weight]) => {
      const face = new FontFace(family, `url(${staticFile(`fonts/${file}`)}) format('woff2')`, { weight });
      return face.load().then((f) => document.fonts.add(f));
    }),
  )
    .catch((e) => console.error('Font load failed', e))
    .finally(() => continueRender(handle));
}
