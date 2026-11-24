import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { i18nNow, translate, type Language, type StringKey } from './core';

export * from './core';

const KEY = 'underdog.language.v1';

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

interface I18nApi {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: StringKey, vars?: Record<string, string | number>) => string;
}

const Ctx = createContext<I18nApi>({ lang: 'en', setLang: () => {}, t: (k, v) => translate('en', k, v) });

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
