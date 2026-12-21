import { cn } from '@/lib/cn';

/** Decorative Orbit artwork (Nutritionist Website) — orbit rings + satellites. */
export function OrbitArtwork({
  className,
  number = '03',
}: {
  className?: string;
  number?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'art-orbit-bg relative overflow-hidden rounded-xl border border-border',
        className,
      )}
    >
      <div className="absolute inset-0 [background:radial-gradient(circle_at_78%_50%,var(--glow-primary-mid),transparent_58%)]" />
      <span className="absolute top-1/2 left-[8%] -translate-y-1/2 font-display text-[clamp(44px,11vw,84px)] leading-none font-bold tracking-[-2px] text-text-primary">
        {number}
      </span>
      <div className="absolute top-1/2 right-[12%] aspect-square w-[56%] -translate-y-1/2">
        <div className="absolute inset-0 rounded-pill border border-border-strong" />
        <div className="absolute inset-[18%] rounded-pill border border-border-strong" />
        <div className="absolute inset-[36%] rounded-pill border border-accent-border" />
        <div className="art-core absolute inset-[43%] rounded-pill [box-shadow:0_0_28px_var(--glow-primary-strong)]" />
        <span className="absolute top-[12%] right-[16%] size-1.5 rounded-pill bg-highlight" />
        <span className="absolute bottom-[18%] left-[16%] size-1.5 rounded-pill bg-highlight" />
        <span className="absolute top-[8%] left-[20%] size-1 rounded-pill bg-text-muted" />
      </div>
    </div>
  );
}
