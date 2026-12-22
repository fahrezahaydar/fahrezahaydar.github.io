import { getTranslations } from 'next-intl/server';
import type { NutritionistContent } from '@/content/schema';
import { Button } from '@/components/ui/Button';

const SMALL_BUTTON = 'min-h-11 px-4 py-2 text-caption-medium';

/** Nutritionist "Source & repositories" + "License, credits & team" cards (anchor #repositories). */
export async function NutritionistSourceSection({
  source,
  licenses,
}: {
  source: NutritionistContent['source'];
  licenses: NutritionistContent['licenses'];
}) {
  const tCommon = await getTranslations('Common');
  const newTab = tCommon('opensInNewTab');

  return (
    <div className="grid gap-5 md:grid-cols-2 md:items-stretch">
      <section
        id="repositories"
        aria-labelledby="repositories-title"
        className="flex scroll-mt-24 flex-col gap-3 rounded-xl border border-border bg-surface p-5 sm:p-6"
      >
        <p className="text-label-caps text-accent-text uppercase">{source.title}</p>
        <h2 id="repositories-title" className="font-display text-heading-h4 text-text-primary">
          {source.lead}
        </h2>

        <ul className="flex flex-col divide-y divide-border">
          {source.repos.map((repo) => (
            <li
              key={repo.name}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex flex-col gap-0.5">
                <p className="text-body-strong text-text-primary">{repo.name}</p>
                <p className="text-caption text-text-muted">{repo.title}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  href={repo.repoUrl}
                  variant="secondary"
                  externalLabel={newTab}
                  className={SMALL_BUTTON}
                >
                  {repo.repoLabel}
                </Button>
                <Button
                  href={repo.demoUrl}
                  variant="primary"
                  externalLabel={newTab}
                  className={SMALL_BUTTON}
                >
                  {repo.demoLabel}
                </Button>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-0.5">
            <p className="text-body-strong text-text-primary">{source.comparison.name}</p>
            <p className="text-caption text-text-muted">{source.comparison.note}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {source.comparison.links.map((link, index) => (
              <Button
                key={link.label}
                href={link.href}
                variant="secondary"
                externalLabel={newTab}
                className={SMALL_BUTTON}
                aria-label={index === 0 ? link.label : undefined}
              >
                {link.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="license-title"
        className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5 sm:p-6"
      >
        <h2 id="license-title" className="text-label-caps text-accent-text uppercase">
          {licenses.title}
        </h2>
        <p className="text-body-sm text-text-secondary">{licenses.licenseNote}</p>
        <p className="text-body-sm text-text-secondary">
          {licenses.designCredit.prefix}
          <a
            href={licenses.designCredit.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-text underline underline-offset-4 hover:no-underline"
          >
            {licenses.designCredit.linkLabel}
            <span className="sr-only"> {newTab}</span>
          </a>
          {licenses.designCredit.suffix}
        </p>
        <p className="text-body-sm text-text-secondary">{licenses.projectNote}</p>
        <p className="mt-auto pt-2 text-caption text-text-muted">{licenses.snapshotNote}</p>
      </section>
    </div>
  );
}
