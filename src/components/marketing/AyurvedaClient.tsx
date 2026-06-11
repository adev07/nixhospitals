'use client';

import {
  ArrowUpRight,
  Clock,
  HeartPulse,
  Leaf,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

import LocalizedLink from '../links/LocalizedLink';
import { SmartImage as Image } from '@/components/ui/SmartImage';
import { home as SOURCE_HOME } from '@/lib/data/home';
import { useHome } from '@/lib/i18n/useHome';

// Indices of Ayurveda-related FAQs, matched against the English source so the
// selection is stable across all languages (translated text won't match a
// hard-coded English regex).
const AYURVEDA_FAQ_INDICES = SOURCE_HOME.faq.reduce<number[]>((acc, f, i) => {
  if (/ayurveda|panchakarma|wellness/i.test(f.q)) acc.push(i);
  return acc;
}, []);

const BENEFIT_ICONS = [ShieldCheck, Leaf, HeartPulse, Sparkles] as const;

const BTN_BASE =
  'inline-flex h-12 items-center justify-center gap-1.5 rounded-lg px-6 text-base font-medium transition-colors duration-200';
const BTN_PRIMARY = `${BTN_BASE} bg-brand-600 text-white hover:bg-brand-700 border border-transparent`;
const BTN_OUTLINE = `${BTN_BASE} bg-transparent text-brand-700 hover:bg-brand-50 border border-brand-200`;

export function AyurvedaClient() {
  const home = useHome();

  // Reuse the Ayurveda-related questions already maintained (and translated)
  // in the shared FAQ data, selected by their source-English indices.
  const faqs = AYURVEDA_FAQ_INDICES.map((i) => home.faq[i]).filter(Boolean);

  return (
    <>
      {/* Hero */}
      <section
        className='section-pad relative overflow-hidden'
        style={{
          background:
            'linear-gradient(180deg, rgb(13 148 136 / 0.08) 0%, rgb(13 148 136 / 0.02) 100%)',
        }}
      >
        <div
          aria-hidden
          className='pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-teal-200/30 blur-3xl'
        />
        <div className='container-page relative'>
          <div className='mx-auto max-w-3xl text-center'>
            <span className='inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-teal-700'>
              <Leaf className='h-3.5 w-3.5' />
              {home.ayurveda_eyebrow}
            </span>
            <h1 className='mt-4 text-4xl tracking-tight text-ink-900 lg:text-[52px]'>
              {home.ayurveda_title}
            </h1>
            <p className='mt-5 text-base leading-relaxed text-ink-500 lg:text-lg'>
              {home.ayurveda_sub}
            </p>
            <div className='mt-8 flex flex-wrap justify-center gap-3'>
              <LocalizedLink href='/#schedule' className={BTN_PRIMARY}>
                {home.ayurveda_enquire_btn}
              </LocalizedLink>
              <LocalizedLink href='/treatments' className={BTN_OUTLINE}>
                {home.ayurveda_explore_btn}
              </LocalizedLink>
            </div>
          </div>
        </div>
      </section>

      {/* Therapy programmes */}
      <section className='container-page py-14 lg:py-20'>
        <div className='mx-auto max-w-2xl text-center'>
          <h2 className='text-3xl tracking-tight text-ink-900 lg:text-[36px]'>
            {home.ayurveda_programmes_title}
          </h2>
          <p className='mt-3 text-[15px] leading-relaxed text-ink-500'>
            {home.ayurveda_programmes_sub}
          </p>
        </div>

        <div className='mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
          {home.ayurveda_items.map((a) => (
            <article
              key={a.name}
              className='group flex flex-col overflow-hidden rounded-2xl border border-teal-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl'
            >
              <div className='relative aspect-[16/10] overflow-hidden bg-teal-50'>
                <Image
                  src={a.image}
                  alt={a.name}
                  fill
                  sizes='(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw'
                  className='object-cover transition-transform duration-500 group-hover:scale-105'
                />
                <span className='absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-teal-700 shadow-sm backdrop-blur-sm'>
                  <Clock className='h-3 w-3' />
                  {a.duration}
                </span>
              </div>
              <div className='flex flex-1 flex-col p-4'>
                <h3 className='text-base font-semibold tracking-tight text-ink-900'>
                  {a.name}
                </h3>
                <p className='mt-1 line-clamp-3 text-sm leading-relaxed text-ink-500'>
                  {a.desc}
                </p>

                <div className='mt-auto flex items-end justify-between border-t border-surface-border pt-3'>
                  <div>
                    <div className='text-[10px] font-medium uppercase tracking-wider text-ink-400'>
                      {home.ayurveda_starting_at}
                    </div>
                    <div className='mt-0.5 text-lg font-bold tracking-tight text-ink-900'>
                      {a.price.replace(/^From\s+/i, '')}
                    </div>
                  </div>
                  <span
                    aria-hidden
                    className='flex h-9 w-9 items-center justify-center rounded-full bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white'
                  >
                    <ArrowUpRight className='h-4 w-4' />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why Nix Ayurveda */}
      <section className='border-y border-surface-border bg-surface-muted/40'>
        <div className='container-page py-14 lg:py-20'>
          <div className='mx-auto max-w-2xl text-center'>
            <h2 className='text-3xl tracking-tight text-ink-900 lg:text-[36px]'>
              {home.ayurveda_why_title}
            </h2>
          </div>
          <div className='mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {home.ayurveda_benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i] ?? Leaf;
              return (
                <div
                  key={b.title}
                  className='flex flex-col rounded-2xl border border-surface-border bg-white p-6 shadow-sm'
                >
                  <span className='inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600'>
                    <Icon className='h-5 w-5' />
                  </span>
                  <h3 className='mt-4 text-base font-semibold tracking-tight text-ink-900'>
                    {b.title}
                  </h3>
                  <p className='mt-2 text-sm leading-relaxed text-ink-500'>
                    {b.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className='container-page py-14 lg:py-20'>
          <div className='mx-auto max-w-3xl'>
            <h2 className='text-center text-3xl tracking-tight text-ink-900 lg:text-[36px]'>
              {home.ayurveda_faq_title}
            </h2>
            <div className='mt-10 divide-y divide-surface-border overflow-hidden rounded-2xl border border-surface-border bg-white'>
              {faqs.map((f) => (
                <details key={f.q} className='group p-5'>
                  <summary className='flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-ink-900'>
                    {f.q}
                    <ArrowUpRight className='h-4 w-4 shrink-0 text-teal-600 transition-transform group-open:rotate-90' />
                  </summary>
                  <p className='mt-3 text-sm leading-relaxed text-ink-500'>
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className='border-t border-surface-border'>
        <div className='container-page py-14 text-center lg:py-20'>
          <h2 className='mx-auto max-w-2xl text-3xl tracking-tight text-ink-900 lg:text-[40px]'>
            {home.cta_title}
          </h2>
          <p className='mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink-500'>
            {home.cta_sub}
          </p>
          <div className='mt-8 flex flex-wrap justify-center gap-3'>
            <LocalizedLink href='/#schedule' className={BTN_PRIMARY}>
              {home.cta_btn1}
            </LocalizedLink>
            <LocalizedLink href='/#teleconsult' className={BTN_OUTLINE}>
              {home.cta_btn2}
            </LocalizedLink>
          </div>
        </div>
      </section>
    </>
  );
}
