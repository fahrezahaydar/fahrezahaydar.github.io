import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type BadgeProps = {
  children: ReactNode;
  variant?: 'accent' | 'neutral';
  className?: string;
};

export function Badge({ children, variant = 'accent', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-pill border px-3 py-1 text-label-caps uppercase',
        variant === 'accent'
          ? 'border-accent-border bg-accent-soft text-accent-text'
          : 'border-border bg-surface text-text-secondary',
        className,
      )}
    >
      {children}
    </span>
  );
}
