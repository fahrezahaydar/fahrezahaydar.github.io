import { BASE_PATH } from './site';

/** Prefix a public asset path with BASE_PATH (empty for the GitHub Pages user site). */
export function assetPath(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
