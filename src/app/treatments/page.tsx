import { Footer } from '@/components/marketing/Footer';
import { MainNav } from '@/components/marketing/MainNav';
import { TreatmentCard } from '@/components/marketing/TreatmentCard';
import { home } from '@/lib/data/home';

export const metadata = {
  title: 'Treatments & Procedures',
  description:
    'Cardiac, orthopaedic, oncology, IVF, Ayurveda and more — world-class care at 60–85% savings.',
};

export default function TreatmentsPage() {
  return (
    <>
      <MainNav />
      <main>
        <section className='border-b border-surface-border bg-gradient-to-b from-brand-50/40 via-white to-white'>
          <div className='container-page flex flex-col items-start gap-6 py-10 lg:flex-row lg:items-end lg:justify-between lg:py-14'>
            <div className='max-w-2xl'>
              <span className='inline-flex items-center rounded-full border border-brand-100 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-700'>
                {home.treatments_eyebrow}
              </span>
              <h1 className='mt-4 text-3xl tracking-tight text-ink-900 sm:text-4xl lg:text-[44px]'>
                {home.treatments_title}
              </h1>
              <p className='mt-3 text-sm leading-relaxed text-ink-500 lg:text-base'>
                {home.treatments_sub}
              </p>
            </div>
            <div className='flex shrink-0 flex-wrap gap-6 text-sm'>
              <div>
                <div className='text-2xl font-bold tracking-tight text-ink-900'>{home.treatments.length}</div>
                <div className='text-xs text-ink-500'>Specialities</div>
              </div>
              <div>
                <div className='text-2xl font-bold tracking-tight text-ink-900'>
                  {home.treatments.reduce((a, t) => a + (t.procedures ?? 0), 0)}+
                </div>
                <div className='text-xs text-ink-500'>Procedures</div>
              </div>
              <div>
                <div className='text-2xl font-bold tracking-tight text-ink-900'>
                  {home.treatments.reduce((a, t) => a + (t.doctors ?? 0), 0)}+
                </div>
                <div className='text-xs text-ink-500'>Specialists</div>
              </div>
            </div>
          </div>
        </section>

        <section className='container-page py-10 lg:py-14'>
          <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {home.treatments.map((t) => (
              <TreatmentCard key={t.name} t={t} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
