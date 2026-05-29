import { ArrowUpRight, Award, BriefcaseMedical, Star } from 'lucide-react';
import Link from 'next/link';

import { Footer } from '@/components/marketing/Footer';
import { MainNav } from '@/components/marketing/MainNav';
import { SmartImage } from '@/components/ui/SmartImage';
import { DOCTORS } from '@/lib/data/doctors';

export const metadata = {
  title: 'Top Doctors & Specialists',
  description:
    'Browse internationally trained specialists across cardiac, oncology, orthopaedics, IVF, and more.',
};

export default function DoctorsPage() {
  return (
    <>
      <MainNav />
      <main>
        <section className='border-b border-surface-border bg-gradient-to-b from-brand-50/40 via-white to-white'>
          <div className='container-page flex flex-col items-start gap-6 py-10 lg:flex-row lg:items-end lg:justify-between lg:py-14'>
            <div className='max-w-2xl'>
              <span className='inline-flex items-center rounded-full border border-brand-100 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-700'>
                Our Specialists
              </span>
              <h1 className='mt-4 text-3xl tracking-tight text-ink-900 sm:text-4xl lg:text-[44px]'>
                Meet India&apos;s most trusted{' '}
                <span className='text-brand-600'>medical specialists</span>
              </h1>
              <p className='mt-3 text-sm leading-relaxed text-ink-500 lg:text-base'>
                500+ internationally trained doctors, each with a verified track
                record of outcomes across 140+ countries of patients served.
              </p>
            </div>
            <div className='flex shrink-0 flex-wrap gap-6 text-sm'>
              <div>
                <div className='text-2xl font-bold tracking-tight text-ink-900'>500+</div>
                <div className='text-xs text-ink-500'>Specialists</div>
              </div>
              <div>
                <div className='text-2xl font-bold tracking-tight text-ink-900'>140+</div>
                <div className='text-xs text-ink-500'>Countries served</div>
              </div>
              <div>
                <div className='text-2xl font-bold tracking-tight text-ink-900'>80k+</div>
                <div className='text-xs text-ink-500'>Patients/yr</div>
              </div>
            </div>
          </div>
        </section>

        <section className='container-page py-10 lg:py-14'>
          <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {DOCTORS.map((d) => (
              <Link
                key={d.slug}
                href={`/doctors/${d.slug}`}
                className='group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl'
              >
                <div className='relative aspect-[4/5] w-full overflow-hidden bg-brand-50'>
                  <SmartImage
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes='(min-width: 1280px) 280px, (min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw'
                    className='object-cover transition-transform duration-500 group-hover:scale-105'
                  />
                </div>
                <div className='flex flex-1 flex-col p-4'>
                  <div className='flex items-start justify-between gap-2'>
                    <h3 className='text-base font-semibold tracking-tight text-ink-900'>
                      {d.name}
                    </h3>
                    <span className='inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700'>
                      <Star className='h-3 w-3 fill-amber-400 text-amber-400' />
                      {d.rating.toFixed(1)}
                    </span>
                  </div>

                  <p className='mt-1 line-clamp-1 text-xs text-brand-600'>
                    {d.specialty}
                  </p>
                  <p className='line-clamp-1 text-xs text-ink-500'>
                    {d.hospital}
                  </p>

                  <span className='mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700'>
                    <Award className='h-3 w-3' />
                    {d.topAward}
                  </span>

                  <div className='mt-3 flex items-center gap-3 text-[11px] text-ink-500'>
                    <span className='inline-flex items-center gap-1'>
                      <BriefcaseMedical className='h-3.5 w-3.5 text-brand-600' />
                      <span className='font-semibold text-ink-700'>{d.exp}</span>{' '}
                      yrs exp
                    </span>
                    <span className='h-3 w-px bg-surface-border' />
                    <span className='font-semibold text-ink-700'>{d.surgeries}</span>{' '}
                    surgeries
                  </div>

                  <div className='mt-auto flex items-end justify-between border-t border-surface-border pt-3'>
                    <div>
                      <div className='text-[10px] font-medium uppercase tracking-wider text-ink-400'>
                        Consult fee
                      </div>
                      <div className='mt-0.5 text-lg font-bold tracking-tight text-ink-900'>
                        {d.consultFee}
                      </div>
                    </div>
                    <span
                      aria-hidden
                      className='flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white'
                    >
                      <ArrowUpRight className='h-4 w-4' />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
