import { ALL_QUESTIONS } from '@/content/questions';
import { availableCategories } from '@/content/categories';
import { createGame, currentUnderdog, customOnlyStatus, DURATIONS, FREE_MAX_PLAYERS, inPressure, isUnlocked, rankings, reduce, type GameState } from '../engine';
import { seededRng } from '../rng';
import type { GameSettings, Player } from '../types';

const avatar = { animal: 'cat', color: 'orange' };

function player(id: string, extra: Partial<Player> = {}): Player {
  return { id, name: id, avatar, isHost: false, playing: true, premium: false, joinOrder: 0, connected: true, ...extra };
}

function settings(extra: Partial<GameSettings> = {}): GameSettings {
  return {
    mode: 'party',
    spicy: false,
    rounds: 10,
    categories: availableCategories('party', false),
    ...extra,
  };
}

function newGame(n: number, s: Partial<GameSettings> = {}, hostExtra: Partial<Player> = {}): GameState {
  let g = createGame({ code: 'ABCD', host: player('h', { isHost: true, ...hostExtra }), settings: settings(s), bank: ALL_QUESTIONS });
  for (let i = 1; i < n; i++) g = reduce(g, { type: 'join', player: player(`p${i}`) });
  return g;
}

/** Drives timers and bets until the phase changes to `challenge` (or podium). */
function toChallenge(g: GameState, now: number, rng = seededRng(1)): [GameState, number] {
  let t = now;
  let guard = 0;
  while (g.phase !== 'challenge' && g.phase !== 'podium' && guard++ < 100) {
    if (g.phase === 'betting') {
      for (const id of g.round!.bettors) {
        if (!(id in g.round!.bets) && g.phase === 'betting') {
          g = reduce(g, { type: 'bet', playerId: id, pick: rng() < 0.5 ? 'A' : 'B', now: t }, rng);
        }
      }
    } else if (g.phaseEndsAt === undefined) {
      // Untimed screens wait for the host's tap.
      t += 1;
      g = reduce(g, { type: 'next', now: t }, rng);
    } else {
      t = g.phaseEndsAt + 1;
      g = reduce(g, { type: 'tick', now: t }, rng);
    }
  }
  return [g, t];
}

