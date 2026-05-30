'use client';

import { Clock, Mail, Phone } from 'lucide-react';

import { useHome } from '@/lib/i18n/useHome';

export function TopBar() {
  const home = useHome();
  return (
    <div className='hidden border-b border-white/5 bg-ink-900 text-white/70 md:block'>
      <div className='container-page flex items-center justify-between py-2 text-xs'>
        <div className='flex items-center gap-6'>
          <a
            href={`tel:${home.topbar_phone}`}
            className='flex items-center gap-1.5 transition-colors hover:text-white'
          >
            <Phone className='h-3.5 w-3.5' />
            {home.topbar_phone}
          </a>
          <a
            href={`mailto:${home.topbar_email}`}
            className='flex items-center gap-1.5 transition-colors hover:text-white'
          >
            <Mail className='h-3.5 w-3.5' />
            {home.topbar_email}
          </a>
        </div>
        <div className='flex items-center gap-1.5'>
          <Clock className='h-3.5 w-3.5' />
          {home.topbar_support}
        </div>
      </div>
    </div>
  );
}
