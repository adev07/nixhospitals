import { cn } from '@/lib/utils';

/**
 * Standardised section wrapper used across the home page.
 * Enforces consistent padding, alternating backgrounds and an optional
 * soft brand glow so every section shares the same visual rhythm.
 */
export function Section({
  id,
  tone = 'light',
  glow,
  className,
  children,
}: {
  id?: string;
  tone?: 'light' | 'muted';
  glow?: 'left' | 'right' | 'none';
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        'section-pad relative overflow-hidden',
        tone === 'light' ? 'bg-white' : 'bg-surface-muted',
        className,
      )}
    >
      {glow && glow !== 'none' && (
        <div
          aria-hidden
          className={cn(
            'pointer-events-none absolute -top-32 h-[440px] w-[440px] rounded-full bg-brand-50/60 blur-3xl',
            glow === 'left' ? '-left-24' : '-right-24',
          )}
        />
      )}
      <div className='container-page relative'>{children}</div>
    </section>
  );
}

/**
 * Standardised section heading: eyebrow + title + optional subtitle.
 * Identical sizing everywhere for a uniform look.
 */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = 'center',
  className,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  align?: 'center' | 'left';
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === 'center' && 'mx-auto max-w-3xl text-center',
        align === 'left' && 'max-w-2xl',
        className,
      )}
    >
      {eyebrow && <span className='eyebrow'>{eyebrow}</span>}
      <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
        {title}
      </h2>
      {sub && (
        <p className='mt-4 text-[15px] leading-relaxed text-ink-500 lg:text-base'>
          {sub}
        </p>
      )}
    </div>
  );
}
