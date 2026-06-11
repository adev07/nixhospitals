'use client';

import { ArrowUpRight, MapPin } from 'lucide-react';
import LocalizedLink from '../links/LocalizedLink';

import { useHome } from '@/lib/i18n/useHome';

import { Section, SectionHeading } from './Section';

export function Locations() {
  const home = useHome();
  return (
    <Section tone='light' glow='right'>
      <div className='flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between'>
        <SectionHeading
          eyebrow={home.locations_eyebrow}
          title={home.locations_title}
          sub={home.locations_sub}
          align='left'
        />
        <LocalizedLink
          href='/hospitals'
          className='inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-600'
        >
          {home.locations_all_btn}
          <ArrowUpRight className='h-4 w-4' />
        </LocalizedLink>
      </div>

      <div className='mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>
        {home.locations.map((loc) => (
          <LocalizedLink
            key={loc}
            href='/hospitals'
            className='group flex items-center gap-3 rounded-xl border border-surface-border bg-white px-4 py-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md'
          >
            <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white'>
              <MapPin className='h-4 w-4' />
            </span>
            <span className='text-sm font-medium leading-snug text-ink-800'>
              {loc}
            </span>
          </LocalizedLink>
        ))}
      </div>
    </Section>
  );
}
