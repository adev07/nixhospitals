'use client';

import { ArrowUpRight, Award, BriefcaseMedical, Star } from 'lucide-react';
import LocalizedLink from '../links/LocalizedLink';

import { SmartImage as Image } from '@/components/ui/SmartImage';
import { DOCTORS } from '@/lib/data/doctors';
import { useHome } from '@/lib/i18n/useHome';

// Map by display name → slug so the homepage cards (which use the simplified
// `home.doctors` data) can resolve to real profile routes.
const SLUG_BY_NAME = Object.fromEntries(
  DOCTORS.map((d) => [d.name, d.slug]),
) as Record<string, string>;

export function Doctors() {
  const home = useHome();
  return (
    <section id='doctors' className='section-pad bg-surface-muted'>
      <div className='container-page'>
        <div className='mx-auto max-w-3xl text-center'>
          <span className='eyebrow'>{home.doctors_eyebrow}</span>
          <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
            {home.doctors_title}
          </h2>
          <p className='mt-4 text-[15px] leading-relaxed text-ink-500'>
            {home.doctors_sub}
          </p>
        </div>

        <div className='mt-14 -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0'>
          {home.doctors.map((d) => {
            const slug = SLUG_BY_NAME[d.name];
            const card = (
              <article
                className='group flex w-72 shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl lg:w-auto'
              >
                <div className='relative aspect-[4/5] overflow-hidden bg-brand-50'>
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes='(min-width: 1024px) 280px, 288px'
                    className='object-cover transition-transform duration-500 group-hover:scale-105'
                  />
                </div>

                <div className='flex flex-1 flex-col p-4'>
                  <div className='flex items-start justify-between gap-2'>
                    <h3 className='text-base font-semibold tracking-tight text-ink-900'>
                      {d.name}
                    </h3>
                    <span className='inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700'>
                      <Star className='h-3 w-3 fill-amber-400 text-amber-400' />
                      {d.rating}
                    </span>
                  </div>

                  <p className='mt-1 line-clamp-1 text-xs text-brand-600'>
                    {d.spec}
                  </p>
                  <p className='line-clamp-1 text-xs text-ink-500'>
                    {d.hospital}
                  </p>

                  <span className='mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700'>
                    <Award className='h-3 w-3' />
                    {d.award}
                  </span>

                  <div className='mt-3 flex items-center gap-3 text-[11px] text-ink-500'>
                    <span className='inline-flex items-center gap-1'>
                      <BriefcaseMedical className='h-3.5 w-3.5 text-brand-600' />
                      <span className='font-semibold text-ink-700'>{d.exp}</span>{' '}
                      exp
                    </span>
                  </div>

                  <div className='mt-auto flex items-end justify-between border-t border-surface-border pt-3'>
                    <div>
                      <div className='text-[10px] font-medium uppercase tracking-wider text-ink-400'>
                        Consult fee
                      </div>
                      <div className='mt-0.5 text-lg font-bold tracking-tight text-ink-900'>
                        Free
                      </div>
                    </div>
                    <span
                      aria-hidden
                      className='flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white'
                    >
                      <ArrowUpRight className='h-4 w-4' />
                    </span>
                  </div>
                </div>
              </article>
            );

            return slug ? (
              <LocalizedLink
                key={d.name}
                href={`/doctors/${slug}`}
                className='block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded-xl'
              >
                {card}
              </LocalizedLink>
            ) : (
              <div key={d.name}>{card}</div>
            );
          })}
        </div>

        <div className='mt-10 flex justify-center'>
          <LocalizedLink
            href='/doctors'
            className='inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50'
          >
            {home.doctors_browse_btn}
            <ArrowUpRight className='h-4 w-4' />
          </LocalizedLink>
        </div>
      </div>
    </section>
  );
}
