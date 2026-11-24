import { getLocales } from 'expo-localization';
import { de } from './de';
import { en, type Strings } from './en';
import { es } from './es';
import { fr } from './fr';

/** Pure translation helpers, with no storage or React, so game logic and tests can use them. */

export type Language = 'en' | 'es' | 'de' | 'fr';
export const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Español' },
  { id: 'de', label: 'Deutsch' },
  { id: 'fr', label: 'Français' },
];
const DICTS: Record<Language, Strings> = { en, es, de, fr };

export type StringKey = keyof Strings;

/** The phone's language if we support it, else English. */
export function deviceLanguage(): Language {
  try {
    for (const l of getLocales()) {
      const code = (l.languageCode ?? '').toLowerCase();
      if (code === 'es' || code === 'de' || code === 'fr' || code === 'en') return code;
    }
  } catch {
    // Not available (tests): English.
  }
  return 'en';
}

export function translate(lang: Language, key: StringKey, vars?: Record<string, string | number>): string {
  let s = (DICTS[lang] as Strings)[key] ?? en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}

/** For code outside React (e.g. notifications); components should use useT(). */
export const i18nNow: { lang: Language } = { lang: deviceLanguage() };

/** Translate in the phone's current language, outside React state (helpers like fillSubject). */
export function t(key: StringKey, vars?: Record<string, string | number>): string {
  return translate(i18nNow.lang, key, vars);
}

