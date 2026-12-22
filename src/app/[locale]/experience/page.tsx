import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getContent } from '@/content';
import { routing } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { buildJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/seo/JsonLd';
import { EducationLearningSection } from './_components/EducationLearningSection';
import { WorkExperienceSection } from './_components/WorkExperienceSection';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return buildPageMetadata({
    locale,
    path: '/experience',
    meta: getContent(locale).meta.experience,
  });
}

export default async function ExperiencePage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { experience } = getContent(locale);

  return (
    <>
      <JsonLd data={buildJsonLd(locale, '/experience', getContent(locale))} />
      <header className="pt-12 pb-2 md:pt-16 md:pb-4">
        <div className="mx-auto flex w-full max-w-site flex-col gap-3 px-5 md:px-10 xl:px-0">
          <p className="text-label-caps text-accent-text uppercase">{experience.header.eyebrow}</p>
          <h1 className="font-display text-mobile-hero text-text-primary md:text-display-lg">
            {experience.header.title}
          </h1>
          <p className="max-w-measure text-lead text-text-secondary">{experience.header.lead}</p>
        </div>
      </header>

      <WorkExperienceSection work={experience.work} />
      <EducationLearningSection education={experience.education} />
    </>
  );
}
