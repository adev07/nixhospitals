'use client';

import {
  Banknote,
  BadgeCheck,
  Languages,
  Plane,
  ShieldCheck,
  UserRound,
} from 'lucide-react';

import { useHome } from '@/lib/i18n/useHome';

const iconMap = {
  ShieldCheck,
  BadgeCheck,
  Plane,
  UserRound,
  Languages,
  Banknote,
} as const;

export function TrustBar() {
  const home = useHome();
  return (
    <section className='border-y border-surface-border bg-surface-muted'>
      <div className='container-page grid grid-cols-2 gap-x-6 gap-y-4 py-6 sm:grid-cols-3 lg:grid-cols-6 lg:py-5'>
        {home.trust_items.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <div
              key={item.label}
              className='flex items-center gap-2 text-xs font-medium text-ink-700'
            >
              <Icon className='h-4 w-4 shrink-0 text-brand-600' />
              <span className='leading-tight'>{item.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
