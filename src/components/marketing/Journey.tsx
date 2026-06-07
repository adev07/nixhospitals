'use client';

import {
  ArrowRight,
  BedDouble,
  CalendarCheck,
  Headset,
  Languages,
  Plane,
  UserCog,
} from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { useHome } from '@/lib/i18n/useHome';

const STEP_ICONS = [
  CalendarCheck,
  Plane,
  UserCog,
  Languages,
  BedDouble,
  Headset,
] as const;

export function Journey() {
  const home = useHome();
  return (
    <section id='journey' className='section-pad bg-surface-muted'>
      <div className='container-page'>
        <div className='mx-auto max-w-3xl text-center'>
          <span className='eyebrow'>{home.steps_eyebrow}</span>
          <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
            {home.steps_intro_title}
          </h2>
          <div className='mt-5 space-y-4'>
            {home.steps_intro_paras.map((para, i) => (
              <p key={i} className='text-[15px] leading-relaxed text-ink-500'>
                {para}
              </p>
            ))}
          </div>
        </div>

        <ol className='mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {home.steps.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? CalendarCheck;
            return (
              <li
                key={step.n}
                className='group relative flex flex-col rounded-2xl border border-surface-border bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-md'
              >
                <span className='absolute right-4 top-4 text-2xl font-bold tracking-tight text-brand-100 transition-colors group-hover:text-brand-200'>
                  {step.n}
                </span>
                <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white'>
                  <Icon className='h-5 w-5' />
                </div>
                <h3 className='mt-4 text-base font-semibold tracking-tight text-ink-900'>
                  {step.title}
                </h3>
                <p className='mt-1.5 text-sm leading-relaxed text-ink-500'>
                  {step.desc}
                </p>
              </li>
            );
          })}
        </ol>

        <div className='mt-12 text-center'>
          <Button size='lg'>
            {home.steps_cta}
            <ArrowRight className='h-4 w-4' />
          </Button>
        </div>
      </div>
    </section>
  );
}
