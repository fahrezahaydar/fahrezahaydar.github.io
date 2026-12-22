import { getTranslations } from 'next-intl/server';
import type { WeatherlyContent } from '@/content/schema';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Tag } from '@/components/ui/Tag';
import { WeatherlyRelatedCard } from './WeatherlyRelatedCard';
import { WeatherlyVisualCard } from './WeatherlyVisualCard';

/** Weatherly case study (M5d): header/facts, coming-soon visual, overview + project status, stack band, related project. */
export async function WeatherlyCaseStudy({ content }: { content: WeatherlyContent }) {
  const [tCommon, tFooter] = await Promise.all([
    getTranslations('Common'),
    getTranslations('Footer'),
  ]);
  const { header, facts, visual, overview, stack, links, related } = content;
  const newTab = ` ${tCommon('opensInNewTab')}`;
  const githubProfileHref = links.items[0].href;

  return (
    <>
      <div className="mx-auto flex w-full max-w-site flex-col gap-10 px-5 pt-10 pb-2 md:px-10 md:pt-14 xl:px-0">
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <ArrowLink href={header.back.href}>{header.back.label}</ArrowLink>
            <p className="text-label-caps text-text-muted uppercase">{header.eyebrow}</p>
          </div>
          <h1 className="font-display text-mobile-hero text-text-primary md:text-display-xl">
            {header.title}
          </h1>
          <p className="max-w-measure text-lead text-text-secondary">{header.intro}</p>

          <dl className="grid grid-cols-2 gap-4 border-t border-border pt-4 sm:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="text-label-caps text-text-muted uppercase">{fact.label}</dt>
                <dd className="text-body-sm font-medium text-text-primary">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <WeatherlyVisualCard visual={visual} />

        <section aria-labelledby="overview-title" className="py-6 md:py-10">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
            <div className="flex flex-col gap-3">
              <h2
                id="overview-title"
                className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
              >
                {overview.title}
              </h2>
              <span aria-hidden="true" className="h-1 w-10 rounded-pill bg-primary" />
            </div>

            <div className="flex max-w-measure flex-col gap-5">
              {overview.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-body-lg text-text-secondary">
                  {paragraph}
                </p>
              ))}

              <div className="mt-2 flex flex-col gap-3">
                <h3 className="font-display text-heading-h4 text-text-primary">
                  {overview.statusTitle}
                </h3>
                <ol className="flex flex-col gap-3">
                  {overview.statusItems.map((item) => (
                    <li
                      key={item.number}
                      className="grid grid-cols-[32px_1fr] items-baseline gap-3"
                    >
                      <span className="text-caption-medium text-accent-text">{item.number}</span>
                      <span className="text-body-sm text-text-primary">{item.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section
        aria-labelledby="stack-title"
        className="border-y border-border bg-surface-subtle py-8"
      >
        <div className="mx-auto flex w-full max-w-site flex-col gap-4 px-5 md:px-10 xl:px-0">
          <h2 id="stack-title" className="text-label-caps text-text-secondary uppercase">
            {stack.title}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {stack.items.map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
            <li>
              <a
                href={githubProfileHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-md"
              >
                <Tag>{tCommon('github')}</Tag>
                <span className="sr-only">
                  {' '}
                  — {tFooter('socialGithub')}
                  {newTab}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="mx-auto w-full max-w-site px-5 py-12 md:px-10 md:py-14 xl:px-0">
        <WeatherlyRelatedCard related={related} />
      </div>
    </>
  );
}
