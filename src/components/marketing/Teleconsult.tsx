'use client';

import {
  ArrowRight,
  BellRing,
  FileText,
  Pill,
  ShieldCheck,
  Video,
} from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useHome } from '@/lib/i18n/useHome';

const iconMap = { Video, FileText, Pill, BellRing } as const;

export function Teleconsult() {
  const home = useHome();
  return (
    <section id='teleconsult' className='section-pad'>
      <div className='container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16'>
        <div>
          <span className='eyebrow'>{home.teleconsult_eyebrow}</span>
          <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
            {home.teleconsult_title}
          </h2>
          <p className='mt-4 text-[15px] leading-relaxed text-ink-500'>
            {home.teleconsult_sub}
          </p>

          <ul className='mt-10 space-y-6'>
            {home.teleconsult_features.map((f) => {
              const Icon = iconMap[f.icon];
              return (
                <li key={f.title} className='flex gap-4'>
                  <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600'>
                    <Icon className='h-5 w-5' />
                  </div>
                  <div>
                    <div className='font-medium text-ink-900'>{f.title}</div>
                    <p className='mt-1 text-sm leading-relaxed text-ink-500'>
                      {f.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className='mt-10 flex flex-wrap gap-3'>
            <Button size='lg'>
              {home.teleconsult_btns[0]}
              <ArrowRight className='h-4 w-4' />
            </Button>
            <Button size='lg' variant='secondary'>
              {home.teleconsult_btns[1]}
            </Button>
          </div>
        </div>

        {/* Booking card */}
        <div className='self-center rounded-2xl border border-surface-border bg-white p-8 shadow-sm lg:my-auto'>
          <div className='text-2xl text-ink-900'>
            {home.booking_title}
          </div>
          <div className='mt-1 text-sm text-ink-500'>
            Confirmed by a coordinator within an hour.
          </div>

          <div className='mt-6 space-y-4'>
            {home.booking_fields.map((label, i) => (
              <div key={label}>
                <label className='text-xs font-medium uppercase tracking-wider text-ink-500'>
                  {label}
                </label>
                <Input
                  className='mt-1.5'
                  placeholder={home.booking_placeholders[i]}
                  type={i === 2 ? 'date' : 'text'}
                />
              </div>
            ))}

            <div>
              <label className='text-xs font-medium uppercase tracking-wider text-ink-500'>
                {home.booking_type_label}
              </label>
              <div className='mt-1.5 grid grid-cols-3 gap-2'>
                {home.booking_types.map((type, i) => (
                  <label
                    key={type}
                    className='flex cursor-pointer items-center justify-center rounded-lg border border-surface-border bg-white px-3 py-2 text-xs font-medium text-ink-700 transition-colors hover:border-brand-200 has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 has-[:checked]:text-brand-700'
                  >
                    <input
                      type='radio'
                      name='ctype'
                      defaultChecked={i === 0}
                      className='sr-only'
                    />
                    {type}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <Button size='lg' className='mt-6 w-full'>
            {home.booking_btn}
            <ArrowRight className='h-4 w-4' />
          </Button>

          <div className='mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-500'>
            <ShieldCheck className='h-3.5 w-3.5' />
            {home.booking_note}
          </div>
        </div>
      </div>
    </section>
  );
}
