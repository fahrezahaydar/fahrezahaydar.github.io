import { THEME_STORAGE_KEY } from './site';

export type Theme = 'dark' | 'light';

/** Pure helper used by ThemeToggle: flips dark ↔ light. */
export function nextTheme(current: Theme): Theme {
  return current === 'dark' ? 'light' : 'dark';
}

/**
 * Inline script injected in <head> before paint. Applies the saved explicit
 * theme (localStorage `fha-theme`) or falls back to the OS preference, keeps
 * following OS changes while no explicit choice is stored, and syncs across
 * tabs via the `storage` event. Also sets `color-scheme`.
 */
export const themeBootScript = `(function(){try{var k='${THEME_STORAGE_KEY}',r=document.documentElement,mq=window.matchMedia('(prefers-color-scheme: light)');function sys(){return mq.matches?'light':'dark';}function ap(t){r.dataset.theme=t;r.style.colorScheme=t;}var s=null;try{s=localStorage.getItem(k);}catch(e){}ap(s==='light'||s==='dark'?s:sys());mq.addEventListener('change',function(){try{if(!localStorage.getItem(k)){ap(sys());}}catch(e){}});window.addEventListener('storage',function(e){if(e.key!==k)return;try{ap(e.newValue==='light'||e.newValue==='dark'?e.newValue:sys());}catch(err){}});}catch(e){document.documentElement.dataset.theme='dark';}})();`;
