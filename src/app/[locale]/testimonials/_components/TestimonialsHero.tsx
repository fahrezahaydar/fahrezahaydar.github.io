import { getTranslations } from 'next-intl/server';
import type { TestimonialsContent } from '@/content/schema';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Button } from '@/components/ui/Button';

/** Testimonials hero — header + CTAs left, honest empty-state card right. */
export async function TestimonialsHero({ content }: { content: TestimonialsContent }) {
  const tCommon = await getTranslations('Common');
  const newTab = ` ${tCommon('opensInNewTab')}`;
  const { header, emptyState } = content;
  const secondaryIsExternal =
    header.secondaryCta.href.startsWith('https://') ||
    header.secondaryCta.href.startsWith('http://');

  return (
    <section
      aria-labelledby="testimonials-title"
      className="relative overflow-hidden py-12 md:py-16"
    >
      <div className="mx-auto grid w-full max-w-site gap-10 px-5 md:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14 xl:px-0">
        <div className="flex flex-col gap-5">
          <p className="text-label-caps text-accent-text uppercase">{header.eyebrow}</p>
          <h1
            id="testimonials-title"
            className="font-display text-mobile-hero text-text-primary md:text-display-xl"
          >
            {header.title}
          </h1>
          <p className="max-w-measure text-lead text-text-secondary">{header.lead}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
            <Button href={header.primaryCta.href} variant="primary">
              {header.primaryCta.label}
            </Button>
            <ArrowLink
              href={header.secondaryCta.href}
              externalLabel={secondaryIsExternal ? newTab : undefined}
            >
              {header.secondaryCta.label}
            </ArrowLink>
          </div>
        </div>

        <div className="relative flex flex-col gap-4 overflow-hidden rounded-xl border border-border bg-surface p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_100%_100%,var(--glow-primary-mid),transparent_62%)]"
          />
          <p className="relative text-label-caps text-accent-text uppercase">
            {emptyState.eyebrow}
          </p>
          <span
            aria-hidden="true"
            className="relative font-display text-[64px] leading-none font-bold text-accent-border"
          >
            {emptyState.quoteMark}
          </span>
          <h2 className="relative font-display text-heading-h3 text-text-primary">
            {emptyState.title}
          </h2>
          <p className="relative text-body-md text-text-secondary">{emptyState.body}</p>
          <p className="relative mt-2 text-caption text-text-muted">{emptyState.tags}</p>
        </div>
      </div>
    </section>
  );
}
