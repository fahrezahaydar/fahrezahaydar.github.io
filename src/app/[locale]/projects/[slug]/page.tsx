import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { PageStub } from '@/components/PageStub';
import { getContent } from '@/content';
import { routing } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { PROJECT_SLUGS, type ProjectSlug } from '@/lib/routes';
import { HealthPalCaseStudy } from './_components/health-pal/HealthPalCaseStudy';
import { WeatherlyCaseStudy } from './_components/weatherly/WeatherlyCaseStudy';

export const dynamicParams = false;

const META_KEY = {
  'health-pal': 'healthPal',
  weatherly: 'weatherly',
  'nutritionist-website': 'nutritionist',
} as const satisfies Record<ProjectSlug, string>;

type PageProps = { params: Promise<{ locale: string; slug: string }> };

function isProjectSlug(slug: string): slug is ProjectSlug {
  return (PROJECT_SLUGS as readonly string[]).includes(slug);
}

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isProjectSlug(slug)) notFound();
  const meta = getContent(locale).meta[META_KEY[slug]];
  return buildPageMetadata({ locale, path: `/projects/${slug}`, meta });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isProjectSlug(slug)) notFound();
  setRequestLocale(locale);
  const content = getContent(locale);

  if (slug === 'weatherly') {
    return <WeatherlyCaseStudy content={content.caseStudies.weatherly} />;
  }

  if (slug === 'health-pal') {
    return <HealthPalCaseStudy content={content.caseStudies.healthPal} />;
  }

  const meta = content.meta[META_KEY[slug]];
  return <PageStub route={`/projects/${slug}`} title={meta.title} description={meta.description} />;
}