describe('engine', () => {
  it('plays a full 10-round game to the podium, with everyone getting a turn', () => {
    const rng = seededRng(42);
    let g = newGame(6);
    let now = 1000;
    g = reduce(g, { type: 'start', now }, rng);
    expect(g.phase).toBe('matchup');
    for (let r = 1; r <= 10; r++) {
      [g, now] = toChallenge(g, now, rng);
      expect(g.phase).toBe('challenge');
      expect(g.round!.number).toBe(r);
      g = reduce(g, { type: 'judge', by: g.round!.judgeId, outcome: 'A', now }, rng);
      expect(g.phase).toBe('result');
      now = g.phaseEndsAt! + 1; // longer when the Underdog wins (winTimeline)
      g = reduce(g, { type: 'tick', now }, rng);
    }
    expect(g.phase).toBe('podium');
    expect(g.history).toHaveLength(10);
    for (const p of g.players) expect(g.timesChosen[p.id]).toBeGreaterThanOrEqual(1);
    const ranks = rankings(g);
    expect(ranks[0].rank).toBe(1);
    expect(ranks[0].totals.points).toBeGreaterThanOrEqual(ranks[ranks.length - 1].totals.points);
  });

  it('betting ends early once everyone has voted, otherwise after 30s', () => {
    const rng = seededRng(7);
    let g = reduce(newGame(5), { type: 'start', now: 0 }, rng);
    expect(g.phaseEndsAt).toBeUndefined(); // the VS screen waits for a tap
    g = reduce(g, { type: 'tick', now: 999_999 }, rng);
    expect(g.phase).toBe('matchup');
    g = reduce(g, { type: 'next', now: 1 }, rng);
    expect(g.phase).toBe('spin');
    const tSpinEnd = 2;
    g = reduce(g, { type: 'next', now: tSpinEnd }, rng);
    expect(g.phase).toBe('betting');
    expect(g.phaseEndsAt).toBe(tSpinEnd + DURATIONS.betting);
    expect(inPressure(g, tSpinEnd + 19_000)).toBe(false);
    expect(inPressure(g, tSpinEnd + 21_000)).toBe(true);

    const [first, ...rest] = g.round!.bettors;
    g = reduce(g, { type: 'bet', playerId: first, pick: 'A', now: tSpinEnd + 100 }, rng);
    expect(g.phase).toBe('betting');
    // A call can be changed while betting is open.
    g = reduce(g, { type: 'bet', playerId: first, pick: 'B', now: tSpinEnd + 200 }, rng);
    expect(g.round!.bets[first]).toBe('B');
    for (const id of rest) g = reduce(g, { type: 'bet', playerId: id, pick: 'NONE', now: tSpinEnd + 300 }, rng);
    expect(g.phase).toBe('betsReveal');
  });

  it('challengers cannot bet', () => {
    const rng = seededRng(9);
    let g = reduce(newGame(4), { type: 'start', now: 0 }, rng);
    [g] = [reduce(reduce(g, { type: 'next', now: 1 }, rng), { type: 'next', now: 2 }, rng)];
    expect(g.phase).toBe('betting');
    const c = g.round!.challengers[0];
    const after = reduce(g, { type: 'bet', playerId: c, pick: 'A', now: 3 }, rng);
    expect(after.round!.bets[c]).toBeUndefined();
  });

  it('the host runs every round they are not playing in; otherwise a stand-in host does', () => {
    let standIns = 0;
    for (let seed = 0; seed < 60; seed++) {
      const rng = seededRng(seed);
      const g = reduce(newGame(5, { categories: ['geography'] }), { type: 'start', now: 0 }, rng);
      const r = g.round!;
      if (r.challengers.includes('h')) {
        standIns++;
        expect(r.judgeId).not.toBe('h');
        expect(r.challengers).not.toContain(r.judgeId);
      } else {
        expect(r.judgeId).toBe('h');
      }
    }
    expect(standIns).toBeGreaterThan(0);
  });

  it('a challenging host cannot judge their own face-off', () => {
    for (let seed = 0; seed < 60; seed++) {
      const rng = seededRng(seed);
      let g = reduce(newGame(4, { categories: ['geography'] }), { type: 'start', now: 0 }, rng);
      if (!g.round!.challengers.includes('h')) continue;
      [g] = toChallenge(g, 0, rng);
      const before = g;
      g = reduce(g, { type: 'judge', by: 'h', outcome: 'A', now: 1 }, rng);
      expect(g).toBe(before);
      g = reduce(g, { type: 'judge', by: g.round!.judgeId, outcome: 'A', now: 1 }, rng);
      expect(g.phase).toBe('result');
      return;
    }
    throw new Error('no seed put the host in a face-off');
  });

  it('Know Your Friends: the subject is not a challenger and judges the round', () => {
    const rng = seededRng(5);
    const g = reduce(newGame(4, { categories: ['kyf'] }), { type: 'start', now: 0 }, rng);
    const r = g.round!;
    expect(r.category).toBe('kyf');
    expect(r.subjectId).toBeDefined();
    expect(r.challengers).not.toContain(r.subjectId);
    expect(r.challengers.includes('h') ? r.judgeId !== 'h' : r.judgeId === 'h').toBe(true);
  });

  it('a spectating host is never a challenger and never bets', () => {
    for (let seed = 0; seed < 30; seed++) {
      const rng = seededRng(seed);
      let g = newGame(4);
      g = reduce(g, { type: 'setHostPlaying', playing: false });
      g = reduce(g, { type: 'start', now: 0 }, rng);
      expect(g.round!.challengers).not.toContain('h');
      expect(g.round!.bettors).not.toContain('h');
    }
  });

  it('free hosts are capped at 10 players; Premium hosts are not', () => {
    const free = newGame(12);
    expect(free.players).toHaveLength(FREE_MAX_PLAYERS);
    const premium = newGame(12, {}, { premium: true });
    expect(premium.players).toHaveLength(12);
  });

  it('host leaving passes host to the next player who joined', () => {
    let g = newGame(3);
    g = reduce(g, { type: 'leave', playerId: 'h' });
    expect(g.hostId).toBe('p1');
    expect(g.players.find((p) => p.id === 'p1')!.isHost).toBe(true);
  });

  it('skipping a round does not count as a turn', () => {
    const rng = seededRng(11);
    let g = reduce(newGame(4), { type: 'start', now: 0 }, rng);
    const [a, b] = g.round!.challengers;
    g = reduce(g, { type: 'skipRound', now: 10 }, rng);
    expect(g.history[0].skipped).toBe(true);
    expect(g.round!.number).toBe(2);
    // a and b only count if picked again for round 2
    const again = g.round!.challengers;
    expect(g.timesChosen[a]).toBe(again.includes(a) ? 1 : 0);
    expect(g.timesChosen[b]).toBe(again.includes(b) ? 1 : 0);
  });

  it('rematch resets scores but keeps players and avoids repeated questions', () => {
    const rng = seededRng(2);
    let g = reduce(newGame(3), { type: 'start', now: 0 }, rng);
    const usedBefore = g.usedQuestions.length;
    g = reduce(g, { type: 'rematch' });
    expect(g.phase).toBe('lobby');
    expect(g.players).toHaveLength(3);
    expect(g.usedQuestions.length).toBe(usedBefore);
    expect(Object.values(g.totals).every((t) => t.points === 0)).toBe(true);
  });

});

