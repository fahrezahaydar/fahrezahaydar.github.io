import type { AboutContent } from '@/content/schema';

type EducationSectionProps = {
  education: AboutContent['education'];
  continuousLearning: AboutContent['continuousLearning'];
  currentlyLearning: AboutContent['currentlyLearning'];
};

/** About bottom block — Education + Continuous Learning on the left, Currently Learning on the right. */
export function EducationSection({
  education,
  continuousLearning,
  currentlyLearning,
}: EducationSectionProps) {
  return (
    <section aria-labelledby="education-title" className="border-t border-border py-16 md:py-20">
      <div className="mx-auto grid w-full max-w-site gap-12 px-5 md:px-10 lg:grid-cols-2 lg:gap-16 xl:px-0">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h2
              id="education-title"
              className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
            >
              {education.title}
            </h2>
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-heading-h4 text-text-primary">{education.degree}</h3>
              <p className="text-body-sm text-text-secondary">
                {education.institution} · {education.period}
              </p>
              <p className="mt-2 text-body-sm text-text-secondary">{education.detail}</p>
            </div>
          </div>

          <div className="flex flex-col gap-1 border-t border-border pt-6">
            <h3 className="font-display text-heading-h4 text-text-primary">
              {continuousLearning.title}
            </h3>
            <p className="text-caption-medium text-accent-text">{continuousLearning.subtitle}</p>
            <p className="mt-2 text-body-sm text-text-secondary">
              {continuousLearning.description}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-display text-mobile-h2 text-text-primary md:text-heading-h2">
            {currentlyLearning.title}
          </h2>
          <ul className="flex flex-col border-t border-border">
            {currentlyLearning.items.map((item) => (
              <li key={item.title} className="flex flex-col gap-1 border-b border-border py-5">
                <h3 className="font-display text-heading-h4 text-text-primary">{item.title}</h3>
                <p className="text-body-sm text-text-secondary">{item.meta}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
