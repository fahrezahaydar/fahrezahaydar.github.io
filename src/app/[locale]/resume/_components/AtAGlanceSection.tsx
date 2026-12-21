import type { ResumeContent } from '@/content/schema';
import { ArrowLink } from '@/components/ui/ArrowLink';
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
      className="size-4"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

/** Resume "At a glance" — 3 summary rows (Experience, Education, Skills) with detail links. */
export function AtAGlanceSection({ atAGlance }: { atAGlance: ResumeContent['atAGlance'] }) {
  return (
    <section aria-labelledby="at-a-glance-title" className="border-t border-border py-14 md:py-16">
      <div className="mx-auto flex w-full max-w-site flex-col gap-6 px-5 md:px-10 xl:px-0">
        <h2
          id="at-a-glance-title"
          className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
        >
          {atAGlance.title}
        </h2>

        <ul className="flex flex-col border-t border-border">
          {atAGlance.cards.map((card) => (
            <li
              key={card.id}
              className="grid gap-4 border-b border-border py-6 md:grid-cols-[180px_1fr_auto] md:gap-8"
            >
              <div className="flex flex-col gap-1">
                <p className="text-label-caps text-accent-text uppercase">{card.label}</p>
                <p className="text-caption-medium text-text-secondary">{card.value}</p>
                <p className="text-caption text-text-muted">{card.sub}</p>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-display text-heading-h3 text-text-primary">{card.title}</h3>
                <p className="max-w-measure text-body-md text-text-secondary">{card.description}</p>
              </div>

              <div className="flex items-start justify-between gap-4 md:flex-col md:items-end md:justify-between">
                <ArrowLink href={card.action.href} className="whitespace-nowrap">
                  {card.action.label}
                </ArrowLink>
                <Link
                  href={card.action.href as never}
                  aria-hidden="true"
                  tabIndex={-1}
                  className="hidden size-10 shrink-0 items-center justify-center rounded-pill border border-border bg-surface text-accent-text transition-colors hover:border-highlight md:inline-flex"
                >
                  <ArrowUpRight />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
