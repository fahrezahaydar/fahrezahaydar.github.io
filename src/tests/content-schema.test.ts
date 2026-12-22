import { describe, expect, it } from 'vitest';
import { en } from '@/content/en';
import { id } from '@/content/id';
import { contentBundleSchema, siteSchema } from '@/content/schema';
import { site } from '@/content/site';

describe('content schema (Zod)', () => {
  it('validates site data, EN and ID bundles', () => {
    expect(siteSchema.safeParse(site).success).toBe(true);
    expect(contentBundleSchema.safeParse(en).success).toBe(true);
    expect(contentBundleSchema.safeParse(id).success).toBe(true);
  });

  it('fails when a required field is empty or missing', () => {
    const broken = { ...en, meta: { ...en.meta, home: { ...en.meta.home, title: '   ' } } };
    expect(contentBundleSchema.safeParse(broken).success).toBe(false);

    const missing = { ...id, contact: { ...id.contact, location: undefined } };
    expect(contentBundleSchema.safeParse(missing).success).toBe(false);
  });

  it('enforces structural parity between EN and ID bundles', () => {
    const shape = (value: unknown): unknown => {
      if (Array.isArray(value)) return value.map(shape);
      if (value && typeof value === 'object') {
        return Object.fromEntries(
          Object.keys(value as Record<string, unknown>)
            .sort()
            .map((key) => [key, shape((value as Record<string, unknown>)[key])]),
        );
      }
      return typeof value;
    };
    expect(shape(id)).toEqual(shape(en));
  });

  it('keeps corrected claims and removes rejected claims', () => {
    const enJson = JSON.stringify(en);
    for (const expected of ['331', '≈ 892 KB', '332 tests', 'SvelteKit 3', 'Dart SDK ^3.10.4']) {
      expect(enJson).toContain(expected);
    }
    for (const forbidden of ['Edge Functions', 'GITHUB-VERIFIED', 'SvelteKit 5', '935 KB']) {
      expect(enJson).not.toContain(forbidden);
    }
  });
});
