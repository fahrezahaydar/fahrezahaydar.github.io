import type { TestimonialsContent } from '@/content/schema';

/** Testimonials "How this page works" — eyebrow + 3 guidance cards (WHO / WHAT / HOW). */
export function HowItWorksSection({
  howItWorks,
}: {
  howItWorks: TestimonialsContent['howItWorks'];
}) {
  return (
    <section aria-labelledby="how-it-works-title" className="pb-16 md:pb-20">
      <div className="mx-auto flex w-full max-w-site flex-col gap-5 px-5 md:px-10 xl:px-0">
        <h2 id="how-it-works-title" className="text-label-caps text-accent-text uppercase">
          {howItWorks.title}
        </h2>
        <ul className="grid gap-5 md:grid-cols-3">
          {howItWorks.items.map((item) => (
            <li
              key={item.label}
              className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-6"
            >
              <p className="text-label-caps text-accent-text uppercase">{item.label}</p>
              <h3 className="font-display text-heading-h4 text-text-primary">{item.title}</h3>
              <p className="text-body-sm text-text-secondary">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
