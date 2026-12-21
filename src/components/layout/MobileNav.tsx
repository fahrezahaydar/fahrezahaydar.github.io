'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { NAV_ITEMS, isNavActive } from '@/lib/nav';

/**
 * Mobile navigation drawer (non-designed state D12): accessible modal dialog
 * with focus trap, Esc close, focus return to trigger, background inert,
 * scroll lock and ≥44px touch targets.
 */
export function MobileNav() {
  const t = useTranslations('Nav');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const panel = panelRef.current;
    if (!panel) return;

    const main = document.querySelector('main');
    const footer = document.querySelector('footer');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');

    const getFocusable = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

    const first = getFocusable()[0];
    (first ?? panel).focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const items = getFocusable();
      if (items.length === 0) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      document.removeEventListener('keydown', onKeyDown);
      if (trigger && document.contains(trigger)) trigger.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? t('closeMenu') : t('openMenu')}
        data-testid="menu-trigger"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-border bg-surface-subtle text-text-primary lg:hidden"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="size-5"
          aria-hidden="true"
        >
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div aria-hidden="true" className="absolute inset-0 bg-ink opacity-60" onClick={close} />
          <div
            ref={panelRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t('mobileMenuLabel')}
            tabIndex={-1}
            data-testid="mobile-nav"
            className="absolute top-0 right-0 flex h-dvh w-[min(20rem,88vw)] flex-col gap-6 overflow-y-auto border-l border-border bg-surface p-6 focus:outline-none"
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-heading-h4 text-text-primary">
                {t('mobileMenuLabel')}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label={t('closeMenu')}
                data-testid="menu-close"
                className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-border bg-surface-subtle text-text-primary"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="size-5"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <nav aria-label={t('mobileMenuLabel')}>
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(pathname, item.href);
                  return (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex min-h-11 items-center rounded-md px-3 text-body-strong transition-colors',
                          active
                            ? 'bg-accent-soft text-accent-text'
                            : 'text-text-primary hover:bg-surface-subtle',
                        )}
                      >
                        {t(item.key)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <Button href="/contact" variant="primary" className="w-full">
              {t('contactCta')}
            </Button>
          </div>
        </div>
      ) : null}
    </>
  );
}
