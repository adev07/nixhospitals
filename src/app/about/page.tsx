import {
  Award,
  BadgeCheck,
  Building2,
  Globe2,
  HeartHandshake,
  HeartPulse,
  Hospital,
  Quote,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  Users,
} from 'lucide-react';

import { SmartImage as Image } from '@/components/ui/SmartImage';
import { Button } from '@/components/ui/Button';
import { Footer } from '@/components/marketing/Footer';
import { MainNav } from '@/components/marketing/MainNav';
import { ScheduleCTA } from '@/components/marketing/ScheduleCTA';

export const metadata = {
  title: 'About Us',
  description:
    'Learn about Nix Healthcare — our mission, our founder, the Nix Hospital network, and how we partner to bring world-class care to patients worldwide.',
};

const values = [
  {
    icon: ShieldCheck,
    title: 'Patient First',
    desc: 'Every decision begins and ends with the safety, dignity and outcome of the patient.',
  },
  {
    icon: HeartHandshake,
    title: 'Compassionate Care',
    desc: 'A human touch behind every consultation, every procedure, every recovery.',
  },
  {
    icon: BadgeCheck,
    title: 'Verified Excellence',
    desc: 'Only JCI / NABH accredited hospitals and board-certified specialists on our network.',
  },
  {
    icon: Globe2,
    title: 'Global Access',
    desc: 'Multilingual coordinators and visa-to-recovery concierge for patients across 40+ countries.',
  },
];

const milestones = [
  { val: '80K+', label: 'International patients served' },
  { val: '120+', label: 'Accredited partner hospitals' },
  { val: '40+', label: 'Countries reached' },
  { val: '4.9★', label: 'Average patient rating' },
];

const partnerTypes = [
  {
    icon: Hospital,
    title: 'Hospitals & Clinics',
    desc: 'Multi-specialty hospitals, single-specialty centers and day-care clinics looking to grow international volume.',
  },
  {
    icon: Stethoscope,
    title: 'Doctors & Specialists',
    desc: 'Surgeons and consultants who want a curated stream of pre-screened, ready-to-treat patients.',
  },
  {
    icon: Building2,
    title: 'Travel & Wellness Operators',
    desc: 'Visa, hospitality and wellness brands integrating medical care into their offering.',
  },
  {
    icon: Users,
    title: 'NGO & Corporate Programs',
    desc: 'Insurers, employers and non-profits sponsoring affordable cross-border treatment.',
  },
];

const partnerBenefits = [
  'Verified international patient leads',
  'Dedicated relationship manager',
  'Multilingual coordination & translation',
  'Marketing visibility across our platform',
  'Streamlined billing & documentation',
  'Quality & outcome reporting',
];

