import { Metadata } from 'next';
import { Figtree, Fraunces } from 'next/font/google';
import * as React from 'react';

import '@/styles/globals.css';

import { I18nProvider } from '@/lib/i18n/I18nProvider';
import { getServerLang } from '@/lib/i18n/getServerLang';
import { isRtl } from '@/lib/i18n/languages';
import { siteConfig } from '@/constant/config';

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | Nix Healthcare`,
  },
  description: siteConfig.description,
  robots: { index: true, follow: true },
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: 'Nix Healthcare',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = await getServerLang();

  return (
    <html
      lang={lang}
      dir={isRtl(lang) ? 'rtl' : 'ltr'}
      className={`${figtree.variable} ${fraunces.variable}`}
    >
      <body className='overflow-x-hidden bg-surface text-ink-700 antialiased'>
        <I18nProvider initialLang={lang}>{children}</I18nProvider>
      </body>
    </html>
  );
}
