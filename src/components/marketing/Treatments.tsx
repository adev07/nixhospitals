'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { useHome } from '@/lib/i18n/useHome';

import { TreatmentCard } from './TreatmentCard';

export function Treatments() {
  const home = useHome();
  return (
    <section
      id='treatments'
      className='relative py-20 lg:py-24'
      style={{ background: 'rgb(234 244 250 / 0.45)' }}
    >
      <div className='container-page'>
        <div className='text-center'>
          <span className='eyebrow'>{home.treatments_eyebrow}</span>
          <h2 className='mx-auto mt-3 max-w-3xl text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
            {home.treatments_title}
          </h2>
          <p className='mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-500'>
            {home.treatments_sub}
          </p>
        </div>

        <div className='mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
          {home.treatments.slice(0, 8).map((t) => (
            <TreatmentCard key={t.name} t={t} />
          ))}
        </div>

        <div className='mt-10 flex justify-center'>
          <Link
            href='/treatments'
            className='inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50'
          >
            View all treatments
            <ArrowUpRight className='h-4 w-4' />
          </Link>
        </div>
      </div>
    </section>
  );
}