export default function AboutPage() {
  return (
    <>
      <MainNav />
      <main>
        {/* ---------- Hero ---------- */}
        <section className='relative overflow-hidden bg-gradient-to-b from-brand-50/40 via-white to-white'>
          <div
            aria-hidden
            className='pointer-events-none absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-brand-200/30 blur-3xl'
          />
          <div className='container-page grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-24'>
            <div className='relative z-10'>
              <span className='inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-700 backdrop-blur-sm'>
                <Sparkles className='h-3.5 w-3.5' />
                About Nix Healthcare
              </span>
              <h1 className='mt-6 text-[40px] leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-[58px]'>
                Healing without
                <br />
                <span className='text-brand-600'>borders.</span>
              </h1>
              <p className='mt-6 max-w-xl text-base leading-relaxed text-ink-500 lg:text-lg'>
                Nix Healthcare is a trusted bridge between patients across the
                world and India&rsquo;s finest hospitals, surgeons and ancient
                healing traditions — built on transparency, accreditation and
                compassion.
              </p>

              <div className='mt-10 grid max-w-lg grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4'>
                {milestones.map((m) => (
                  <div key={m.label}>
                    <div className='text-2xl font-bold tracking-tight text-ink-900'>
                      {m.val}
                    </div>
                    <div className='mt-1 text-xs leading-snug text-ink-500'>
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className='relative'>
              <div className='relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand-50 lg:aspect-[5/6]'>
                <Image
                  src='https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=1200&q=80'
                  alt='Medical team in a modern Indian hospital'
                  fill
                  priority
                  sizes='(min-width: 1024px) 560px, 100vw'
                  className='object-cover'
                />
                <div
                  aria-hidden
                  className='absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-transparent'
                />
              </div>

              <div className='absolute -left-4 top-8 hidden rounded-xl border border-surface-border bg-white px-4 py-3 shadow-lg sm:flex sm:items-center sm:gap-3 lg:-left-8'>
                <div className='flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50'>
                  <Award className='h-5 w-5 text-emerald-600' />
                </div>
                <div>
                  <div className='text-sm font-bold text-ink-900'>
                    JCI · NABH Certified
                  </div>
                  <div className='text-[11px] text-ink-500'>
                    Internationally accredited network
                  </div>
                </div>
              </div>

              <div className='absolute -bottom-4 -right-4 hidden rounded-xl border border-surface-border bg-white px-4 py-3 shadow-lg sm:flex sm:items-center sm:gap-3 lg:-bottom-6 lg:-right-8'>
                <div className='flex h-10 w-10 items-center justify-center rounded-full bg-brand-50'>
                  <HeartPulse className='h-5 w-5 text-brand-600' />
                </div>
                <div>
                  <div className='text-sm font-bold text-ink-900'>
                    80,000+ Lives Touched
                  </div>
                  <div className='text-[11px] text-ink-500'>
                    Across 40+ countries
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- About Us ---------- */}
        <section id='about-us' className='section-pad'>
          <div className='container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start'>
            <div>
              <span className='eyebrow'>Who We Are</span>
              <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
                A new standard for medical travel — honest, guided, end&#8209;to&#8209;end.
              </h2>
              <p className='mt-5 text-[15px] leading-relaxed text-ink-500'>
                Nix Healthcare was founded on a simple belief: world-class
                treatment should not be a privilege of geography. We curate the
                most credible hospitals, vet every doctor, and hand-hold every
                patient — from the first second opinion to the last follow-up
                back home.
              </p>
              <p className='mt-4 text-[15px] leading-relaxed text-ink-500'>
                We blend modern medicine with India&rsquo;s deep-rooted
                wellness traditions — so patients receive not just a procedure,
                but a complete journey of healing, dignity and trust.
              </p>

              <div className='mt-8 grid gap-4 sm:grid-cols-2'>
                <div className='rounded-2xl border border-surface-border bg-white p-5 shadow-sm'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600'>
                    <Target className='h-5 w-5' />
                  </div>
                  <h3 className='mt-4 text-base font-semibold tracking-tight text-ink-900'>
                    Our Mission
                  </h3>
                  <p className='mt-1.5 text-sm leading-relaxed text-ink-500'>
                    Make world-class care accessible, affordable and
                    transparent for every patient, regardless of borders.
                  </p>
                </div>
                <div className='rounded-2xl border border-surface-border bg-white p-5 shadow-sm'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600'>
                    <Globe2 className='h-5 w-5' />
                  </div>
                  <h3 className='mt-4 text-base font-semibold tracking-tight text-ink-900'>
                    Our Vision
                  </h3>
                  <p className='mt-1.5 text-sm leading-relaxed text-ink-500'>
                    To be the world&rsquo;s most trusted gateway to Indian
                    healthcare and wellness — by 2030, serving a million
                    patients globally.
                  </p>
                </div>
              </div>
            </div>

            <div className='grid gap-5 sm:grid-cols-2'>
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div
                    key={v.title}
                    className='group rounded-2xl border border-surface-border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-md'
                  >
                    <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white'>
                      <Icon className='h-5 w-5' />
                    </div>
                    <h3 className='mt-4 text-base font-semibold tracking-tight text-ink-900'>
                      {v.title}
                    </h3>
                    <p className='mt-1.5 text-sm leading-relaxed text-ink-500'>
                      {v.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Founder ---------- */}
        <section id='founder' className='section-pad bg-surface-muted'>
          <div className='container-page'>
            <div className='mx-auto max-w-2xl text-center'>
              <span className='eyebrow'>Meet the Founder</span>
              <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
                Built by a clinician, for patients.
              </h2>
            </div>

            <div className='mt-12 grid gap-10 lg:grid-cols-[420px_1fr] lg:items-center'>
              <div className='relative mx-auto w-full max-w-sm'>
                <div className='relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand-50 shadow-lg'>
                  <Image
                    src='https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80'
                    alt='Dr. Founder of Nix Healthcare'
                    fill
                    sizes='(min-width: 1024px) 420px, 80vw'
                    className='object-cover'
                  />
                </div>
                <div className='absolute -bottom-5 left-6 right-6 rounded-xl border border-surface-border bg-white px-4 py-3 shadow-lg'>
                  <div className='text-sm font-bold text-ink-900'>
                    Dr. Aditya Sharma, MBBS, MS
                  </div>
                  <div className='text-[11px] text-ink-500'>
                    Founder &amp; CEO · 22+ years in healthcare
                  </div>
                </div>
              </div>

              <div className='relative'>
                <Quote
                  aria-hidden
                  className='absolute -top-2 -left-1 h-10 w-10 text-brand-100'
                />
                <p className='relative text-lg leading-relaxed text-ink-700 lg:text-xl'>
                  &ldquo;After two decades inside India&rsquo;s top hospitals, I
                  saw brilliant medicine on one side and overwhelmed patients
                  on the other. Nix Healthcare exists to close that gap — with
                  clarity, dignity and a single trusted hand to hold from
                  enquiry to recovery.&rdquo;
                </p>

                <div className='mt-8 grid gap-5 sm:grid-cols-3'>
                  {[
                    { val: '22+', label: 'Years in healthcare' },
                    { val: '15+', label: 'Hospitals advised' },
                    { val: '10K+', label: 'Patients personally guided' },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className='rounded-xl border border-surface-border bg-white p-4'
                    >
                      <div className='text-2xl font-bold tracking-tight text-ink-900'>
                        {s.val}
                      </div>
                      <div className='mt-1 text-xs text-ink-500'>
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className='mt-8'>
                  <Button variant='outline' size='md'>
                    Read the founder&rsquo;s story
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Nix Hospital ---------- */}
        <section id='nix-hospital' className='section-pad'>
          <div className='container-page'>
            <div className='grid gap-12 lg:grid-cols-2 lg:items-center'>
              <div className='relative order-2 lg:order-1'>
                <div className='relative aspect-[5/4] overflow-hidden rounded-2xl bg-brand-50 shadow-sm'>
                  <Image
                    src='https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80'
                    alt='Nix Hospital exterior'
                    fill
                    sizes='(min-width: 1024px) 560px, 100vw'
                    className='object-cover'
                  />
                </div>
                <div className='absolute -right-4 -bottom-4 hidden rounded-xl border border-surface-border bg-white px-4 py-3 shadow-lg sm:flex sm:items-center sm:gap-3'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-full bg-brand-50'>
                    <Hospital className='h-5 w-5 text-brand-600' />
                  </div>
                  <div>
                    <div className='text-sm font-bold text-ink-900'>
                      350+ Beds · 40 Specialties
                    </div>
                    <div className='text-[11px] text-ink-500'>
                      Multi-super-specialty
                    </div>
                  </div>
                </div>
              </div>

              <div className='order-1 lg:order-2'>
                <span className='eyebrow'>The Nix Hospital</span>
                <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
                  Our flagship — where excellence meets empathy.
                </h2>
                <p className='mt-5 text-[15px] leading-relaxed text-ink-500'>
                  Nix Hospital is the clinical heart of our network — a
                  multi-super-specialty institution equipped with robotic
                  surgery suites, advanced diagnostics, dedicated international
                  patient wings and India&rsquo;s most respected consultants
                  under one roof.
                </p>

                <ul className='mt-8 grid gap-3 sm:grid-cols-2'>
                  {[
                    'JCI & NABH accredited',
                    'Robotic & minimally invasive surgery',
                    '24/7 international patient desk',
                    'On-site Ayurveda & recovery wing',
                    'Multilingual nursing staff',
                    'Insurance & cashless coordination',
                  ].map((f) => (
                    <li
                      key={f}
                      className='flex items-start gap-2.5 text-sm text-ink-700'
                    >
                      <span className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600'>
                        <BadgeCheck className='h-3.5 w-3.5' />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className='mt-8 flex flex-wrap gap-3'>
                  <Button size='md'>Explore Nix Hospital</Button>
                  <Button variant='secondary' size='md'>
                    Book a virtual tour
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Partner With Us ---------- */}
        <section id='partner' className='section-pad bg-surface-muted'>
          <div className='container-page'>
            <div className='mx-auto max-w-2xl text-center'>
              <span className='eyebrow'>Partner With Us</span>
              <h2 className='mt-3 text-3xl tracking-tight text-ink-900 lg:text-[42px]'>
                Grow with India&rsquo;s most trusted medical-travel platform.
              </h2>
              <p className='mt-4 text-[15px] leading-relaxed text-ink-500'>
                Whether you run a hospital, a specialty practice, a travel
                operation or a corporate wellness program — partnering with Nix
                Healthcare gives you direct access to verified international
                patients and the operational backbone to serve them well.
              </p>
            </div>

            <div className='mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
              {partnerTypes.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className='group flex flex-col rounded-2xl border border-surface-border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-md'
                  >
                    <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white'>
                      <Icon className='h-5 w-5' />
                    </div>
                    <h3 className='mt-5 text-base font-semibold tracking-tight text-ink-900'>
                      {p.title}
                    </h3>
                    <p className='mt-1.5 text-sm leading-relaxed text-ink-500'>
                      {p.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className='mt-12 overflow-hidden rounded-3xl border border-surface-border bg-white shadow-sm'>
              <div className='grid gap-0 lg:grid-cols-[1.1fr_1fr]'>
                <div className='p-8 sm:p-10 lg:p-12'>
                  <h3 className='text-2xl tracking-tight text-ink-900 lg:text-[28px]'>
                    What our partners get
                  </h3>
                  <p className='mt-3 text-sm leading-relaxed text-ink-500'>
                    A revenue stream you can measure, a brand presence you can
                    showcase, and a partner team obsessed with patient
                    outcomes.
                  </p>
                  <ul className='mt-7 grid gap-3 sm:grid-cols-2'>
                    {partnerBenefits.map((b) => (
                      <li
                        key={b}
                        className='flex items-start gap-2.5 text-sm text-ink-700'
                      >
                        <span className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600'>
                          <BadgeCheck className='h-3.5 w-3.5' />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className='mt-9 flex flex-wrap gap-3'>
                    <Button size='lg'>Become a Partner</Button>
                    <Button variant='secondary' size='lg'>
                      Download partner deck
                    </Button>
                  </div>
                </div>

                <div
                  className='relative hidden min-h-[320px] lg:block'
                  style={{
                    background:
                      'linear-gradient(135deg, #1E9BD7 0%, #1283C7 50%, #0F7CBF 100%)',
                  }}
                >
                  <div className='absolute inset-0 flex flex-col justify-between p-10 text-white'>
                    <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm'>
                      <HeartHandshake className='h-6 w-6' />
                    </div>
                    <div>
                      <div className='text-4xl font-bold tracking-tight lg:text-5xl'>
                        300+
                      </div>
                      <div className='mt-2 text-sm text-white/85'>
                        Active partners across hospitals, clinics and travel
                        networks — and growing every quarter.
                      </div>
                    </div>
                  </div>
                  <div
                    aria-hidden
                    className='pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl'
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <ScheduleCTA />
      </main>
      <Footer />
    </>
  );
}
