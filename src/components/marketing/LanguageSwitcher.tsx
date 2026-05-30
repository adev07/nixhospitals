'use client';

import { Check, ChevronDown, Globe } from 'lucide-react';
import * as React from 'react';

import { useLanguage } from '@/lib/i18n/useHome';
import { LanguageCode } from '@/lib/i18n/languages';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { current, setLanguage, languages } = useLanguage();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  const active = languages.find((l) => l.code === current) ?? languages[0];

  React.useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (code: LanguageCode) => {
    setLanguage(code);
    setOpen(false);
  };

  return (
    <div ref={ref} className='relative'>
      <button
        type='button'
        onClick={() => setOpen((o) => !o)}
        aria-haspopup='listbox'
        aria-expanded={open}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-lg border border-surface-border bg-white px-2.5 text-sm font-medium text-ink-700 transition-colors hover:border-brand-200 hover:text-brand-700',
          compact ? 'h-9' : 'h-10',
        )}
      >
        <Globe className='h-4 w-4 text-ink-500' />
        <span className='text-base leading-none'>{active.flag}</span>
        <span className='hidden sm:inline'>{active.code.toUpperCase()}</span>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 text-ink-400 transition-transform',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && (
        <ul
          role='listbox'
          className='absolute end-0 z-50 mt-2 max-h-[70vh] w-56 overflow-y-auto rounded-xl border border-surface-border bg-white p-1.5 shadow-lg'
        >
          {languages.map((lang) => {
            const selected = lang.code === current;
            return (
              <li key={lang.code}>
                <button
                  type='button'
                  role='option'
                  aria-selected={selected}
                  onClick={() => pick(lang.code)}
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors',
                    selected
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-ink-700 hover:bg-surface-muted',
                  )}
                >
                  <span className='text-lg leading-none'>{lang.flag}</span>
                  <span className='flex-1'>
                    <span className='block font-medium'>{lang.native}</span>
                    <span className='block text-[11px] text-ink-500'>
                      {lang.label}
                    </span>
                  </span>
                  {selected && (
                    <Check className='h-4 w-4 shrink-0 text-brand-600' />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
