'use client';

import { ArrowUpRight, Clock, Leaf } from 'lucide-react';
import { SmartImage as Image } from '@/components/ui/SmartImage';

import { useHome } from '@/lib/i18n/useHome';

export function Ayurveda() {
  const home = useHome();
  return (
    <section
      id='ayurveda'
      className='section-pad relative overflow-hidden'
      style={{
        background:
          'linear-gradient(180deg, rgb(13 148 136 / 0.06) 0%, rgb(13 148 136 / 0.02) 100%)',
      }}
    >
      <div
        aria-hidden
        className='pointer-events-none absolute -top-32 -left-32 h-[400px] w-[400px] rounded-full bg-teal-200/30 blur-3xl'
      />
      <div className='container-page relative'>
        <div className='mx-auto max-w-2xl text-center'>
          <span className='inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-teal-700'>
            <Leaf className='h-3.5 w-3.5' />
            {home.ayurveda_eyebrow}
          </span>
          <h2 className='mt-4 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
            {home.ayurveda_title}
          </h2>
          <p className='mt-4 text-[15px] leading-relaxed text-ink-500'>
            {home.ayurveda_sub}
          </p>
        </div>

        <div className='mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
          {home.ayurveda_items.map((a) => (
            <article
              key={a.name}
              className='group flex flex-col overflow-hidden rounded-2xl border border-teal-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl'
            >
              <div className='relative aspect-[16/10] overflow-hidden bg-teal-50'>
                <Image
                  src={a.image}
                  alt={a.name}
                  fill
                  sizes='(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw'
                  className='object-cover transition-transform duration-500 group-hover:scale-105'
                />
                <span className='absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-teal-700 shadow-sm backdrop-blur-sm'>
                  <Clock className='h-3 w-3' />
                  {a.duration}
                </span>
              </div>
              <div className='flex flex-1 flex-col p-4'>
                <h3 className='text-base font-semibold tracking-tight text-ink-900'>
                  {a.name}
                </h3>
                <p className='mt-1 line-clamp-3 text-sm leading-relaxed text-ink-500'>
                  {a.desc}
                </p>

                <div className='mt-auto flex items-end justify-between border-t border-surface-border pt-3'>
                  <div>
                    <div className='text-[10px] font-medium uppercase tracking-wider text-ink-400'>
                      Starting at
                    </div>
                    <div className='mt-0.5 text-lg font-bold tracking-tight text-ink-900'>
                      {a.price.replace(/^From\s+/i, '')}
                    </div>
                  </div>
                  <span
                    aria-hidden
                    className='flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white'
                  >
                    <ArrowUpRight className='h-4 w-4' />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
