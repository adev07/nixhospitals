'use client';

import * as React from 'react';
import { useTranslation } from 'react-i18next';

import { LanguageCode } from './languages';
import { hasProtectedToken } from './protected';
import { applyTranslations, StringMap } from './walker';

/**
 * Generic version of useHome(): translates any source data object by routing
 * its string leaves through the active locale's `paths` dictionary.
 *
 * Translation keys for the object's strings are the JSON-pointer-style paths
 * produced by the walker (e.g. "/DOCTORS/0/spec"). Locale files must contain
 * those keys for the translation to apply; otherwise the English source shows.
 */
export function useTranslatedData<T>(source: T, namespace = ''): T {
  const { i18n } = useTranslation();
  const lang = i18n.language as LanguageCode;

  return React.useMemo(() => {
    const full = (i18n.getResourceBundle(lang, 'paths') ?? {}) as StringMap;
    // When a namespace is given, translation keys are stored as
    // "<namespace>/<path>" so distinct data sources never collide on
    // root-relative paths like "/0/name". Re-root the dictionary to the
    // bare paths the walker produces for this source.
    if (!namespace) return applyTranslations(source, full);
    const prefix = namespace + '/';
    const scoped: StringMap = {};
    for (const [k, v] of Object.entries(full)) {
      if (k.startsWith(prefix)) scoped['/' + k.slice(prefix.length)] = v;
    }
    return applyTranslations(source, scoped);
  }, [i18n, lang, source, namespace]);
}

/**
 * Translate a single inline (hardcoded) UI string. The English text itself is
 * the lookup key, stored under "#" + text in the locale dictionary.
 * Falls back to the English text when no translation exists or the string is
 * protected (brand names, acronyms, etc.).
 */
export function useT(): (text: string) => string {
  const { i18n } = useTranslation();
  const lang = i18n.language as LanguageCode;

  return React.useCallback(
    (text: string) => {
      if (hasProtectedToken(text)) return text;
      const dict = (i18n.getResourceBundle(lang, 'paths') ?? {}) as StringMap;
      return dict['#' + text] ?? text;
    },
    [i18n, lang],
  );
}
