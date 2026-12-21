import { getTranslations } from 'next-intl/server';
import { site } from '@/content/site';
import { Button } from '@/components/ui/Button';
import { ContactRings } from '@/components/artwork/ContactRings';

/** Full-bleed blue contact banner (Home + Testimonials footers in the design). */
export async function ContactBanner() {
  const t = await getTranslations('ContactBanner');

  return (
    <section
      aria-labelledby="contact-banner-title"
      className="art-banner-bg relative overflow-hidden text-on-accent"
    >
      <div className="relative mx-auto flex w-full max-w-site flex-col gap-8 px-5 py-16 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:py-20 xl:px-0">
        <div className="flex max-w-measure flex-col gap-4">
          <p className="text-label-caps text-on-accent uppercase">{t('label')}</p>
          <h2
            id="contact-banner-title"
            className="font-display text-mobile-display text-on-accent md:text-display-lg"
          >
            {t('title')}
          </h2>
          <p className="max-w-measure text-body-lg text-on-accent">{t('body')}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-2">
            <Button href="/contact" variant="inverse">
              {t('cta')}
            </Button>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center text-ui-label text-on-accent underline underline-offset-4"
            >
              {site.email}
            </a>
          </div>
        </div>
        <ContactRings className="hidden h-44 w-44 shrink-0 sm:block lg:h-56 lg:w-56" />
      </div>
    </section>
  );
}
