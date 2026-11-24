import { ALL_QUESTIONS } from '@/content/questions';
import { createGame, reduce, type GameState } from '@/game/engine';
import { seededRng } from '@/game/rng';
import type { Category, GameSettings, Player } from '@/game/types';
const player = (id: string, x: Partial<Player> = {}): Player => ({ id, name: id, avatar: { animal: 'dog' } as any, isHost: false, playing: true, premium: false, joinOrder: 0, connected: true, ...x });
function play(cats: Category[], mode: 'classic' | 'party', n: number, seed: number) {
  const settings: GameSettings = { mode, spicy: cats.includes('spicy'), rounds: 10, categories: cats };
  let g: GameState = createGame({ code: 'ABCD', host: player('h', { isHost: true }), settings, bank: ALL_QUESTIONS });
  for (let i = 1; i < n; i++) g = reduce(g, { type: 'join', player: player(`p${i}`) });
  const rng = seededRng(seed);
  g = reduce(g, { type: 'start', now: 1 }, rng);
  const got: string[] = [];
  let t = 1, last = 0, guard = 0;
  while (g.phase !== 'podium' && guard++ < 5000) {
    if (g.round && g.round.number !== last) { last = g.round.number; got.push(g.round.question.category); }
    t += 1000;
    if (g.phase === 'challenge') g = reduce(g, { type: 'judge', by: g.round!.judgeId, outcome: 'A', now: t }, rng);
    else if (g.phase === 'betting') for (const id of g.round!.bettors) g = reduce(g, { type: 'bet', playerId: id, pick: 'A', now: t }, rng);
    else if (g.round?.question.type === 'SUBJECT_JUDGED' && !g.round.subjectAnswer && g.round.subjectId) g = reduce(g, { type: 'subjectAnswer', playerId: g.round.subjectId, answer: 'x' }, rng);
    g = reduce(g, { type: 'next', now: t }, rng);
    g = reduce(g, { type: 'tick', now: t + 60000 }, rng);
  }
  return got;
}
const FUN = ['kyf', 'physical', 'party', 'spicy'];
describe('category odds over 300 simulated games', () => {
  it('Know Your Friends is the most frequent category in every mix', () => {
    const mixes: [Category[], 'classic' | 'party'][] = [
      [['geography', 'kyf', 'history'], 'classic'],
      [['physical', 'kyf'], 'classic'],
      [['geography', 'history', 'basic', 'popculture', 'sports', 'physical', 'kyf'], 'classic'],
      [['geography', 'history', 'basic', 'popculture', 'sports', 'physical', 'kyf', 'party'], 'party'],
      [['geography', 'history', 'basic', 'popculture', 'sports', 'physical', 'kyf', 'party', 'spicy'], 'party'],
      [['kyf', 'party', 'spicy'], 'party'],
    ];
    for (const [cats, mode] of mixes) {
      const r = run(cats, mode, 5);
      for (const c of cats) if (c !== 'kyf') expect(r.share('kyf')).toBeGreaterThan(r.share(c));
    }
  });

  const run = (cats: Category[], mode: 'classic' | 'party', n: number) => {
    const c: Record<string, number> = {}; let tot = 0; let maxTrivia = 0; let backToBack = 0; let maxKyf = 0;
    for (let s = 1; s <= 300; s++) {
      let streak = 0; let prev = ''; let kyf = 0;
      for (const x of play(cats, mode, n, s)) {
        c[x] = (c[x] ?? 0) + 1; tot++;
        streak = FUN.includes(x) ? 0 : streak + 1; maxTrivia = Math.max(maxTrivia, streak);
        if (x === prev) backToBack++;
        prev = x; if (x === 'kyf') kyf++;
      }
      maxKyf = Math.max(maxKyf, kyf);
    }
    const share = (k: string) => (c[k] ?? 0) / tot;
    return { share, fun: FUN.reduce((a, k) => a + share(k), 0), maxTrivia, backToBack, maxKyf };
  };
  it('with only 3 categories, Know Your Friends leads but never takes over', () => {
    const r = run(['geography', 'kyf', 'history'], 'classic', 5);
    expect(r.share('kyf')).toBeGreaterThan(0.36);
    expect(r.share('kyf')).toBeLessThan(0.5);
  });
  it('Classic, all categories: KYF most (~1 in 4), Physical next, each trivia least; varied', () => {
    const r = run(['geography', 'history', 'basic', 'popculture', 'sports', 'physical', 'kyf'], 'classic', 6);
    expect(r.share('kyf')).toBeGreaterThan(0.18);
    expect(r.share('kyf')).toBeLessThan(0.32);
    for (const t of ['geography', 'history', 'basic', 'popculture', 'sports']) expect(r.share('physical')).toBeGreaterThan(r.share(t) * 1.5);
    expect(r.maxTrivia).toBeLessThanOrEqual(2);
    expect(r.backToBack).toBe(0);
    expect(r.maxKyf).toBeLessThanOrEqual(5);
  });
  it('Party, all categories incl. Spicy: KYF most, then Physical/Party/Spicy, then trivia; varied', () => {
    const cats: Category[] = ['geography', 'history', 'basic', 'popculture', 'sports', 'physical', 'kyf', 'party', 'spicy'];
    const r = run(cats, 'party', 6);
    expect(r.fun).toBeGreaterThan(0.55);
    for (const k of ['physical', 'party', 'spicy']) {
      expect(r.share('kyf')).toBeGreaterThan(r.share(k));
      for (const t of ['geography', 'history', 'basic', 'popculture', 'sports']) expect(r.share(k)).toBeGreaterThan(r.share(t) * 1.5);
    }
    expect(r.maxTrivia).toBeLessThanOrEqual(2);
    expect(r.backToBack).toBe(0);
  });
});
