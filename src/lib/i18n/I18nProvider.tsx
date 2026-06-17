'use client';

import * as React from 'react';
import { I18nextProvider, useTranslation } from 'react-i18next';

import i18n from './index';
import {
  DEFAULT_LANGUAGE,
  isRtl,
  LanguageCode,
} from './languages';

function HtmlAttrsSync({
  initialLang,
  children,
}: {
  initialLang: LanguageCode;
  children: React.ReactNode;
}) {
  const { i18n: i18nInstance } = useTranslation();

  // Align i18next with the language resolved from the URL (passed down from the
  // server). This runs before paint so the rendered strings match the URL.
  // The server render also used `initialLang`, so the first client render
  // agrees with it — no hydration mismatch.
  React.useLayoutEffect(() => {
    if (i18nInstance.language !== initialLang) {
      i18nInstance.changeLanguage(initialLang);
    }
  }, [i18nInstance, initialLang]);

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

export function I18nProvider({
  initialLang = DEFAULT_LANGUAGE,
  children,
}: {
  initialLang?: LanguageCode;
  children: React.ReactNode;
}) {
  // Ensure the shared i18n instance is on the right language for the very first
  // render (server + client hydration). changeLanguage with already-loaded
  // resources is synchronous.
  if (i18n.language !== initialLang) {
    i18n.changeLanguage(initialLang);
  }

  return (
    <I18nextProvider i18n={i18n}>
      <HtmlAttrsSync initialLang={initialLang}>{children}</HtmlAttrsSync>
    </I18nextProvider>
  );
}
