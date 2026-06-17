'use client';

import { ArrowUpRight, Globe2, MapPin, Star, Stethoscope } from 'lucide-react';
import LocalizedLink from '../links/LocalizedLink';
import { SmartImage as Image } from '@/components/ui/SmartImage';

import { useHome } from '@/lib/i18n/useHome';
import { cn } from '@/lib/utils';

export function Hospitals() {
  const home = useHome();
  return (
    <section id='hospitals' className='section-pad bg-surface-muted'>
      <div className='container-page'>
        <div className='mx-auto max-w-3xl text-center'>
          <span className='eyebrow'>{home.hospitals_eyebrow}</span>
          <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
            {home.hospitals_title}
          </h2>
          <p className='mt-4 text-[15px] leading-relaxed text-ink-500'>
            {home.hospitals_sub}
          </p>
        </div>

        <div className='mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'>
          {home.hospitals.map((h) => (
            <article
              key={h.abbr}
              className={cn(
                'group flex flex-col overflow-hidden rounded-xl border bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg',
                h.featured ? 'border-brand-300' : 'border-surface-border',
              )}
            >
              {/* Image */}
              <div className='relative aspect-[5/3] overflow-hidden'>
                <Image
                  src={h.image}
                  alt={h.name}
                  fill
                  sizes='(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw'
                  className='object-cover transition-transform duration-500 group-hover:scale-105'
                />
                <div
                  aria-hidden
                  className='absolute inset-0 bg-gradient-to-t from-ink-900/50 via-transparent to-transparent'
                />
                {h.featured && (
                  <span className='absolute left-4 top-4 inline-flex items-center rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-950'>
                    Featured
                  </span>
                )}
                <div className='absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-ink-900 backdrop-blur-sm'>
                  <MapPin className='h-3.5 w-3.5 text-brand-600' />
                  {h.city}
                </div>
              </div>

              {/* Body */}
              <div className='flex flex-1 flex-col p-6'>
                <h3 className='text-xl leading-tight text-ink-900'>
                  {h.name}
                </h3>

                <div className='mt-2 flex items-center gap-2'>
                  <Star className='h-4 w-4 fill-amber-400 text-amber-400' />
                  <span className='text-sm font-semibold text-ink-900'>
                    {h.rating}
                  </span>
                  <span className='text-xs text-ink-500'>
                    ({h.reviews.toLocaleString()} reviews)
                  </span>
                </div>

                <div className='mt-3 flex flex-wrap gap-1.5'>
                  {h.accr.map((a) => (
                    <span
                      key={a}
                      className='inline-flex items-center rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700'
                    >
                      {a}
                    </span>
                  ))}
                </div>

                <p className='mt-3 text-xs text-ink-500'>{h.specialties}</p>

                <div className='mt-4 flex items-center gap-3 text-[11px] text-ink-500'>
                  <span className='inline-flex items-center gap-1'>
                    <Stethoscope className='h-3.5 w-3.5 text-brand-600' />
                    <span className='font-semibold text-ink-700'>{h.stat2.val}</span>{' '}
                    {h.stat2.label.toLowerCase()}
                  </span>
                  <span className='h-3 w-px bg-surface-border' />
                  <span className='inline-flex items-center gap-1'>
                    <Globe2 className='h-3.5 w-3.5 text-brand-600' />
                    <span className='font-semibold text-ink-700'>{h.stat3.val}</span>{' '}
                    {h.stat3.label.toLowerCase()}
                  </span>
                </div>

                <div className='mt-auto flex items-end justify-between border-t border-surface-border pt-3'>
                  <div>
                    <div className='text-[10px] font-medium uppercase tracking-wider text-ink-400'>
                      {h.stat1.label}
                    </div>
                    <div className='mt-0.5 text-lg font-bold tracking-tight text-ink-900'>
                      {h.stat1.val}
                    </div>
                  </div>
                  <span className='text-[11px] font-semibold text-emerald-600'>
                    {h.stat4.val} {h.stat4.label.toLowerCase()}
                  </span>
                  <LocalizedLink
                    href='/hospitals'
                    aria-label={`View ${h.name}`}
                    className='flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white'
                  >
                    <ArrowUpRight className='h-4 w-4' />
                  </LocalizedLink>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className='mt-10 flex justify-center'>
          <LocalizedLink
            href='/hospitals'
            className='inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50'
          >
            {home.hospitals_all_btn}
            <ArrowUpRight className='h-4 w-4' />
          </LocalizedLink>
        </div>
      </div>
    </section>
  );
}
