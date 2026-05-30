'use client';

import {
  ArrowRight,
  ChevronDown,
  Filter,
  MapPin,
  Search,
  Star,
  X,
} from 'lucide-react';
import Link from 'next/link';
import * as React from 'react';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { SmartImage } from '@/components/ui/SmartImage';
import {
  ACCREDITATIONS,
  CITIES,
  COST_RANGES,
  HOSPITALS,
  Hospital,
  RATINGS,
  SPECIALTIES,
  accrCount,
  cityCount,
  costCount,
  ratingCount,
  specCount,
} from '@/lib/data/hospitals';
import { cn } from '@/lib/utils';

type SortBy = 'Most Popular' | 'Highest Rated' | 'Most Reviews' | 'Featured First';

function FilterGroup({
  title,
  items,
  countMap,
  selected,
  onToggle,
  showSeeMore = true,
}: {
  title: string;
  items: string[];
  countMap?: Record<string, number>;
  selected: string[];
  onToggle: (v: string) => void;
  showSeeMore?: boolean;
}) {
  const [expanded, setExpanded] = React.useState(false);
  const [open, setOpen] = React.useState(true);
  const visible = expanded ? items : items.slice(0, 5);

  return (
    <div className='border-b border-surface-border py-4'>
      <button
        type='button'
        onClick={() => setOpen((o) => !o)}
        className='mb-3 flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.08em] text-ink-700'
      >
        {title}
        <ChevronDown
          className={cn(
            'h-4 w-4 text-ink-400 transition-transform',
            open && 'rotate-180',
          )}
        />
      </button>
      {open && (
        <div className='space-y-2'>
          {visible.map((item) => (
            <label
              key={item}
              className='flex cursor-pointer items-center gap-2.5 text-sm text-ink-700 transition-colors hover:text-ink-900'
            >
              <input
                type='checkbox'
                checked={selected.includes(item)}
                onChange={() => onToggle(item)}
                className='h-4 w-4 rounded border-surface-border text-brand-600 focus:ring-brand-500'
              />
              <span className='flex-1'>{item}</span>
              {countMap && (
                <span className='text-xs text-ink-400'>{countMap[item]}</span>
              )}
            </label>
          ))}
          {showSeeMore && items.length > 5 && (
            <button
              type='button'
              onClick={() => setExpanded((e) => !e)}
              className='text-xs font-medium text-brand-600 hover:text-brand-700'
            >
              {expanded ? '− Show less' : `+ ${items.length - 5} more`}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function HospitalCard({ h }: { h: Hospital }) {
  return (
    <article
      className={cn(
        'flex flex-col overflow-hidden rounded-xl border bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg',
        h.featured ? 'border-brand-300' : 'border-surface-border',
      )}
    >
      <div className='flex gap-5 p-6'>
        <div className='relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-brand-50 sm:h-24 sm:w-24'>
          <SmartImage
            src={h.image}
            alt={h.name}
            fill
            sizes='96px'
            className='object-cover'
          />
        </div>
        <div className='min-w-0 flex-1'>
          <div className='flex items-start justify-between gap-3'>
            <h3 className='text-lg leading-tight text-ink-900'>{h.name}</h3>
            <div className='inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700'>
              <Star className='h-3.5 w-3.5 fill-emerald-600 text-emerald-600' />
              {h.rating}
            </div>
          </div>
          <div className='mt-1 flex items-center gap-1.5 text-xs text-ink-500'>
            <MapPin className='h-3.5 w-3.5' />
            {h.location}
          </div>
          <div className='mt-1 text-xs text-ink-500'>
            Est. {h.est} · {h.beds} Beds · {h.reviews.toLocaleString()} reviews
          </div>

          <div className='mt-3 flex flex-wrap gap-1.5'>
            {h.featured && (
              <span className='inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700'>
                Featured
              </span>
            )}
            {h.accreditation.map((a) => (
              <span
                key={a}
                className='inline-flex items-center rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700'
              >
                {a}
              </span>
            ))}
            <span className='inline-flex items-center rounded-full bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-ink-700'>
              {h.rank}
            </span>
          </div>

          <div className='mt-3 flex flex-wrap gap-1.5'>
            {h.specialties.map((s) => (
              <span
                key={s}
                className='inline-flex items-center rounded-full border border-surface-border bg-white px-2 py-0.5 text-[11px] text-ink-500'
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className='grid grid-cols-4 gap-px border-y border-surface-border bg-surface-border'>
        {[h.stat1, h.stat2, h.stat3, h.stat4].map((s) => (
          <div key={s.label} className='bg-white p-3 text-center'>
            <div className='text-sm font-bold text-ink-900'>{s.val}</div>
            <div className='mt-0.5 text-[10px] leading-tight text-ink-500'>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className='flex flex-wrap items-center gap-3 p-4'>
        <Button size='sm'>
          Get Free Quote
          <ArrowRight className='h-3.5 w-3.5' />
        </Button>
        <Button size='sm' variant='secondary'>
          Download Brochure
        </Button>
        <Link
          href={`/hospitals/${h.slug}`}
          className='ml-auto text-sm font-medium text-brand-600 transition-colors hover:text-brand-700'
        >
          View profile →
        </Link>
      </div>
    </article>
  );
}

export function HospitalListingClient() {
  const [selectedCities, setSelectedCities] = React.useState<string[]>([]);
  const [selectedSpecs, setSelectedSpecs] = React.useState<string[]>([]);
  const [selectedAccr, setSelectedAccr] = React.useState<string[]>([]);
  const [selectedCost, setSelectedCost] = React.useState<string[]>([]);
  const [selectedRating, setSelectedRating] = React.useState<string[]>([]);
  const [sortBy, setSortBy] = React.useState<SortBy>('Most Popular');
  const [search, setSearch] = React.useState('');
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const toggle = (
    arr: string[],
    setArr: React.Dispatch<React.SetStateAction<string[]>>,
    val: string,
  ) => setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);

  const filtered = React.useMemo(() => {
    return HOSPITALS.filter((h) => {
      if (selectedCities.length && !selectedCities.includes(h.city)) return false;
      if (
        selectedSpecs.length &&
        !h.specialties.some((s) => selectedSpecs.includes(s))
      )
        return false;
      if (
        selectedAccr.length &&
        !h.accreditation.some((a) => selectedAccr.includes(a))
      )
        return false;
      if (
        search &&
        !h.name.toLowerCase().includes(search.toLowerCase()) &&
        !h.city.toLowerCase().includes(search.toLowerCase())
      )
        return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'Highest Rated') return b.rating - a.rating;
      if (sortBy === 'Most Reviews') return b.reviews - a.reviews;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [selectedCities, selectedSpecs, selectedAccr, search, sortBy]);

  const filtersActive =
    selectedCities.length +
    selectedSpecs.length +
    selectedAccr.length +
    selectedCost.length +
    selectedRating.length;

  const clearAll = () => {
    setSelectedCities([]);
    setSelectedSpecs([]);
    setSelectedAccr([]);
    setSelectedCost([]);
    setSelectedRating([]);
  };

  const Sidebar = (
    <aside className='space-y-0'>
      <div className='flex items-center justify-between border-b border-surface-border pb-3'>
        <span className='text-sm font-semibold text-ink-900'>Filters</span>
        {filtersActive > 0 && (
          <button
            type='button'
            onClick={clearAll}
            className='text-xs font-medium text-brand-600 hover:text-brand-700'
          >
            Clear all ({filtersActive})
          </button>
        )}
      </div>
      <FilterGroup
        title='City'
        items={CITIES}
        countMap={cityCount}
        selected={selectedCities}
        onToggle={(v) => toggle(selectedCities, setSelectedCities, v)}
      />
      <FilterGroup
        title='Specialty'
        items={SPECIALTIES}
        countMap={specCount}
        selected={selectedSpecs}
        onToggle={(v) => toggle(selectedSpecs, setSelectedSpecs, v)}
      />
      <FilterGroup
        title='Accreditation'
        items={ACCREDITATIONS}
        countMap={accrCount}
        selected={selectedAccr}
        onToggle={(v) => toggle(selectedAccr, setSelectedAccr, v)}
        showSeeMore={false}
      />
      <FilterGroup
        title='Treatment Cost'
        items={COST_RANGES}
        countMap={costCount}
        selected={selectedCost}
        onToggle={(v) => toggle(selectedCost, setSelectedCost, v)}
        showSeeMore={false}
      />
      <FilterGroup
        title='Patient Rating'
        items={RATINGS}
        countMap={ratingCount}
        selected={selectedRating}
        onToggle={(v) => toggle(selectedRating, setSelectedRating, v)}
        showSeeMore={false}
      />
    </aside>
  );

  return (
    <section className='bg-surface-muted py-10 lg:py-14'>
      <div className='container-page'>
        {/* Header */}
        <div className='mb-8'>
          <nav className='mb-3 flex items-center gap-1.5 text-xs text-ink-500'>
            <Link href='/' className='hover:text-brand-700'>
              Home
            </Link>
            <span>/</span>
            <span className='text-ink-700'>Partner Hospitals</span>
          </nav>
          <h1 className='text-3xl tracking-tight text-ink-900 lg:text-4xl'>
            Partner Hospitals in India
          </h1>
          <p className='mt-2 text-sm text-ink-500'>
            JCI and NABH-accredited hospitals trusted by 80,000+ international
            patients · {filtered.length} hospitals
          </p>
        </div>

        {/* Search + sort bar */}
        <div className='mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-surface-border bg-white p-3'>
          <div className='flex flex-1 items-center gap-2 px-2'>
            <Search className='h-4 w-4 text-ink-400' />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Search hospital name or city'
              className='h-9 w-full border-0 bg-transparent p-0 text-sm focus:outline-none focus:ring-0'
            />
            {search && (
              <button
                type='button'
                onClick={() => setSearch('')}
                className='text-ink-400 hover:text-ink-700'
              >
                <X className='h-4 w-4' />
              </button>
            )}
          </div>

          <button
            type='button'
            onClick={() => setDrawerOpen(true)}
            className='inline-flex items-center gap-1.5 rounded-lg border border-surface-border bg-white px-3 py-2 text-sm font-medium text-ink-700 lg:hidden'
          >
            <Filter className='h-4 w-4' />
            Filters {filtersActive > 0 && `(${filtersActive})`}
          </button>

          <div className='flex items-center gap-2 text-sm'>
            <span className='hidden text-ink-500 sm:inline'>Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className='rounded-lg border border-surface-border bg-white py-2 pl-3 pr-9 text-sm text-ink-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500'
            >
              <option>Most Popular</option>
              <option>Highest Rated</option>
              <option>Most Reviews</option>
              <option>Featured First</option>
            </select>
          </div>
        </div>

        {/* Layout */}
        <div className='grid gap-6 lg:grid-cols-[260px_1fr]'>
          {/* Desktop sidebar */}
          <div className='hidden lg:block'>
            <div className='sticky top-20 rounded-xl border border-surface-border bg-white p-5'>
              {Sidebar}
            </div>
          </div>

          {/* Results */}
          <div className='space-y-4'>
            {filtered.length === 0 ? (
              <div className='rounded-xl border border-surface-border bg-white p-10 text-center'>
                <Search className='mx-auto h-8 w-8 text-ink-400' />
                <div className='mt-3 text-base font-semibold text-ink-900'>
                  No hospitals found
                </div>
                <p className='mt-1 text-sm text-ink-500'>
                  Try adjusting your filters or search query.
                </p>
                <Button onClick={clearAll} className='mt-4'>
                  Clear Filters
                </Button>
              </div>
            ) : (
              filtered.map((h) => <HospitalCard key={h.id} h={h} />)
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {drawerOpen && (
        <div className='fixed inset-0 z-50 lg:hidden'>
          <div
            className='absolute inset-0 bg-ink-900/40'
            onClick={() => setDrawerOpen(false)}
          />
          <div className='absolute inset-y-0 right-0 w-full max-w-xs overflow-y-auto bg-white p-5'>
            <div className='mb-2 flex items-center justify-between'>
              <span className='text-base font-semibold text-ink-900'>
                Filters
              </span>
              <button
                type='button'
                onClick={() => setDrawerOpen(false)}
                className='text-ink-500'
              >
                <X className='h-5 w-5' />
              </button>
            </div>
            {Sidebar}
            <Button
              size='lg'
              className='mt-4 w-full'
              onClick={() => setDrawerOpen(false)}
            >
              Show {filtered.length} results
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
