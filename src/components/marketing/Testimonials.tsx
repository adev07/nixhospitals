'use client';

import { Quote, Star } from 'lucide-react';
import { SmartImage as Image } from '@/components/ui/SmartImage';

import { useHome } from '@/lib/i18n/useHome';

export function Testimonials() {
  const home = useHome();
  return (
    <section className='section-pad'>
      <div className='container-page'>
        <div className='mx-auto max-w-2xl text-center'>
          <span className='eyebrow'>{home.testimonials_eyebrow}</span>
          <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
            {home.testimonials_title}
          </h2>
          <p className='mt-4 text-[15px] leading-relaxed text-ink-500'>
            {home.testimonials_sub}
          </p>
        </div>

        <div className='mt-14 grid grid-cols-1 gap-5 md:grid-cols-2'>
          {home.testimonials.map((t) => (
            <figure
              key={t.name}
              className='relative flex flex-col rounded-xl border border-surface-border bg-white p-8'
            >
              <Quote
                className='absolute right-8 top-8 h-10 w-10 text-brand-100'
                strokeWidth={1.5}
              />
              <div className='flex items-center gap-1 text-amber-400'>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className='h-4 w-4 fill-current' />
                ))}
              </div>
              <blockquote className='mt-4 text-lg leading-relaxed text-ink-900'>
                “{t.text}”
              </blockquote>
              <figcaption className='mt-6 flex items-center gap-3 border-t border-surface-border pt-5'>
                <div className='relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-brand-50'>
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    sizes='48px'
                    className='object-cover'
                  />
                </div>
                <div>
                  <div className='text-sm font-semibold text-ink-900'>
                    {t.name}
                  </div>
                  <div className='text-xs text-ink-500'>
                    {t.country} · {t.treatment}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
