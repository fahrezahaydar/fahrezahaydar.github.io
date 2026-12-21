import { cn } from '@/lib/cn';

/** Decorative concentric contact rings + arrow disc (used on Contact banner). */
export function ContactRings({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('relative aspect-square', className)}>
      <div className="absolute inset-0 rounded-pill border border-on-accent-border" />
      <div className="absolute inset-[15%] rounded-pill border border-on-accent-border" />
      <div className="absolute inset-[30%] rounded-pill border border-on-accent-soft" />
      <div className="absolute inset-[40%] flex items-center justify-center rounded-pill bg-surface text-accent-text">
        <svg viewBox="0 0 24 24" fill="none" className="size-[42%]" aria-hidden="true">
          <path
            d="M7 17 17 7M9 7h8v8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span className="absolute top-[12%] right-[20%] size-1.5 rounded-pill bg-highlight" />
      <span className="absolute bottom-[20%] left-[10%] size-1.5 rounded-pill bg-surface" />
    </div>
  );
}
