'use client';

import { ArrowRight, Phone } from 'lucide-react';
import { SmartImage as Image } from '@/components/ui/SmartImage';

import { Button } from '@/components/ui/Button';
import { useHome } from '@/lib/i18n/useHome';

export function FinalCTA() {
  const home = useHome();
  return (
    <section className='section-pad'>
      <div className='container-page'>
        <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 px-6 py-16 lg:px-16 lg:py-20'>
          {/* Background image */}
          <Image
            src='https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&w=1600&q=80'
            alt=''
            fill
            sizes='100vw'
            className='absolute inset-0 -z-10 object-cover opacity-20'
          />
          <div
            aria-hidden
            className='pointer-events-none absolute -bottom-32 -right-32 h-[400px] w-[400px] rounded-full bg-brand-500/30 blur-3xl'
          />

          <div className='relative mx-auto max-w-3xl text-center'>
            <h2 className='text-4xl tracking-tight text-white lg:text-[52px]'>
              {home.cta_title}
            </h2>
            <p className='mt-5 text-base leading-relaxed text-white/80 lg:text-lg'>
              {home.cta_sub}
            </p>
            <div className='mt-10 flex flex-wrap justify-center gap-3'>
              <Button
                size='lg'
                className='bg-white text-brand-700 hover:bg-brand-50'
              >
                {home.cta_btn1}
                <ArrowRight className='h-4 w-4' />
              </Button>
              <Button
                size='lg'
                variant='ghost'
                className='border border-white/30 bg-transparent text-white hover:bg-white/10'
              >
                <Phone className='h-4 w-4' />
                {home.cta_btn2}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
