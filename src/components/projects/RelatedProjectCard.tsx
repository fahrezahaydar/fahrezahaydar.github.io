import type { HealthPalContent } from '@/content/schema';
import { Link } from '@/i18n/navigation';

export type RelatedProjectData = HealthPalContent['related']['projects'][number];

/**
 * Compact related-project card (Health Pal + Nutritionist case studies).
 * Whole card is a link; the circular arrow is decorative (aria-hidden).
 */
export function RelatedProjectCard({ project }: { project: RelatedProjectData }) {
  return (
    <Link
      href={project.cta.href as never}
      className="group relative flex flex-col gap-2 overflow-hidden rounded-xl border border-border bg-surface p-5 pr-16 transition-colors hover:border-border-strong sm:p-6 sm:pr-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_92%_20%,var(--glow-primary-soft),transparent_55%)]"
      />
      <p className="relative text-label-caps text-accent-text uppercase">{project.meta}</p>
      <h3 className="relative font-display text-heading-h3 text-text-primary">{project.name}</h3>
      <p className="relative text-body-sm text-text-secondary">{project.description}</p>
      <span className="relative inline-flex items-center pt-1 text-ui-label text-accent-text">
        {project.cta.label}
      </span>
      <span
        aria-hidden="true"
        className="absolute top-1/2 right-5 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-pill bg-primary text-text-on-accent transition-colors group-hover:bg-primary-hover sm:right-6"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
