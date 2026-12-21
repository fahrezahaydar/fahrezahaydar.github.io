import { cn } from '@/lib/cn';

/** Decorative Atlas artwork (Weatherly) — grid/card motif + big index number. */
export function AtlasArtwork({
  className,
  number = '02',
}: {
  className?: string;
  number?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'art-atlas-bg relative overflow-hidden rounded-xl border border-border',
        className,
      )}
    >
      <div className="absolute inset-y-0 left-[42%] w-px bg-border-strong" />
      <div className="absolute top-[28%] right-0 left-0 h-px bg-border-strong" />
      <div className="absolute top-[68%] right-0 left-0 h-px bg-border" />
      <span className="absolute top-1/2 left-[7%] -translate-y-1/2 font-display text-[clamp(44px,11vw,84px)] leading-none font-bold tracking-[-2px] text-text-primary">
        {number}
      </span>
      <div className="absolute top-[46%] right-[10%] h-[34%] w-[38%] -translate-y-1/2 rounded-lg border border-accent-border bg-[linear-gradient(135deg,var(--primary),var(--highlight))] [box-shadow:0_12px_32px_var(--glow-primary-mid)]">
        <span className="absolute top-[22%] left-[12%] h-1.5 w-[46%] rounded-pill bg-text-on-accent" />
        <span className="absolute top-[46%] left-[12%] h-1.5 w-[28%] rounded-pill bg-text-on-accent opacity-70" />
        <span className="absolute top-1/2 right-[14%] aspect-square w-[24%] -translate-y-1/2 rounded-pill border-2 border-text-on-accent" />
      </div>
    </div>
  );
}
