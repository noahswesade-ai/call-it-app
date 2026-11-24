import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { de } from './de';
import { en, type Strings } from './en';
import { es } from './es';
import { fr } from './fr';

/**
 * App languages: English, Spanish, German, French.
 *
 * The first time the app opens it picks the phone's language (the same setting the App
 * Store and Google Play use to choose which store listing to show, so a player who
 * downloaded the Spanish listing gets Spanish). Anything else falls back to English.
 * Players can switch any time on the profile screen; the choice is saved on this phone.
 *
 * Use it in components with `const t = useT();` then `t('home.host')`, or
 * `t('friends.giftSent', { name })` for text with {placeholders}.
 */

export type Language = 'en' | 'es' | 'de' | 'fr';
export const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Español' },
  { id: 'de', label: 'Deutsch' },
  { id: 'fr', label: 'Français' },
];
const DICTS: Record<Language, Strings> = { en, es, de, fr };
const KEY = 'underdog.language.v1';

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

interface I18nApi {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: StringKey, vars?: Record<string, string | number>) => string;
}

const Ctx = createContext<I18nApi>({ lang: 'en', setLang: () => {}, t: (k, v) => translate('en', k, v) });

/** For code outside React (e.g. notifications); components should use useT(). */
export const i18nNow: { lang: Language } = { lang: deviceLanguage() };

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(i18nNow.lang);
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((saved) => {
        if (saved === 'en' || saved === 'es' || saved === 'de' || saved === 'fr') {
          i18nNow.lang = saved;
          setLangState(saved);
        }
      })
      .catch(() => {});
  }, []);
  const setLang = useCallback((l: Language) => {
    i18nNow.lang = l;
    setLangState(l);
    void AsyncStorage.setItem(KEY, l).catch(() => {});
  }, []);
  const api = useMemo(() => ({ lang, setLang, t: (k: StringKey, v?: Record<string, string | number>) => translate(lang, k, v) }), [lang, setLang]);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useI18n(): I18nApi {
  return useContext(Ctx);
}

/** The translate function for the current language. */
export function useT() {
  return useContext(Ctx).t;
}
