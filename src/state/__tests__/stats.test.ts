jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));
import { applyGameResult, normalizeProfile } from '../profile';
import { createGame, reduce } from '@/game/engine';
import { ALL_QUESTIONS } from '@/content/questions';

const base = () => normalizeProfile({ name: 'Sam', tokens: 100, gamesPlayed: 4, gamesWon: 1 });

describe('profile stats', () => {
  it('a finished real game adds a game, a win and the coins', () => {
    const p = applyGameResult(base(), { gameId: 'g1', won: true, coins: 25, practice: false });
    expect([p.gamesPlayed, p.gamesWon, p.tokens]).toEqual([5, 2, 125]);
  });

  it('a loss adds a game but no win', () => {
    const p = applyGameResult(base(), { gameId: 'g1', won: false, coins: 5, practice: false });
    expect([p.gamesPlayed, p.gamesWon, p.tokens]).toEqual([5, 1, 105]);
  });

  it('the same game is never counted twice (e.g. reopening the final standings)', () => {
    let p = applyGameResult(base(), { gameId: 'g1', won: true, coins: 25, practice: false });
    p = applyGameResult(p, { gameId: 'g1', won: true, coins: 25, practice: false });
    expect([p.gamesPlayed, p.gamesWon, p.tokens]).toEqual([5, 2, 125]);
    p = applyGameResult(p, { gameId: 'g2', won: false, coins: 5, practice: false });
    expect([p.gamesPlayed, p.gamesWon, p.tokens]).toEqual([6, 2, 130]);
  });

  it('practice games against bots earn coins but do not change games or wins', () => {
    const p = applyGameResult(base(), { gameId: 'g1', won: true, coins: 25, practice: true });
    expect([p.gamesPlayed, p.gamesWon, p.tokens]).toEqual([4, 1, 125]);
  });

  it('every game (and every rematch) gets its own id at Start', () => {
    const host = { id: 'h', name: 'H', avatar: { animal: 'cat' }, isHost: true, playing: true, premium: false, joinOrder: 0, connected: true } as never;
    let g = createGame({ code: 'ABCD', host, settings: { mode: 'classic', spicy: false, rounds: 10, categories: ['geography'] } as never, bank: ALL_QUESTIONS });
    g = reduce(g, { type: 'join', player: { ...(host as object), id: 'p1', isHost: false } as never });
    const first = reduce(g, { type: 'start', now: 1000 }).gameId;
    const second = reduce(reduce(reduce(g, { type: 'start', now: 1000 }), { type: 'rematch' }), { type: 'start', now: 5000 }).gameId;
    expect(first).toBeTruthy();
    expect(second).toBeTruthy();
    expect(second).not.toBe(first);
  });
});
