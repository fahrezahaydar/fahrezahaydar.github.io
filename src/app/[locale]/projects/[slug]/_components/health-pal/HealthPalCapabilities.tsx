import type { HealthPalContent } from '@/content/schema';
import { CaseStudyHeading } from '@/components/projects/CaseStudyHeading';

/** Health Pal "02 / Capabilities — Key features": numbered list of 9 in-progress areas. */
export function HealthPalCapabilities({
  capabilities,
}: {
  capabilities: HealthPalContent['capabilities'];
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
        {capabilities.items.map((item) => (
          <li
            key={item.number}
            className="flex items-baseline gap-3 rounded-lg border border-border p-4"
          >
            <span className="shrink-0 text-caption-medium text-accent-text">{item.number}</span>
            <span className="text-body-sm text-text-primary">{item.text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
