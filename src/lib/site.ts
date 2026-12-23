export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portofolio.ejcrafts.web.id'
).replace(/\/+$/, '');

export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '');

export const SITE_NAME = 'Fahreza Haidar Avif';

export const THEME_STORAGE_KEY = 'fha-theme';
export const LOCALE_STORAGE_KEY = 'fha-lang';
