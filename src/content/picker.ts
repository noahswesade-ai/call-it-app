import type { Category, Mode, Question, Rng, WheelSlice } from '@/game/types';

/**
 * Chooses what the wheel lands on and which question is asked.
 * - The wheel has one slice per enabled category plus "Random".
 * - Each category starts with a weight (CATEGORY_WEIGHT): Know Your Friends highest,
 *   then Physical, Party and Spicy, then each trivia category. So KYF is the single most
 *   likely category and the fun ones beat any one trivia category, while trivia still
 *   shows up for variety.
 * - Every time the wheel lands on a category, its weight is multiplied by REPEAT_DECAY for
 *   the rest of the game (KYF by the steeper KYF_DECAY), so nothing dominates a game.
 * - The same category never comes up twice in a row (with 3+ categories on), and there
 *   are never more than two trivia rounds in a row.
 * - Questions seen this session (by anyone in the room) are avoided; repeatable room
 *   games are the exception.
 */

export interface SpinResult {
  slice: WheelSlice;
  category: Category;
  question: Question;
}

export const FUN_CATEGORIES: Category[] = ['party', 'spicy', 'physical', 'kyf'];
/** Starting weight of each category; trivia categories (not listed) weigh 1. */
export const CATEGORY_WEIGHT: Partial<Record<Category, number>> = {
  kyf: 3.4,
  physical: 2.2,
  party: 2.2,
  spicy: 2.2,
};
/** After this many trivia rounds in a row, the next round is always a fun one. */
export const MAX_TRIVIA_STREAK = 2;
/** Each time a category comes up, its weight is multiplied by this for the rest of the game. */
export const REPEAT_DECAY = 0.5;
/** Know Your Friends falls off faster: it's the most likely to start with, so it would repeat most. */
export const KYF_DECAY = 0.45;
/** The category from the round before: never twice in a row with 3+ categories on; with
 * just 2, a repeat is only much less likely (otherwise they'd strictly alternate). */
const SAME_AS_LAST = 0;
const SAME_AS_LAST_FEW = 0.3;

export function wheelSlices(categories: Category[]): WheelSlice[] {
  return [...categories, 'random'];
}

/**
 * Once the wheel lands on a category, the lobby's own (unused) questions in it are
 * asked this often, however few there are: personal questions make the night.
 */
export const CUSTOM_SHARE = 0.75;

export function pickQuestion(
  bank: Question[],
  category: Category,
  used: Set<string>,
  rng: Rng,
  filter?: (q: Question) => boolean,
  opts: { onlyCustom?: boolean } = {},
): Question | undefined {
  let inCat = bank.filter((q) => q.category === category);
  if (filter) {
    const f = inCat.filter(filter);
    if (f.length > 0) inCat = f;
  }
  if (inCat.length === 0) return undefined;
  const fresh = inCat.filter((q) => q.repeatable || !used.has(q.id));
  const freshCustom = fresh.filter((q) => q.custom);
  if (freshCustom.length > 0 && (opts.onlyCustom || rng() < CUSTOM_SHARE)) {
    return freshCustom[Math.floor(rng() * freshCustom.length)];
  }
  const freshBuiltIn = fresh.filter((q) => !q.custom);
  // In "only our questions" mode built-in questions are a last resort (a category ran dry).
  const pool = freshBuiltIn.length > 0 ? freshBuiltIn : fresh.length > 0 ? fresh : inCat;
  return pool[Math.floor(rng() * pool.length)];
}

/** Starting weight of each usable category (before the repeat decay). */
export function baseWeights(usable: Category[], _mode: Mode = 'classic'): Record<string, number> {
  return Object.fromEntries(usable.map((c) => [c, CATEGORY_WEIGHT[c] ?? 1]));
}

export function spin(
  bank: Question[],
  categories: Category[],
  /** Categories already landed on this game (one entry per round). */
  history: Category[],
  used: Set<string>,
  rng: Rng,
  opts: { canUseKyf: boolean; mode?: Mode; onlyCustom?: boolean },
): SpinResult {
  let usable = categories.filter((c) => bank.some((q) => q.category === c));
  if (!opts.canUseKyf) usable = usable.filter((c) => c !== 'kyf');
  if (usable.length === 0) throw new Error('No playable categories are enabled');

  const weights = baseWeights(usable, opts.mode ?? 'classic');
  for (const c of history) if (c in weights) weights[c] *= c === 'kyf' ? KYF_DECAY : REPEAT_DECAY;
  // Not the same category twice in a row (when anything else is available).
  const prev = history[history.length - 1];
  if (prev && prev in weights && usable.length > 1) weights[prev] *= usable.length >= 3 ? SAME_AS_LAST : SAME_AS_LAST_FEW;
  // Too much trivia in a row: this round is a fun one.
  const recent = history.slice(-MAX_TRIVIA_STREAK);
  if (recent.length === MAX_TRIVIA_STREAK && recent.every((c) => !FUN_CATEGORIES.includes(c)) && usable.some((c) => FUN_CATEGORIES.includes(c))) {
    for (const c of usable) if (!FUN_CATEGORIES.includes(c)) weights[c] = 0;
  }
  let total = usable.reduce((s, c) => s + weights[c], 0);
  // Safety net: if the rules above ruled everything out, fall back to the starting weights.
  if (total <= 0) {
    Object.assign(weights, baseWeights(usable));
    total = usable.reduce((s, c) => s + weights[c], 0);
  }
  let roll = rng() * total;
  let category = usable[usable.length - 1];
  for (const c of usable) {
    roll -= weights[c];
    if (roll < 0) {
      category = c;
      break;
    }
  }
  // The wheel shows a "Random" slice too; landing there is just a different way of
  // revealing the same pick, so it never changes the odds.
  const slice: WheelSlice = rng() < 1 / (usable.length + 1) ? 'random' : category;
  const question = pickQuestion(bank, category, used, rng, opts.canUseKyf ? undefined : (q) => q.type !== 'SUBJECT_JUDGED', {
    onlyCustom: opts.onlyCustom,
  })!;
  return { slice, category, question };
}
