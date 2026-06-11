'use client';

import { usePathname } from 'next/navigation';
import * as React from 'react';
import { useTranslation } from 'react-i18next';

import { home as SOURCE_HOME, HomeData } from '@/lib/data/home';
import { applyTranslations } from './walker';
import { LANGUAGES, LanguageCode } from './languages';
import { localizeHref, parsePathLang } from './path';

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
  const pathname = usePathname();
  const current = (i18n.language ?? 'en') as LanguageCode;

  const setLanguage = React.useCallback(
    (code: LanguageCode) => {
      try {
        window.localStorage.setItem('nix-lang', code);
      } catch {
        /* localStorage unavailable — selection persists for this session only */
      }
      // Navigate to the language-prefixed version of the current path. We use a
      // full-page navigation (not router.push) so the middleware re-runs, sets
      // the language cookie/header, and the server re-renders in the new
      // language. A soft client navigation to a rewritten URL would not refresh
      // server state, which is why the page previously needed a manual refresh.
      const { rest } = parsePathLang(pathname ?? '/');
      const target = localizeHref(rest, code);
      window.location.assign(target);
    },
    [pathname],
  );

  return { current, setLanguage, languages: LANGUAGES };
}

/**
 * Returns a function that prefixes an internal href with the current language
 * (English stays unprefixed). Use for all internal navigation so the active
 * language is preserved across page changes.
 */
export function useLocalizedHref() {
  const { i18n } = useTranslation();
  const lang = (i18n.language ?? 'en') as LanguageCode;
  return React.useCallback((href: string) => localizeHref(href, lang), [lang]);
}
