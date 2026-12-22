import type { NutritionistContent } from '@/content/schema';
import { CaseStudyHeading } from '@/components/projects/CaseStudyHeading';

/** Nutritionist "01 / Overview — Problem & solution": narrative + brief/approach cards. */
export function NutritionistOverview({ overview }: { overview: NutritionistContent['overview'] }) {
  return (
    <section
      aria-labelledby="overview-title"
      className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14"
    >
      <CaseStudyHeading id="overview-title" eyebrow={overview.eyebrow} title={overview.title} />

      <div className="flex flex-col gap-6">
        <p className="max-w-measure text-body-lg text-text-secondary">{overview.paragraph}</p>

        <div className="grid gap-5 md:grid-cols-2">
          {[overview.brief, overview.approach].map((card) => (
            <div
              key={card.title}
              className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5"
            >
              <h3 className="text-label-caps text-accent-text uppercase">{card.title}</h3>
              <p className="text-body-sm text-text-primary">{card.text}</p>
              <p className="mt-auto text-caption text-text-muted">{card.basis}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
