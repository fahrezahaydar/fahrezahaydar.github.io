import { getTranslations } from 'next-intl/server';
import type { ProjectsContent } from '@/content/schema';
import { Link } from '@/i18n/navigation';

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 text-accent-text"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

/** "More on GitHub" — two row links (external GitHub profile + internal Resume). */
export async function MoreOnGitHub({ more }: { more: ProjectsContent['more'] }) {
  const tCommon = await getTranslations('Common');

  const rowClass =
    'border-border hover:bg-surface-subtle group grid grid-cols-[40px_1fr_24px] items-center gap-x-4 gap-y-1 border-b py-5 transition-colors md:grid-cols-[56px_260px_1fr_24px] md:px-2';

  return (
    <section aria-labelledby="more-title" className="border-t border-border pt-10 md:pt-12">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 id="more-title" className="font-display text-heading-h4 text-text-primary">
          {more.title}
        </h2>
        <p className="text-body-sm text-text-secondary md:text-right">{more.lead}</p>
      </div>

      <ul className="mt-4 flex flex-col border-t border-border">
        {more.links.map((link) => {
          const content = (
            <>
              <span className="row-start-1 text-caption-medium text-accent-text">
                {link.number}
              </span>
              <span className="row-start-1 font-display text-heading-h4 text-text-primary">
                {link.title}
              </span>
              <span className="col-start-2 row-start-2 text-body-md text-text-secondary md:col-start-3 md:row-start-1">
                {link.description}
              </span>
              <span className="col-start-3 row-start-1 md:col-start-4">
                <ArrowUpRight />
              </span>
            </>
          );

          return (
            <li key={link.number}>
              {link.external ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
                  {content}
                  <span className="sr-only"> {tCommon('opensInNewTab')}</span>
                </a>
              ) : (
                <Link href={link.href as never} className={rowClass}>
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
