import type { NutritionistContent } from '@/content/schema';
import { CaseStudyHeading } from '@/components/projects/CaseStudyHeading';
import { ProjectScreenshot, type CaptureKey } from './ProjectScreenshot';

/** Gallery cards order matches the 3 capture notes (pricing / team / home hero). */
const GALLERY_KEYS: CaptureKey[] = ['nextnutri-pricing', 'svelte-team', 'jaspr-home'];

/** Nutritionist "04 / Evidence — Availability & previews": stats, 3 capture cards, note. */
export function NutritionistEvidence({ evidence }: { evidence: NutritionistContent['evidence'] }) {
  return (
    <section
      aria-labelledby="evidence-title"
      className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14"
    >
      <CaseStudyHeading
        id="evidence-title"
        eyebrow={evidence.eyebrow}
        title={evidence.title}
        lead={evidence.lead}
      />

      <div className="flex flex-col gap-5">
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {evidence.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-4"
            >
              <dt className="text-label-caps text-text-muted uppercase">{stat.label}</dt>
              <dd className="font-display text-heading-h4 text-text-primary">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="grid gap-4 sm:grid-cols-3">
          {evidence.captureNotes.map((note, index) => (
            <li key={note.label} className="flex flex-col gap-2">
              <div className="overflow-hidden rounded-lg border border-border bg-surface">
                <ProjectScreenshot
                  name={GALLERY_KEYS[index] ?? 'jaspr-home'}
                  alt={`${note.label} — ${note.value}`}
                  sizes="(min-width: 1024px) 220px, (min-width: 640px) 28vw, 88vw"
                />
              </div>
              <p className="text-caption text-text-secondary">
                {note.label} — {note.value}
              </p>
            </li>
          ))}
        </ul>

        <p className="text-caption text-text-muted">{evidence.captureNote}</p>
      </div>
    </section>
  );
}
