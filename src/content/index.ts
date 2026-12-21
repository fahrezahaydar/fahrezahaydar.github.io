import type { Locale } from '@/i18n/routing';
import type { ContentBundle } from './schema';
import { en } from './en';
import { id } from './id';

export const content: Record<Locale, ContentBundle> = { en, id };

export function getContent(locale: Locale): ContentBundle {
  return content[locale];
}
