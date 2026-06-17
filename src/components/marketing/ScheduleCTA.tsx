import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function ScheduleCTA() {
  return (
    <section className='py-16 lg:py-20'>
      <div className='container-page'>
        <div
          className='relative overflow-hidden rounded-3xl px-8 py-14 sm:px-12 lg:px-20 lg:py-20'
          style={{
            background:
              'linear-gradient(135deg, #1E9BD7 0%, #1283C7 50%, #0F7CBF 100%)',
          }}
        >
          {/* Stethoscope image — hand enters from the top edge, drops down the right */}
          <div className='pointer-events-none absolute -top-8 bottom-0 right-0 hidden w-[68%] sm:block lg:w-[72%]'>
            <Image
              src='/images/ChatGPT.png'
              alt=''
              fill
              sizes='(min-width: 1024px) 900px, 68vw'
              className='object-contain object-top'
              priority={false}
            />
          </div>

          <div className='relative max-w-2xl'>
            <h2 className='text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[48px]'>
              Start Your Treatment Journey with Nix Hospital
            </h2>
            <p className='mt-6 max-w-xl text-base leading-relaxed text-white/85 lg:text-lg'>
              Whether you are seeking neurosurgery, cancer treatment, heart
              surgery, orthopaedic care, organ transplantation, IVF treatment,
              ENT surgery, urology treatment, or specialized paediatric care,
              Nix Hospital is committed to delivering trusted medical care with
              compassion and excellence.
            </p>
            <p className='mt-4 max-w-xl text-base leading-relaxed text-white/85 lg:text-lg'>
              Contact our international patient team today and discover why
              patients from CIS countries choose Nix Hospital as their preferred
              healthcare destination in India.
            </p>

            <button
              type='button'
              className='group mt-10 inline-flex items-center gap-2 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-semibold text-ink-900 transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent'
            >
              Make a Schedule
              <span className='flex h-10 w-10 items-center justify-center rounded-full bg-ink-900 text-white transition-transform group-hover:translate-x-0.5'>
                <ArrowRight className='h-4 w-4' />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
