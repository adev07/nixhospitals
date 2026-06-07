'use client';

import { ChevronDown } from 'lucide-react';
import * as React from 'react';

import { useHome } from '@/lib/i18n/useHome';

import { Section } from './Section';

export function WhyChooseUs() {
  const home = useHome();
  const [expanded, setExpanded] = React.useState(false);
  const [lead, ...rest] = home.intro_paras;

  return (
    <Section tone='light' glow='right'>
      {/* Heading + lead */}
      <div className='mx-auto max-w-3xl text-center'>
        <span className='eyebrow'>{home.why_eyebrow}</span>
        <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
          {home.intro_title}
        </h2>
        <p className='mt-5 text-base leading-relaxed text-ink-700'>
          {home.why_intro}
        </p>
        <p className='mt-4 text-[15px] leading-relaxed text-ink-500'>{lead}</p>

        {expanded && (
          <div className='mt-4 space-y-4 text-left sm:text-center'>
            {rest.map((para, i) => (
              <p key={i} className='text-[15px] leading-relaxed text-ink-500'>
                {para}
              </p>
            ))}
          </div>
        )}

        {rest.length > 0 && (
          <button
            type='button'
            onClick={() => setExpanded((v) => !v)}
            className='mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-600'
          >
            {expanded ? 'Show less' : 'Read more'}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        )}
      </div>

      {/* Stat strip */}
      <div className='mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-surface-border bg-surface-border lg:grid-cols-4'>
        {home.stats.map((s) => (
          <div
            key={s.label}
            className='flex flex-col items-center justify-center bg-white px-4 py-6 text-center'
          >
            <div className='text-2xl font-bold tracking-tight text-brand-600 lg:text-3xl'>
              {s.val}
            </div>
            <div className='mt-1 text-xs leading-snug text-ink-500'>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Closing highlight */}
      <div className='mt-12 rounded-2xl border border-brand-100 bg-brand-50/50 px-6 py-6 sm:px-10'>
        <p className='text-center text-base leading-relaxed text-ink-700'>
          {home.why_outro}
        </p>
      </div>
    </Section>
  );
}
