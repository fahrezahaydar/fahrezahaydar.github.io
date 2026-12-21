import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse';

const BASE =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-ui-label transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-text-on-accent hover:bg-primary-hover',
  secondary:
    'border border-border-control bg-surface text-text-primary hover:border-highlight hover:bg-surface-subtle',
  ghost: 'text-text-primary hover:bg-surface-subtle',
  inverse: 'bg-surface text-accent-text hover:bg-surface-subtle',
};

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  /** Internal logical path (locale-less), hash anchor, or https URL. */
  href?: string;
  /** Screen-reader suffix for links that open a new tab. */
  externalLabel?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  'aria-label'?: string;
};

/**
 * Shared Button primitive (M3) — renders a `<button>`, an internal next-intl
 * `<Link>`, or an external `<a>` with safe attributes. Token-only colours.
 */
export function Button({
  children,
  variant = 'primary',
  className,
  href,
  externalLabel,
  type = 'button',
  disabled,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const classes = cn(BASE, VARIANTS[variant], className);

  if (href?.startsWith('https://') || href?.startsWith('http://')) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
        {externalLabel ? <span className="sr-only"> {externalLabel}</span> : null}
      </a>
    );
  }

  if (href?.startsWith('#')) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href as never} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
