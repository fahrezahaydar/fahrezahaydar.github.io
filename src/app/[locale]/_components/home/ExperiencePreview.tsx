import type { HomeContent } from '@/content/schema';
import { ArrowLink } from '@/components/ui/ArrowLink';

/** Home experience preview — intro on the left, three-item timeline on the right. */
export function ExperiencePreview({ preview }: { preview: HomeContent['experiencePreview'] }) {
  return (
    <section
      aria-labelledby="experience-preview-title"
      className="border-t border-border py-16 md:py-20"
    >
      <div className="mx-auto grid w-full max-w-site gap-10 px-5 md:px-10 lg:grid-cols-[0.8fr_1.2fr] xl:px-0">
        <div className="flex flex-col gap-4">
          <h2
            id="experience-preview-title"
            className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
          >
            {preview.title}
          </h2>
          <p className="max-w-measure text-lead text-text-secondary">{preview.lead}</p>
          <ArrowLink href={preview.action.href}>{preview.action.label}</ArrowLink>
        </div>

        <ol className="relative flex flex-col gap-7 border-l border-border pl-6">
          {preview.items.map((item) => (
            <li key={`${item.company}-${item.period}`} className="relative flex flex-col gap-1">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[29px] size-2 rounded-pill bg-primary ring-4 ring-background"
              />
              <p className="text-caption-medium text-accent-text">{item.period}</p>
              <h3 className="font-display text-heading-h4 text-text-primary">{item.role}</h3>
              <p className="text-body-sm text-text-secondary">{item.company}</p>
              <p className="mt-1 text-body-sm text-text-secondary">{item.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
