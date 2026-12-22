'use client';

import { useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { THEME_STORAGE_KEY } from '@/lib/site';
import { nextTheme, type Theme } from '@/lib/theme';

function subscribe(onChange: () => void) {
  const root = document.documentElement;
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  const mq = window.matchMedia('(prefers-color-scheme: light)');
  mq.addEventListener('change', onChange);
  window.addEventListener('storage', onChange);
  return () => {
    observer.disconnect();
    mq.removeEventListener('change', onChange);
    window.removeEventListener('storage', onChange);
  };
}

function getSnapshot(): Theme | null {
  const value = document.documentElement.dataset.theme;
  return value === 'light' || value === 'dark' ? value : null;
}

function getServerSnapshot(): Theme | null {
  return null;
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
    </svg>
  );
}

/**
 * Theme toggle pill (D5): default follows prefers-color-scheme, clicking
 * stores an explicit choice in localStorage (`fha-theme`); no "system" option.
 */
export function ThemeToggle() {
  const t = useTranslations('Nav');
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const label = theme === 'dark' ? t('switchToLight') : t('switchToDark');

  const toggle = () => {
    const root = document.documentElement;
    const current: Theme = root.dataset.theme === 'light' ? 'light' : 'dark';
    const next: Theme = nextTheme(current);
    root.dataset.theme = next;
    root.style.colorScheme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage might be unavailable (private mode); the visual toggle still applies.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      data-testid="theme-toggle"
      className="inline-flex h-11 w-[60px] items-center justify-center rounded-pill sm:w-[68px]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none inline-flex h-9 w-[60px] items-center justify-between rounded-pill border border-border bg-surface-subtle px-2.5"
      >
        <SunIcon className="size-4 text-toggle-sun" />
        <MoonIcon className="size-4 text-toggle-moon" />
      </span>
    </button>
  );
}
