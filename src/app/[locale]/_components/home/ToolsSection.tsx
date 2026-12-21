import type { HomeContent } from '@/content/schema';
import { Tag } from '@/components/ui/Tag';

/** Home "Tools I reach for" — toolkit groups rendered as label / tag rows. */
export function ToolsSection({ tools }: { tools: HomeContent['tools'] }) {
  return (
    <section aria-labelledby="tools-title" className="border-t border-border py-16 md:py-20">
      <div className="mx-auto flex w-full max-w-site flex-col gap-8 px-5 md:px-10 xl:px-0">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2
            id="tools-title"
            className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
          >
            {tools.title}
          </h2>
          <p className="max-w-measure text-body-md text-text-secondary md:text-right">
            {tools.lead}
          </p>
        </div>

        <dl className="flex flex-col border-t border-border">
          {tools.groups.map((group) => (
            <div
              key={group.label}
              className="grid gap-3 border-b border-border py-5 md:grid-cols-[200px_1fr] md:items-start md:gap-8"
            >
              <dt className="font-display text-heading-h4 text-text-primary">{group.label}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
