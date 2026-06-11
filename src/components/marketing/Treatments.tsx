'use client';

import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import LocalizedLink from '../links/LocalizedLink';

import { useHome } from '@/lib/i18n/useHome';

import { Section, SectionHeading } from './Section';
import { TreatmentCard } from './TreatmentCard';

export function Treatments() {
  const home = useHome();
  return (
    <Section id='treatments' tone='muted'>
      <SectionHeading
        eyebrow={home.treatments_eyebrow}
        title={home.treatments_title}
        sub={home.treatments_sub}
      />

      <div className='mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
        {home.treatments.slice(0, 8).map((t) => (
          <TreatmentCard key={t.name} t={t} />
        ))}
      </div>

      <div className='mt-20'>
        <div className='mx-auto max-w-2xl text-center'>
          <span className='eyebrow'>Popular Procedures</span>
          <h3 className='mt-3 text-2xl font-bold tracking-tight text-ink-900 lg:text-3xl'>
            {home.procedures_title}
          </h3>
        </div>
        <div className='mx-auto mt-10 grid max-w-5xl auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {home.procedures.map((p) => (
            <div
              key={p}
              className='group flex items-center gap-4 rounded-2xl border border-surface-border bg-white px-5 py-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md'
            >
              <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white'>
                <CheckCircle2 className='h-5 w-5' />
              </span>
              <span className='text-[15px] font-semibold leading-snug text-ink-800'>
                {p}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className='mt-12 flex justify-center'>
        <LocalizedLink
          href='/treatments'
          className='inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50'
        >
          View all treatments
          <ArrowUpRight className='h-4 w-4' />
        </LocalizedLink>
      </div>
    </Section>
  );
}
