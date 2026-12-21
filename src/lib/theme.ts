import { THEME_STORAGE_KEY } from './site';

/**
 * Inline script injected in <head> before paint. Applies the saved explicit
 * theme (localStorage `fha-theme`) or falls back to the OS preference, and
 * sets `color-scheme` so form controls / scrollbars match.
 */
export const themeBootScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');var d=t==='light'||t==='dark'?t:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');var r=document.documentElement;r.dataset.theme=d;r.style.colorScheme=d;}catch(e){document.documentElement.dataset.theme='dark';}})();`;
