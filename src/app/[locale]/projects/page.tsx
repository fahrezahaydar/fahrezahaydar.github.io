import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getContent } from '@/content';
import { routing } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { buildJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/seo/JsonLd';
import { MoreOnGitHub } from './_components/MoreOnGitHub';
import { ProjectsExplorer } from './_components/ProjectsExplorer';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return buildPageMetadata({
    locale,
    path: '/projects',
    meta: getContent(locale).meta.projects,
  });
}

export default async function ProjectsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { projects } = getContent(locale);

  return (
    <>
      <JsonLd data={buildJsonLd(locale, '/projects', getContent(locale))} />
      <div className="mx-auto flex w-full max-w-site flex-col gap-10 px-5 py-12 md:px-10 md:py-16 xl:px-0">
        <header className="grid gap-5 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-10">
          <div className="flex flex-col gap-3">
            <p className="text-label-caps text-accent-text uppercase">{projects.header.eyebrow}</p>
            <h1 className="font-display text-mobile-hero text-text-primary md:text-display-lg">
              {projects.header.title}
            </h1>
          </div>
          <p className="max-w-measure text-lead text-text-secondary md:justify-self-end">
            {projects.header.lead}
          </p>
        </header>

        <ProjectsExplorer cards={projects.cards} />
        <MoreOnGitHub more={projects.more} />
      </div>
    </>
  );
}
