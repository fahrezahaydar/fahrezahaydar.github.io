import type { HomeContent } from '@/content/schema';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';

/** Home "Selected work": featured Health Pal card + two standard cards. */
export function SelectedWorkSection({
  selectedWork,
}: {
  selectedWork: HomeContent['selectedWork'];
}) {
  const [featured, ...rest] = selectedWork.cards;

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-title"
      className="scroll-mt-24 py-16 md:py-20"
    >
      <div className="mx-auto flex w-full max-w-site flex-col gap-10 px-5 md:px-10 xl:px-0">
        <SectionHeading
          index={selectedWork.index}
          title={selectedWork.title}
          lead={selectedWork.lead}
          action={selectedWork.action}
          headingId="selected-work-title"
        />
        <div className="flex flex-col gap-6">
          {featured ? <ProjectCard card={featured} variant="featured" /> : null}
          <div className="grid gap-6 md:grid-cols-2">
            {rest.map((card) => (
              <ProjectCard key={card.id} card={card} variant="standard" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
