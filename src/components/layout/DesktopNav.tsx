'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/cn';
import { NAV_ITEMS, isNavActive } from '@/lib/nav';

export function DesktopNav() {
  const t = useTranslations('Nav');
  const pathname = usePathname();

  return (
    <nav aria-label={t('primaryLabel')} className="hidden lg:block">
      <ul className="flex items-center gap-7">
        {NAV_ITEMS.map((item) => {
          const active = isNavActive(pathname, item.href);
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative inline-flex min-h-11 items-center text-nav-link transition-colors',
                  active ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary',
                )}
              >
                {t(item.key)}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-2 h-0.5 rounded-pill bg-primary"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
