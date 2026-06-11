import { ArrowUpRight, ShieldCheck, Stethoscope } from 'lucide-react';
import LocalizedLink from '../links/LocalizedLink';

import { SmartImage as Image } from '@/components/ui/SmartImage';
import { HomeData } from '@/lib/data/home';

type Treatment = HomeData['treatments'][number];

export function TreatmentCard({ t }: { t: Treatment }) {
  const href = t.href ?? '/treatments';
  return (
    <LocalizedLink
      href={href}
      className='group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl'
    >
      <div className='relative aspect-[16/10] w-full overflow-hidden bg-brand-50'>
        <Image
          src={t.image}
          alt={t.name}
          fill
          sizes='(min-width: 1280px) 320px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
          className='object-cover transition-transform duration-500 group-hover:scale-105'
        />
        {t.tag && (
          <span className='absolute left-3 top-3 inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-700 shadow-sm backdrop-blur-sm'>
            {t.tag}
          </span>
        )}
        <span className='absolute right-3 top-3 inline-flex items-center rounded-full bg-emerald-500/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm'>
          {t.saving}
        </span>
      </div>

      <div className='flex flex-1 flex-col p-4'>
        <h3 className='text-base font-semibold tracking-tight text-ink-900'>
          {t.name}
        </h3>
        <p className='mt-1 line-clamp-2 text-sm leading-relaxed text-ink-500'>
          {t.desc}
        </p>

        <div className='mt-3 flex items-center gap-3 text-[11px] text-ink-500'>
          <span className='inline-flex items-center gap-1'>
            <ShieldCheck className='h-3.5 w-3.5 text-emerald-600' />
            <span className='font-semibold text-ink-700'>{t.success}</span>{' '}
            success
          </span>
          <span className='h-3 w-px bg-surface-border' />
          <span className='inline-flex items-center gap-1'>
            <Stethoscope className='h-3.5 w-3.5 text-brand-600' />
            <span className='font-semibold text-ink-700'>{t.doctors}+</span>{' '}
            specialists
          </span>
        </div>

        <div className='mt-3 flex items-end justify-between border-t border-surface-border pt-3'>
          <div>
            <div className='text-[10px] font-medium uppercase tracking-wider text-ink-400'>
              Starting at
            </div>
            <div className='mt-0.5 text-lg font-bold tracking-tight text-ink-900'>
              {t.cost.replace(/^From\s+/i, '')}
            </div>
          </div>
          <span className='text-[11px] font-medium text-ink-500'>
            {t.procedures} procedures
          </span>
          <span
            aria-hidden
            className='flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white'
          >
            <ArrowUpRight className='h-4 w-4' />
          </span>
        </div>
      </div>
    </LocalizedLink>
  );
}
