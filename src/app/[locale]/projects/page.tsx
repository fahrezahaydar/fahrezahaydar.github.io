import { setRequestLocale } from 'next-intl/server';
import { PageStub } from '@/components/PageStub';

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PageStub route="/projects" />;
}
