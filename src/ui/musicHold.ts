/** Lets other parts of the app (ads) hold the menu music for a moment. No audio code in here. */
let holds = 0;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((l) => l());

export const musicHeld = () => holds > 0;
export function onMusicHold(l: () => void): () => void {
  listeners.add(l);
  return () => void listeners.delete(l);
}
export async function withoutMusic<T>(run: () => Promise<T>): Promise<T> {
  holds++;
  tell();
  try {
    return await run();
  } finally {
    holds--;
    tell();
  }
}
