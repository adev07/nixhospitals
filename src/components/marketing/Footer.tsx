'use client';

import Image from 'next/image';

import { Input } from '@/components/ui/Input';
import { useHome } from '@/lib/i18n/useHome';

export function Footer() {
  const home = useHome();
  return (
    <footer className='bg-ink-900 text-white/70'>
      <div className='container-page py-16 lg:py-20'>
        <div className='grid gap-12 lg:grid-cols-[1.2fr_2fr_1.2fr]'>
          {/* Brand + newsletter */}
          <div>
            <Image
              src='/images/logo/NixHealthcareMainLogo.png'
              alt='Nix Healthcare'
              width={620}
              height={180}
              className='h-10 w-auto brightness-0 invert'
            />
            <p className='mt-5 max-w-sm text-sm leading-relaxed text-white/60'>
              {home.footer_desc}
            </p>
            <form className='mt-6 flex gap-2'>
              <Input
                type='email'
                placeholder='Your email'
                className='bg-white/5 border-white/10 text-white placeholder:text-white/40 focus-visible:border-brand-500'
              />
              <button
                type='button'
                className='shrink-0 rounded-lg bg-brand-600 px-4 text-sm font-medium text-white transition-colors hover:bg-brand-700'
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Link columns */}
          <div className='grid grid-cols-2 gap-8 sm:grid-cols-3'>
            {home.footer_cols.map((col) => (
              <div key={col.title}>
                <div className='text-xs font-semibold uppercase tracking-[0.14em] text-white/40'>
                  {col.title}
                </div>
                <ul className='mt-4 space-y-3 text-sm'>
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href='#'
                        className='text-white/70 transition-colors hover:text-white'
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Trust badges */}
          <div>
            <div className='text-xs font-semibold uppercase tracking-[0.14em] text-white/40'>
              Accreditations
            </div>
            <div className='mt-4 flex flex-wrap gap-2'>
              {home.footer_badges.map((b) => (
                <span
                  key={b}
                  className='inline-flex items-center rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/80'
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className='mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between'>
          <span>{home.footer_copy}</span>
          <div className='flex gap-5'>
            <a href='#' className='transition-colors hover:text-white'>
              Privacy
            </a>
            <a href='#' className='transition-colors hover:text-white'>
              Terms
            </a>
            <a href='#' className='transition-colors hover:text-white'>
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
