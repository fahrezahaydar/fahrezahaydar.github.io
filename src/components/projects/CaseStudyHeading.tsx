/** Numbered section heading used across case studies (eyebrow + title + optional lead). */
export function CaseStudyHeading({
  eyebrow,
  title,
  lead,
  id,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  id: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-label-caps text-accent-text uppercase">{eyebrow}</p>
      <h2 id={id} className="font-display text-mobile-h2 text-text-primary md:text-heading-h2">
        {title}
      </h2>
      {lead ? <p className="max-w-measure text-body-md text-text-secondary">{lead}</p> : null}
    </div>
  );
}
