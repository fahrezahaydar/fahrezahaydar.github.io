import type { SiteContent } from './schema.ts';

/**
 * Locale-neutral facts and external links (single source of truth).
 * Personal project URLs only — Weatherly's repo is intentionally null (skipped, P6).
 */
export const site: SiteContent = {
  fullName: 'Fahreza Haidar Avif',
  shortName: 'Fahreza',
  monogramShort: 'FH',
  monogramLong: 'FHA',
  email: 'fahrezahaydar@gmail.com',
  githubUrl: 'https://github.com/fahrezahaydar',
  linkedinUrl: 'https://www.linkedin.com/in/fahrezahaydar/',
  instagramHandle: '@fahrezahaydar',
  instagramUrl: 'https://www.instagram.com/fahrezahaydar/',
  healthPalRepoUrl: 'https://github.com/fahrezahaydar/health_pal',
  weatherlyRepoUrl: null,
  nutritionist: {
    nextRepoUrl: 'https://github.com/fahrezahaydar/next_nutritionist',
    svelteRepoUrl: 'https://github.com/fahrezahaydar/svelte_nutritionist',
    jasprRepoUrl: 'https://github.com/fahrezahaydar/jaspr_nutritionists',
    nextDemoUrl: 'https://fahrezahaydar.github.io/next_nutritionist/',
    svelteDemoUrl: 'https://fahrezahaydar.github.io/svelte_nutritionist/',
    jasprDemoUrl: 'https://fahrezahaydar.github.io/jaspr_nutritionists/',
    svelteComparisonUrl:
      'https://github.com/fahrezahaydar/svelte_nutritionist/blob/main/COMPARISON.md',
    templateCreditUrl:
      'https://www.figma.com/community/file/1295130769939712364/nutritionist-light-theme-healthy-diet-planning-website-ui-design-template-free-editable',
  },
};
