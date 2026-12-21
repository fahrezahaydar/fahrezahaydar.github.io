import { ArrowLink } from './ArrowLink';
import { cn } from '@/lib/cn';

type SectionHeadingProps = {
  /** Small uppercase index / eyebrow, e.g. "01 / Selected work". */
  index: string;
  title: string;
  lead?: string;
  action?: { label: string; href: string };
  headingId?: string;
  className?: string;
};

/**
 * Shared section heading block modelled on the FigCraft `SectionHeading`
 * component (Index / Title / Lead / Action), responsive desktop → mobile.
 */
export function SectionHeading({
  index,
  title,
  lead,
  action,
  headingId,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10',
        className,
      )}
    >
      <div className="flex max-w-3xl flex-col gap-3">
        <p className="text-label-caps text-accent-text uppercase">{index}</p>
        <h2
          id={headingId}
          className="font-display text-mobile-display text-text-primary md:text-display-lg"
        >
          {title}
        </h2>
        {lead ? <p className="max-w-measure text-lead text-text-secondary">{lead}</p> : null}
      </div>
      {action ? <ArrowLink href={action.href}>{action.label}</ArrowLink> : null}
    </div>
  );
}
