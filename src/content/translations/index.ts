import type { Question } from '@/game/types';
import type { Language } from '@/i18n';
import de from './de.json';
import es from './es.json';
import fr from './fr.json';

/** Question id → [prompt, answer?] in that language. Missing ids fall back to English. */
export type QuestionTranslations = Record<string, string[]>;

const TABLES: Partial<Record<Language, QuestionTranslations>> = {
  es: es as QuestionTranslations,
  de: de as QuestionTranslations,
  fr: fr as QuestionTranslations,
};

/**
 * The question as this phone should show it. The room shares question ids, and each phone
 * looks up its own language, so a mixed-language group all see the same question.
 * Custom questions (written by players) stay as written.
 */
export function localizeQuestion<Q extends Pick<Question, 'id' | 'prompt' | 'answer'> & { custom?: boolean }>(q: Q, lang: Language): Q {
  if (lang === 'en' || q.custom) return q;
  const row = TABLES[lang]?.[q.id];
  if (!row) return q;
  return { ...q, prompt: row[0], answer: q.answer !== undefined && row[1] ? row[1] : q.answer };
}

export function translationTable(lang: Language): QuestionTranslations | undefined {
  return TABLES[lang];
}
