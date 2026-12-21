import type { AboutContent } from '@/content/schema';
import { ArrowLink } from '@/components/ui/ArrowLink';

/** About "How I work" — heading/note on the left, story paragraphs + pull quote on the right. */
export function HowIWorkSection({ howIWork }: { howIWork: AboutContent['howIWork'] }) {
  return (
    <section aria-labelledby="how-i-work-title" className="border-t border-border py-16 md:py-20">
      <div className="mx-auto grid w-full max-w-site gap-10 px-5 md:px-10 lg:grid-cols-[0.7fr_1.3fr] xl:px-0">
        <div className="flex flex-col gap-3">
          <h2
            id="how-i-work-title"
            className="font-display text-mobile-h2 text-text-primary md:text-heading-h2"
          >
            {howIWork.title}
          </h2>
          <p className="text-caption text-text-muted">{howIWork.note}</p>
          <ArrowLink href={howIWork.action.href} className="mt-2">
            {howIWork.action.label}
          </ArrowLink>
        </div>

        <div className="flex max-w-measure flex-col gap-5">
          {howIWork.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body-lg text-text-secondary">
              {paragraph}
            </p>
          ))}

          <blockquote className="rounded-xl border border-accent-border bg-surface p-5 sm:p-6">
            <p className="font-display text-quote text-text-primary">“{howIWork.quote}”</p>
          </blockquote>

          <p className="text-body-lg text-text-secondary">{howIWork.closing}</p>
        </div>
      </div>
    </section>
  );
}
