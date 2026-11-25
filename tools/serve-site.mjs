// Serves dist-site/ on http://localhost:8090 for testing, with the same rule the hosts use:
// any path under /play/app/ that isn't a file loads the game's index.html.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../dist-site/', import.meta.url));
const PORT = Number(process.env.PORT || 8090);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ico': 'image/x-icon' };

async function file(p) {
  try {
    const s = await stat(p);
    return s.isDirectory() ? file(join(p, 'index.html')) : p;
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let p = await file(normalize(join(ROOT, path)));
  if (!p && path.startsWith('/play/app/')) p = join(ROOT, 'play/app/index.html');
  if (!p || !p.startsWith(ROOT)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    return res.end('Not found');
  }
  res.writeHead(200, { 'Content-Type': TYPES[extname(p)] || 'application/octet-stream' });
  res.end(await readFile(p));
}).listen(PORT, () => console.log(`Underdog website: http://localhost:${PORT}`));
