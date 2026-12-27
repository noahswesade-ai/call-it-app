import { createGame, reduce, type GameState } from '@/game/engine';
import type { Player, Question } from '@/game/types';
import { addBlocked, findBlocked, hideBlocked, mergeBlocked } from '../blocks';

const player = (id: string, accountId?: string): Player => ({ id, name: id, avatar: { animal: 'fox' }, isHost: false, playing: true, premium: false, joinOrder: 0, connected: true, accountId });
const q: Question = { id: 'q0', category: 'basic', type: 'SPOKEN_EXACT', difficulty: 'E', prompt: 'Q', answer: 'x' };
function room(): GameState {
  let s = createGame({ code: 'ABCD', host: player('host'), settings: { mode: 'classic', spicy: false, rounds: 5, categories: ['basic'] }, bank: [q] });
  for (const p of [player('g1', 'acc1'), player('g2')]) s = reduce(s, { type: 'join', player: p });
  return { ...s, custom: [{ ...q, id: 'c1', addedBy: 'g1' }, { ...q, id: 'c2', addedBy: 'g2' }] };
}

describe('blocking', () => {
  test('finds a blocked player by phone id or by account', () => {
    const list = [{ id: 'g1', accountId: 'acc1', name: 'G' }];
    expect(findBlocked(list, { id: 'g1' })).toBeTruthy();
    expect(findBlocked(list, { id: 'new-phone', accountId: 'acc1' })).toBeTruthy();
    expect(findBlocked(list, { id: 'g2' })).toBeUndefined();
    expect(findBlocked([{ name: 'x' }], {})).toBeUndefined();
  });
  test('blocking twice keeps one entry with everything known', () => {
    let list = addBlocked(undefined, { accountId: 'acc1', name: 'G', synced: true });
    list = addBlocked(list, { id: 'g1', accountId: 'acc1', name: 'G' });
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ id: 'g1', accountId: 'acc1', synced: true });
  });
  test('a guest who later has an account still has to be sent to the server', () => {
    let list = addBlocked(undefined, { id: 'g1', name: 'G' });
    list = addBlocked(list, { id: 'g1', accountId: 'acc1', name: 'G' });
    expect(list[0].synced).toBeUndefined();
  });
  test('logging in keeps blocks from both the account and this phone', () => {
    expect(mergeBlocked([{ id: 'a', name: 'A' }], [{ id: 'b', name: 'B' }, { id: 'a', name: 'A' }])).toHaveLength(2);
    expect(mergeBlocked(undefined, undefined)).toEqual([]);
  });
  test('hides the name and written questions, and leaves the real game alone', () => {
    const s = room();
    const seen = hideBlocked(s, [{ accountId: 'acc1', name: 'g1' }], 'Blocked player');
    expect(seen.players.map((p) => p.name)).toEqual(['host', 'Blocked player', 'g2']);
    expect(seen.custom!.map((c) => c.id)).toEqual(['c2']);
    expect(s.players[1].name).toBe('g1');
    expect(hideBlocked(s, [{ id: 'nobody', name: 'n' }], 'x')).toBe(s);
  });
  test('a blocked player at the door is kept out without touching the round', () => {
    const s = room();
    const next = reduce(s, { type: 'kick', playerId: 'g9' });
    expect(next.kicked).toEqual(['g9']);
    expect(next.players).toBe(s.players);
    expect(reduce(next, { type: 'join', player: player('g9') }).players).toHaveLength(3);
    expect(reduce(next, { type: 'kick', playerId: 'g9' })).toBe(next);
  });
});
