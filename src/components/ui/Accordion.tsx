'use client';

import { ChevronDown } from 'lucide-react';
import * as React from 'react';

import { cn } from '@/lib/utils';

export interface AccordionItem {
  q: string;
  a: string;
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <div className='divide-y divide-surface-border border-y border-surface-border'>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type='button'
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className='flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2'
            >
              <span className='text-lg text-ink-900'>{item.q}</span>
              <ChevronDown
                className={cn(
                  'h-5 w-5 shrink-0 text-ink-500 transition-transform duration-200',
                  isOpen && 'rotate-180 text-brand-600',
                )}
              />
            </button>
            <div
              className={cn(
                'grid transition-all duration-200',
                isOpen
                  ? 'grid-rows-[1fr] pb-6 opacity-100'
                  : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className='overflow-hidden'>
                <p className='text-[15px] leading-relaxed text-ink-500'>
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
