import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';

export function Logo({
  className,
  variant = 'default',
}: {
  className?: string;
  variant?: 'default' | 'compact';
}) {
  return (
    <Link
      href='/'
      aria-label='Nix Healthcare — Heal in India'
      className={cn('inline-flex items-center', className)}
    >
      <Image
        src='/images/logo/NixHealthcareMainLogo.png'
        alt='Nix Healthcare'
        width={620}
        height={180}
        priority
        className={cn(
          'w-auto',
          variant === 'compact' ? 'h-7' : 'h-9 lg:h-10',
        )}
      />
    </Link>
  );
}
