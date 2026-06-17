'use client';

import {
  CalendarCheck,
  Hotel,
  Languages,
  MessageSquare,
  Plane,
  Receipt,
  Stethoscope,
  UserCheck,
  Video,
} from 'lucide-react';

import { useHome } from '@/lib/i18n/useHome';

import { Section, SectionHeading } from './Section';

const icons = [
  Stethoscope,
  Video,
  Receipt,
  CalendarCheck,
  Plane,
  Hotel,
  Languages,
  UserCheck,
  MessageSquare,
] as const;

export function PatientServices() {
  const home = useHome();
  return (
    <Section tone='light' glow='left'>
        <SectionHeading
          eyebrow={home.services_eyebrow}
          title={home.services_title}
          sub={home.services_intro}
        />

        <h3 className='mt-12 text-center text-xl font-semibold tracking-tight text-ink-900'>
          {home.services_list_title}
        </h3>
        <div className='mx-auto mt-7 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {home.services.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div
                key={service}
                className='group flex items-center gap-4 rounded-2xl border border-surface-border bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md'
              >
                <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white'>
                  <Icon className='h-5 w-5' />
                </span>
                <span className='text-[15px] font-medium leading-snug text-ink-800'>
                  {service}
                </span>
              </div>
            );
          })}
        </div>

        <p className='mx-auto mt-10 max-w-3xl text-center text-base leading-relaxed text-ink-500'>
          {home.services_outro}
        </p>
    </Section>
  );
}
