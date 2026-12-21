import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { site } from '@/content/site';
import { NAV_ITEMS } from '@/lib/nav';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { SocialLink } from '@/components/ui/SocialLink';
import { BrandMark } from './BrandMark';

export async function SiteFooter() {
  const t = await getTranslations('Footer');
  const tNav = await getTranslations('Nav');
  const tCommon = await getTranslations('Common');
  const year = new Date().getFullYear();
  const newTab = ` ${tCommon('opensInNewTab')}`;

  return (
    <footer aria-label={t('landmarkLabel')} className="border-t border-border bg-background">
      <div className="mx-auto grid w-full max-w-site gap-10 px-5 py-14 md:grid-cols-2 md:px-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr] xl:px-0">
        <div className="flex max-w-sm flex-col gap-3">
          <BrandMark />
          <p className="text-body-sm text-text-secondary">{t('tagline')}</p>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-11 w-fit items-center text-ui-label text-accent-text underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
        </div>

        <div>
          <h2 className="text-label-caps text-text-muted uppercase">{t('pagesHeading')}</h2>
          <ul className="mt-2 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-9 items-center text-body-sm text-text-secondary transition-colors hover:text-text-primary"
                >
                  {tNav(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-label-caps text-text-muted uppercase">{t('elsewhereHeading')}</h2>
          <ul className="mt-2 flex flex-col">
            <li>
              <SocialLink href={site.githubUrl} externalLabel={newTab}>
                {t('socialGithub')}
              </SocialLink>
            </li>
            <li>
              <SocialLink href={site.linkedinUrl} externalLabel={newTab}>
                {t('socialLinkedin')}
              </SocialLink>
            </li>
            <li>
              <SocialLink href={site.instagramUrl} externalLabel={newTab}>
                {t('socialInstagram')}
              </SocialLink>
            </li>
            <li>
              <SocialLink href={`mailto:${site.email}`}>{t('socialEmail')}</SocialLink>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-label-caps text-text-muted uppercase">{t('contactHeading')}</h2>
          <p className="mt-2 text-body-sm text-text-secondary">{t('location')}</p>
          <p className="text-body-sm text-text-secondary">{t('status')}</p>
          <ArrowLink href="/contact" className="mt-2">
            {t('contactCta')}
          </ArrowLink>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-site flex-col gap-1 px-5 py-6 text-caption text-text-muted md:flex-row md:items-center md:justify-between md:px-10 xl:px-0">
          <p>{t('copyright', { year })}</p>
          <p>{t('credit')}</p>
        </div>
      </div>
    </footer>
  );
}
