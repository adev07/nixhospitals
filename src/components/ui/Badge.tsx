import * as React from 'react';

import { cn } from '@/lib/utils';

type Tone = 'brand' | 'amber' | 'teal' | 'success' | 'danger' | 'neutral';

const tones: Record<Tone, string> = {
  brand: 'bg-brand-50 text-brand-700',
  amber: 'bg-amber-50 text-amber-700',
  teal: 'bg-teal-50 text-teal-700',
  success: 'bg-emerald-50 text-emerald-700',
  danger: 'bg-rose-50 text-rose-700',
  neutral: 'bg-surface-muted text-ink-500 border border-surface-border',
};

export function Badge({
  tone = 'brand',
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
