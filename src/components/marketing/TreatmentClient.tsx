'use client';

import {
  Activity,
  ArrowRight,
  CheckCircle,
  Clock,
  Droplet,
  Footprints,
  HeartPulse,
  Home,
  Hospital,
  Microscope,
  RefreshCcw,
  Star,
  Stethoscope,
  Syringe,
  X,
} from 'lucide-react';
import LocalizedLink from '../links/LocalizedLink';
import * as React from 'react';

import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import {
  TREATMENT,
  TREATMENT_DOCTORS,
  TREATMENT_TABS,
} from '@/lib/data/treatments';
import { useT, useTranslatedData } from '@/lib/i18n/useTranslated';
import { cn } from '@/lib/utils';

const factIconMap = {
  Clock,
  Hospital,
  CheckCircle,
  Syringe,
  RefreshCcw,
  Droplet,
} as const;

const procedureIconMap = {
  Stethoscope,
  Syringe,
  Microscope,
  HeartPulse,
  Hospital,
  Footprints,
  Home,
  Activity,
} as const;

const riskToneMap = {
  'very-low': 'bg-brand-50 text-brand-700',
  low: 'bg-emerald-50 text-emerald-700',
  medium: 'bg-amber-50 text-amber-700',
  high: 'bg-rose-50 text-rose-700',
} as const;

type Tab = (typeof TREATMENT_TABS)[number];

