import { cn } from '@/lib/cn';

/** Monogram tile (FH / FHA) — resume profile card mark, pure CSS. */
export function Monogram({ label = 'FH', className }: { label?: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'art-signal-bg flex aspect-square items-center justify-center rounded-xl border border-border',
        className,
      )}
    >
      <span className="font-display text-heading-h3 font-bold tracking-[-0.5px] text-accent-text">
        {label}
      </span>
    </div>
  );
}
