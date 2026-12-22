import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getContent } from '@/content';
import { routing } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { buildJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/seo/JsonLd';
import { AtAGlanceSection } from './_components/AtAGlanceSection';
import { ProfileOverview } from './_components/ProfileOverview';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return buildPageMetadata({ locale, path: '/resume', meta: getContent(locale).meta.resume });
}

export default async function ResumePage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { resume } = getContent(locale);

  return (
    <>
      <JsonLd data={buildJsonLd(locale, '/resume', getContent(locale))} />
      <header className="pt-12 pb-2 md:pt-16 md:pb-4">
        <div className="mx-auto flex w-full max-w-site flex-col gap-3 px-5 md:px-10 xl:px-0">
          <p className="text-label-caps text-accent-text uppercase">{resume.header.eyebrow}</p>
          <h1 className="font-display text-mobile-hero text-text-primary md:text-display-lg">
            {resume.header.title}
          </h1>
          <p className="max-w-measure text-lead text-text-secondary">{resume.header.lead}</p>
        </div>
      </header>

      <ProfileOverview profile={resume.profile} />
      <AtAGlanceSection atAGlance={resume.atAGlance} />
    </>
  );
}
