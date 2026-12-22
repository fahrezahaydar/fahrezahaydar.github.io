import type { HealthPalContent } from '@/content/schema';
import { Badge } from '@/components/ui/Badge';
import { Tag } from '@/components/ui/Tag';

/**
 * Health Pal "Architecture view" panel — 4 layers (full description desktop,
 * short on mobile), feature areas chips and current-focus card. No mock UI.
 */
export function HealthPalArchitectureView({
  architectureView: view,
}: {
  architectureView: HealthPalContent['architectureView'];
}) {
  return (
    <section
      aria-labelledby="arch-view-title"
      className="relative overflow-hidden rounded-xl border border-border bg-surface p-5 sm:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_85%_0%,var(--glow-primary-soft),transparent_55%)]"
      />

      <div className="relative flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-label-caps text-accent-text uppercase">{view.eyebrow}</p>
          <h2
            id="arch-view-title"
            className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
          >
            {view.title}
          </h2>
          <p className="max-w-measure text-body-sm text-text-secondary">{view.note}</p>
        </div>
        <div className="shrink-0">
          <Badge variant="neutral">{view.badge}</Badge>
        </div>
      </div>

      <ol className="relative mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {view.layers.map((layer) => (
          <li
            key={layer.number}
            className="flex flex-col gap-2 rounded-lg border border-border bg-surface-subtle p-4"
          >
            <p className="text-label-caps text-accent-text uppercase">
              {layer.number} · {layer.label}
            </p>
            <h3 className="font-display text-heading-h4 text-text-primary">{layer.title}</h3>
            <p className="hidden text-body-sm text-text-secondary md:block">{layer.description}</p>
            <p className="text-body-sm text-text-secondary md:hidden">{layer.short}</p>
          </li>
        ))}
      </ol>

      <p className="relative mt-3 text-caption text-text-muted md:hidden">{view.snapshotNote}</p>

      <div className="relative mt-6 grid gap-5 lg:grid-cols-[1fr_260px]">
        <div className="flex flex-col gap-3">
          <h3 className="text-label-caps text-text-secondary uppercase">
            {view.featureAreasTitle}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {view.featureAreas.map((area) => (
              <li key={area}>
                <Tag>{area}</Tag>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-1 rounded-lg border border-border bg-surface-subtle p-4">
          <p className="text-label-caps text-accent-text uppercase">{view.currentFocus.label}</p>
          <h3 className="font-display text-heading-h4 text-text-primary">
            {view.currentFocus.title}
          </h3>
          <p className="text-body-sm text-text-secondary">{view.currentFocus.note}</p>
        </div>
      </div>
    </section>
  );
}
