import { headers } from 'next/headers';

import { LANG_HEADER } from '@/middleware';

import {
  DEFAULT_LANGUAGE,
  LANGUAGE_CODES,
  LanguageCode,
} from './languages';

/**
 * Resolve the active language on the server from the header set by the
 * middleware. Falls back to the default language if absent (e.g. when the
 * middleware did not run for a given request).
 */
export async function getServerLang(): Promise<LanguageCode> {
  const value = (await headers()).get(LANG_HEADER) ?? '';
  return (LANGUAGE_CODES as readonly string[]).includes(value)
    ? (value as LanguageCode)
    : DEFAULT_LANGUAGE;
}
