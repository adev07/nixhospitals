import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { DEFAULT_LANGUAGE, LANGUAGE_CODES, LanguageCode } from './languages';

import ar from './locales/ar.json';
import de from './locales/de.json';
import en from './locales/en.json';
import es from './locales/es.json';
import fr from './locales/fr.json';
import hi from './locales/hi.json';
import pt from './locales/pt.json';
import ru from './locales/ru.json';
import sw from './locales/sw.json';
import zh from './locales/zh.json';

const RESOURCES: Record<LanguageCode, Record<string, string>> = {
  en: en as Record<string, string>,
  ar: ar as Record<string, string>,
  ru: ru as Record<string, string>,
  fr: fr as Record<string, string>,
  de: de as Record<string, string>,
  zh: zh as Record<string, string>,
  es: es as Record<string, string>,
  hi: hi as Record<string, string>,
  pt: pt as Record<string, string>,
  sw: sw as Record<string, string>,
};

export const LANG_STORAGE_KEY = 'nix-lang';

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: Object.fromEntries(
      Object.entries(RESOURCES).map(([k, v]) => [k, { paths: v }]),
    ),
    ns: ['paths'],
    defaultNS: 'paths',
    // Always initialise with the default language so the server render and the
    // first client render agree (avoids React hydration mismatches). The saved
    // language is applied client-side after mount by the I18nProvider.
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: LANGUAGE_CODES,
    interpolation: { escapeValue: false },
  });
}

export { RESOURCES };
export default i18n;
