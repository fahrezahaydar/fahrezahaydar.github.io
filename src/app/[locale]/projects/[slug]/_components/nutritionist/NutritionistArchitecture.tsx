import { getTranslations } from 'next-intl/server';
import type { NutritionistContent } from '@/content/schema';
import { CaseStudyHeading } from '@/components/projects/CaseStudyHeading';
import { Tag } from '@/components/ui/Tag';

/** Nutritionist "03 / Under the hood — Stack & architecture": stack chips + 5 implementation notes. */
export async function NutritionistArchitecture({
  architecture,
}: {
  architecture: NutritionistContent['architecture'];
}) {
  const t = await getTranslations('CaseStudy');

  return (
    <section
      aria-labelledby="stack-architecture-title"
      className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14"
    >
      <CaseStudyHeading
        id="stack-architecture-title"
        eyebrow={architecture.eyebrow}
        title={architecture.title}
        lead={architecture.lead}
      />

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h3 className="text-label-caps text-text-secondary uppercase">{t('coreStack')}</h3>
          <ul className="flex flex-wrap gap-2">
            {architecture.coreStack.map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-label-caps text-text-secondary uppercase">{t('alsoInRepos')}</h3>
          <ul className="flex flex-wrap gap-2">
            {architecture.alsoInRepos.map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-label-caps text-text-secondary uppercase">
            {t('implementationOverview')}
          </h3>
          <ol className="flex flex-col gap-5">
            {architecture.implementation.map((item) => (
              <li key={item.number} className="grid grid-cols-[28px_1fr] gap-3">
                <span className="pt-0.5 text-caption-medium text-accent-text">{item.number}</span>
                <div className="flex flex-col gap-1">
                  <h4 className="text-body-strong text-text-primary">{item.title}</h4>
                  <p className="text-body-sm text-text-secondary">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
