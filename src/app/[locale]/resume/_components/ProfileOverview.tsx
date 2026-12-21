import type { ResumeContent } from '@/content/schema';
import { ArrowLink } from '@/components/ui/ArrowLink';

function ProfileResumeCard({
  tag,
  monogram,
}: {
  tag: ResumeContent['profile']['cardTag'];
  monogram: ResumeContent['profile']['monogram'];
}) {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-border bg-surface sm:aspect-[16/10]"
    >
      <div className="art-signal-bg absolute inset-0 opacity-90" />
      <span className="absolute top-5 left-5 text-label-caps text-text-secondary uppercase sm:top-6 sm:left-6">
        {tag}
      </span>
      <span className="absolute top-[26%] left-5 font-display text-[96px] leading-none font-bold tracking-[-4px] text-text-primary sm:left-6 sm:text-[132px]">
        {monogram}
      </span>
      <span className="absolute bottom-[14%] left-5 h-1.5 w-16 rounded-pill bg-primary sm:left-6 sm:w-20" />
      <div className="absolute -right-8 -bottom-10 aspect-square w-[46%]">
        <div className="art-core absolute inset-0 rounded-pill opacity-95 [box-shadow:0_0_80px_var(--glow-primary-strong)]" />
        <div className="absolute inset-[16%] rounded-pill border-2 border-border opacity-70" />
        <div className="absolute inset-[38%] rounded-pill bg-ink" />
      </div>
    </div>
  );
}

/** Resume "Profile · Quick view" — summary copy left, monogram resume card right. */
export function ProfileOverview({ profile }: { profile: ResumeContent['profile'] }) {
  return (
    <section aria-labelledby="resume-profile-title" className="py-14 md:py-20">
      <div className="mx-auto grid w-full max-w-site gap-10 px-5 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center xl:px-0">
        <div className="flex flex-col gap-4">
          <p className="text-label-caps text-accent-text uppercase">{profile.label}</p>
          <h2
            id="resume-profile-title"
            className="font-display text-mobile-display text-text-primary md:text-display-lg"
          >
            {profile.title}
          </h2>
          <p className="max-w-measure text-lead text-text-secondary">{profile.description}</p>
          <p className="text-caption text-text-muted">{profile.meta}</p>
          <ArrowLink href={profile.action.href}>{profile.action.label}</ArrowLink>
        </div>
        <ProfileResumeCard tag={profile.cardTag} monogram={profile.monogram} />
      </div>
    </section>
  );
}
