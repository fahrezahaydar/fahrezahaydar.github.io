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
    path: '/experience',
    meta: getContent(locale).meta.experience,
  });
}

export default async function ExperiencePage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { meta } = getContent(locale);
  return (
    <PageStub
      route="/experience"
      title={meta.experience.title}
      description={meta.experience.description}
    />
  );
}
