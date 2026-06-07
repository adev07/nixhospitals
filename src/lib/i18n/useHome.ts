'use client';

import * as React from 'react';
import { useTranslation } from 'react-i18next';

import { home as SOURCE_HOME, HomeData } from '@/lib/data/home';
import { applyTranslations } from './walker';
import { LANGUAGES, LanguageCode } from './languages';

export function useHome(): HomeData {
  const { i18n } = useTranslation();
  const lang = i18n.language as LanguageCode;

  return React.useMemo(() => {
    const dict = (i18n.getResourceBundle(lang, 'paths') ?? {}) as Record<
      string,
      string
    >;
    return applyTranslations(SOURCE_HOME, dict);
  }, [i18n, lang]);
}

export function useLanguage() {
  const { i18n } = useTranslation();
  const current = (i18n.language ?? 'en') as LanguageCode;
  const setLanguage = React.useCallback(
    (code: LanguageCode) => {
      i18n.changeLanguage(code);
      try {
        window.localStorage.setItem('nix-lang', code);
      } catch {
        /* localStorage unavailable — selection persists for this session only */
      }
    },
    [i18n],
  );
  return { current, setLanguage, languages: LANGUAGES };
}
