import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PageStub } from '@/components/PageStub';

export const metadata: Metadata = {
  // Empty-state page: keep out of search indexes until real testimonials exist.
  robots: { index: false, follow: true },
};

export default async function TestimonialsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PageStub route="/testimonials" />;
}
