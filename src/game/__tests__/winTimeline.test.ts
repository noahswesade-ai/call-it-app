import { scoreRound } from '../scoring';
import { winTimeline } from '../winTimeline';

const score = (n: number, mode: 'classic' | 'party', backers = 1, outcome: 'A' | 'B' = 'A') => {
  const bettors = Array.from({ length: n }, (_, i) => `p${i}`);
  return scoreRound({ mode, challengers: ['a', 'b'], bettors, bets: Object.fromEntries(bettors.map((id, i) => [id, i < backers ? 'A' : 'B'])), outcome, isFinalRound: false });
};

describe('Underdog win moment', () => {
  it('only plays when the Underdog wins', () => {
    expect(winTimeline(score(6, 'party', 1, 'B'))).toBeUndefined();
    expect(winTimeline(undefined)).toBeUndefined();
  });
  it('gives everyone who scored a sticker, winner first; red ones only in Party', () => {
    const c = winTimeline(score(6, 'classic', 2))!;
    expect(c.winners).toEqual(['a', 'p0', 'p1']);
    expect(c.drinkers).toEqual([]);
    expect(winTimeline(score(6, 'party', 2))!.drinkers).toEqual(['b', 'p2', 'p3', 'p4', 'p5']);
  });
  it('puts stickers on one by one, after the faces, and stays short in big rooms', () => {
    for (const n of [3, 8, 20]) {
      const l = winTimeline(score(n, 'party'))!;
      l.drinkers.forEach((_, i) => {
        expect(l.redSticker(i)).toBeGreaterThan(l.redFace(i));
        if (i) expect(l.redSticker(i)).toBeGreaterThan(l.redSticker(i - 1));
      });
      expect(l.redPanel).toBeGreaterThan(l.greenSticker(l.winners.length - 1));
      expect(l.total).toBeLessThan(14000);
    }
  });
});
