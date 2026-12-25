import { ALL_QUESTIONS } from '@/content/questions';
import { availableCategories } from '@/content/categories';
import { createGame, reduce, type Action, type GameState } from '@/game/engine';
import type { Player } from '@/game/types';
import { beatMessage, betterOffset, diffMessage, fullMessage, publishable, receive, type SyncMessage } from '../sync';

const player = (id: string): Player => ({ id, name: `Player ${id}`, avatar: { animal: 'cat' }, isHost: false, playing: true, premium: false, joinOrder: 0, connected: true });
const wire = (m: SyncMessage): SyncMessage => JSON.parse(JSON.stringify(m));

/** Plays a whole game; calls `onChange` for every version the host would send. */
function play(players: number, onChange: (prev: GameState, next: GameState) => void) {
  let g = createGame({ code: 'ABCD', host: player('h'), settings: { mode: 'party', spicy: false, rounds: 5, categories: availableCategories('party', false) }, bank: ALL_QUESTIONS });
  let now = 1_000_000;
  const act = (a: Action) => {
    const r = reduce(g, a);
    if (r === g) return;
    const next = { ...r, rev: (g.rev ?? 0) + 1 };
    onChange(g, next);
    g = next;
  };
  act({ type: 'seen', ids: ALL_QUESTIONS.slice(0, 800).map((q) => q.id) });
  for (let i = 1; i < players; i++) act({ type: 'join', player: player(`p${i}`) });
  act({ type: 'start', now });
  for (let guard = 0; guard < 400 && g.phase !== 'podium'; guard++) {
    now += 1000;
    if (g.phase === 'betting') g.round!.bettors.forEach((id, i) => act({ type: 'bet', playerId: id, pick: i % 3 ? 'A' : 'B', now }));
    if (g.phase === 'challenge') act({ type: 'judge', by: g.round!.judgeId, outcome: guard % 2 ? 'A' : 'B', now });
    else if (g.phaseEndsAt !== undefined) act({ type: 'tick', now: (now = g.phaseEndsAt + 1) });
    else act({ type: 'next', now });
  }
  return g;
}

describe('room sync', () => {
  it('a phone following the small updates ends up with exactly the host’s game', () => {
    let guest: GameState | undefined;
    const end = play(6, (prev, next) => {
      guest ??= receive(undefined, wire(fullMessage(prev, 0))) as GameState;
      const got = receive(guest, wire(diffMessage(prev, next, 0)));
      expect(typeof got).toBe('object');
      guest = got as GameState;
      expect(guest).toEqual(JSON.parse(JSON.stringify(publishable(next))));
    });
    expect(end.phase).toBe('podium');
  });

  it('a phone that missed an update asks for a full copy; old updates are ignored', () => {
    const versions: GameState[] = [];
    play(4, (prev, next) => versions.push(...(versions.length ? [next] : [prev, next])));
    const [a, b, c] = versions;
    expect(receive(a, diffMessage(b, c, 0))).toBe('missing');
    expect(receive(a, beatMessage(b, 0))).toBe('missing');
    expect(receive(undefined, beatMessage(b, 0))).toBe('missing');
    expect(receive(c, diffMessage(a, b, 0))).toBe('old');
    expect(receive(b, beatMessage(b, 0))).toBe(b);
  });

  it('parts that did not change are not redrawn', () => {
    let checked = 0;
    play(5, (prev, next) => {
      if (next.phase !== 'betting' || prev.phase !== 'betting') return;
      const got = receive(prev, wire(diffMessage(prev, next, 0))) as GameState;
      expect(got.players).toBe(prev.players);
      expect(got.totals).toBe(prev.totals);
      checked++;
    });
    expect(checked).toBeGreaterThan(3);
  });

  it('sends far less data than before', () => {
    let before = 0;
    let after = 0;
    let n = 0;
    play(6, (prev, next) => {
      n++;
      before += JSON.stringify({ state: publishable(next), sentAt: 0 }).length;
      after += JSON.stringify(diffMessage(prev, next, 0)).length;
    });
    console.log(`updates ${n}: before ${Math.round(before / n)} bytes each, now ${Math.round(after / n)}; heartbeat now ${JSON.stringify(beatMessage(createGame({ code: 'ABCD', host: player('h'), settings: {} as never, bank: [] }), Date.now())).length}`);
    expect(after).toBeLessThan(before / 5);
  });

  it('countdowns keep the least delayed clock reading', () => {
    expect(betterOffset(undefined, -200)).toBe(-200);
    expect(betterOffset(-200, -900)).toBe(-200);
    expect(betterOffset(-200, -50)).toBe(-50);
    expect(betterOffset(-50, -30)).toBe(-50);
    expect(betterOffset(-50, -60_000)).toBe(-60_000);
  });
});
