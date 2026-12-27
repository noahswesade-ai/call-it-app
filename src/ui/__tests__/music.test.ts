import { musicHeld, onMusicHold, withoutMusic } from '../musicHold';
import { wantsMusic } from '../musicRules';

describe('menu music', () => {
  test('plays on the menus, and in the lobby only on the host phone', () => {
    expect(wantsMusic(undefined, false)).toBe(true);
    expect(wantsMusic('lobby', true)).toBe(true);
    expect(wantsMusic('lobby', false)).toBe(false);
  });
  test('never plays during a game or its final standings', () => {
    for (const p of ['betting', 'betsReveal', 'podium'] as const) expect(wantsMusic(p, true)).toBe(false);
  });
  test('is held while an ad runs, and comes back even if the ad fails', async () => {
    const seen: boolean[] = [];
    const off = onMusicHold(() => seen.push(musicHeld()));
    await expect(withoutMusic(() => Promise.reject(new Error('ad')))).rejects.toThrow('ad');
    expect(await withoutMusic(async () => musicHeld())).toBe(true);
    off();
    expect(seen).toEqual([true, false, true, false]);
  });
});
