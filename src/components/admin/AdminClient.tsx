'use client';

import {
  Bell,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Eye,
  Hospital,
  LayoutDashboard,
  MessageCircle,
  Pencil,
  Phone,
  Search,
  Settings,
  Star,
  Stethoscope,
  TrendingUp,
  Trash2,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import * as React from 'react';

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import {
  ADMIN_DOCTORS,
  ADMIN_HOSPITALS,
  ADMIN_TREATMENTS,
  APPOINTMENTS,
  APPT_STATUS,
  ApptStatus,
  LEADS,
  LEAD_STATUS,
  LeadStatus,
  REVIEWS_DATA,
  REV_STATUS,
  RevStatus,
  STATS,
} from '@/lib/data/admin';
import { cn } from '@/lib/utils';

type Page =
  | 'dashboard'
  | 'leads'
  | 'appointments'
  | 'hospitals'
  | 'doctors'
  | 'treatments'
  | 'reviews'
  | 'settings';

const NAV: { key: Page; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'leads', label: 'Leads', icon: Users, badge: STATS.leadsToday },
  { key: 'appointments', label: 'Appointments', icon: Calendar, badge: STATS.appointmentsToday },
  { key: 'hospitals', label: 'Hospitals', icon: Hospital },
  { key: 'doctors', label: 'Doctors', icon: UserRound },
  { key: 'treatments', label: 'Treatments', icon: Stethoscope },
  { key: 'reviews', label: 'Reviews', icon: Star, badge: REVIEWS_DATA.filter((r) => r.status === 'pending').length },
  { key: 'settings', label: 'Settings', icon: Settings },
];

const PAGE_TITLE: Record<Page, string> = {
  dashboard: 'Dashboard',
  leads: 'Leads',
  appointments: 'Appointments',
  hospitals: 'Hospitals',
  doctors: 'Doctors',
  treatments: 'Treatments',
  reviews: 'Reviews Moderation',
  settings: 'Settings',
};

