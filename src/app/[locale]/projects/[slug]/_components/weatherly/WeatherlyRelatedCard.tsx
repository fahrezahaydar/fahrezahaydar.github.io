import type { WeatherlyContent } from '@/content/schema';
import { Link } from '@/i18n/navigation';

/** Weatherly related-project card — whole card is a link with decorative arrow disc. */
export function WeatherlyRelatedCard({ related }: { related: WeatherlyContent['related'] }) {
  const { project } = related;

  return (
    <section aria-labelledby="related-project-title">
      <Link
        href={project.cta.href as never}
        className="group relative flex flex-col gap-5 overflow-hidden rounded-xl border border-border bg-surface p-6 transition-colors md:flex-row md:items-center md:justify-between md:gap-8 md:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_85%_50%,var(--glow-primary-mid),transparent_55%)]"
        />
        <div className="relative flex flex-col gap-2">
          <p id="related-project-title" className="text-label-caps text-accent-text uppercase">
            {related.title}
          </p>
          <h2 className="font-display text-mobile-h2 text-text-primary md:text-heading-h2">
            {project.name}
          </h2>
          <p className="max-w-measure text-body-md text-text-secondary">{project.description}</p>
          <span className="sr-only">{project.cta.label}</span>
        </div>
        <span
          aria-hidden="true"
          className="relative inline-flex size-14 shrink-0 items-center justify-center rounded-pill bg-primary text-text-on-accent [box-shadow:0_8px_32px_var(--glow-primary-strong)] transition-colors group-hover:bg-primary-hover"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </Link>
    </section>
  );
}
