import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getContent } from '@/content';
import { routing } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { buildJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/seo/JsonLd';
import { AboutHeader } from './_components/AboutHeader';
import { EducationSection } from './_components/EducationSection';
import { HowIWorkSection } from './_components/HowIWorkSection';
import { ToolkitSection } from './_components/ToolkitSection';
import { ValuesSection } from './_components/ValuesSection';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return buildPageMetadata({ locale, path: '/about', meta: getContent(locale).meta.about });
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { about } = getContent(locale);

  return (
    <>
      <JsonLd data={buildJsonLd(locale, '/about', getContent(locale))} />
      <AboutHeader header={about.header} />
      <HowIWorkSection howIWork={about.howIWork} />
      <ValuesSection values={about.values} />
      <ToolkitSection toolkit={about.toolkit} />
      <EducationSection
        education={about.education}
        continuousLearning={about.continuousLearning}
        currentlyLearning={about.currentlyLearning}
      />
    </>
  );
}
