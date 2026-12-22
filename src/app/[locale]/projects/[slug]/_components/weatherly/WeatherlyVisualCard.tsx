import type { WeatherlyContent } from '@/content/schema';

/** Weatherly "Project visual · preview coming soon" — big index number + orbit artwork (pure CSS). */
export function WeatherlyVisualCard({ visual }: { visual: WeatherlyContent['visual'] }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-surface p-5 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_78%_45%,var(--glow-primary-mid),transparent_58%)]"
      />
      <p className="relative text-label-caps text-text-muted uppercase">{visual.label}</p>

      <div className="relative mt-6 grid items-center gap-8 md:mt-2 md:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col gap-4">
          <span
            aria-hidden="true"
            className="font-display text-[clamp(96px,15vw,176px)] leading-[0.85] font-bold tracking-[-6px] text-text-primary"
          >
            {visual.number}
          </span>
          <span aria-hidden="true" className="h-1.5 w-20 rounded-pill bg-primary" />
        </div>

        <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[420px]">
          <div className="absolute inset-0 rounded-pill border border-border" />
          <div className="absolute inset-[14%] rounded-pill border border-accent-border" />
          <div className="absolute inset-[28%] rounded-pill border border-border-strong" />
          <div className="art-core absolute inset-[37%] rounded-pill [box-shadow:0_0_80px_var(--glow-primary-strong)]" />
          <span className="absolute top-[10%] right-[14%] size-2 rounded-pill bg-highlight" />
          <span className="absolute bottom-[16%] left-[10%] size-1.5 rounded-pill bg-highlight" />
          <span className="absolute right-[22%] bottom-[22%] size-1 rounded-pill bg-text-muted" />
        </div>
      </div>

      <p className="relative mt-6 text-right text-caption text-text-muted">{visual.note}</p>
    </div>
  );
}
