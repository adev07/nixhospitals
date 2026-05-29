import { cn } from '@/lib/utils';

export function SectionHeader({
  eyebrow,
  title,
  sub,
  align = 'center',
  className,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: 'center' | 'left';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' && 'mx-auto max-w-2xl text-center',
        align === 'left' && 'max-w-2xl',
        className,
      )}
    >
      <span className='eyebrow'>{eyebrow}</span>
      <h2 className='text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
        {title}
      </h2>
      {sub && (
        <p className='text-[15px] leading-relaxed text-ink-500'>{sub}</p>
      )}
    </div>
  );
}
