import { getTranslations } from 'next-intl/server';
import type { HealthPalContent } from '@/content/schema';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Button } from '@/components/ui/Button';

/** Health Pal header — back link, eyebrow, tags, title, intro, GitHub CTA column and quick facts. */
export async function HealthPalHeader({
  header,
  facts,
}: {
  header: HealthPalContent['header'];
  facts: HealthPalContent['facts'];
}) {
  const tCommon = await getTranslations('Common');
  const newTab = tCommon('opensInNewTab');

  return (
    <header className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <ArrowLink href={header.back.href}>{header.back.label}</ArrowLink>
        <p className="text-label-caps text-text-muted uppercase">{header.eyebrow}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px] lg:items-start lg:gap-12">
        <div className="flex flex-col gap-3">
          <p className="text-label-caps text-accent-text uppercase">{header.tags}</p>
          <h1 className="font-display text-mobile-hero text-text-primary md:text-display-xl">
            {header.title}
          </h1>
          <p className="max-w-measure text-lead text-text-secondary">{header.intro}</p>
        </div>

        <div className="flex flex-col gap-3 lg:w-[300px]">
          <Button
            href={header.primaryCta.href}
            variant="primary"
            externalLabel={newTab}
            className="w-full"
          >
            {header.primaryCta.label}
          </Button>
          <p className="inline-flex min-h-10 items-center justify-center gap-2 rounded-pill border border-border bg-surface px-4 text-caption text-text-secondary">
            <span
              aria-hidden="true"
              className="size-2 rounded-pill border-2 border-border-control"
            />
            {header.noDemoLabel}
          </p>
          <p className="text-center text-caption break-all text-text-muted">{header.repoDisplay}</p>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-4 border-t border-border pt-4 sm:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-1">
            <dt className="text-label-caps text-text-muted uppercase">{fact.label}</dt>
            <dd className="text-body-sm font-medium text-text-primary">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
