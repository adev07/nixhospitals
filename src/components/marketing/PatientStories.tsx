'use client';

import { Play } from 'lucide-react';

import { useHome } from '@/lib/i18n/useHome';

import { Section, SectionHeading } from './Section';

export function PatientStories() {
  const home = useHome();
  return (
    <Section tone='muted' glow='right'>
      <SectionHeading
        eyebrow={home.stories_eyebrow}
        title={home.stories_title}
        sub={home.stories_sub}
      />

      <div className='mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4'>
          {home.stories.map((story) => (
            <div key={story.title} className='flex flex-col'>
              <div className='relative aspect-[9/16] overflow-hidden rounded-2xl border border-surface-border bg-ink-900 shadow-sm'>
                {story.youtubeId ? (
                  <iframe
                    className='absolute inset-0 h-full w-full'
                    src={`https://www.youtube.com/embed/${story.youtubeId}`}
                    title={story.title}
                    allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                    allowFullScreen
                  />
                ) : (
                  <div className='absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-ink-800 to-ink-900'>
                    <span className='flex h-14 w-14 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm ring-1 ring-white/25 transition-transform hover:scale-105'>
                      <Play className='h-6 w-6 fill-white text-white' />
                    </span>
                    <span className='text-xs font-medium uppercase tracking-wider text-white/70'>
                      YouTube Short
                    </span>
                  </div>
                )}
              </div>
              <p className='mt-3 text-center text-sm font-medium text-ink-700'>
                {story.title}
              </p>
            </div>
          ))}
        </div>
    </Section>
  );
}
