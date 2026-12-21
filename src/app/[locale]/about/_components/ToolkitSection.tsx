import type { AboutContent } from '@/content/schema';
import { Tag } from '@/components/ui/Tag';

/** About "Toolkit" — intro on the left, four grouped tag cards on the right. */
export function ToolkitSection({ toolkit }: { toolkit: AboutContent['toolkit'] }) {
  return (
    <section aria-labelledby="toolkit-title" className="border-t border-border py-16 md:py-20">
      <div className="mx-auto grid w-full max-w-site gap-10 px-5 md:px-10 lg:grid-cols-[0.72fr_1.28fr] xl:px-0">
        <div className="flex flex-col gap-3">
          <h2
            id="toolkit-title"
            className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
          >
            {toolkit.title}
          </h2>
          <p className="max-w-measure text-body-md text-text-secondary">{toolkit.lead}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {toolkit.groups.map((group) => (
            <div key={group.label} className="rounded-xl border border-border bg-surface p-5">
              <h3 className="font-display text-heading-h4 text-text-primary">{group.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