export function AdminClient() {
  const [page, setPage] = React.useState<Page>('dashboard');

  return (
    <div className='flex min-h-screen bg-surface-muted'>
      {/* Sidebar */}
      <aside className='hidden w-60 shrink-0 flex-col bg-ink-900 lg:flex'>
        <div className='flex h-16 items-center gap-2.5 border-b border-white/5 px-5'>
          <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white'>
            <Hospital className='h-4 w-4' />
          </div>
          <div className='leading-none'>
            <div className='text-sm font-semibold text-white'>Nix</div>
            <div className='mt-0.5 text-[10px] uppercase tracking-[0.18em] text-brand-300'>
              Admin
            </div>
          </div>
        </div>
        <nav className='flex-1 space-y-0.5 p-3'>
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = page === item.key;
            return (
              <button
                key={item.key}
                type='button'
                onClick={() => setPage(item.key)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg border-l-2 px-3 py-2 text-left text-sm transition-colors',
                  active
                    ? 'border-brand-500 bg-white/5 font-semibold text-white'
                    : 'border-transparent text-white/60 hover:bg-white/5 hover:text-white',
                )}
              >
                <Icon className='h-4 w-4' />
                <span className='flex-1'>{item.label}</span>
                {item.badge ? (
                  <span className='inline-flex items-center justify-center rounded-full bg-brand-500 px-1.5 text-[10px] font-bold text-white'>
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
        <div className='border-t border-white/5 p-3'>
          <div className='flex items-center gap-3 rounded-lg px-3 py-2'>
            <div className='flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white'>
              A
            </div>
            <div className='leading-tight'>
              <div className='text-xs font-semibold text-white'>Admin</div>
              <div className='text-[10px] text-white/50'>Super Admin</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className='flex flex-1 flex-col overflow-x-hidden'>
        {/* Topbar */}
        <header className='sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b border-surface-border bg-white px-6'>
          <h1 className='text-lg font-semibold text-ink-900'>
            {PAGE_TITLE[page]}
          </h1>
          <div className='flex items-center gap-3'>
            <div className='relative hidden md:block'>
              <Search className='pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400' />
              <input
                placeholder='Quick search'
                className='h-9 rounded-full border border-surface-border bg-surface-muted px-3 pl-9 text-xs text-ink-700 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500'
              />
            </div>
            <button
              type='button'
              className='relative rounded-lg border border-surface-border bg-white p-2 text-ink-500 hover:text-ink-900'
            >
              <Bell className='h-4 w-4' />
              {REVIEWS_DATA.some((r) => r.status === 'pending') && (
                <span className='absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white'>
                  {REVIEWS_DATA.filter((r) => r.status === 'pending').length}
                </span>
              )}
            </button>
            <Button size='sm'>+ New Lead</Button>
          </div>
        </header>

        <main className='flex-1 overflow-y-auto p-6'>
          {page === 'dashboard' && <DashboardView />}
          {page === 'leads' && <LeadsView />}
          {page === 'appointments' && <AppointmentsView />}
          {page === 'hospitals' && <HospitalsView />}
          {page === 'doctors' && <DoctorsView />}
          {page === 'treatments' && <TreatmentsView />}
          {page === 'reviews' && <ReviewsView />}
          {page === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
}

function StatPill({ value }: { value: number }) {
  return (
    <span className='inline-flex items-center gap-1 text-xs font-semibold text-emerald-700'>
      <TrendingUp className='h-3 w-3' />+{value}%
    </span>
  );
}

function DashboardView() {
  const recentLeads = [...LEADS]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className='space-y-6'>
      {/* KPIs */}
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {[
          { label: 'Leads Today', val: STATS.leadsToday, sub: `${STATS.leads} total`, growth: 12 },
          { label: 'Appointments', val: STATS.appointmentsToday, sub: `${STATS.appointments} total`, growth: 8 },
          { label: 'Revenue (MTD)', val: STATS.revenue, sub: `${STATS.revenueGrowth} vs last month`, growth: 14 },
          { label: 'Conversion', val: STATS.conversionRate, sub: 'leads to booked', growth: 4 },
        ].map((k) => (
          <div
            key={k.label}
            className='rounded-xl border border-surface-border bg-white p-5'
          >
            <div className='flex items-start justify-between'>
              <div className='text-xs font-semibold uppercase tracking-wider text-ink-500'>
                {k.label}
              </div>
              <div className='flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-brand-600'>
                <TrendingUp className='h-4 w-4' />
              </div>
            </div>
            <div className='mt-3 text-3xl font-bold tracking-tight text-ink-900'>
              {k.val}
            </div>
            <div className='mt-2 flex items-center gap-2 text-xs text-ink-500'>
              {k.sub}
              <StatPill value={k.growth} />
            </div>
          </div>
        ))}
      </div>

      <div className='grid gap-4 lg:grid-cols-3'>
        {/* Lead pipeline */}
        <div className='rounded-xl border border-surface-border bg-white p-5 lg:col-span-2'>
          <div className='flex items-center justify-between'>
            <div className='text-sm font-semibold text-ink-900'>
              Lead Pipeline
            </div>
            <button
              type='button'
              className='text-xs font-medium text-brand-600 hover:text-brand-700'
            >
              View all →
            </button>
          </div>
          <div className='mt-5 space-y-3'>
            {Object.entries(LEAD_STATUS).map(([key, cfg]) => {
              const count = LEADS.filter((l) => l.status === (key as LeadStatus)).length;
              const pct = Math.round((count / LEADS.length) * 100);
              const bar = {
                brand: 'bg-brand-500',
                amber: 'bg-amber-500',
                success: 'bg-emerald-500',
                neutral: 'bg-ink-400',
              }[cfg.tone];
              return (
                <div key={key}>
                  <div className='flex items-center justify-between text-xs'>
                    <span className='text-ink-700'>{cfg.label}</span>
                    <span className='font-semibold text-ink-900'>
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className='mt-1 h-2 overflow-hidden rounded-full bg-surface-border'>
                    <div
                      className={cn('h-full rounded-full', bar)}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming appointments */}
        <div className='rounded-xl border border-surface-border bg-white p-5'>
          <div className='text-sm font-semibold text-ink-900'>
            Upcoming Appointments
          </div>
          <ul className='mt-4 space-y-3'>
            {APPOINTMENTS.slice(0, 4).map((a) => {
              const st = APPT_STATUS[a.status];
              return (
                <li
                  key={a.id}
                  className='flex items-start gap-3 border-b border-surface-border pb-3 last:border-none last:pb-0'
                >
                  <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700'>
                    {a.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div className='min-w-0 flex-1'>
                    <div className='truncate text-xs font-semibold text-ink-900'>
                      {a.name}
                    </div>
                    <div className='truncate text-[11px] text-ink-500'>
                      {a.doctor}
                    </div>
                    <div className='mt-1 text-[11px] text-ink-500'>
                      {new Date(a.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </div>
                  </div>
                  <Badge tone={st.tone}>{st.label}</Badge>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Recent leads table */}
      <div className='overflow-hidden rounded-xl border border-surface-border bg-white'>
        <div className='flex items-center justify-between border-b border-surface-border px-5 py-3'>
          <div className='text-sm font-semibold text-ink-900'>Recent Leads</div>
          <button
            type='button'
            className='text-xs font-medium text-brand-600 hover:text-brand-700'
          >
            View all →
          </button>
        </div>
        <DataTable
          columns={['Patient', 'Country', 'Treatment', 'Source', 'Status', 'Time']}
          rows={recentLeads.map((l) => {
            const st = LEAD_STATUS[l.status];
            const mins = Math.round((Date.now() - new Date(l.createdAt).getTime()) / 60000);
            const ago =
              mins < 60
                ? `${mins}m ago`
                : mins < 1440
                  ? `${Math.round(mins / 60)}h ago`
                  : `${Math.round(mins / 1440)}d ago`;
            return [
              <div key='p'>
                <div className='font-semibold text-ink-900'>{l.name}</div>
                <div className='text-xs text-ink-500'>{l.phone}</div>
              </div>,
              l.country,
              l.treatment,
              <Badge key='s' tone='neutral'>
                {l.source}
              </Badge>,
              <Badge key='st' tone={st.tone}>
                {st.label}
              </Badge>,
              <span key='t' className='text-xs text-ink-500'>
                {ago}
              </span>,
            ];
          })}
        />
      </div>
    </div>
  );
}

function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: React.ReactNode[][];
}) {
  if (rows.length === 0)
    return (
      <div className='py-16 text-center text-sm text-ink-500'>No records.</div>
    );
  return (
    <div className='overflow-x-auto'>
      <table className='w-full text-sm'>
        <thead className='bg-surface-muted text-left text-xs uppercase tracking-wider text-ink-500'>
          <tr>
            {columns.map((c) => (
              <th key={c} className='whitespace-nowrap px-5 py-3 font-semibold'>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className='border-b border-surface-border last:border-none hover:bg-surface-muted'
            >
              {row.map((cell, j) => (
                <td key={j} className='px-5 py-3 align-middle'>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function IconButton({
  icon: Icon,
  tone = 'neutral',
  title,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  tone?: 'neutral' | 'danger' | 'success';
  title?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type='button'
      onClick={onClick}
      title={title}
      className={cn(
        'inline-flex h-7 w-7 items-center justify-center rounded-md text-ink-500 transition-colors hover:bg-surface-muted',
        tone === 'danger' && 'hover:text-rose-600',
        tone === 'success' && 'hover:text-emerald-600',
      )}
    >
      <Icon className='h-3.5 w-3.5' />
    </button>
  );
}

function LeadsView() {
  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<'all' | LeadStatus>(
    'all',
  );
  const [leads, setLeads] = React.useState(LEADS);

  const filtered = leads
    .filter(
      (l) =>
        (statusFilter === 'all' || l.status === statusFilter) &&
        (l.name.toLowerCase().includes(search.toLowerCase()) ||
          l.country.toLowerCase().includes(search.toLowerCase()) ||
          l.treatment.toLowerCase().includes(search.toLowerCase())),
    )
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  const update = (id: string, status: LeadStatus) =>
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center gap-3'>
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder='Search name, country, treatment'
          className='max-w-md flex-1'
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | LeadStatus)}
          className='h-10 rounded-lg border border-surface-border bg-white px-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500'
        >
          <option value='all'>All Status</option>
          {Object.entries(LEAD_STATUS).map(([k, v]) => (
            <option key={k} value={k}>
              {v.label}
            </option>
          ))}
        </select>
      </div>

      <div className='flex flex-wrap gap-2'>
        {Object.entries(LEAD_STATUS).map(([k, v]) => {
          const count = leads.filter((l) => l.status === (k as LeadStatus)).length;
          const active = statusFilter === k;
          return (
            <button
              key={k}
              type='button'
              onClick={() =>
                setStatusFilter(active ? 'all' : (k as LeadStatus))
              }
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors',
                active
                  ? 'bg-ink-900 text-white'
                  : 'border border-surface-border bg-white text-ink-700 hover:border-brand-200',
              )}
            >
              {v.label}
              <span className='text-ink-400'>{count}</span>
            </button>
          );
        })}
      </div>

      <div className='overflow-hidden rounded-xl border border-surface-border bg-white'>
        <div className='flex items-center justify-between border-b border-surface-border px-5 py-3'>
          <span className='text-sm font-semibold text-ink-900'>
            {filtered.length} leads
          </span>
          <Button size='sm'>+ Add Lead</Button>
        </div>
        <DataTable
          columns={[
            'Patient',
            'Country',
            'Treatment',
            'Hospital',
            'Source',
            'Status',
            'Date',
            'Actions',
          ]}
          rows={filtered.map((l) => {
            const st = LEAD_STATUS[l.status];
            return [
              <div key='p'>
                <div className='font-semibold text-ink-900'>{l.name}</div>
                <div className='text-xs text-ink-500'>{l.phone}</div>
              </div>,
              l.country,
              l.treatment,
              <span key='h' className='text-xs'>
                {l.hospital}
              </span>,
              <Badge key='s' tone='neutral'>
                {l.source}
              </Badge>,
              <select
                key='st'
                value={l.status}
                onChange={(e) =>
                  update(l.id, e.target.value as LeadStatus)
                }
                className={cn(
                  'rounded-full border-0 px-2.5 py-0.5 text-[11px] font-medium focus:ring-1 focus:ring-brand-500',
                  {
                    brand: 'bg-brand-50 text-brand-700',
                    amber: 'bg-amber-50 text-amber-700',
                    success: 'bg-emerald-50 text-emerald-700',
                    neutral: 'bg-surface-muted text-ink-500',
                  }[st.tone],
                )}
              >
                {Object.entries(LEAD_STATUS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>,
              <span key='d' className='text-xs text-ink-500'>
                {new Date(l.createdAt).toLocaleDateString()}
              </span>,
              <div key='a' className='flex items-center gap-0.5'>
                <IconButton icon={Phone} title='Call' />
                <IconButton icon={MessageCircle} title='WhatsApp' />
                <IconButton icon={Pencil} title='Edit' />
                <IconButton icon={Trash2} tone='danger' title='Delete' />
              </div>,
            ];
          })}
        />
      </div>
    </div>
  );
}

function AppointmentsView() {
  const [appts, setAppts] = React.useState(APPOINTMENTS);
  const [filter, setFilter] = React.useState<'all' | ApptStatus>('all');
  const filtered = appts.filter((a) => filter === 'all' || a.status === filter);
  const update = (id: string, status: ApptStatus) =>
    setAppts((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap gap-2'>
        <button
          type='button'
          onClick={() => setFilter('all')}
          className={cn(
            'rounded-full px-3 py-1 text-xs font-medium',
            filter === 'all'
              ? 'bg-ink-900 text-white'
              : 'border border-surface-border bg-white text-ink-700',
          )}
        >
          All ({appts.length})
        </button>
        {Object.entries(APPT_STATUS).map(([k, v]) => {
          const count = appts.filter((a) => a.status === (k as ApptStatus)).length;
          return (
            <button
              key={k}
              type='button'
              onClick={() => setFilter(k as ApptStatus)}
              className={cn(
                'rounded-full px-3 py-1 text-xs font-medium',
                filter === k
                  ? 'bg-ink-900 text-white'
                  : 'border border-surface-border bg-white text-ink-700',
              )}
            >
              {v.label} ({count})
            </button>
          );
        })}
      </div>

      <div className='overflow-hidden rounded-xl border border-surface-border bg-white'>
        <DataTable
          columns={[
            'Code',
            'Patient',
            'Doctor',
            'Type',
            'Date',
            'Fee',
            'Status',
            'Actions',
          ]}
          rows={filtered.map((a) => {
            const st = APPT_STATUS[a.status];
            return [
              <code key='c' className='rounded bg-surface-muted px-2 py-0.5 text-xs'>
                {a.confirmCode}
              </code>,
              <div key='p'>
                <div className='font-semibold text-ink-900'>{a.name}</div>
                <div className='text-xs text-ink-500'>{a.country}</div>
              </div>,
              <div key='d'>
                <div className='text-xs'>{a.doctor}</div>
                <div className='text-[11px] text-ink-500'>{a.hospital}</div>
              </div>,
              <Badge
                key='t'
                tone={a.type === 'video' ? 'brand' : 'neutral'}
              >
                {a.type === 'video' ? 'Video' : 'In-Person'}
              </Badge>,
              <span key='dt' className='text-xs'>
                {new Date(a.date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </span>,
              <span key='f' className='font-semibold text-ink-900'>
                ₹{a.fee.toLocaleString()}
              </span>,
              <Badge key='st' tone={st.tone}>
                {st.label}
              </Badge>,
              <div key='a' className='flex items-center gap-0.5'>
                {a.status === 'pending' && (
                  <>
                    <IconButton
                      icon={CheckCircle2}
                      tone='success'
                      onClick={() => update(a.id, 'confirmed')}
                      title='Confirm'
                    />
                    <IconButton
                      icon={X}
                      tone='danger'
                      onClick={() => update(a.id, 'cancelled')}
                      title='Cancel'
                    />
                  </>
                )}
                {a.status === 'confirmed' && (
                  <IconButton
                    icon={CheckCircle2}
                    tone='success'
                    onClick={() => update(a.id, 'completed')}
                    title='Mark Complete'
                  />
                )}
                <IconButton icon={Eye} title='View' />
              </div>,
            ];
          })}
        />
      </div>
    </div>
  );
}

function HospitalsView() {
  const [hospitals, setHospitals] = React.useState(ADMIN_HOSPITALS);
  const toggle = (id: string) =>
    setHospitals((p) =>
      p.map((h) => (h.id === id ? { ...h, featured: !h.featured } : h)),
    );
  return (
    <div className='overflow-hidden rounded-xl border border-surface-border bg-white'>
      <div className='flex items-center justify-between border-b border-surface-border px-5 py-3'>
        <span className='text-sm font-semibold text-ink-900'>
          {hospitals.length} partner hospitals
        </span>
        <Button size='sm'>+ Add Hospital</Button>
      </div>
      <DataTable
        columns={[
          'Hospital',
          'City',
          'Beds',
          'Rating',
          'Accreditation',
          'Leads',
          'Featured',
          'Status',
          'Actions',
        ]}
        rows={hospitals.map((h) => [
          <div key='h'>
            <div className='font-semibold text-ink-900'>{h.name}</div>
            <div className='text-[11px] text-ink-400'>{h.id}</div>
          </div>,
          h.city,
          h.beds.toLocaleString(),
          <span key='r' className='inline-flex items-center gap-1 font-semibold'>
            <Star className='h-3 w-3 fill-amber-400 text-amber-400' />
            {h.rating}
          </span>,
          <div key='a' className='flex flex-wrap gap-1'>
            {h.accreditation.map((a) => (
              <span
                key={a}
                className='inline-flex items-center rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700'
              >
                {a}
              </span>
            ))}
          </div>,
          <strong key='l'>{h.leads}</strong>,
          <button
            key='f'
            type='button'
            onClick={() => toggle(h.id)}
            className={cn(
              'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium',
              h.featured
                ? 'bg-amber-400 text-amber-950'
                : 'bg-surface-muted text-ink-500',
            )}
          >
            {h.featured ? 'Featured' : 'Set Featured'}
          </button>,
          <Badge key='s' tone='success'>
            Active
          </Badge>,
          <div key='ac' className='flex items-center gap-0.5'>
            <IconButton icon={Pencil} />
            <IconButton icon={Eye} />
            <IconButton icon={Trash2} tone='danger' />
          </div>,
        ])}
      />
    </div>
  );
}

function DoctorsView() {
  return (
    <div className='overflow-hidden rounded-xl border border-surface-border bg-white'>
      <div className='flex items-center justify-between border-b border-surface-border px-5 py-3'>
        <span className='text-sm font-semibold text-ink-900'>
          {ADMIN_DOCTORS.length} doctors
        </span>
        <Button size='sm'>+ Add Doctor</Button>
      </div>
      <DataTable
        columns={[
          'Doctor',
          'Specialty',
          'Hospital',
          'Experience',
          'Rating',
          'Reviews',
          'Fee',
          'Status',
          'Actions',
        ]}
        rows={ADMIN_DOCTORS.map((d) => [
          <div key='d'>
            <div className='font-semibold text-ink-900'>{d.name}</div>
            <div className='text-[11px] text-ink-400'>{d.id}</div>
          </div>,
          d.specialty,
          d.hospital,
          `${d.experience} yrs`,
          <span key='r' className='inline-flex items-center gap-1 font-semibold'>
            <Star className='h-3 w-3 fill-amber-400 text-amber-400' />
            {d.rating}
          </span>,
          d.reviews.toLocaleString(),
          `₹${d.consultFee.toLocaleString()}`,
          <Badge key='s' tone='success'>
            Active
          </Badge>,
          <div key='a' className='flex items-center gap-0.5'>
            <IconButton icon={Pencil} />
            <IconButton icon={Eye} />
            <IconButton icon={Trash2} tone='danger' />
          </div>,
        ])}
      />
    </div>
  );
}

function TreatmentsView() {
  return (
    <div className='overflow-hidden rounded-xl border border-surface-border bg-white'>
      <div className='flex items-center justify-between border-b border-surface-border px-5 py-3'>
        <span className='text-sm font-semibold text-ink-900'>
          {ADMIN_TREATMENTS.length} treatments
        </span>
        <Button size='sm'>+ Add Treatment</Button>
      </div>
      <DataTable
        columns={[
          'Treatment',
          'Category',
          'Min Cost',
          'Success Rate',
          'Hospitals',
          'Popular',
          'Status',
          'Actions',
        ]}
        rows={ADMIN_TREATMENTS.map((t) => [
          <div key='t'>
            <div className='font-semibold text-ink-900'>{t.name}</div>
            <div className='text-[11px] text-ink-400'>{t.id}</div>
          </div>,
          <Badge key='c' tone='brand'>
            {t.category}
          </Badge>,
          `₹${(t.costMin / 100000).toFixed(1)}L`,
          <div key='s' className='flex items-center gap-2'>
            <div className='h-1.5 w-16 overflow-hidden rounded-full bg-surface-border'>
              <div
                className={cn(
                  'h-full',
                  t.successRate >= 95
                    ? 'bg-emerald-500'
                    : t.successRate >= 85
                      ? 'bg-amber-500'
                      : 'bg-rose-500',
                )}
                style={{ width: `${t.successRate}%` }}
              />
            </div>
            <span className='text-xs font-semibold'>{t.successRate}%</span>
          </div>,
          t.hospitals,
          t.popular ? (
            <Badge key='p' tone='amber'>
              Popular
            </Badge>
          ) : (
            <span key='p' className='text-xs text-ink-400'>
              —
            </span>
          ),
          <Badge key='s' tone='success'>
            Active
          </Badge>,
          <div key='a' className='flex items-center gap-0.5'>
            <IconButton icon={Pencil} />
            <IconButton icon={Eye} />
            <IconButton icon={Trash2} tone='danger' />
          </div>,
        ])}
      />
    </div>
  );
}

function ReviewsView() {
  const [reviews, setReviews] = React.useState(REVIEWS_DATA);
  const [filter, setFilter] = React.useState<'all' | RevStatus>('all');
  const filtered = reviews.filter((r) => filter === 'all' || r.status === filter);
  const update = (id: string, status: RevStatus) =>
    setReviews((p) => p.map((r) => (r.id === id ? { ...r, status } : r)));

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap gap-2'>
        <button
          type='button'
          onClick={() => setFilter('all')}
          className={cn(
            'rounded-full px-3 py-1 text-xs font-medium',
            filter === 'all'
              ? 'bg-ink-900 text-white'
              : 'border border-surface-border bg-white text-ink-700',
          )}
        >
          All ({reviews.length})
        </button>
        {Object.entries(REV_STATUS).map(([k, v]) => {
          const count = reviews.filter((r) => r.status === (k as RevStatus)).length;
          return (
            <button
              key={k}
              type='button'
              onClick={() => setFilter(k as RevStatus)}
              className={cn(
                'rounded-full px-3 py-1 text-xs font-medium',
                filter === k
                  ? 'bg-ink-900 text-white'
                  : 'border border-surface-border bg-white text-ink-700',
              )}
            >
              {v.label} ({count})
            </button>
          );
        })}
      </div>

      <div className='overflow-hidden rounded-xl border border-surface-border bg-white'>
        <DataTable
          columns={[
            'Patient',
            'Rating',
            'Doctor',
            'Treatment',
            'Date',
            'Helpful',
            'Status',
            'Actions',
          ]}
          rows={filtered.map((r) => {
            const st = REV_STATUS[r.status];
            return [
              <div key='p'>
                <div className='font-semibold text-ink-900'>{r.patient}</div>
                <div className='text-xs text-ink-500'>{r.country}</div>
              </div>,
              <span key='r' className='text-amber-400'>
                {'★'.repeat(r.rating)}
                <span className='text-ink-300'>{'★'.repeat(5 - r.rating)}</span>
              </span>,
              r.doctor,
              r.treatment,
              <span key='d' className='text-xs text-ink-500'>
                {new Date(r.date).toLocaleDateString()}
              </span>,
              r.helpful,
              <Badge key='s' tone={st.tone}>
                {st.label}
              </Badge>,
              <div key='a' className='flex items-center gap-0.5'>
                {r.status !== 'approved' && (
                  <IconButton
                    icon={CheckCircle2}
                    tone='success'
                    onClick={() => update(r.id, 'approved')}
                    title='Approve'
                  />
                )}
                {r.status !== 'rejected' && (
                  <IconButton
                    icon={X}
                    tone='danger'
                    onClick={() => update(r.id, 'rejected')}
                    title='Reject'
                  />
                )}
                <IconButton icon={Eye} title='View' />
              </div>,
            ];
          })}
        />
      </div>
    </div>
  );
}

function SettingsView() {
  const sections: { title: string; fields: [string, string][] }[] = [
    {
      title: 'Site Information',
      fields: [
        ['Site Name', 'Nix Healthcare'],
        ['Tagline', 'Heal in India'],
        ['Support Email', 'care@nixhealthcare.com'],
        ['WhatsApp', '+91-11-4040-3333'],
      ],
    },
    {
      title: 'Lead Settings',
      fields: [
        ['Auto-reply delay', '2 hours'],
        ['CRM Webhook URL', ''],
        ['Email Notifications', 'enabled'],
        ['WhatsApp Notifications', 'enabled'],
      ],
    },
    {
      title: 'SEO & Analytics',
      fields: [
        ['Google Analytics ID', 'G-XXXXXXX'],
        ['Facebook Pixel', 'XXXXXXXXX'],
        ['Meta Title Suffix', '| Nix Healthcare'],
        ['Sitemap URL', 'nixhealthcare.com/sitemap.xml'],
      ],
    },
    {
      title: 'Payment Settings',
      fields: [
        ['Currency', 'INR (₹)'],
        ['Razorpay Key', 'rzp_live_XXXXXX'],
        ['EMI Enabled', 'Yes'],
        ['Invoice Prefix', 'NIX-'],
      ],
    },
  ];

  return (
    <div className='grid gap-5 lg:grid-cols-2'>
      {sections.map((s) => (
        <div
          key={s.title}
          className='rounded-xl border border-surface-border bg-white p-6'
        >
          <div className='text-sm font-semibold text-ink-900'>{s.title}</div>
          <div className='mt-4 space-y-3'>
            {s.fields.map(([label, val]) => (
              <div key={label}>
                <label className='text-xs font-medium uppercase tracking-wider text-ink-500'>
                  {label}
                </label>
                <Input defaultValue={val} className='mt-1.5' />
              </div>
            ))}
          </div>
          <Button size='sm' className='mt-5'>
            Save Changes
            <ChevronRight className='h-4 w-4' />
          </Button>
        </div>
      ))}
    </div>
  );
}
