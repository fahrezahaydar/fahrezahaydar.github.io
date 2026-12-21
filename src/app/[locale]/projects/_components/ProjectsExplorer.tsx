'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { ProjectsContent } from '@/content/schema';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { cn } from '@/lib/cn';

type StatusFilter = 'all' | 'ongoing' | 'completed';

const FILTERS: StatusFilter[] = ['all', 'ongoing', 'completed'];

/**
 * Projects list + Status filter (client island, M4c):
 * - chips `All / Ongoing / Completed` with `aria-pressed`
 * - live region announces "Showing X of 3 projects"
 * - state lives in memory only (no URL query sync — decision G4)
 */
export function ProjectsExplorer({ cards }: { cards: ProjectsContent['cards'] }) {
  const t = useTranslations('ProjectsFilter');
  const [status, setStatus] = useState<StatusFilter>('all');

  const visible = status === 'all' ? cards : cards.filter((card) => card.status === status);
  const [featured, ...rest] = cards;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label={t('label')} className="flex flex-wrap gap-2">
          {FILTERS.map((key) => {
            const active = key === status;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setStatus(key)}
                className={cn(
                  'inline-flex min-h-11 items-center rounded-pill border px-4 text-ui-label transition-colors',
                  active
                    ? 'border-primary bg-primary text-text-on-accent'
                    : 'border-border bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary',
                )}
              >
                {t(key)}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="text-caption text-text-secondary">
          {t('liveRegion', { shown: visible.length, total: cards.length })}
        </p>
      </div>

      {status === 'all' ? (
        <div className="flex flex-col gap-6">
          {featured ? <ProjectCard card={featured} variant="featured" /> : null}
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((card) => (
              <ProjectCard key={card.id} card={card} variant="standard" />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((card) => (
            <ProjectCard key={card.id} card={card} variant="standard" />
          ))}
        </div>
      )}
    </div>
  );
}
