import {
  DEFAULT_LANGUAGE,
  LANGUAGE_CODES,
  LanguageCode,
} from './languages';

/**
 * Languages that appear as a URL prefix. English is the default and is served
 * WITHOUT a prefix (nixhealthcare.com/doctors), so it is excluded here.
 */
export const PREFIXED_LANGUAGES: readonly LanguageCode[] = LANGUAGE_CODES.filter(
  (c) => c !== DEFAULT_LANGUAGE,
);

function isPrefixLang(seg: string): seg is LanguageCode {
  return (PREFIXED_LANGUAGES as readonly string[]).includes(seg);
}

/**
 * Split a pathname into its language and the remaining (unprefixed) path.
 *
 *   "/ru"           -> { lang: "ru", rest: "/" }
 *   "/fr/doctors"   -> { lang: "fr", rest: "/doctors" }
 *   "/doctors"      -> { lang: "en", rest: "/doctors" }
 *   "/"             -> { lang: "en", rest: "/" }
 */
export function parsePathLang(pathname: string): {
  lang: LanguageCode;
  rest: string;
} {
  const segments = pathname.split('/'); // ["", "fr", "doctors"]
  const first = segments[1] ?? '';

  if (isPrefixLang(first)) {
    const rest = '/' + segments.slice(2).join('/');
    return { lang: first, rest: rest === '/' ? '/' : rest.replace(/\/$/, '') };
  }

  return { lang: DEFAULT_LANGUAGE, rest: pathname };
}

/**
 * Build a localized href for a given (unprefixed) path. English returns the
 * path unchanged; other languages get a leading "/<lang>" prefix.
 *
 *   localizeHref("/doctors", "ru") -> "/ru/doctors"
 *   localizeHref("/doctors", "en") -> "/doctors"
 *   localizeHref("/", "fr")        -> "/fr"
 */
export function localizeHref(href: string, lang: LanguageCode): string {
  // Leave external links, anchors, mail/tel, and protocol-relative URLs alone.
  if (!href.startsWith('/')) return href;

  if (lang === DEFAULT_LANGUAGE) return href;

  // Preserve in-page anchors / query strings attached to "/".
  if (href === '/') return `/${lang}`;
  return `/${lang}${href}`;
}
