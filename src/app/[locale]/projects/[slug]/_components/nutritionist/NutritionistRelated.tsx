import type { NutritionistContent } from '@/content/schema';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { RelatedProjectCard } from '@/components/projects/RelatedProjectCard';

/** Nutritionist "Related projects" — heading + 2 compact linked cards. */
export function NutritionistRelated({ related }: { related: NutritionistContent['related'] }) {
  return (
    <section aria-labelledby="related-projects-title" className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-label-caps text-accent-text uppercase">{related.title}</p>
          <h2
            id="related-projects-title"
            className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
          >
            {related.lead}
          </h2>
        </div>
        <ArrowLink href={related.action.href}>{related.action.label}</ArrowLink>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {related.projects.map((project) => (
          <RelatedProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
