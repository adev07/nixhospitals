'use client';

import Link, { LinkProps } from 'next/link';
import * as React from 'react';

import { useLocalizedHref } from '@/lib/i18n/useHome';

export type LocalizedLinkProps = Omit<LinkProps, 'href'> & {
  href: string;
  children?: React.ReactNode;
  className?: string;
} & Omit<React.ComponentPropsWithoutRef<'a'>, 'href'>;

/**
 * Drop-in replacement for next/link that prefixes internal hrefs with the
 * active language (English stays unprefixed). External links, anchors, and
 * mail/tel hrefs are passed through unchanged.
 */
const LocalizedLink = React.forwardRef<HTMLAnchorElement, LocalizedLinkProps>(
  ({ href, children, ...rest }, ref) => {
    const localize = useLocalizedHref();
    return (
      <Link href={localize(href)} ref={ref} {...rest}>
        {children}
      </Link>
    );
  },
);

LocalizedLink.displayName = 'LocalizedLink';

export default LocalizedLink;
