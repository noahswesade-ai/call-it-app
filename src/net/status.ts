/** Is this phone connected to the game server? Used by the lobby's online light and by the
 * "is the host still there?" check. Every online transport reports here. */
let connectedCount = 0;
const listeners = new Set<(online: boolean) => void>();
export function setConnected(delta: number) {
  connectedCount = Math.max(0, connectedCount + delta);
  listeners.forEach((l) => l(connectedCount > 0));
}
export function onOnlineStatus(cb: (online: boolean) => void): () => void {
  listeners.add(cb);
  cb(connectedCount > 0);
  return () => {
    listeners.delete(cb);
  };
}
