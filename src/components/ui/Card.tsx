import * as React from 'react';

import { cn } from '@/lib/utils';

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-xl border border-surface-border bg-white p-6 transition-colors duration-200 hover:border-brand-200',
        className,
      )}
      {...props}
    />
  );
}