describe('Underdog reveal', () => {
  it('detects the Underdog when bets are revealed', () => {
    const rng = seededRng(4);
    let g = reduce(newGame(6, { mode: 'classic' }), { type: 'start', now: 0 }, rng);
    g = reduce(g, { type: 'next', now: 1 }, rng);
    g = reduce(g, { type: 'next', now: 2 }, rng);
    expect(g.phase).toBe('betting');
    const [first, ...rest] = g.round!.bettors;
    g = reduce(g, { type: 'bet', playerId: first, pick: 'A', now: 3 }, rng);
    for (const id of rest) g = reduce(g, { type: 'bet', playerId: id, pick: 'B', now: 3 }, rng);
    expect(g.phase).toBe('betsReveal');
    expect(currentUnderdog(g)).toBe('A');
    expect(g.phaseEndsAt).toBeUndefined(); // the reveal waits for the host's tap
  });
});

describe('pause, kick and category odds', () => {
  it('pausing freezes the timer and resuming restores the time left', () => {
    const rng = seededRng(1);
    let g = reduce(newGame(4), { type: 'start', now: 0 }, rng);
    g = reduce(g, { type: 'next', now: 1 }, rng);
    g = reduce(g, { type: 'next', now: 2 }, rng); // betting, ends at 2 + 30s
    expect(g.phase).toBe('betting');
    g = reduce(g, { type: 'pause', now: 10_002 }, rng); // 20s left
    g = reduce(g, { type: 'tick', now: 999_999 }, rng);
    expect(g.phase).toBe('betting');
    g = reduce(g, { type: 'resume', now: 500_000 }, rng);
    expect(g.phaseEndsAt).toBe(520_000);
  });

  it('a kicked player is removed and cannot rejoin', () => {
    let g = newGame(4);
    g = reduce(g, { type: 'kick', playerId: 'p2' });
    expect(g.players.map((p) => p.id)).not.toContain('p2');
    g = reduce(g, { type: 'join', player: player('p2') });
    expect(g.players.map((p) => p.id)).not.toContain('p2');
  });

  it('the host cannot be kicked', () => {
    const g = reduce(newGame(3), { type: 'kick', playerId: 'h' });
    expect(g.players.map((p) => p.id)).toContain('h');
  });

  it('classic first spin: Know Your Friends most, Physical next, each trivia category equal and least', () => {
    const { spin } = jest.requireActual('@/content/picker');
    const cats = availableCategories('classic', false);
    const counts: Record<string, number> = {};
    const rng = seededRng(7);
    const N = 14000;
    for (let i = 0; i < N; i++) {
      const r = spin(ALL_QUESTIONS, cats, [], new Set(), rng, { canUseKyf: true, mode: 'classic' });
      counts[r.category] = (counts[r.category] ?? 0) + 1;
    }
    const share = (c: string) => (counts[c] ?? 0) / N;
    const trivia = cats.filter((c: string) => !['kyf', 'physical'].includes(c));
    expect(share('kyf')).toBeGreaterThan(0.27);
    expect(share('kyf')).toBeLessThan(0.37);
    expect(share('kyf')).toBeGreaterThan(share('physical'));
    for (const c of trivia) {
      expect(share('physical')).toBeGreaterThan(share(c) * 1.8);
      expect(share(c)).toBeCloseTo(share(trivia[0]), 1);
    }
  });

  it('party first spin: fun categories about two-thirds, Know Your Friends the single most likely', () => {
    const { spin, FUN_CATEGORIES } = jest.requireActual('@/content/picker');
    const rng = seededRng(8);
    for (const spicy of [true, false]) {
      const cats = availableCategories('party', spicy);
      const counts: Record<string, number> = {};
      const N = 10000;
      for (let i = 0; i < N; i++) {
        const r = spin(ALL_QUESTIONS, cats, [], new Set(), rng, { canUseKyf: true, mode: 'party' });
        counts[r.category] = (counts[r.category] ?? 0) + 1;
      }
      const fun = FUN_CATEGORIES.reduce((a: number, c: string) => a + (counts[c] ?? 0), 0) / N;
      expect(fun).toBeGreaterThan(0.55);
      expect(fun).toBeLessThan(0.75);
      for (const c of cats) if (c !== 'kyf') expect(counts.kyf).toBeGreaterThan(counts[c] ?? 0);
    }
  });

  it('a category that already came up this game becomes less likely', () => {
    const { spin } = jest.requireActual('@/content/picker');
    const cats = availableCategories('classic', false);
    const rng = seededRng(11);
    let geo = 0;
    const N = 14000;
    for (let i = 0; i < N; i++) {
      if (spin(ALL_QUESTIONS, cats, ['geography', 'geography'], new Set(), rng, { canUseKyf: true }).category === 'geography') geo++;
    }
    expect(geo / N).toBeLessThan(0.6 / cats.length);
  });

  it('over a full game every category gets a turn (including Know Your Friends)', () => {
    const rng = seededRng(12);
    const counts: Record<string, number> = {};
    for (let game = 0; game < 50; game++) {
      let g = reduce(newGame(6, { rounds: 10, categories: availableCategories('classic', false) }), { type: 'start', now: 0 }, rng);
      for (let i = 0; i < 10 && g.round; i++) {
        counts[g.round.category] = (counts[g.round.category] ?? 0) + 1;
        g = reduce(g, { type: 'skipRound', now: i }, rng);
      }
    }
    expect(counts.kyf).toBeGreaterThan(40);
  });

  it('streaks count consecutive wins and reset on a miss', () => {
    const rng = seededRng(3);
    const X = 'p1';
    let g = reduce(newGame(5, { categories: ['geography'], rounds: 10 }), { type: 'start', now: 0 }, rng);
    const playRound = (xWins: boolean) => {
      let t = 0;
      while (g.phase !== 'challenge') {
        if (g.phase === 'betting') {
          for (const id of g.round!.bettors) if (g.phase === 'betting') g = reduce(g, { type: 'bet', playerId: id, pick: 'A', now: t }, rng);
        } else g = reduce(g, { type: 'next', now: ++t }, rng);
      }
      const r = g.round!;
      const xSide = r.challengers[0] === X ? 'A' : r.challengers[1] === X ? 'B' : 'A';
      const outcome = xWins ? xSide : xSide === 'A' ? 'B' : 'A';
      g = reduce(g, { type: 'judge', by: r.judgeId, outcome, now: ++t }, rng);
      const involved = r.challengers.includes(X) || r.bettors.includes(X);
      g = reduce(g, { type: 'next', now: ++t }, rng);
      return involved;
    };
    let n = 0;
    while (n < 3) if (playRound(true)) n++;
    expect(g.totals[X].streak).toBe(3);
    while (!playRound(false));
    expect(g.totals[X].streak).toBe(0);
    expect(g.totals[X].bestStreak).toBe(3);
  });

  it('free hosts can swap the question once per game, Premium hosts any number of times', () => {
    const rng = seededRng(4);
    let g = reduce(newGame(4, { categories: ['history'] }), { type: 'start', now: 0 }, rng);
    const first = g.round!.question;
    g = reduce(g, { type: 'regenQuestion', now: 1 }, rng);
    expect(g.round!.question.id).not.toBe(first.id);
    expect(g.round!.question.category).toBe('history');
    expect(g.round!.question.difficulty).toBe(first.difficulty);
    const second = g.round!.question.id;
    g = reduce(g, { type: 'regenQuestion', now: 2 }, rng);
    expect(g.round!.question.id).toBe(second);

    let p = reduce(newGame(4, { categories: ['history'] }, { premium: true }), { type: 'start', now: 0 }, rng);
    const seen = new Set([p.round!.question.id]);
    for (let i = 0; i < 4; i++) {
      p = reduce(p, { type: 'regenQuestion', now: i }, rng);
      seen.add(p.round!.question.id);
    }
    expect(seen.size).toBe(5);
  });

  it('after the free swap, a free host can keep swapping by starting an ad break (unlimited)', () => {
    const rng = seededRng(5);
    let g = reduce(newGame(4, { categories: ['history'] }), { type: 'start', now: 0 }, rng);
    g = reduce(g, { type: 'regenQuestion', now: 1 }, rng); // the free one
    expect(g.adBreak ?? 0).toBe(0);
    const seen = new Set([g.round!.question.id]);
    for (let i = 0; i < 5; i++) {
      g = reduce(g, { type: 'regenQuestion', now: 2 + i, viaAd: true }, rng);
      seen.add(g.round!.question.id);
    }
    expect(seen.size).toBe(6);
    expect(g.adBreak).toBe(5);
    expect(g.regens).toBe(1);
  });

  it('a swap with a free swap left, or by a Premium host, never starts an ad break', () => {
    const rng = seededRng(6);
    let g = reduce(newGame(4, { categories: ['history'] }), { type: 'start', now: 0 }, rng);
    g = reduce(g, { type: 'regenQuestion', now: 1, viaAd: true }, rng);
    expect(g.adBreak ?? 0).toBe(0);
    expect(g.regens).toBe(1);
    let p = reduce(newGame(4, { categories: ['history'] }, { premium: true }), { type: 'start', now: 0 }, rng);
    p = reduce(p, { type: 'regenQuestion', now: 1, viaAd: true }, rng);
    expect(p.adBreak ?? 0).toBe(0);
  });

  it('questions seen earlier in the session are not asked again', () => {
    const rng = seededRng(9);
    const geo = ALL_QUESTIONS.filter((q) => q.category === 'geography');
    const keep = geo[geo.length - 1].id;
    let g = newGame(4, { categories: ['geography'] });
    g = reduce(g, { type: 'seen', ids: geo.filter((q) => q.id !== keep).map((q) => q.id) });
    g = reduce(g, { type: 'start', now: 0 }, rng);
    expect(g.round!.question.id).toBe(keep);
  });

  it('a player who disconnects is removed and no longer blocks the vote', () => {
    const rng = seededRng(2);
    let g = reduce(newGame(5, { categories: ['geography'] }), { type: 'start', now: 0 }, rng);
    g = reduce(g, { type: 'next', now: 1 }, rng);
    g = reduce(g, { type: 'next', now: 2 }, rng);
    expect(g.phase).toBe('betting');
    const [last, ...rest] = [...g.round!.bettors].reverse();
    for (const id of rest) g = reduce(g, { type: 'bet', playerId: id, pick: 'A', now: 3 }, rng);
    expect(g.phase).toBe('betting');
    g = reduce(g, { type: 'leave', playerId: last }, rng);
    expect(g.phase).toBe('betsReveal');
    expect(g.players.map((p) => p.id)).not.toContain(last);
  });

  it('another phone can stand in as host; the old host stays (away) and gets hosting back on return', () => {
    let g = newGame(4);
    g = reduce(g, { type: 'takeOver', newHostId: 'p1' });
    expect(g.hostId).toBe('p1');
    expect(g.players.find((p) => p.id === 'p1')!.isHost).toBe(true);
    expect(g.players.find((p) => p.id === 'h')!.connected).toBe(false);
    const back = reduce(g, { type: 'join', player: g.players.find((p) => p.id === 'h')! });
    expect(back.hostId).toBe('h');
    expect(back.players.find((p) => p.id === 'h')!.connected).toBe(true);
    expect(g.epoch).toBe(1);
  });

  it('a Know Your Friends subject who leaves is replaced, so the prompt always has a name', () => {
    const kyf = ALL_QUESTIONS.find((q) => q.category === 'kyf')!;
    let g = newGame(5, { categories: ['kyf'] });
    g = reduce(g, { type: 'start', now: 0 }, seededRng(3));
    g = { ...g, round: { ...g.round!, question: kyf } };
    if (!g.round!.subjectId) g = { ...g, round: { ...g.round!, subjectId: g.players.find((p) => !g.round!.challengers.includes(p.id))!.id } };
    const gone = g.round!.subjectId!;
    g = reduce(g, { type: 'leave', playerId: gone }, seededRng(4));
    expect(g.round!.subjectId).toBeDefined();
    expect(g.round!.subjectId).not.toBe(gone);
    expect(g.players.map((p) => p.id)).toContain(g.round!.subjectId);
  });

  it('a lobby can add its own questions only when the host has Premium, without duplicates', () => {
    const q = { id: 'custom-1', category: 'geography' as const, type: 'SPOKEN_EXACT' as const, difficulty: 'M' as const, prompt: 'Our town?', answer: 'Here' };
    let g = reduce(newGame(3), { type: 'addCustom', question: q });
    expect(g.custom ?? []).toHaveLength(0);
    g = reduce(newGame(3, {}, { premium: true }), { type: 'addCustom', question: q });
    g = reduce(g, { type: 'addCustomMany', questions: [q, { ...q, id: 'c2', prompt: '  our   TOWN? ' }, { ...q, id: 'c3', prompt: 'Our street?' }] });
    expect(g.custom!.map((x) => x.prompt)).toEqual(['Our town?', 'Our street?']);
  });

  it("the lobby's questions survive into the next game", () => {
    const q = { id: 'custom-1', category: 'geography' as const, type: 'SPOKEN_EXACT' as const, difficulty: 'M' as const, prompt: 'Our town?', answer: 'Here' };
    let g = reduce(newGame(4, {}, { premium: true }), { type: 'addCustom', question: q });
    g = reduce(g, { type: 'start', now: 1 }, seededRng(3));
    g = reduce(g, { type: 'backToLobby' });
    expect(g.phase).toBe('lobby');
    expect(g.custom).toHaveLength(1);
    g = reduce(g, { type: 'rematch' });
    expect(g.custom).toHaveLength(1);
  });

  it('the wheel strongly prefers the lobby\'s own questions in the category it lands on', () => {
    const cats = ['geography' as const];
    let g = newGame(4, { categories: cats }, { premium: true });
    const qs = Array.from({ length: 3 }, (_, i) => ({ id: `c${i}`, category: 'geography' as const, type: 'SPOKEN_EXACT' as const, difficulty: 'M' as const, prompt: `Ours ${i}?`, answer: 'x' }));
    g = reduce(g, { type: 'addCustomMany', questions: qs });
    let custom = 0;
    for (let i = 0; i < 400; i++) {
      const s = reduce({ ...g, usedQuestions: [] }, { type: 'start', now: 1 }, seededRng(i + 1));
      if (s.round!.question.custom) custom++;
    }
    expect(custom / 400).toBeGreaterThan(0.68);
  });

  it('"only our questions" needs 10 per selected category, then uses only those', () => {
    const cats = ['geography' as const, 'history' as const];
    let g = newGame(4, { categories: cats, onlyCustom: true }, { premium: true });
    const make = (c: 'geography' | 'history', n: number) =>
      Array.from({ length: n }, (_, i) => ({ id: `${c}${i}`, category: c, type: 'SPOKEN_EXACT' as const, difficulty: 'M' as const, prompt: `${c} ${i}?`, answer: 'x' }));
    g = reduce(g, { type: 'addCustomMany', questions: [...make('geography', 10), ...make('history', 4)] });
    expect(customOnlyStatus(g).ready).toBe(false);
    expect(customOnlyStatus(g).short.map((x) => x.category)).toEqual(['history']);
    g = reduce(g, { type: 'addCustomMany', questions: make('history', 10) });
    expect(customOnlyStatus(g).ready).toBe(true);
    const rng = seededRng(5);
    let now = 1;
    g = reduce(g, { type: 'start', now }, rng);
    for (let r = 1; r <= 10; r++) {
      expect(g.round!.question.custom).toBe(true);
      [g, now] = toChallenge(g, now, rng);
      g = reduce(g, { type: 'judge', by: g.round!.judgeId, outcome: 'A', now }, rng);
      g = reduce(g, { type: 'next', now }, rng);
    }
  });

  it('the host can hand hosting to another player', () => {
    let g = newGame(3, {}, { playing: false });
    g = reduce(g, { type: 'transferHost', to: 'p2' });
    expect(g.hostId).toBe('p2');
    expect(g.players.find((p) => p.id === 'p2')!.isHost).toBe(true);
    expect(g.players.find((p) => p.id === 'h')).toMatchObject({ isHost: false, playing: true });
    expect(g.epoch).toBe(1);
  });

  it('when the host leaves (lobby or mid-game) the next connected player becomes host', () => {
    let g = newGame(4);
    g = reduce(g, { type: 'setConnected', playerId: 'p1', connected: false });
    g = reduce(g, { type: 'leave', playerId: 'h' });
    expect(g.hostId).toBe('p2');
    expect(g.epoch).toBe(1);
    let m = reduce(newGame(5), { type: 'start', now: 1 }, seededRng(2));
    m = reduce(m, { type: 'leave', playerId: 'h' });
    expect(m.hostId).toBe('p1');
    expect(m.phase).not.toBe('lobby');
  });

  it('"back to lobby" ends the game for everyone', () => {
    let g = reduce(newGame(4), { type: 'start', now: 1 }, seededRng(2));
    g = reduce(g, { type: 'pause', now: 2 });
    g = reduce(g, { type: 'backToLobby' });
    expect(g.phase).toBe('lobby');
    expect(g.round).toBeUndefined();
    expect(g.paused).toBeUndefined();
    expect(g.players).toHaveLength(4);
  });

  it('a call can be changed until betting closes, and the betting time follows the host setting', () => {
    let g = reduce(newGame(5, { betSeconds: 60 }), { type: 'start', now: 0 }, seededRng(4));
    let t = 0;
    while (g.phase !== 'betting') g = reduce(g, { type: 'next', now: ++t }, seededRng(4));
    expect(g.phaseEndsAt).toBe(t + 60_000);
    const [x, y] = g.round!.bettors;
    g = reduce(g, { type: 'bet', playerId: x, pick: 'A', now: t });
    g = reduce(g, { type: 'bet', playerId: x, pick: 'B', now: t });
    expect(g.round!.bets[x]).toBe('B');
    expect(g.phase).toBe('betting');
    void y;
  });

  it('the host can remove a lobby question; it is swapped out if it is being asked', () => {
    const qs = Array.from({ length: 3 }, (_, i) => ({ id: `c${i}`, category: 'geography' as const, type: 'SPOKEN_EXACT' as const, difficulty: 'M' as const, prompt: `Ours ${i}?`, answer: 'x' }));
    let g = reduce(newGame(4, { categories: ['geography'], onlyCustom: false }, { premium: true }), { type: 'addCustomMany', questions: qs });
    g = reduce(g, { type: 'removeCustom', id: 'c0', by: 'p1', now: 1 });
    expect(g.custom).toHaveLength(3); // only the host
    g = reduce(g, { type: 'removeCustom', id: 'c0', by: 'h', now: 1 });
    expect(g.custom!.map((q) => q.id)).toEqual(['c1', 'c2']);
    let s = reduce(g, { type: 'start', now: 1 }, seededRng(9));
    const live = s.round!.question.id;
    if (s.round!.question.custom) {
      s = reduce(s, { type: 'removeCustom', id: live, by: s.round!.judgeId, now: 2 });
      expect(s.round!.question.id).not.toBe(live);
      expect(s.regens ?? 0).toBe(0);
    }
  });

  it('a player can take their own questions back out of the lobby, but not other people’s', () => {
    const mk = (i: number) => ({ id: `m${i}`, category: 'geography' as const, type: 'SPOKEN_EXACT' as const, difficulty: 'M' as const, prompt: `Mine ${i}?`, answer: 'x' });
    let g = reduce(newGame(4, {}, { premium: true }), { type: 'addCustomMany', questions: [mk(0), mk(1)], by: 'p1' });
    g = reduce(g, { type: 'addCustom', question: mk(2), by: 'p2' });
    expect(g.custom!.map((q) => q.addedBy)).toEqual(['p1', 'p1', 'p2']);
    g = reduce(g, { type: 'removeCustomMany', ids: ['m0', 'm1', 'm2'], by: 'p1', now: 1 });
    expect(g.custom!.map((q) => q.id)).toEqual(['m2']);
  });

  it('difficulty choice: only the chosen difficulties come up (Know Your Friends always allowed)', () => {
    for (const diffs of [['H'], ['E'], ['M', 'H']] as const) {
      let g = newGame(5, { difficulties: [...diffs] });
      g = reduce(g, { type: 'start', now: 1 }, seededRng(3));
      for (let i = 0; i < 40; i++) {
        const q = g.round!.question;
        if (q.category !== 'kyf') expect(diffs as readonly string[]).toContain(q.difficulty);
        g = reduce({ ...g, regens: 0 }, { type: 'regenQuestion', now: 2 + i }, seededRng(100 + i));
      }
    }
  });

  it('player questions with slurs are filtered out', () => {
    const bad = { id: 'b', category: 'geography' as const, type: 'HOST_JUDGED' as const, difficulty: 'M' as const, prompt: 'kys loser' };
    const g = reduce(newGame(3, {}, { premium: true }), { type: 'addCustom', question: bad });
    expect(g.custom ?? []).toHaveLength(0);
  });

  it('practice bots are never stand-in hosts (the host runs their own round)', () => {
    let g = createGame({ code: 'ABCD', host: player('h', { isHost: true }), settings: settings(), bank: ALL_QUESTIONS });
    for (let i = 0; i < 3; i++) g = reduce(g, { type: 'join', player: player(`bot-${i}`) });
    for (let seed = 1; seed < 60; seed++) {
      const s = reduce(g, { type: 'start', now: 1 }, seededRng(seed));
      expect(s.round!.judgeId.startsWith('bot-')).toBe(false);
    }
  });
});

