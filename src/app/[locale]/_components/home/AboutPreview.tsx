import type { HomeContent } from '@/content/schema';
import { ArrowLink } from '@/components/ui/ArrowLink';

/** Home about preview — statement + link on the left, quick facts card on the right. */
export function AboutPreview({ preview }: { preview: HomeContent['aboutPreview'] }) {
  return (
    <section
      aria-labelledby="about-preview-title"
      className="border-t border-border py-16 md:py-20"
    >
      <div className="mx-auto grid w-full max-w-site gap-10 px-5 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center xl:px-0">
        <div className="flex flex-col gap-4">
          <h2
            id="about-preview-title"
            className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
          >
            {preview.title}
          </h2>
          <p className="max-w-measure text-lead text-text-secondary">{preview.body}</p>
          <ArrowLink href={preview.action.href}>{preview.action.label}</ArrowLink>
        </div>

        <dl className="grid grid-cols-1 gap-x-6 gap-y-5 rounded-xl border border-border bg-surface p-5 sm:grid-cols-2 sm:p-6">
          {preview.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1">
              <dt className="text-label-caps text-text-muted uppercase">{fact.label}</dt>
              <dd className="text-body-sm text-text-primary">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
