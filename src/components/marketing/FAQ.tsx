'use client';

import { Accordion } from '@/components/ui/Accordion';
import { useHome } from '@/lib/i18n/useHome';

export function FAQ() {
  const home = useHome();
  return (
    <section className='section-pad bg-surface-muted'>
      <div className='container-page'>
        <div className='mx-auto max-w-2xl text-center'>
          <span className='eyebrow'>{home.faq_eyebrow}</span>
          <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
            {home.faq_title}
          </h2>
        </div>

        <div className='mx-auto mt-12 max-w-[800px]'>
          <Accordion items={home.faq} />
        </div>
      </div>
    </section>
  );
}
