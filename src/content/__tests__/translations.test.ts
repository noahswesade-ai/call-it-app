import { ALL_QUESTIONS } from '../questions';
import { localizeQuestion, translationTable } from '../translations';

const byId = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
const count = (s: string, re: RegExp) => (s.match(re) ?? []).length;

describe('question translations', () => {
  for (const lang of ['es', 'de', 'fr'] as const) {
    const table = translationTable(lang)!;
    it(`${lang}: every row matches a real question`, () => {
      const bad = Object.keys(table).filter((id) => !byId.has(id));
      expect(bad).toEqual([]);
    });
    it(`${lang}: keeps {S} and has an answer exactly when English does`, () => {
      for (const [id, [prompt, answer]] of Object.entries(table)) {
        const q = byId.get(id)!;
        expect(`${id} has {S}: ${count(prompt, /\{S\}/g) > 0}`).toBe(`${id} has {S}: ${count(q.prompt, /\{S\}/g) > 0}`);
        expect(`${id} answer:${!!answer}`).toBe(`${id} answer:${!!q.answer}`);
        expect(prompt.trim()).not.toBe('');
      }
    });
    it(`${lang}: covers the whole bank`, () => {
      const missing = ALL_QUESTIONS.filter((q) => !table[q.id]).map((q) => q.id);
      expect(missing).toEqual([]);
    });
  }

  it('falls back to English for unknown ids and leaves custom questions alone', () => {
    const q = { id: 'nope', prompt: 'Hello?', answer: 'Hi' };
    expect(localizeQuestion(q, 'es')).toBe(q);
    const custom = { ...ALL_QUESTIONS[0], custom: true };
    expect(localizeQuestion(custom, 'de')).toBe(custom);
    expect(localizeQuestion(ALL_QUESTIONS[0], 'en')).toBe(ALL_QUESTIONS[0]);
  });
});
