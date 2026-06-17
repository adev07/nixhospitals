'use client';

import { ArrowRight, Award, Search, Sparkles, Star } from 'lucide-react';
import { SmartImage as Image } from '@/components/ui/SmartImage';

import { Button } from '@/components/ui/Button';
import { useHome } from '@/lib/i18n/useHome';

export function Hero() {
  const home = useHome();
  return (
    <section className='relative overflow-hidden bg-gradient-to-b from-brand-50/40 via-white to-white'>
      {/* Subtle blue blob */}
      <div
        aria-hidden
        className='pointer-events-none absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-brand-200/30 blur-3xl'
      />
      <div className='container-page grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:py-24'>
        {/* Left */}
        <div className='relative z-10'>
          <span className='inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-700 backdrop-blur-sm'>
            <Sparkles className='h-3.5 w-3.5' />
            {home.hero_badge}
          </span>

          <h1 className='mt-6 text-[44px] leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-[60px]'>
            {home.hero_h1_1}
            <br />
            <span className='mt-3 block text-[22px] font-semibold leading-snug text-brand-600 sm:text-[26px] lg:text-[30px]'>
              {home.hero_h1_2}
            </span>
          </h1>

          <p className='mt-6 max-w-xl text-base leading-relaxed text-ink-500 lg:text-lg'>
            {home.hero_sub}
          </p>

          {/* Search */}
          <div className='mt-8 flex max-w-xl items-center gap-2 rounded-xl border border-surface-border bg-white p-2 shadow-sm'>
            <div className='flex flex-1 items-center gap-2 px-3'>
              <Search className='h-4 w-4 text-ink-400' />
              <input
                type='text'
                placeholder={home.hero_search_placeholder}
                className='h-10 w-full border-0 bg-transparent p-0 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-0'
              />
            </div>
            <Button size='md'>
              {home.hero_search_btn}
              <ArrowRight className='h-4 w-4' />
            </Button>
          </div>

          {/* Chips */}
          <div className='mt-5 flex flex-wrap gap-2'>
            {home.hero_chips.map((chip) => (
              <button
                key={chip}
                type='button'
                className='rounded-full border border-surface-border bg-white px-3 py-1.5 text-xs font-medium text-ink-500 transition-colors hover:border-brand-200 hover:text-brand-700'
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Stats inline strip */}
          <div className='mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-8'>
            {home.stats.slice(0, 3).map((stat, idx) => (
              <div key={stat.label} className='flex items-center gap-3'>
                {idx > 0 && (
                  <span aria-hidden className='hidden h-8 w-px bg-surface-border sm:block' />
                )}
                <div>
                  <div className='text-xl font-bold tracking-tight text-ink-900'>
                    {stat.val}
                  </div>
                  <div className='text-xs leading-snug text-ink-500'>
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — hero image w/ floating proof cards */}
        <div className='relative'>
          <div className='relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand-50 lg:aspect-[5/6]'>
            <Image
              src='https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=80'
              alt='Doctor reviewing a patient scan'
              fill
              priority
              sizes='(min-width: 1024px) 560px, 100vw'
              className='object-cover'
            />
            <div
              aria-hidden
              className='absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-transparent'
            />
          </div>

          {/* Floating rating card */}
          <div className='absolute -left-4 top-8 hidden rounded-xl border border-surface-border bg-white px-4 py-3 shadow-lg sm:flex sm:items-center sm:gap-3 lg:-left-8'>
            <div className='flex h-10 w-10 items-center justify-center rounded-full bg-amber-50'>
              <Star className='h-5 w-5 fill-amber-400 text-amber-400' />
            </div>
            <div>
              <div className='text-sm font-bold text-ink-900'>4.9 / 5</div>
              <div className='text-[11px] text-ink-500'>
                From 12,400+ patients
              </div>
            </div>
          </div>

          {/* Floating accreditation card */}
          <div className='absolute -bottom-4 -right-4 hidden rounded-xl border border-surface-border bg-white px-4 py-3 shadow-lg sm:flex sm:items-center sm:gap-3 lg:-bottom-6 lg:-right-8'>
            <div className='flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50'>
              <Award className='h-5 w-5 text-emerald-600' />
            </div>
            <div>
              <div className='text-sm font-bold text-ink-900'>
                JCI · NABH Certified
              </div>
              <div className='text-[11px] text-ink-500'>
                120+ partner hospitals
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
