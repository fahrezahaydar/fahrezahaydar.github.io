import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getContent } from '@/content';
import { routing } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { buildJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/seo/JsonLd';
import { ContactDetails } from './_components/ContactDetails';
import { ContactForm } from './_components/ContactForm';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return buildPageMetadata({ locale, path: '/contact', meta: getContent(locale).meta.contact });
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { contact } = getContent(locale);

  return (
    <>
      <JsonLd data={buildJsonLd(locale, '/contact', getContent(locale))} />
      <div className="mx-auto flex w-full max-w-site flex-col gap-10 px-5 py-12 md:px-10 md:py-16 xl:px-0">
        <header className="flex flex-col gap-3">
          <p className="text-label-caps text-accent-text uppercase">{contact.header.eyebrow}</p>
          <h1 className="font-display text-mobile-hero text-text-primary md:text-display-lg">
            {contact.header.title}
          </h1>
          <p className="max-w-measure text-lead text-text-secondary">{contact.header.lead}</p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
          <ContactDetails contact={contact} />
          <ContactForm />
        </div>
      </div>
    </>
  );
}
