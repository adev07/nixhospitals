export type LanguageCode =
  | 'en'
  | 'ar'
  | 'ru'
  | 'fr'
  | 'de'
  | 'zh'
  | 'es'
  | 'hi'
  | 'pt'
  | 'sw';

export interface LanguageMeta {
  code: LanguageCode;
  label: string;
  native: string;
  flag: string;
  rtl?: boolean;
  googleCode: string;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'en', label: 'English', native: 'English', flag: '🇬🇧', googleCode: 'en' },
  { code: 'ar', label: 'Arabic', native: 'العربية', flag: '🇸🇦', rtl: true, googleCode: 'ar' },
  { code: 'ru', label: 'Russian', native: 'Русский', flag: '🇷🇺', googleCode: 'ru' },
  { code: 'fr', label: 'French', native: 'Français', flag: '🇫🇷', googleCode: 'fr' },
  { code: 'de', label: 'German', native: 'Deutsch', flag: '🇩🇪', googleCode: 'de' },
  { code: 'zh', label: 'Chinese', native: '中文', flag: '🇨🇳', googleCode: 'zh-CN' },
  { code: 'es', label: 'Spanish', native: 'Español', flag: '🇪🇸', googleCode: 'es' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', flag: '🇮🇳', googleCode: 'hi' },
  { code: 'pt', label: 'Portuguese', native: 'Português', flag: '🇧🇷', googleCode: 'pt' },
  { code: 'sw', label: 'Kiswahili', native: 'Kiswahili', flag: '🇰🇪', googleCode: 'sw' },
];

export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code);

export const DEFAULT_LANGUAGE: LanguageCode = 'en';

export function isRtl(code: LanguageCode): boolean {
  return LANGUAGES.find((l) => l.code === code)?.rtl === true;
}
