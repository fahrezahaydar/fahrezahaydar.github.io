import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getContent } from '@/content';
import { routing } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { buildJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/seo/JsonLd';
import { ContactBanner } from '@/components/sections/ContactBanner';
import { AboutPreview } from './_components/home/AboutPreview';
import { ExperiencePreview } from './_components/home/ExperiencePreview';
import { HeroSection } from './_components/home/HeroSection';
import { SelectedWorkSection } from './_components/home/SelectedWorkSection';
import { ToolsSection } from './_components/home/ToolsSection';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return buildPageMetadata({ locale, path: '/', meta: getContent(locale).meta.home });
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { home } = getContent(locale);

  return (
    <>
      <JsonLd data={buildJsonLd(locale, '/', getContent(locale))} />
      <HeroSection hero={home.hero} />
      <SelectedWorkSection selectedWork={home.selectedWork} />
      <ToolsSection tools={home.tools} />
      <ExperiencePreview preview={home.experiencePreview} />
      <AboutPreview preview={home.aboutPreview} />
      <ContactBanner />
    </>
  );
}
