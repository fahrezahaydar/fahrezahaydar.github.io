import type { AboutContent } from '@/content/schema';

/** About "How I approach the work" — three numbered value rows. */
export function ValuesSection({ values }: { values: AboutContent['values'] }) {
  return (
    <section aria-labelledby="values-title" className="border-t border-border py-16 md:py-20">
      <div className="mx-auto flex w-full max-w-site flex-col gap-10 px-5 md:px-10 xl:px-0">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2
            id="values-title"
            className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
          >
            {values.title}
          </h2>
          <p className="max-w-measure text-body-md text-text-secondary md:text-right">
            {values.lead}
          </p>
        </div>

        <ol className="flex flex-col border-t border-border">
          {values.items.map((item) => (
            <li
              key={item.number}
              className="grid gap-2 border-b border-border py-6 md:grid-cols-[56px_240px_1fr] md:items-start md:gap-8"
            >
              <span className="pt-1 text-caption-medium text-accent-text">{item.number}</span>
              <h3 className="font-display text-heading-h4 text-text-primary">{item.title}</h3>
              <p className="text-body-md text-text-secondary">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
