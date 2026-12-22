import type { ReactNode } from 'react';
import type { HomeContent } from '@/content/schema';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Tag } from '@/components/ui/Tag';
import { AtlasArtwork } from '@/components/artwork/AtlasArtwork';
import { OrbitArtwork } from '@/components/artwork/OrbitArtwork';
import { SignalArtwork } from '@/components/artwork/SignalArtwork';
import { cn } from '@/lib/cn';

export type ProjectCardData = HomeContent['selectedWork']['cards'][number];

function ProjectArtwork({ card }: { card: ProjectCardData }): ReactNode {
  if (card.id === 'health-pal') return <SignalArtwork className="h-full w-full" />;
  if (card.id === 'weatherly') {
    return <AtlasArtwork number={card.number ?? '02'} className="h-full w-full" />;
  }
  return <OrbitArtwork number={card.number ?? '03'} className="h-full w-full" />;
}

type ProjectCardProps = {
  card: ProjectCardData;
  /** `featured` = large horizontal Health Pal card; `standard` = vertical card. */
  variant?: 'featured' | 'standard';
  /** Heading level: h3 when nested under a section h2 (Home), h2 at top level (Projects). */
  headingLevel?: 'h2' | 'h3';
  className?: string;
};

/**
 * Shared project card (Home + Projects in M4). Copy comes entirely from the
 * content layer; artwork is decorative CSS/SVG selected by project id.
 */
export function ProjectCard({
  card,
  variant = 'standard',
  headingLevel = 'h3',
  className,
}: ProjectCardProps) {
  const Heading = headingLevel;
  const tags = (
    <ul className="flex flex-wrap gap-2">
      {card.tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );

  const link = <ArrowLink href={card.cta.href}>{card.cta.label}</ArrowLink>;

  if (variant === 'featured') {
    return (
      <article
        className={cn(
          'grid overflow-hidden rounded-xl border border-border bg-surface lg:grid-cols-[1.05fr_0.95fr]',
          className,
        )}
      >
        <div className="flex p-4 lg:p-5">
          <div className="min-h-64 w-full overflow-hidden rounded-lg sm:min-h-80">
            <ProjectArtwork card={card} />
          </div>
        </div>
        <div className="flex flex-col gap-4 p-6 pt-2 lg:justify-center lg:py-8 lg:pr-8 lg:pl-4">
          <p className="text-caption-medium text-accent-text">{card.index}</p>
          <Heading className="font-display text-mobile-h2 text-text-primary md:text-heading-h2">
            {card.name}
          </Heading>
          <p className="max-w-measure text-body-md text-text-secondary">{card.description}</p>
          {tags}
          <div className="mt-2 border-t border-border pt-3 lg:mt-4">{link}</div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        'flex flex-col overflow-hidden rounded-xl border border-border bg-surface',
        className,
      )}
    >
      <div className="p-4 pb-0">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-lg">
          <ProjectArtwork card={card} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-caption-medium text-accent-text">{card.index}</p>
        <Heading className="font-display text-heading-h3 text-text-primary">{card.name}</Heading>
        <p className="text-body-sm text-text-secondary">{card.description}</p>
        {tags}
        <div className="mt-auto border-t border-border pt-3">{link}</div>
      </div>
    </article>
  );
}
