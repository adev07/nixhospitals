import { NextRequest, NextResponse } from 'next/server';

import { DEFAULT_LANGUAGE } from '@/lib/i18n/languages';
import { parsePathLang } from '@/lib/i18n/path';

/** Header used to pass the resolved language to server components. */
export const LANG_HEADER = 'x-nix-lang';
/** Cookie used to remember the visitor's language across navigations. */
export const LANG_COOKIE = 'nix-lang';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const { lang, rest } = parsePathLang(pathname);

  // Forward the resolved language to the app via a request header so server
  // components (layout) can render in the correct language on first paint.
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set(LANG_HEADER, lang);

  if (lang !== DEFAULT_LANGUAGE) {
    // Prefixed URL (e.g. /ru/doctors). Rewrite internally to the real,
    // unprefixed route (/doctors) so the existing pages serve it. The URL in
    // the address bar stays as /ru/doctors.
    const url = req.nextUrl.clone();
    url.pathname = rest;
    const res = NextResponse.rewrite(url, {
      request: { headers: requestHeaders },
    });
    res.cookies.set(LANG_COOKIE, lang, { path: '/', sameSite: 'lax' });
    return res;
  }

  // Unprefixed URL — English. Pass the header through unchanged.
  const res = NextResponse.next({ request: { headers: requestHeaders } });
  res.cookies.set(LANG_COOKIE, DEFAULT_LANGUAGE, { path: '/', sameSite: 'lax' });
  return res;
}

export const config = {
  // Run on everything except Next internals and static assets.
  matcher: ['/((?!_next/|api/|images/|favicon.ico|.*\\.[\\w]+$).*)'],
};
