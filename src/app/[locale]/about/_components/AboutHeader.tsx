import type { AboutContent } from '@/content/schema';

/** About header — eyebrow, big heading, intro and the quick-facts card. */
export function AboutHeader({ header }: { header: AboutContent['header'] }) {
  return (
    <section aria-labelledby="about-title" className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-site gap-10 px-5 py-12 md:px-10 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14 xl:px-0 xl:py-20">
        <div className="flex flex-col gap-5">
          <p className="text-label-caps text-accent-text uppercase">{header.eyebrow}</p>
          <h1
            id="about-title"
            className="max-w-3xl font-display text-mobile-hero text-text-primary md:text-display-xl"
          >
            {header.title}
          </h1>
          <p className="max-w-measure text-lead text-text-secondary">{header.intro}</p>
        </div>

        <dl className="flex flex-col divide-y divide-border rounded-xl border border-border bg-surface px-5 sm:px-6">
          {header.facts.map((fact) => (
            <div
              key={fact.label}
              className="grid grid-cols-[110px_1fr] items-baseline gap-4 py-4 sm:grid-cols-[130px_1fr]"
            >
              <dt className="text-label-caps text-text-muted uppercase">{fact.label}</dt>
              <dd className="text-body-sm text-text-primary">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
