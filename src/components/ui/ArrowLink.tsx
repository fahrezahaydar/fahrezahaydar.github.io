import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/cn';

type ArrowLinkProps = {
  children: ReactNode;
  href: string;
  className?: string;
  externalLabel?: string;
};

/** Text link with arrow/glyph label; handles external links safely. */
export function ArrowLink({ children, href, className, externalLabel }: ArrowLinkProps) {
  const classes = cn(
    'inline-flex min-h-11 w-fit items-center gap-1 text-ui-label text-accent-text underline-offset-4 transition-colors hover:underline',
    className,
  );

  if (href.startsWith('https://') || href.startsWith('http://')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {externalLabel ? <span className="sr-only"> {externalLabel}</span> : null}
      </a>
    );
  }

  if (href.startsWith('#')) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href as never} className={classes}>
      {children}
    </Link>
  );
}
