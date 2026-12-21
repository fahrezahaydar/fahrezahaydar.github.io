import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type SocialLinkProps = {
  children: ReactNode;
  href: string;
  className?: string;
  /** Localised screen-reader suffix, e.g. " (opens in a new tab)". */
  externalLabel?: string;
};

export function SocialLink({ children, href, className, externalLabel }: SocialLinkProps) {
  const isExternal = href.startsWith('https://') || href.startsWith('http://');
  const classes = cn(
    'inline-flex min-h-11 w-fit items-center text-body-sm text-text-secondary underline-offset-4 transition-colors hover:text-text-primary hover:underline',
    className,
  );

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {externalLabel ? <span className="sr-only"> {externalLabel}</span> : null}
      </a>
    );
  }

  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}
