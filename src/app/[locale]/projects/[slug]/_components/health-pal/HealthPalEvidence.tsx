import { getTranslations } from 'next-intl/server';
import type { HealthPalContent } from '@/content/schema';
import { CaseStudyHeading } from '@/components/projects/CaseStudyHeading';
import { Button } from '@/components/ui/Button';

function DashList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-body-sm text-text-secondary">
          <span aria-hidden="true" className="shrink-0 text-text-muted">
            —
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Health Pal "04 / Evidence" — stats, published/not-published lists, source & project notes. */
export async function HealthPalEvidence({ evidence }: { evidence: HealthPalContent['evidence'] }) {
  const tCommon = await getTranslations('Common');
  const newTab = tCommon('opensInNewTab');

  return (
    <section aria-labelledby="evidence-title" className="flex flex-col gap-6">
      <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
        <CaseStudyHeading
          id="evidence-title"
          eyebrow={evidence.eyebrow}
          title={evidence.title}
          lead={evidence.lead}
        />

        <div className="flex flex-col gap-5">
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {evidence.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-4"
              >
                <dt className="text-label-caps text-text-muted uppercase">{stat.label}</dt>
                <dd className="font-display text-heading-h4 text-text-primary">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
              <h3 className="text-label-caps text-accent-text uppercase">
                {evidence.notPublishedTitle}
              </h3>
              <DashList items={evidence.notPublished} />
            </div>
            <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
              <h3 className="text-label-caps text-accent-text uppercase">
                {evidence.documentsTitle}
              </h3>
              <DashList items={evidence.documents} />
            </div>
          </div>

          <p className="text-caption text-text-muted">{evidence.snapshotNote}</p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5 sm:p-6">
          <h3 className="text-label-caps text-accent-text uppercase">{evidence.source.title}</h3>
          <p className="font-display text-heading-h4 text-text-primary">{evidence.source.lead}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              href={evidence.source.repo.href}
              variant="primary"
              externalLabel={newTab}
              className="min-h-10 px-4 py-2 text-caption-medium"
            >
              {evidence.source.repo.label}
            </Button>
            <p className="inline-flex min-h-10 items-center gap-2 rounded-pill border border-border px-4 text-caption text-text-secondary">
              <span
                aria-hidden="true"
                className="size-2 rounded-pill border-2 border-border-control"
              />
              {evidence.source.demoNote}
            </p>
          </div>
          <p className="text-caption break-all text-text-muted">{evidence.source.repoNote}</p>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5 sm:p-6">
          <h3 className="text-label-caps text-accent-text uppercase">
            {evidence.projectNotes.title}
          </h3>
          <ul className="flex flex-col gap-2">
            {evidence.projectNotes.items.map((item) => (
              <li key={item.label} className="text-body-sm text-text-secondary">
                <span className="font-medium text-text-primary">{item.label}</span> — {item.value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
