/**
 * The game server refuses messages over about 256 KB. Nearly all are far smaller, but a room
 * with hundreds of its own questions can go over, so long ones are cut up and put back together.
 */
export const CHUNK_CHARS = 60_000; // up to 3–4 bytes each once encoded, so safely under the limit

export type Wire = { d: unknown } | { id: string; i: number; n: number; s: string };

export function split(data: unknown, id: string): Wire[] {
  const s = JSON.stringify(data) ?? 'null';
  if (s.length <= CHUNK_CHARS) return [{ d: data }];
  const n = Math.ceil(s.length / CHUNK_CHARS);
  return Array.from({ length: n }, (_, i) => ({ id, i, n, s: s.slice(i * CHUNK_CHARS, (i + 1) * CHUNK_CHARS) }));
}

/** Collects pieces; returns the message once it's complete, else undefined. */
export function joiner() {
  const open = new Map<string, { parts: string[]; got: number }>();
  return (w: unknown): unknown => {
    if (!w || typeof w !== 'object') return undefined;
    if ('d' in w) return w.d;
    const { id, i, n, s } = w as { id?: unknown; i?: unknown; n?: unknown; s?: unknown };
    if (typeof id !== 'string' || typeof s !== 'string' || !Number.isInteger(i) || !Number.isInteger(n)) return undefined;
    const at = i as number;
    const total = n as number;
    if (total < 1 || total > 40 || at < 0 || at >= total) return undefined;
    let m = open.get(id);
    if (!m) {
      // Unfinished ones (a lost piece) never pile up.
      if (open.size >= 8) open.delete(open.keys().next().value!);
      open.set(id, (m = { parts: new Array<string>(total), got: 0 }));
    }
    if (m.parts.length !== total || m.parts[at] !== undefined) return undefined;
    m.parts[at] = s;
    if (++m.got < total) return undefined;
    open.delete(id);
    try {
      return JSON.parse(m.parts.join(''));
    } catch {
      return undefined;
    }
  };
}
