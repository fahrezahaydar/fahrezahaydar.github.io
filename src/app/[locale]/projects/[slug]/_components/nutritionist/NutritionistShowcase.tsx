import { getTranslations } from 'next-intl/server';
import type { NutritionistContent } from '@/content/schema';
import { Badge } from '@/components/ui/Badge';
import { ProjectScreenshot, type CaptureKey } from './ProjectScreenshot';

/** Each implementation column uses its live deployment capture. */
const CAPTURE_BY_REPO: Record<string, CaptureKey> = {
  next_nutritionist: 'nextnutri-home',
  svelte_nutritionist: 'svelte-home',
  jaspr_nutritionists: 'jaspr-home',
};

/** Nutritionist showcase — 3 live implementations with responsive captures. */
export async function NutritionistShowcase({
  showcase,
}: {
  showcase: NutritionistContent['showcase'];
}) {
  const tCommon = await getTranslations('Common');
  const newTab = tCommon('opensInNewTab');
  const altByKey = new Map(showcase.captures.map((capture) => [capture.key, capture.alt]));

  return (
    <section
      aria-labelledby="showcase-title"
      className="relative overflow-hidden rounded-xl border border-border bg-surface p-5 sm:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_85%_0%,var(--glow-primary-soft),transparent_55%)]"
      />

      <div className="relative flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-8">
        <p className="max-w-measure text-label-caps text-accent-text uppercase">
          {showcase.eyebrow}
        </p>
        <div className="shrink-0">
          <Badge variant="neutral">{showcase.title}</Badge>
        </div>
      </div>

      <div className="relative mt-6 grid gap-5 md:grid-cols-3">
        {showcase.implementations.map((implementation) => {
          const captureKey = CAPTURE_BY_REPO[implementation.repo];
          const alt = altByKey.get(captureKey) ?? implementation.framework;
          return (
            <figure key={implementation.repo} className="flex flex-col gap-3">
              <a
                href={implementation.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-lg border border-border"
              >
                <ProjectScreenshot
                  name={captureKey}
                  alt={alt}
                  sizes="(min-width: 1024px) 340px, (min-width: 768px) 28vw, 88vw"
                />
                <span className="sr-only"> {newTab}</span>
              </a>
              <figcaption className="flex flex-col gap-1">
                <p className="text-caption-medium text-text-primary">{implementation.repo}</p>
                <h3 className="font-display text-heading-h4 text-text-primary">
                  {implementation.framework}
                </h3>
                <p className="text-body-sm text-text-secondary">{implementation.detail}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <p className="relative mt-6 text-body-sm text-text-secondary">{showcase.note}</p>
    </section>
  );
}
