'use client';

import {
  Activity,
  ArrowRight,
  Award,
  Baby,
  CheckCircle,
  Cpu,
  FileText,
  Globe,
  GraduationCap,
  MapPin,
  MessageCircle,
  Newspaper,
  Star,
  Trophy,
} from 'lucide-react';
import Link from 'next/link';
import * as React from 'react';

import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import {
  DOCTOR_TABS,
  DoctorRecord,
  getSimilarDoctors,
} from '@/lib/data/doctors';
import { cn } from '@/lib/utils';

const highlightIconMap = {
  Trophy,
  Baby,
  Cpu,
  GraduationCap,
  Newspaper,
  Globe,
} as const;

type Tab = (typeof DOCTOR_TABS)[number];

function Stars({ n }: { n: number }) {
  return (
    <div className='inline-flex items-center gap-0.5 text-amber-400'>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={cn(
            'h-3.5 w-3.5',
            s <= n ? 'fill-amber-400' : 'fill-none stroke-amber-300',
          )}
        />
      ))}
    </div>
  );
}

export function DoctorClient({ doctor }: { doctor: DoctorRecord }) {
  const [tab, setTab] = React.useState<Tab>('Overview');
  const similar = getSimilarDoctors(doctor);

  return (
    <>
      {/* Hero */}
      <section className='border-b border-surface-border bg-white'>
        <div className='container-page py-10'>
          <nav className='mb-4 flex flex-wrap items-center gap-1.5 text-xs text-ink-500'>
            <Link href='/' className='hover:text-brand-700'>
              Home
            </Link>
            <span>/</span>
            <Link href='/#doctors' className='hover:text-brand-700'>
              Doctors
            </Link>
            <span>/</span>
            <span className='text-ink-700'>{doctor.name}</span>
          </nav>

          <div className='flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8'>
            <div className='relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-brand-50 lg:h-28 lg:w-28'>
              <SmartImage
                src={doctor.image}
                alt={doctor.name}
                fill
                sizes='112px'
                className='object-cover'
              />
            </div>

            <div className='min-w-0 flex-1'>
              <h1 className='text-3xl tracking-tight text-ink-900 lg:text-4xl'>
                {doctor.name}
              </h1>
              <p className='mt-1 text-sm italic text-ink-500'>{doctor.title}</p>
              <p className='mt-1 text-base font-semibold text-brand-700'>
                {doctor.designation}
              </p>
              <div className='mt-3 flex flex-wrap items-center gap-4 text-sm text-ink-500'>
                <span className='inline-flex items-center gap-1.5'>
                  <Activity className='h-4 w-4 text-brand-600' />
                  {doctor.hospital}
                </span>
                <span className='inline-flex items-center gap-1.5'>
                  <MapPin className='h-4 w-4 text-brand-600' />
                  {doctor.city}
                </span>
              </div>

              <div className='mt-4 flex flex-wrap gap-2'>
                <span className='inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700'>
                  {doctor.specialty}
                </span>
                <span className='inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700'>
                  <CheckCircle className='h-3 w-3' />
                  Verified
                </span>
                <span className='inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700'>
                  <Award className='h-3 w-3' />
                  {doctor.topAward}
                </span>
                <span className='inline-flex items-center rounded-full border border-surface-border bg-white px-2.5 py-0.5 text-xs text-ink-700'>
                  {doctor.countries}
                </span>
              </div>

              <div className='mt-3 text-xs text-ink-500'>
                Languages: {doctor.languages.join(', ')}
              </div>
            </div>

            <div className='w-full shrink-0 rounded-xl border border-surface-border bg-surface-muted p-5 text-center lg:w-36'>
              <div className='text-4xl font-bold leading-none text-brand-700'>
                {doctor.rating.toFixed(1)}
              </div>
              <div className='mt-2 flex justify-center'>
                <Stars n={5} />
              </div>
              <div className='mt-2 text-xs text-ink-500'>
                {doctor.reviews} reviews
              </div>
            </div>
          </div>

          {/* Stat strip */}
          <div className='mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-surface-border bg-surface-border sm:grid-cols-3 lg:grid-cols-6'>
            {[
              [`${doctor.exp} yrs`, 'Experience'],
              [doctor.surgeries, 'Surgeries'],
              [doctor.consultFee, 'Consult Fee'],
              [doctor.videoFee, 'Video Fee'],
              [doctor.waitTime, 'Wait Time'],
              [doctor.response, 'Response'],
            ].map(([v, l]) => (
              <div key={l} className='bg-white p-4 text-center'>
                <div className='text-base font-bold text-ink-900'>{v}</div>
                <div className='mt-0.5 text-[11px] text-ink-500'>{l}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className='mt-8 -mx-2 flex gap-1 overflow-x-auto border-b border-surface-border px-2'>
            {DOCTOR_TABS.map((t) => (
              <button
                key={t}
                type='button'
                onClick={() => setTab(t)}
                className={cn(
                  'whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors',
                  tab === t
                    ? 'border-brand-600 text-brand-700'
                    : 'border-transparent text-ink-500 hover:text-ink-900',
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className='bg-surface-muted py-10 lg:py-14'>
        <div className='container-page grid gap-8 lg:grid-cols-[1fr_300px]'>
          <div className='min-w-0 space-y-6'>
            {tab === 'Overview' && <OverviewTab doctor={doctor} />}
            {tab === 'Experience & Education' && <ExperienceTab doctor={doctor} />}
            {tab === 'Treatments' && (
              <TreatmentsTab
                doctor={doctor}
                onBook={() => setTab('Book Appointment')}
              />
            )}
            {tab === 'Reviews' && <ReviewsTab doctor={doctor} />}
            {tab === 'Publications' && <PublicationsTab doctor={doctor} />}
            {tab === 'Book Appointment' && <BookTab doctor={doctor} />}
          </div>

          <SimilarSidebar doctor={doctor} similar={similar} />
        </div>
      </section>
    </>
  );
}

function OverviewTab({ doctor }: { doctor: DoctorRecord }) {
  return (
    <>
      <div className='rounded-xl border border-surface-border bg-white p-6'>
        <h2 className='text-lg text-ink-900'>About {doctor.name}</h2>
        {doctor.about.map((p, i) => (
          <p
            key={i}
            className='mt-3 text-[15px] leading-relaxed text-ink-500'
          >
            {p}
          </p>
        ))}
      </div>

      <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
        {doctor.highlights.map((h) => {
          const Icon = highlightIconMap[h.icon];
          return (
            <div
              key={h.title}
              className='flex gap-3 rounded-xl border border-surface-border bg-white p-4'
            >
              <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600'>
                <Icon className='h-4 w-4' />
              </div>
              <div>
                <div className='text-sm font-semibold leading-tight text-ink-900'>
                  {h.title}
                </div>
                <div className='mt-0.5 text-xs text-ink-500'>{h.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className='rounded-xl border border-surface-border bg-white p-6'>
        <h3 className='text-lg text-ink-900'>Awards & Recognitions</h3>
        <ul className='mt-4 divide-y divide-surface-border'>
          {doctor.awards.map((a) => (
            <li
              key={a.name}
              className='flex items-center gap-4 py-3 first:pt-0 last:pb-0'
            >
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-700'>
                <Award className='h-5 w-5' />
              </div>
              <div className='flex-1'>
                <div className='text-sm font-semibold text-ink-900'>
                  {a.name}
                </div>
                <div className='text-xs text-ink-500'>{a.body}</div>
              </div>
              <span className='inline-flex items-center rounded-full bg-surface-muted px-2.5 py-0.5 text-xs font-semibold text-ink-700'>
                {a.year}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className='rounded-xl border border-surface-border bg-white p-6'>
        <h3 className='text-lg text-ink-900'>Conditions Treated</h3>
        <div className='mt-3 flex flex-wrap gap-2'>
          {doctor.conditions.map((c) => (
            <span
              key={c}
              className='inline-flex items-center rounded-full border border-surface-border bg-surface-muted px-3 py-1 text-xs text-ink-700'
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

function ExperienceTab({ doctor }: { doctor: DoctorRecord }) {
  return (
    <>
      <div className='rounded-xl border border-surface-border bg-white p-6'>
        <h2 className='text-lg text-ink-900'>Work Experience</h2>
        <p className='mt-1 text-xs text-ink-500'>
          Clinical positions over {doctor.exp} years.
        </p>
        <ol className='relative mt-6 space-y-6 border-l border-brand-100 pl-6'>
          {doctor.experience.map((e) => (
            <li key={e.role}>
              <span
                className={cn(
                  'absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full ring-4 ring-surface-muted',
                  e.current ? 'bg-brand-600' : 'bg-brand-200',
                )}
              />
              <div className='flex flex-wrap items-start justify-between gap-2'>
                <div>
                  <div className='text-sm font-semibold text-ink-900'>
                    {e.role}
                  </div>
                  <div className='mt-0.5 text-xs text-ink-500'>{e.place}</div>
                </div>
                <span
                  className={cn(
                    'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                    e.current
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-surface-muted text-ink-500',
                  )}
                >
                  {e.period}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className='rounded-xl border border-surface-border bg-white p-6'>
        <h2 className='text-lg text-ink-900'>Education & Training</h2>
        <ul className='mt-4 divide-y divide-surface-border'>
          {doctor.education.map((ed) => (
            <li
              key={ed.degree}
              className='flex items-center gap-4 py-3 first:pt-0 last:pb-0'
            >
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700'>
                <GraduationCap className='h-5 w-5' />
              </div>
              <div className='flex-1'>
                <div className='text-sm font-semibold text-ink-900'>
                  {ed.degree}
                </div>
                <div className='text-xs text-ink-500'>{ed.inst}</div>
              </div>
              <span className='inline-flex items-center rounded-full bg-surface-muted px-2.5 py-0.5 text-xs font-semibold text-ink-700'>
                {ed.year}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className='rounded-xl border border-surface-border bg-white p-6'>
        <h2 className='text-lg text-ink-900'>Professional Memberships</h2>
        <ul className='mt-4 grid gap-2 sm:grid-cols-2'>
          {doctor.memberships.map((m) => (
            <li
              key={m}
              className='flex items-start gap-2 rounded-lg border border-brand-100 bg-brand-50/50 p-3 text-xs text-ink-700'
            >
              <CheckCircle className='mt-0.5 h-4 w-4 shrink-0 text-brand-600' />
              {m}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function TreatmentsTab({
  doctor,
  onBook,
}: {
  doctor: DoctorRecord;
  onBook: () => void;
}) {
  return (
    <div className='overflow-hidden rounded-xl border border-surface-border bg-white'>
      <div className='border-b border-surface-border p-5'>
        <h2 className='text-lg text-ink-900'>Treatments & Procedures</h2>
        <p className='mt-1 text-xs text-ink-500'>
          {doctor.treatments.length} procedures with verified success rates.
        </p>
      </div>
      <div className='overflow-x-auto'>
        <table className='w-full min-w-[640px] text-sm'>
          <thead className='bg-surface-muted text-left text-xs uppercase tracking-wider text-ink-500'>
            <tr>
              <th className='px-5 py-3 font-semibold'>Procedure</th>
              <th className='px-5 py-3 font-semibold'>Cost</th>
              <th className='px-5 py-3 font-semibold'>Success Rate</th>
              <th className='px-5 py-3 font-semibold'>Volume</th>
              <th className='px-5 py-3' />
            </tr>
          </thead>
          <tbody>
            {doctor.treatments.map((t) => (
              <tr
                key={t.name}
                className='border-b border-surface-border last:border-none hover:bg-surface-muted'
              >
                <td className='px-5 py-4'>
                  <div className='flex items-center gap-2'>
                    <span className='font-semibold text-ink-900'>{t.name}</span>
                    {t.popular && (
                      <span className='inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700'>
                        Popular
                      </span>
                    )}
                  </div>
                </td>
                <td className='px-5 py-4 font-semibold text-ink-900'>{t.cost}</td>
                <td className='px-5 py-4'>
                  <div className='flex items-center gap-2'>
                    <div className='h-1.5 w-20 overflow-hidden rounded-full bg-surface-border'>
                      <div
                        className='h-full bg-brand-600'
                        style={{ width: `${t.success}%` }}
                      />
                    </div>
                    <span className='text-xs font-semibold text-ink-900'>
                      {t.success}%
                    </span>
                  </div>
                </td>
                <td className='px-5 py-4 text-ink-500'>{t.vol}</td>
                <td className='whitespace-nowrap px-5 py-4 text-right'>
                  <Button size='sm' onClick={onBook} className='whitespace-nowrap'>
                    Get Quote
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ReviewsTab({ doctor }: { doctor: DoctorRecord }) {
  return (
    <>
      <div className='rounded-xl border border-surface-border bg-white p-6'>
        <div className='flex flex-wrap items-center gap-6'>
          <div>
            <div className='text-5xl font-bold text-brand-700'>
              {doctor.rating.toFixed(1)}
            </div>
            <Stars n={5} />
            <div className='mt-1 text-xs text-ink-500'>
              {doctor.reviews} verified patients
            </div>
          </div>
          <div className='flex-1 min-w-[200px] space-y-2'>
            {[5, 4, 3, 2, 1].map((star, i) => (
              <div key={star} className='flex items-center gap-2 text-xs'>
                <span className='w-2 text-ink-500'>{star}</span>
                <Star className='h-3 w-3 fill-amber-400 text-amber-400' />
                <div className='h-1.5 flex-1 overflow-hidden rounded-full bg-surface-border'>
                  <div
                    className='h-full bg-amber-400'
                    style={{ width: `${[93, 5, 1, 0.5, 0.5][i]}%` }}
                  />
                </div>
                <span className='w-8 text-right text-ink-400'>
                  {['93%', '5%', '1%', '—', '—'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {doctor.reviewsList.map((r) => (
        <article
          key={r.name}
          className='rounded-xl border border-surface-border bg-white p-6'
        >
          <div className='flex items-start justify-between gap-3'>
            <div className='flex items-center gap-3'>
              <div className='flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700'>
                {r.initials}
              </div>
              <div>
                <div className='text-sm font-semibold text-ink-900'>
                  {r.name}
                </div>
                <div className='text-xs text-ink-500'>{r.country}</div>
              </div>
            </div>
            <div className='text-right'>
              <Stars n={r.rating} />
              <div className='mt-1 text-xs text-ink-500'>{r.date}</div>
            </div>
          </div>
          <div className='mt-3 flex flex-wrap gap-2'>
            <span className='inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-medium text-brand-700'>
              Treatment: {r.treatment}
            </span>
            <span className='inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700'>
              <CheckCircle className='h-3 w-3' />
              Verified
            </span>
          </div>
          <p className='mt-4 text-[15px] italic leading-relaxed text-ink-700'>
            “{r.text}”
          </p>
          <button className='mt-4 inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-white px-3 py-1 text-xs text-ink-500 hover:text-ink-900'>
            Helpful ({r.helpful})
          </button>
        </article>
      ))}
    </>
  );
}

function PublicationsTab({ doctor }: { doctor: DoctorRecord }) {
  return (
    <div className='rounded-xl border border-surface-border bg-white p-6'>
      <h2 className='text-lg text-ink-900'>Research & Publications</h2>
      <p className='mt-1 text-xs text-ink-500'>
        Selected peer-reviewed papers. {doctor.publications.length} of many.
      </p>
      <ul className='mt-5 divide-y divide-surface-border'>
        {doctor.publications.map((p) => (
          <li
            key={p.title}
            className='flex items-start gap-4 py-4 first:pt-0 last:pb-0'
          >
            <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700'>
              <FileText className='h-4 w-4' />
            </div>
            <div className='flex-1'>
              <div className='text-sm font-semibold leading-snug text-ink-900'>
                {p.title}
              </div>
              <div className='mt-1 text-xs text-ink-500'>
                <em>{p.journal}</em> · {p.year}
              </div>
            </div>
            <a
              href='#'
              className='shrink-0 text-xs font-medium text-brand-600 hover:text-brand-700'
            >
              View →
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BookTab({ doctor }: { doctor: DoctorRecord }) {
  const [type, setType] = React.useState<'inperson' | 'video'>('inperson');
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({
    name: '',
    phone: '',
    country: '',
    date: '',
    notes: '',
  });

  if (submitted) {
    return (
      <div className='rounded-xl border border-emerald-200 bg-white p-10 text-center'>
        <div className='mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700'>
          <CheckCircle className='h-6 w-6' />
        </div>
        <h3 className='mt-4 text-xl text-ink-900'>Appointment Requested</h3>
        <p className='mx-auto mt-2 max-w-md text-sm text-ink-500'>
          Our International Patient Services team will confirm your{' '}
          {type === 'video' ? 'video call' : 'in-person'} appointment within 1
          hour via WhatsApp.
        </p>
        <Button
          variant='secondary'
          className='mt-5'
          onClick={() => setSubmitted(false)}
        >
          Book Another
        </Button>
      </div>
    );
  }

  return (
    <div className='rounded-xl border border-surface-border bg-white p-6'>
      <h2 className='text-lg text-ink-900'>Book a Consultation</h2>
      <p className='mt-1 text-xs text-ink-500'>
        Choose type, fill in your details. We&apos;ll confirm within 1 hour.
      </p>

      <div className='mt-5 grid gap-3 sm:grid-cols-2'>
        {(
          [
            {
              id: 'inperson',
              label: 'In-Person',
              fee: doctor.consultFee,
              sub: doctor.hospital,
            },
            {
              id: 'video',
              label: 'Video Call',
              fee: doctor.videoFee,
              sub: 'Online consultation',
            },
          ] as const
        ).map((opt) => (
          <button
            key={opt.id}
            type='button'
            onClick={() => setType(opt.id)}
            className={cn(
              'rounded-lg border-2 p-4 text-left transition-colors',
              type === opt.id
                ? 'border-brand-500 bg-brand-50'
                : 'border-surface-border bg-white hover:border-brand-200',
            )}
          >
            <div className='text-sm font-semibold text-ink-900'>
              {opt.label}
            </div>
            <div className='mt-1 text-base font-bold text-brand-700'>
              {opt.fee}
            </div>
            <div className='text-[11px] text-ink-500'>{opt.sub}</div>
          </button>
        ))}
      </div>

      <div className='mt-5 grid gap-3 sm:grid-cols-2'>
        {(
          [
            { key: 'name', label: 'Patient Name', type: 'text', placeholder: 'Full name' },
            { key: 'phone', label: 'Phone / WhatsApp', type: 'tel', placeholder: '+1 234 567 8900' },
            { key: 'country', label: 'Country', type: 'text', placeholder: 'United Kingdom' },
            { key: 'date', label: 'Preferred Date', type: 'date', placeholder: '' },
          ] as const
        ).map((f) => (
          <div key={f.key}>
            <label className='text-xs font-medium uppercase tracking-wider text-ink-500'>
              {f.label} *
            </label>
            <input
              type={f.type}
              placeholder={f.placeholder}
              value={form[f.key]}
              onChange={(e) =>
                setForm({ ...form, [f.key]: e.target.value })
              }
              className='mt-1.5 h-10 w-full rounded-lg border border-surface-border bg-white px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500'
            />
          </div>
        ))}
        <div className='sm:col-span-2'>
          <label className='text-xs font-medium uppercase tracking-wider text-ink-500'>
            Diagnosis / Reason
          </label>
          <textarea
            rows={3}
            placeholder={`Describe your condition or question for ${doctor.name}.`}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className='mt-1.5 w-full rounded-lg border border-surface-border bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500'
          />
        </div>
      </div>

      <Button
        className='mt-6'
        size='lg'
        onClick={() => {
          if (!form.name || !form.phone) return;
          setSubmitted(true);
        }}
      >
        Confirm {type === 'video' ? 'Video Call' : 'In-Person'} Appointment
        <ArrowRight className='h-4 w-4' />
      </Button>
      <p className='mt-2 text-xs text-ink-500'>
        Your details are private and secure.
      </p>
    </div>
  );
}

function SimilarSidebar({
  doctor,
  similar,
}: {
  doctor: DoctorRecord;
  similar: DoctorRecord[];
}) {
  return (
    <aside className='space-y-4 lg:sticky lg:top-20 lg:self-start'>
      <div className='rounded-xl border border-surface-border bg-white p-5'>
        <div className='text-xs font-semibold uppercase tracking-wider text-ink-700'>
          Similar Specialists
        </div>
        <ul className='mt-4 space-y-4'>
          {similar.map((d) => (
            <li key={d.slug} className='flex items-start gap-3'>
              <div className='relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-brand-50'>
                <SmartImage
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes='40px'
                  className='object-cover'
                />
              </div>
              <div className='min-w-0 flex-1'>
                <Link
                  href={`/doctors/${d.slug}`}
                  className='block text-sm font-semibold text-ink-900 hover:text-brand-700'
                >
                  {d.name}
                </Link>
                <div className='text-xs text-ink-500'>{d.specialty}</div>
                <div className='text-xs text-ink-500'>{d.hospital}</div>
                <div className='mt-1 flex items-center gap-2 text-xs'>
                  <span className='inline-flex items-center gap-1 font-semibold text-emerald-700'>
                    <Star className='h-3 w-3 fill-emerald-600 text-emerald-600' />
                    {d.rating}
                  </span>
                  <span className='text-ink-500'>{d.exp} yrs</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className='rounded-xl border border-emerald-100 bg-emerald-50/40 p-5'>
        <MessageCircle className='h-5 w-5 text-emerald-700' />
        <div className='mt-3 text-sm font-semibold text-emerald-800'>
          Need help choosing?
        </div>
        <p className='mt-1 text-xs leading-relaxed text-ink-500'>
          Talk to a free coordinator who will match you with the best surgeon
          for your case. Asking about {doctor.name.split(' ').slice(-1)[0]}?
          They&apos;ll guide you.
        </p>
        <Button
          size='sm'
          className='mt-3 w-full bg-emerald-600 hover:bg-emerald-700'
        >
          Get Free Guidance
        </Button>
      </div>
    </aside>
  );
}
