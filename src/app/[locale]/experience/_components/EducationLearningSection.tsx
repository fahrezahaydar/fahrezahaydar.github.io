import type { ExperienceContent } from '@/content/schema';

/** Experience "Education & continuous learning" — banded section with education + currently learning columns. */
export function EducationLearningSection({
  education,
}: {
  education: ExperienceContent['education'];
}) {
  const { education: edu, continuousLearning, currentlyLearning } = education;

  return (
    <section
      aria-labelledby="education-learning-title"
      className="border-y border-border bg-surface-subtle py-16 md:py-20"
    >
      <div className="mx-auto flex w-full max-w-site flex-col gap-10 px-5 md:px-10 xl:px-0">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2
            id="education-learning-title"
            className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
          >
            {education.title}
          </h2>
          <p className="max-w-measure text-body-md text-text-secondary md:text-right">
            {education.lead}
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <p className="border-b border-border pb-3 text-label-caps text-accent-text uppercase">
                {edu.label}
              </p>
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-heading-h4 text-text-primary">{edu.degree}</h3>
                <p className="text-body-sm text-text-secondary">
                  {edu.institution} · {edu.period}
                </p>
                <p className="mt-1 text-body-sm text-text-secondary">{edu.detail}</p>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="font-display text-heading-h4 text-text-primary">
                {continuousLearning.title}
              </h3>
              <p className="text-body-sm text-text-primary">{continuousLearning.subtitle}</p>
              <p className="text-body-sm text-text-secondary">{continuousLearning.description}</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="border-b border-border pb-3 text-label-caps text-accent-text uppercase">
              {currentlyLearning.title}
            </p>
            <ul className="flex flex-col divide-y divide-border">
              {currentlyLearning.items.map((item) => (
                <li key={item.title} className="flex flex-col gap-1 py-4 first:pt-0">
                  <h3 className="font-display text-heading-h4 text-text-primary">{item.title}</h3>
                  <p className="text-body-sm text-text-secondary">{item.meta}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
