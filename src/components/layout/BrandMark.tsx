import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';

/** The `//` brand glyph (Figma wordmark mark), inherits currentColor. */
export function BrandGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 22" className={className} aria-hidden="true" focusable="false">
      <path d="M10.4 1 2.2 21h5.1L15.5 1h-5.1Z" fill="currentColor" />
      <path d="M22.3 1l-8.2 20h5.1L27.4 1h-5.1Z" fill="currentColor" />
    </svg>
  );
}

/**
 * Brand link: `//` mark + full name on ≥sm screens / short display name on
 * mobile (matches the FigCraft header). Links to the localised home page.
 */
export async function BrandMark({ className }: { className?: string }) {
  const t = await getTranslations('Nav');
  return (
    <Link
      href="/"
      aria-label={t('brandLabel')}
      className={cn(
        'inline-flex min-h-11 items-center gap-2.5 rounded-sm text-text-primary',
        className,
      )}
    >
      <BrandGlyph className="h-[18px] w-auto text-accent" />
      <span className="font-display text-[18px] leading-none font-bold tracking-[-0.3px] md:text-[19px]">
        <span className="hidden sm:inline">{site.fullName}</span>
        <span className="hidden min-[360px]:inline sm:hidden">{site.shortName}</span>
      </span>
    </Link>
  );
}
