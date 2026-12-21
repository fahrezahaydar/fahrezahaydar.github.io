import { getTranslations } from 'next-intl/server';
import type { HomeContent } from '@/content/schema';
import { site } from '@/content/site';
import { SignalArtwork } from '@/components/artwork/SignalArtwork';
import { Button } from '@/components/ui/Button';
import { SocialLink } from '@/components/ui/SocialLink';

/** Home hero — headline, CTAs and the Signal artwork panel with quick facts. */
export async function HeroSection({ hero }: { hero: HomeContent['hero'] }) {
  const [tFooter, tCommon] = await Promise.all([
    getTranslations('Footer'),
    getTranslations('Common'),
  ]);
  const newTab = ` ${tCommon('opensInNewTab')}`;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-site gap-12 px-5 py-12 md:px-10 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 xl:px-0 xl:py-20">
        <div className="flex flex-col gap-6">
          <p className="flex items-center gap-2.5 text-caption-medium text-text-secondary">
            <span aria-hidden="true" className="size-2 rounded-pill bg-success" />
            {hero.status}
          </p>

          <h1
            id="hero-title"
            className="font-display text-mobile-hero text-text-primary md:text-display-xl xl:text-display-hero"
          >
            {hero.headline}
          </h1>

          <div className="flex flex-col gap-3">
            <p className="text-body-strong text-accent-text">{hero.role}</p>
            <p className="max-w-measure text-lead text-text-secondary">{hero.intro}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
            <Button href={hero.primaryCta.href} variant="primary">
              {hero.primaryCta.label}
            </Button>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center text-ui-label text-accent-text underline-offset-4 hover:underline"
            >
              {hero.emailCtaPrefix} {site.email} →
            </a>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-1">
            <li>
              <SocialLink href={site.githubUrl} externalLabel={newTab}>
                {tFooter('socialGithub')}
              </SocialLink>
            </li>
            <li>
              <SocialLink href={site.linkedinUrl} externalLabel={newTab}>
                {tFooter('socialLinkedin')}
              </SocialLink>
            </li>
            <li>
              <SocialLink href={site.instagramUrl} externalLabel={newTab}>
                {tFooter('socialInstagram')}
              </SocialLink>
            </li>
          </ul>
        </div>

        <div className="relative rounded-xl border border-border bg-surface p-4 sm:p-5">
          <div className="relative">
            <SignalArtwork className="aspect-[16/11] w-full rounded-lg" />
            <p className="absolute top-4 left-4 text-label-caps text-text-secondary uppercase">
              {hero.artworkLabel}
            </p>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-border pt-4 sm:mt-5 sm:pt-5">
            {hero.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="text-label-caps text-text-muted uppercase">{fact.label}</dt>
                <dd className="text-caption-medium text-text-primary">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
