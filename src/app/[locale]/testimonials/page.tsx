import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { PageStub } from '@/components/PageStub';
import { getContent } from '@/content';
import { routing } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';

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
  const { meta } = getContent(locale);
  return (
    <PageStub
      route="/testimonials"
      title={meta.testimonials.title}
      description={meta.testimonials.description}
    />
  );
}
