import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function Tag({
  children,
  className,
  variant = 'default',
}: {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'accent';
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2.5 py-1 text-caption',
        variant === 'accent'
          ? 'border-accent-border bg-accent-soft text-accent-text'
          : 'border-border bg-surface-subtle text-text-secondary',
        className,
      )}
    >
      {children}
    </span>
  );
}
