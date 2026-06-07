'use client';

import * as React from 'react';
import { I18nextProvider, useTranslation } from 'react-i18next';

import i18n, { LANG_STORAGE_KEY } from './index';
import { isRtl, LANGUAGE_CODES, LanguageCode } from './languages';

function HtmlAttrsSync({ children }: { children: React.ReactNode }) {
  const { i18n: i18nInstance } = useTranslation();

  // After mount, switch to the language saved in localStorage. Doing this in an
  // effect (not at init) keeps the first client render identical to the server
  // render, preventing hydration mismatches.
  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (
        saved &&
        (LANGUAGE_CODES as readonly string[]).includes(saved) &&
        saved !== i18nInstance.language
      ) {
        i18nInstance.changeLanguage(saved);
      }
    } catch {
      /* localStorage unavailable — keep default language */
    }
  }, [i18nInstance]);

  React.useEffect(() => {
    const apply = (lng: string) => {
      if (typeof document === 'undefined') return;
      const code = lng as LanguageCode;
      document.documentElement.lang = code;
      document.documentElement.dir = isRtl(code) ? 'rtl' : 'ltr';
    };
    apply(i18nInstance.language);
    i18nInstance.on('languageChanged', apply);
    return () => {
      i18nInstance.off('languageChanged', apply);
    };
  }, [i18nInstance]);

  return <>{children}</>;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  return (
    <I18nextProvider i18n={i18n}>
      <HtmlAttrsSync>{children}</HtmlAttrsSync>
    </I18nextProvider>
  );
}
