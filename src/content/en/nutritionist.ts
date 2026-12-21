import { site } from '../site.ts';
import type { NutritionistContent } from '../schema.ts';

export const nutritionist: NutritionistContent = {
  header: {
    back: { label: '← Selected Projects', href: '/projects' },
    eyebrow: 'CASE STUDY 03 / 03 · PERSONAL PROJECT',
    tags: 'MULTI-STACK REBUILD · WEB · FIGMA TO CODE',
    title: 'Nutritionist Website — One design, three frameworks',
    intro:
      'The same Figma design implemented as three website versions — Next.js, SvelteKit, and Jaspr — exploring different development approaches, component structures, and developer experiences across frameworks.',
    primaryCta: { label: 'Open Next.js demo ↗', href: site.nutritionist.nextDemoUrl },
    secondaryCta: { label: 'View 3 repositories ↗', href: '#repositories' },
    deploymentsNote: '3 live GitHub Pages deployments · Next.js · SvelteKit · Jaspr',
  },
  facts: [
    { label: 'CATEGORY', value: 'Web · three frameworks' },
    { label: 'REPOSITORIES', value: '3 public repos' },
    { label: 'UPDATED', value: 'Dec 2026' },
    { label: 'STATUS', value: '3 live demos' },
  ],
  showcase: {
    eyebrow: 'THREE LIVE DEPLOYMENTS · GITHUB PAGES CAPTURES · 21 DEC 2026',
    title: '3 IMPLEMENTATIONS · 3 LIVE DEMOS',
    implementations: [
      {
        repo: 'next_nutritionist',
        framework: 'Next.js 16',
        detail: 'React 19 · App Router · Static export',
        repoUrl: site.nutritionist.nextRepoUrl,
        demoUrl: site.nutritionist.nextDemoUrl,
      },
      {
        repo: 'svelte_nutritionist',
        framework: 'SvelteKit 3',
        detail: 'Svelte 5 runes · adapter-static',
        repoUrl: site.nutritionist.svelteRepoUrl,
        demoUrl: site.nutritionist.svelteDemoUrl,
      },
      {
        repo: 'jaspr_nutritionists',
        framework: 'Jaspr 0.23',
        detail: 'Dart · pre-rendered HTML',
        repoUrl: site.nutritionist.jasprRepoUrl,
        demoUrl: site.nutritionist.jasprDemoUrl,
      },
    ],
    note: 'Same pages, content, assets, and interactions across three frameworks — one Figma design, three static implementations.',
    captures: [
      {
        key: 'nextnutri-home',
        alt: 'Home page of the Next.js version of the Nutritionist Website.',
      },
      {
        key: 'nextnutri-pricing',
        alt: 'Pricing page of the Next.js version of the Nutritionist Website.',
      },
      {
        key: 'svelte-home',
        alt: 'Home page of the SvelteKit version of the Nutritionist Website.',
      },
      {
        key: 'svelte-team',
        alt: 'Team page of the SvelteKit version of the Nutritionist Website.',
      },
      {
        key: 'jaspr-home',
        alt: 'Home page of the Jaspr version of the Nutritionist Website.',
      },
    ],
  },
  overview: {
    eyebrow: '01 / OVERVIEW',
    title: 'Problem & solution',
    paragraph:
      'Nutritionist Website is one Figma design implemented as three website versions with Next.js, SvelteKit, and Jaspr. The project explores different development approaches, component structures, and developer experiences across frameworks, while keeping the same pages, content, assets, and visual language.',
    brief: {
      title: 'THE BRIEF',
      text: 'Keep the same multi-page nutrition website and visual design while rebuilding it across three web frameworks — comparing approaches, component structure, and developer experience.',
      basis: 'Basis: personal project summary and README files.',
    },
    approach: {
      title: 'THE APPROACH',
      text: 'Three static builds sharing the same content model and local assets: Next.js 16 App Router with small client islands, SvelteKit 3 with Svelte 5 runes and adapter-static, and Jaspr 0.23 with Dart hydration — each prerendered and deployed to GitHub Pages.',
      basis: 'Basis: README files and source layout.',
    },
  },
  capabilities: {
    eyebrow: '02 / CAPABILITIES',
    title: 'Key features',
    lead: 'Documented across the three public repositories.',
    items: [
      'Home, About, Team, Process, Pricing, Blog, 12 blog detail pages and Contact',
      'Fully static, pre-rendered HTML deployment',
      'Monthly / yearly pricing toggle and plan comparison table',
      'Accessible FAQ accordion and testimonial pagination',
      'Team and blog category filters / accessible tabs',
      'Contact form validation with plan prefill and mailto handoff',
      'SEO metadata, Open Graph, Twitter cards, JSON-LD, sitemap.xml and robots.txt',
      'Self-hosted Urbanist + Material Icons, local WebP images',
      'Responsive mobile drawer; focus handling + Escape close in Next.js and SvelteKit',
      'Comparison notes on Jaspr vs SvelteKit trade-offs (bundle and source size)',
    ],
  },
  architecture: {
    eyebrow: '03 / UNDER THE HOOD',
    title: 'Stack & architecture',
    lead: 'From three READMEs, manifests and source layouts.',
    coreStack: ['SvelteKit 3', 'Next.js 16', 'Jaspr 0.23', 'TypeScript'],
    alsoInRepos: [
      'Next.js 16 App Router + React 19 + TypeScript',
      'SvelteKit 3 + Svelte 5 runes + TypeScript',
      'Jaspr 0.23 + Dart',
      'TypeScript in Next.js and SvelteKit; Dart in Jaspr',
      'Tailwind CSS v4',
      'Static export / adapter-static / jaspr_router',
      'GitHub Pages + GitHub Actions',
    ],
    implementation: [
      {
        number: '01',
        title: 'Shared content & assets',
        description:
          'Jaspr raw Dart data and web images/fonts were ported to typed TypeScript modules; the same pages, 12 blog articles and visual language are kept across builds.',
      },
      {
        number: '02',
        title: 'Next.js 16 implementation',
        description:
          'Server Components render content; client boundaries are limited to Header, pricing, FAQ, testimonial grid, filters/tabs, contact form and GoToTop. Static export with trailingSlash and base-path-aware asset helper.',
      },
      {
        number: '03',
        title: 'SvelteKit 3 implementation',
        description:
          'Svelte 5 runes, prerendered routes via @sveltejs/adapter-static, scripts/postbuild.mjs emits 404.html, .nojekyll, sitemap and robots; COMPARISON.md documents Jaspr vs SvelteKit bundle/source trade-offs.',
      },
      {
        number: '04',
        title: 'Jaspr implementation',
        description:
          'Pre-rendered HTML with a small Dart client bundle, jaspr_router, universal_web browser APIs, local fonts/images and optional Formspree/API endpoint or mailto contact fallback.',
      },
      {
        number: '05',
        title: 'Comparison notes',
        description:
          'The SvelteKit repository includes COMPARISON.md covering bundle size, source size, tooling, and trade-offs between Jaspr and SvelteKit.',
      },
    ],
  },
  evidence: {
    eyebrow: '04 / EVIDENCE',
    title: 'Availability & previews',
    lead: 'Live captures and documented limits.',
    stats: [
      { value: '3', label: 'IMPLEMENTATIONS' },
      { value: '3', label: 'LIVE DEMOS' },
      { value: '7 + 12', label: 'PAGES + BLOG ARTICLES' },
      { value: 'None', label: 'BACKEND / CMS' },
    ],
    captureNotes: [
      { label: 'Next.js', value: 'pricing plans' },
      { label: 'SvelteKit', value: 'team directory' },
      { label: 'Jaspr', value: 'home hero' },
    ],
    captureNote: 'Live captures 21 Dec 2026 from the three GitHub Pages deployments.',
  },
  source: {
    title: 'SOURCE & REPOSITORIES',
    lead: 'Three repositories. Three live deployments.',
    repos: [
      {
        name: 'next_nutritionist',
        title: 'Next.js 16 rebuild',
        repoUrl: site.nutritionist.nextRepoUrl,
        demoUrl: site.nutritionist.nextDemoUrl,
        repoLabel: 'GitHub ↗',
        demoLabel: 'Live demo ↗',
      },
      {
        name: 'svelte_nutritionist',
        title: 'SvelteKit 3 rebuild',
        repoUrl: site.nutritionist.svelteRepoUrl,
        demoUrl: site.nutritionist.svelteDemoUrl,
        repoLabel: 'GitHub ↗',
        demoLabel: 'Live demo ↗',
      },
      {
        name: 'jaspr_nutritionists',
        title: 'Jaspr 0.23 / Dart implementation',
        repoUrl: site.nutritionist.jasprRepoUrl,
        demoUrl: site.nutritionist.jasprDemoUrl,
        repoLabel: 'GitHub ↗',
        demoLabel: 'Live demo ↗',
      },
    ],
    comparison: {
      name: 'COMPARISON.md',
      note: 'Jaspr vs SvelteKit notes · in svelte_nutritionist',
      links: [
        { label: 'GitHub ↗', href: site.nutritionist.svelteComparisonUrl },
        { label: 'Docs ↗', href: site.nutritionist.svelteComparisonUrl },
      ],
    },
  },
  licenses: {
    title: 'LICENSE, CREDITS & TEAM',
    licenseNote:
      'License — no license file or GitHub license metadata reported in the three repositories.',
    designCredit: {
      prefix: 'Design credit — READMEs credit the Figma community template “',
      linkLabel: 'Nutritionist — Light Theme Healthy Diet Planning Website UI Design Template',
      href: site.nutritionist.templateCreditUrl,
      suffix: '”.',
    },
    projectNote:
      'Project — personal project. Rebuilds credited in READMEs to Fahreza Haydar; design based on the Figma community template.',
    snapshotNote: 'Read-only GitHub snapshot · 21 Dec 2026',
  },
  related: {
    title: 'RELATED PROJECTS',
    lead: 'More from the collection',
    action: { label: 'View all projects →', href: '/projects' },
    projects: [
      {
        meta: '02 · MOBILE · ONGOING',
        name: 'Weatherly',
        description: 'Personal Flutter weather app project — currently in progress.',
        cta: { label: 'View Project →', href: '/projects/weatherly' },
      },
      {
        meta: '01 · MOBILE · 2026',
        name: 'Health Pal',
        description:
          'Personal Flutter project implementing Figma designs with Supabase and Firebase. Ongoing.',
        cta: { label: 'View Project →', href: '/projects/health-pal' },
      },
    ],
  },
};