export function TreatmentClient() {
  const [tab, setTab] = React.useState<Tab>('Overview');
  const t = useT();
  const treatment = useTranslatedData(TREATMENT, 'treatment');
  const tabLabels = useTranslatedData([...TREATMENT_TABS], 'treatment-tabs');

  return (
    <>
      {/* Hero */}
      <section className='border-b border-surface-border bg-gradient-to-b from-brand-50/40 to-white'>
        <div className='container-page py-10 lg:py-14'>
          <nav className='mb-4 flex flex-wrap items-center gap-1.5 text-xs text-ink-500'>
            <LocalizedLink href='/' className='hover:text-brand-700'>
              {t('Home')}
            </LocalizedLink>
            <span>/</span>
            <LocalizedLink href='/' className='hover:text-brand-700'>
              {t('Treatments')}
            </LocalizedLink>
            <span>/</span>
            <span className='text-ink-700'>{treatment.category}</span>
          </nav>

          <div className='flex flex-wrap items-center gap-2'>
            <span className='inline-flex items-center rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-medium text-brand-700'>
              {treatment.category}
            </span>
            <span className='inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700'>
              98.2% {t('Success Rate')}
            </span>
            <span className='inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700'>
              {t('Most Requested')}
            </span>
          </div>

          <h1 className='mt-4 max-w-3xl text-3xl tracking-tight text-ink-900 lg:text-[44px]'>
            {treatment.name}
          </h1>
          <p className='mt-3 max-w-2xl text-base leading-relaxed text-ink-500'>
            {treatment.tagline}
          </p>

          {/* Key facts */}
          <div className='mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6'>
            {treatment.keyFacts.map((f) => {
              const Icon = factIconMap[f.icon];
              return (
                <div
                  key={f.label}
                  className='rounded-xl border border-surface-border bg-white p-4'
                >
                  <Icon className='h-5 w-5 text-brand-600' />
                  <div className='mt-3 text-sm font-bold text-ink-900'>
                    {f.val}
                  </div>
                  <div className='mt-0.5 text-[11px] leading-tight text-ink-500'>
                    {f.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tabs */}
          <div className='mt-10 -mx-2 flex gap-1 overflow-x-auto border-b border-surface-border px-2'>
            {TREATMENT_TABS.map((tabKey, i) => (
              <button
                key={tabKey}
                type='button'
                onClick={() => setTab(tabKey)}
                className={cn(
                  'whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors',
                  tab === tabKey
                    ? 'border-brand-600 text-brand-700'
                    : 'border-transparent text-ink-500 hover:text-ink-900',
                )}
              >
                {tabLabels[i]}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className='py-12 lg:py-16'>
        <div className='container-page grid gap-8 lg:grid-cols-[1fr_320px]'>
          <div className='min-w-0'>
            {tab === 'Overview' && <OverviewTab />}
            {tab === 'Procedure' && <ProcedureTab />}
            {tab === 'Cost' && <CostTab />}
            {tab === 'Risks' && <RisksTab />}
            {tab === 'FAQs' && <FAQTab />}
            {tab === 'Doctors' && <DoctorsTab />}
          </div>

          {/* Sidebar */}
          <aside className='space-y-4 lg:sticky lg:top-20 lg:self-start'>
            <div className='overflow-hidden rounded-xl border border-surface-border bg-white'>
              <div className='bg-brand-600 p-5 text-white'>
                <div className='text-xs uppercase tracking-wider text-white/70'>
                  {t('Free Cost Estimate')}
                </div>
                <div className='mt-1 text-base font-semibold'>
                  {t('For CABG at any partner hospital')}
                </div>
              </div>
              <div className='space-y-3 p-5'>
                <input
                  placeholder={t('Your name')}
                  className='h-10 w-full rounded-lg border border-surface-border bg-white px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500'
                />
                <input
                  placeholder={t('Phone or WhatsApp')}
                  className='h-10 w-full rounded-lg border border-surface-border bg-white px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500'
                />
                <input
                  placeholder={t('Your country')}
                  className='h-10 w-full rounded-lg border border-surface-border bg-white px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500'
                />
                <Button className='w-full'>
                  {t('Get Free Quote')}
                  <ArrowRight className='h-4 w-4' />
                </Button>
                <div className='text-center text-[11px] text-ink-500'>
                  {t('Secure · Reply in 2 hours · No obligation')}
                </div>
              </div>
            </div>

            <div className='rounded-xl border border-surface-border bg-white p-5'>
              <div className='text-xs font-semibold uppercase tracking-wider text-ink-700'>
                {t('Treatment Summary')}
              </div>
              <dl className='mt-3 space-y-2 text-sm'>
                {[
                  [t('Procedure'), t('Open-heart surgery')],
                  [t('Anaesthesia'), t('General')],
                  [t('Duration'), t('3 to 6 hours')],
                  [t('Stay'), t('7 to 14 days')],
                  [t('Recovery'), t('6 to 8 weeks')],
                  [t('Success'), '98.2%'],
                  [t('Starting'), '₹2.8L'],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className='flex items-center justify-between border-b border-surface-border pb-2 last:border-none'
                  >
                    <dt className='text-ink-500'>{k}</dt>
                    <dd className='font-semibold text-ink-900'>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className='rounded-xl border border-emerald-100 bg-emerald-50/40 p-5'>
              <div className='text-sm font-semibold text-emerald-800'>
                {t('Chat with a Specialist')}
              </div>
              <p className='mt-1 text-xs leading-relaxed text-ink-500'>
                {t('Talk to a cardiac care coordinator. Free, no commitment.')}
              </p>
              <Button
                size='sm'
                className='mt-3 w-full bg-emerald-600 hover:bg-emerald-700'
              >
                {t('Start WhatsApp chat')}
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function OverviewTab() {
  const t = useT();
  const treatment = useTranslatedData(TREATMENT, 'treatment');
  return (
    <div className='space-y-6'>
      <div className='rounded-xl border border-surface-border bg-white p-6'>
        <h2 className='text-xl text-ink-900'>{t('What is CABG Surgery?')}</h2>
        {treatment.overview.map((p, i) => (
          <p
            key={i}
            className='mt-3 text-[15px] leading-relaxed text-ink-500'
          >
            {p}
          </p>
        ))}
      </div>

      <div className='grid gap-4 sm:grid-cols-2'>
        <div className='rounded-xl border border-emerald-100 bg-white p-6'>
          <div className='text-sm font-semibold text-emerald-700'>
            {t("What's Included")}
          </div>
          <ul className='mt-3 space-y-2'>
            {treatment.included.map((item) => (
              <li
                key={item}
                className='flex items-start gap-2 text-sm text-ink-700'
              >
                <CheckCircle className='mt-0.5 h-4 w-4 shrink-0 text-emerald-600' />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className='rounded-xl border border-rose-100 bg-white p-6'>
          <div className='text-sm font-semibold text-rose-700'>
            {t('Not Included')}
          </div>
          <ul className='mt-3 space-y-2'>
            {treatment.notIncluded.map((item) => (
              <li
                key={item}
                className='flex items-start gap-2 text-sm text-ink-500'
              >
                <X className='mt-0.5 h-4 w-4 shrink-0 text-ink-400' />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ProcedureTab() {
  const t = useT();
  const treatment = useTranslatedData(TREATMENT, 'treatment');
  return (
    <div className='rounded-xl border border-surface-border bg-white p-6 lg:p-8'>
      <h2 className='text-xl text-ink-900'>{t('Step-by-step Procedure')}</h2>
      <p className='mt-2 text-sm text-ink-500'>
        {t('From arrival to full recovery.')}
      </p>
      <div className='mt-8 grid gap-4 sm:grid-cols-2'>
        {treatment.procedure.map((step) => {
          const Icon = procedureIconMap[step.icon];
          return (
            <div
              key={step.step}
              className='rounded-xl border border-surface-border bg-surface-muted p-5'
            >
              <div className='flex items-start gap-3'>
                <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand-600 ring-1 ring-brand-100'>
                  <Icon className='h-5 w-5' />
                </div>
                <div>
                  <div className='flex items-center gap-2'>
                    <span className='text-xs font-bold text-brand-600'>
                      {t('Step')} {step.step}
                    </span>
                    <span className='inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700'>
                      {step.duration}
                    </span>
                  </div>
                  <div className='mt-1 text-base font-semibold text-ink-900'>
                    {step.title}
                  </div>
                </div>
              </div>
              <p className='mt-3 text-sm leading-relaxed text-ink-500'>
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CostTab() {
  const t = useT();
  const treatment = useTranslatedData(TREATMENT, 'treatment');
  return (
    <div className='space-y-6'>
      <div className='overflow-hidden rounded-xl border border-surface-border bg-white'>
        <div className='border-b border-surface-border p-5'>
          <h2 className='text-xl text-ink-900'>{t('Cost Comparison by Country')}</h2>
          <p className='mt-1 text-sm text-ink-500'>
            {t('Same surgery, drastically different prices.')}
          </p>
        </div>
        <div className='overflow-x-auto'>
          <table className='w-full text-sm'>
            <thead className='bg-surface-muted text-left text-xs uppercase tracking-wider text-ink-500'>
              <tr>
                <th className='px-5 py-3 font-semibold'>{t('Country')}</th>
                <th className='px-5 py-3 font-semibold'>{t('Cost')}</th>
                <th className='px-5 py-3 font-semibold'>{t('USD')}</th>
                <th className='px-5 py-3 font-semibold'>{t('vs. India')}</th>
              </tr>
            </thead>
            <tbody>
              {treatment.costComparison.map((row) => (
                <tr
                  key={row.country}
                  className={cn(
                    'border-b border-surface-border last:border-none',
                    row.highlight &&
                      'border-l-4 border-l-brand-600 bg-brand-50',
                  )}
                >
                  <td className='px-5 py-3 font-semibold text-ink-900'>
                    {row.country}
                    {row.highlight && (
                      <span className='ml-2 inline-flex items-center rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-semibold uppercase text-white'>
                        {t('Baseline')}
                      </span>
                    )}
                  </td>
                  <td className='px-5 py-3 font-semibold text-ink-900'>
                    {row.cost}
                  </td>
                  <td className='px-5 py-3 text-ink-500'>{row.usd}</td>
                  <td className='px-5 py-3'>
                    <span
                      className={cn(
                        'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold',
                        row.highlight
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700',
                      )}
                    >
                      {row.savings}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function RisksTab() {
  const t = useT();
  const treatment = useTranslatedData(TREATMENT, 'treatment');
  return (
    <div className='rounded-xl border border-surface-border bg-white p-6'>
      <h2 className='text-xl text-ink-900'>{t('Risks & Complications')}</h2>
      <p className='mt-2 text-sm text-ink-500'>
        {t(
          'All surgical procedures carry risks. Your surgeon will discuss these with you in detail.',
        )}
      </p>
      <ul className='mt-6 grid gap-3 sm:grid-cols-2'>
        {treatment.risks.map((r) => (
          <li
            key={r.label}
            className='flex items-center justify-between rounded-lg border border-surface-border bg-surface-muted p-4'
          >
            <div>
              <div className='text-sm font-medium text-ink-900'>
                {r.label}
              </div>
              <div className='mt-0.5 text-xs text-ink-500'>{r.pct}</div>
            </div>
            <span
              className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize',
                riskToneMap[r.level],
              )}
            >
              {t(r.level)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FAQTab() {
  const t = useT();
  const treatment = useTranslatedData(TREATMENT, 'treatment');
  return (
    <div className='rounded-xl border border-surface-border bg-white p-6 lg:p-8'>
      <h2 className='text-xl text-ink-900'>{t('Frequently Asked Questions')}</h2>
      <p className='mt-2 text-sm text-ink-500'>
        {t(
          'Answers to the most common questions from international CABG patients.',
        )}
      </p>
      <div className='mt-6'>
        <Accordion items={treatment.faqs} />
      </div>
    </div>
  );
}

function DoctorsTab() {
  const t = useT();
  const doctors = useTranslatedData(TREATMENT_DOCTORS, 'treatment-doctors');
  return (
    <div className='space-y-4'>
      <div className='rounded-xl border border-surface-border bg-white p-5'>
        <h2 className='text-lg text-ink-900'>
          {t('Top')} {doctors.length} {t('CABG Surgeons in India')}
        </h2>
        <p className='mt-1 text-xs text-ink-500'>
          {t('Verified by patient volume and success rate.')}
        </p>
      </div>
      {doctors.map((d) => (
        <article
          key={d.slug}
          className='flex flex-col gap-4 rounded-xl border border-surface-border bg-white p-6 sm:flex-row'
        >
          <div className='flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-50 text-lg font-semibold text-brand-700'>
            {d.initials}
          </div>
          <div className='min-w-0 flex-1'>
            <div className='flex flex-wrap items-start justify-between gap-2'>
              <div>
                <h3 className='text-base font-semibold text-ink-900'>
                  {d.name}
                </h3>
                <div className='mt-0.5 text-xs text-ink-500'>
                  {d.spec} · {d.hospital}
                </div>
              </div>
              <div className='inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700'>
                <Star className='h-3.5 w-3.5 fill-emerald-600 text-emerald-600' />
                {d.rating} ({d.reviews})
              </div>
            </div>
            <p className='mt-2 text-sm leading-relaxed text-ink-500'>
              {d.bio}
            </p>
            <div className='mt-3 grid grid-cols-3 gap-2'>
              {[
                { l: t('Experience'), v: d.exp },
                { l: t('CABG Volume'), v: d.cabg },
                { l: t('Rating'), v: `${d.rating}/5` },
              ].map((s) => (
                <div
                  key={s.l}
                  className='rounded-lg bg-surface-muted px-3 py-2 text-center'
                >
                  <div className='text-sm font-bold text-brand-700'>
                    {s.v}
                  </div>
                  <div className='text-[10px] text-ink-500'>{s.l}</div>
                </div>
              ))}
            </div>
            <div className='mt-4 flex flex-wrap gap-2'>
              <Button size='sm'>{t('Book Consultation')}</Button>
              <LocalizedLink href={`/doctors/${d.slug}`}>
                <Button size='sm' variant='secondary'>
                  {t('View Full Profile')}
                </Button>
              </LocalizedLink>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
