'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/cn';
import { LOCALE_STORAGE_KEY } from '@/lib/site';

/**
 * Language switcher pill (EN | ID): two real links that preserve the current
 * path, mark the active locale with aria-current, and store the explicit
 * preference (`fha-lang`) only when clicked.
 */
export function LanguageSwitcher() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const pathname = usePathname();

  const remember = (value: string) => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, value);
    } catch {
      // Ignore storage failures (private mode); navigation still works.
    }
  };

  return (
    <div
      role="group"
      aria-label={t('languageLabel')}
      data-testid="lang-switcher"
      className="flex h-11 items-center rounded-pill border border-border bg-surface-subtle p-1"
    >
      {routing.locales.map((loc) => {
        const active = loc === locale;
        const label = loc === 'en' ? t('languageEn') : t('languageId');
        return (
          <Link
            key={loc}
            href={pathname}
            locale={loc}
            lang={loc}
            aria-label={`${label} — ${loc === 'en' ? t('switchToEnglish') : t('switchToIndonesian')}`}
            aria-current={active ? 'true' : undefined}
            onClick={() => remember(loc)}
            className={cn(
              'relative inline-flex h-9 items-center rounded-pill px-2.5 text-caption-medium transition-colors after:absolute after:inset-x-0 after:-inset-y-1',
              active
                ? 'bg-primary text-text-on-accent'
                : 'text-text-secondary hover:text-text-primary',
            )}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
}
