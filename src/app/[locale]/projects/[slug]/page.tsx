import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { PageStub } from '@/components/PageStub';
import { PROJECT_SLUGS } from '@/lib/routes';

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!(PROJECT_SLUGS as readonly string[]).includes(slug)) notFound();
  setRequestLocale(locale);
  return <PageStub route={`/projects/${slug}`} title={slug} />;
}
