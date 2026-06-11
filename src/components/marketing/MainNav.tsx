'use client';

import { Menu, X } from 'lucide-react';
import LocalizedLink from '../links/LocalizedLink';
import * as React from 'react';

import { Button } from '@/components/ui/Button';
import { useHome } from '@/lib/i18n/useHome';

import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';

export function MainNav() {
  const home = useHome();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [open]);

  return (
    <>
      <header className='sticky top-0 z-40 border-b border-surface-border bg-white/80 backdrop-blur-md'>
        <div className='container-page flex h-16 items-center justify-between'>
          <Logo />

          <nav className='hidden items-center gap-1 md:flex'>
            {home.nav_links.map((link) => (
              <LocalizedLink
                key={link.label}
                href={link.href}
                className='rounded-md px-3 py-2 text-sm font-medium text-ink-700 transition-colors hover:text-brand-700'
              >
                {link.label}
              </LocalizedLink>
            ))}
          </nav>

          <div className='hidden items-center gap-2 md:flex'>
            <LanguageSwitcher />
            <Button size='md'>{home.nav_cta}</Button>
          </div>

          <div className='flex items-center gap-2 md:hidden'>
            <LanguageSwitcher compact />
            <button
              type='button'
              onClick={() => setOpen(true)}
              aria-label='Open menu'
              className='inline-flex h-9 w-9 items-center justify-center rounded-lg border border-surface-border text-ink-700'
            >
              <Menu className='h-5 w-5' />
            </button>
          </div>
        </div>
      </header>

      {/*
        Rendered OUTSIDE the header on purpose: the header uses
        `backdrop-blur`, which creates a containing block for `position: fixed`
        descendants and breaks a full-screen overlay nested inside it. As a
        sibling, `fixed inset-0` is relative to the viewport again.
      */}
      {open && (
        <div className='fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white md:hidden'>
          <div className='container-page flex h-16 shrink-0 items-center justify-between border-b border-surface-border'>
            <Logo />
            <button
              type='button'
              onClick={() => setOpen(false)}
              aria-label='Close menu'
              className='inline-flex h-10 w-10 items-center justify-center rounded-lg border border-surface-border text-ink-700'
            >
              <X className='h-5 w-5' />
            </button>
          </div>
          <nav className='container-page flex flex-col gap-1 py-6'>
            {home.nav_links.map((link) => (
              <LocalizedLink
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className='rounded-lg px-3 py-3 text-xl text-ink-900 transition-colors hover:bg-surface-muted'
              >
                {link.label}
              </LocalizedLink>
            ))}
            <Button size='lg' className='mt-4 w-full'>
              {home.nav_cta}
            </Button>
          </nav>
        </div>
      )}
    </>
  );
}
