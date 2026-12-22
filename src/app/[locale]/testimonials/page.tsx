import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getContent } from '@/content';
import { routing } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { buildJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/seo/JsonLd';
import { HowItWorksSection } from './_components/HowItWorksSection';
import { TestimonialsHero } from './_components/TestimonialsHero';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return buildPageMetadata({
    locale,
    path: '/testimonials',
    meta: getContent(locale).meta.testimonials,
    // Empty-state page: keep out of search indexes until real testimonials exist.
    noindex: true,
  });
}

export default async function TestimonialsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { testimonials } = getContent(locale);

  return (
    <>
      <JsonLd data={buildJsonLd(locale, '/testimonials', getContent(locale))} />
      <TestimonialsHero content={testimonials} />
      <HowItWorksSection howItWorks={testimonials.howItWorks} />
    </>
  );
}
