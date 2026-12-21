import type { ExperienceContent } from '@/content/schema';
import { ArrowLink } from '@/components/ui/ArrowLink';

/** Experience "Work experience" — intro/CTA on the left, 3-role timeline with bullets on the right. */
export function WorkExperienceSection({ work }: { work: ExperienceContent['work'] }) {
  return (
    <section aria-labelledby="work-title" className="py-14 md:py-20">
      <div className="mx-auto grid w-full max-w-site gap-10 px-5 md:px-10 lg:grid-cols-[0.78fr_1.22fr] xl:px-0">
        <div className="flex flex-col gap-4">
          <h2
            id="work-title"
            className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
          >
            {work.title}
          </h2>
          <p className="max-w-measure text-lead text-text-secondary">{work.lead}</p>
          <ArrowLink href={work.action.href}>{work.action.label}</ArrowLink>
        </div>

        <ol className="relative flex flex-col gap-10 border-l border-border pl-6">
          {work.items.map((item) => (
            <li key={`${item.company}-${item.period}`} className="relative flex flex-col">
              <span
                aria-hidden="true"
                className="absolute top-1 -left-[30px] size-3 rounded-pill border-2 border-accent-text bg-background ring-4 ring-accent-soft"
              />
              <p className="text-caption-medium text-accent-text">{item.period}</p>
              <h3 className="mt-1 font-display text-heading-h3 text-text-primary">{item.role}</h3>
              <p className="text-body-sm text-text-secondary">{item.company}</p>
              <ul className="mt-3 flex flex-col gap-2">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-body-sm text-text-secondary">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-[2px] bg-accent-text"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
