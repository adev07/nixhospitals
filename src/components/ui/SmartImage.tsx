'use client';

import Image, { ImageProps } from 'next/image';
import * as React from 'react';

import { cn } from '@/lib/utils';

/**
 * next/image wrapper with a shimmer skeleton while loading and a graceful
 * fallback (brand-tinted placeholder) on error. Use anywhere a remote image
 * may be slow or missing.
 */
export function SmartImage({
  className,
  onLoad,
  onError,
  alt,
  ...props
}: ImageProps) {
  const [status, setStatus] = React.useState<'loading' | 'ready' | 'error'>(
    'loading',
  );

  return (
    <>
      {status !== 'ready' && (
        <div
          aria-hidden
          className={cn(
            'absolute inset-0 overflow-hidden bg-brand-50',
            status === 'loading' &&
              'before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.6s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/60 before:to-transparent',
          )}
        />
      )}
      <Image
        {...props}
        alt={alt}
        className={cn(
          'transition-opacity duration-300',
          status === 'ready' ? 'opacity-100' : 'opacity-0',
          className,
        )}
        onLoad={(e) => {
          setStatus('ready');
          onLoad?.(e);
        }}
        onError={(e) => {
          setStatus('error');
          onError?.(e);
        }}
      />
    </>
  );
}