describe('Party, Spicy and own questions are independent', () => {
  it('Spicy works without Party, and Party without Spicy', () => {
    expect(availableCategories('classic', true)).toContain('spicy');
    expect(availableCategories('classic', true)).not.toContain('party');
    expect(availableCategories('party', false)).toContain('party');
    expect(availableCategories('party', false)).not.toContain('spicy');
    expect(availableCategories('classic', false)).not.toContain('spicy');
  });

  it('a Classic + Spicy game plays through with no sips', () => {
    const rng = seededRng(5);
    let g = newGame(5, { mode: 'classic', spicy: true, categories: ['spicy'], rounds: 5 });
    g = reduce(g, { type: 'start', now: 0 }, rng);
    let now = 0;
    for (let i = 0; i < 40 && g.phase !== 'podium'; i++) {
      [g, now] = toChallenge(g, now, rng);
      if (g.phase !== 'challenge') break;
      expect(g.round!.category).toBe('spicy');
      g = reduce(g, { type: 'judge', by: g.round!.judgeId, outcome: 'A', now: ++now }, rng);
    }
    expect(g.phase).toBe('podium');
    expect(Object.values(g.totals).every((t) => t.sips === 0 && t.shots === 0)).toBe(true);
  });

  const q = { id: 'x1', category: 'geography' as const, type: 'SPOKEN_EXACT' as const, difficulty: 'M' as const, prompt: 'Our town?', answer: 'Here' };

  it('each feature opens only itself', () => {
    let g = newGame(3, { mode: 'classic', categories: availableCategories('classic', false) });
    expect(reduce(g, { type: 'addCustom', question: q }).custom ?? []).toHaveLength(0);
    g = reduce(g, { type: 'unlock', feature: 'spicy' });
    expect(isUnlocked(g, 'spicy')).toBe(true);
    expect(isUnlocked(g, 'party')).toBe(false);
    expect(reduce(g, { type: 'addCustom', question: q }).custom ?? []).toHaveLength(0);
    g = reduce(g, { type: 'unlock', feature: 'custom' });
    expect(reduce(g, { type: 'addCustom', question: q }).custom).toHaveLength(1);
  });

  const played = (extra: Partial<Player> = {}) => {
    let g = newGame(4, { mode: 'party', spicy: true, categories: availableCategories('party', true) }, extra);
    for (const feature of ['party', 'spicy', 'custom'] as const) g = reduce(g, { type: 'unlock', feature });
    return reduce(g, { type: 'start', now: 0 }, seededRng(1));
  };

  it('a video opens Party and Spicy for one game, own questions for the whole room', () => {
    const g = reduce(played(), { type: 'rematch' });
    expect(g.settings.mode).toBe('classic');
    expect(g.settings.spicy).toBe(false);
    expect(g.settings.categories).toEqual(availableCategories('classic', false));
    expect(isUnlocked(g, 'party')).toBe(false);
    expect(isUnlocked(g, 'spicy')).toBe(false);
    expect(isUnlocked(g, 'custom')).toBe(true);
  });

  it('ending a game early keeps what was opened; Premium hosts always keep their settings', () => {
    const early = reduce(played(), { type: 'backToLobby' });
    expect(early.settings.mode).toBe('party');
    expect(isUnlocked(early, 'spicy')).toBe(true);
    const premium = reduce(played({ premium: true }), { type: 'rematch' });
    expect(premium.settings.mode).toBe('party');
    expect(premium.settings.spicy).toBe(true);
  });
});
