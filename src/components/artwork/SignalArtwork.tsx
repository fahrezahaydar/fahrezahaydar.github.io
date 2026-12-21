import { cn } from '@/lib/cn';

/** Decorative Signal artwork (Health Pal) — pure CSS, theme-aware via tokens. */
export function SignalArtwork({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'art-signal-bg relative overflow-hidden rounded-xl border border-border',
        className,
      )}
    >
      <div className="absolute inset-0 [background:radial-gradient(circle_at_68%_45%,var(--glow-primary-mid),transparent_62%)]" />
      <div className="absolute top-1/2 left-1/2 aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-pill border border-border-strong" />
      <div className="absolute top-1/2 left-1/2 aspect-square w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-pill border border-border-strong" />
      <div className="absolute top-1/2 left-1/2 aspect-square w-[35%] -translate-x-1/2 -translate-y-1/2 rounded-pill border border-accent-border" />
      <div className="art-core absolute top-1/2 left-1/2 aspect-square w-[21%] -translate-x-1/2 -translate-y-1/2 rounded-pill [box-shadow:0_0_64px_var(--glow-primary-strong)]" />
      <span className="absolute top-[30%] left-[29%] size-1.5 rounded-pill bg-highlight" />
      <span className="absolute right-[22%] bottom-[26%] size-1 rounded-pill bg-highlight" />
    </div>
  );
}
