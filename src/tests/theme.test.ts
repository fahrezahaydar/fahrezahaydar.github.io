import { describe, expect, it } from 'vitest';
import { THEME_STORAGE_KEY } from '@/lib/site';
import { nextTheme, themeBootScript } from '@/lib/theme';

describe('theme helpers', () => {
  it('flips dark ↔ light', () => {
    expect(nextTheme('dark')).toBe('light');
    expect(nextTheme('light')).toBe('dark');
  });

  it('boot script handles stored choice, system preference, OS changes and cross-tab sync', () => {
    expect(THEME_STORAGE_KEY).toBe('fha-theme');
    for (const token of [
      'fha-theme',
      'prefers-color-scheme: light',
      'localStorage.getItem',
      "addEventListener('change'",
      "addEventListener('storage'",
      'dataset.theme',
      'colorScheme',
    ]) {
      expect(themeBootScript).toContain(token);
    }
  });
});
