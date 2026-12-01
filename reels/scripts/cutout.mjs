// Cuts a character out of the owner's character sheet: crops one view and removes the flat grey
// background by flood-filling from the edges (so grey inside the character is never removed).
//   node scripts/cutout.mjs <sheet.png> <x> <y> <w> <h> <out.png>
import { execFileSync } from 'node:child_process';
const [src, x, y, w, h, out] = process.argv.slice(2);
const W = +w, H = +h;
const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', src, '-vf', `crop=${W}:${H}:${x}:${y},format=rgba`, '-f', 'rawvideo', '-'], { maxBuffer: 1 << 30 });
const px = new Uint8Array(raw);
const at = (i) => [px[i * 4], px[i * 4 + 1], px[i * 4 + 2]];
// background colour = median of the border pixels
const border = [];
for (let i = 0; i < W; i++) { border.push(at(i), at((H - 1) * W + i)); }
for (let j = 0; j < H; j++) { border.push(at(j * W), at(j * W + W - 1)); }
const med = [0, 1, 2].map((c) => border.map((p) => p[c]).sort((a, b) => a - b)[border.length >> 1]);
const dist = (i) => { const p = at(i); return Math.hypot(p[0] - med[0], p[1] - med[1], p[2] - med[2]); };
const TOL = 12, SOFT = 10; // flat grey and the soft cast shadow under the feet
const seen = new Uint8Array(W * H), q = [];
const push = (i) => { if (!seen[i] && dist(i) < TOL + SOFT) { seen[i] = 1; q.push(i); } };
for (let i = 0; i < W; i++) { push(i); push((H - 1) * W + i); }
for (let j = 0; j < H; j++) { push(j * W); push(j * W + W - 1); }
while (q.length) {
  const i = q.pop(), cx = i % W, cy = (i / W) | 0;
  const d = dist(i);
  px[i * 4 + 3] = d < TOL ? 0 : Math.round(255 * ((d - TOL) / SOFT) * 0.6);
  if (cx > 0) push(i - 1); if (cx < W - 1) push(i + 1); if (cy > 0) push(i - W); if (cy < H - 1) push(i + W);
}
// flat background trapped between legs or arms (not reached by the fill)
for (let i = 0; i < W * H; i++) if (dist(i) < 7) px[i * 4 + 3] = 0;
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-i', '-', out], { input: Buffer.from(px) });
console.log('✓', out, `bg=${med}`);
