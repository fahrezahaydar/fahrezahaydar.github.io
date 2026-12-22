import type { NutritionistContent } from '@/content/schema';
import { CaseStudyHeading } from '@/components/projects/CaseStudyHeading';

/** Nutritionist "02 / Capabilities — Key features": numbered list of 10 documented features. */
export function NutritionistCapabilities({
  capabilities,
}: {
  capabilities: NutritionistContent['capabilities'];
}) {
  return (
    <section
      aria-labelledby="capabilities-title"
      className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14"
    >
      <CaseStudyHeading
        id="capabilities-title"
        eyebrow={capabilities.eyebrow}
        title={capabilities.title}
        lead={capabilities.lead}
      />

      <ol className="grid gap-4 sm:grid-cols-2">
        {capabilities.items.map((text, index) => (
          <li key={text} className="flex items-baseline gap-3 rounded-lg border border-border p-4">
            <span className="shrink-0 text-caption-medium text-accent-text">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="text-body-sm text-text-primary">{text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
