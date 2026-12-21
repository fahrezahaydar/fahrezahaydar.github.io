import { site } from '../site.ts';
import type { HealthPalContent } from '../schema.ts';

export const healthPal: HealthPalContent = {
  header: {
    back: { label: '← Selected Projects', href: '/projects' },
    eyebrow: 'CASE STUDY 01 / 03 · PERSONAL PROJECT',
    tags: 'PERSONAL PROJECT · MOBILE · ONGOING',
    title: 'Health Pal',
    intro:
      'A personal Flutter project implementing application interfaces from Figma designs with Supabase and Firebase. Some features and sections still use dummy data.',
    primaryCta: { label: 'View on GitHub ↗', href: site.healthPalRepoUrl },
    noDemoLabel: 'No live demo published',
    repoDisplay: 'github.com/fahrezahaydar/health_pal',
  },
  facts: [
    { label: 'CATEGORY', value: 'Mobile app' },
    { label: 'REPOSITORIES', value: '1 public repo' },
    { label: 'FOCUS', value: 'UI implementation' },
    { label: 'STATUS', value: 'Ongoing' },
  ],
  architectureView: {
    eyebrow: 'ARCHITECTURE VIEW · PREVIEWS NOT YET PUBLISHED',
    badge: 'PREVIEWS NOT YET PUBLISHED',
    title: 'How the app is put together',
    note: 'No screenshots or live demo are published yet, so this panel maps the project structure instead of inventing a mock UI.',
    snapshotNote: 'Snapshot read 21 Dec 2026. Architecture view only — not a UI screenshot.',
    layers: [
      {
        number: '01',
        label: 'CLIENT',
        title: 'Flutter client',
        description:
          'Cubit / Bloc state, GoRouter with a stateful bottom-nav shell and a reusable widget kit.',
        short: 'Cubit / Bloc · GoRouter · reusable widget kit',
      },
      {
        number: '02',
        label: 'DOMAIN',
        title: 'Domain layer',
        description:
          'Entities, repository contracts and single-purpose use cases with Result<T> + Failure.',
        short: 'Entities, use cases, Result<T> + Failure',
      },
      {
        number: '03',
        label: 'BACKEND',
        title: 'Supabase',
        description:
          'PostgreSQL with RLS, Auth, Storage and Postgres RPC functions for multi-step booking writes.',
        short: 'Postgres · RLS · Auth · Storage · Postgres RPC',
      },
      {
        number: '04',
        label: 'SERVICES',
        title: 'Realtime services',
        description:
          'FCM notifications and in-app inbox, geolocation and a PostgREST RPC for nearby clinics.',
        short: 'FCM + inbox · geolocation · PostgREST RPC',
      },
    ],
    featureAreasTitle: 'FEATURE AREAS & APP STRUCTURE · IN PROGRESS',
    featureAreas: [
      'Onboarding',
      'Auth',
      'Home',
      'Doctor search',
      'Booking',
      'Profile',
      'Nearby clinics',
      'Settings',
      'FCM notifications',
    ],
    currentFocus: {
      label: 'CURRENT FOCUS',
      title: 'Ongoing development',
      note: 'Some features and sections still use dummy data.',
    },
  },
  overview: {
    eyebrow: '01 / OVERVIEW',
    title: 'Problem & solution',
    paragraph:
      'Health Pal is a personal Flutter project focused on implementing application interfaces from Figma designs with Supabase and Firebase. It is still ongoing: some features and sections currently use dummy data while the app structure and UI continue to develop.',
    brief: {
      title: 'THE BRIEF',
      text: 'Turn Figma interface designs into a working Flutter application, with a clear structure that can grow as features are added.',
      basis: 'Basis: personal project summary.',
    },
    approach: {
      title: 'THE APPROACH',
      text: 'Build mobile screens in Flutter with Supabase and Firebase behind the interface. Implement features incrementally, keep dummy data where the backend is not ready, and refine the structure as the app grows.',
      basis: 'Basis: project notes + repository structure.',
    },
  },
  capabilities: {
    eyebrow: '02 / CAPABILITIES',
    title: 'Key features',
    lead: 'Areas in progress across the app; some screens still use dummy data.',
    items: [
      { number: '01', text: '3-slide onboarding carousel' },
      {
        number: '02',
        text: 'Authentication: sign in, sign up, forgot password and create profile',
      },
      {
        number: '03',
        text: 'Home with greeting, banner, quick categories and upcoming appointment card',
      },
      { number: '04', text: 'Doctor search, filters and doctor detail' },
      { number: '05', text: 'Booking: create, history, detail and cancel' },
      { number: '06', text: 'Profile: view, edit and favourites' },
      { number: '07', text: 'Nearby clinics using device location and a PostgREST RPC' },
      {
        number: '08',
        text: 'Settings: menu, help, terms and an offline/no-internet state',
      },
      { number: '09', text: 'Push notifications: FCM and in-app inbox' },
    ],
  },
  architecture: {
    eyebrow: '03 / UNDER THE HOOD',
    title: 'Stack & architecture',
    lead: 'From pubspec.yaml, README and lib/ source layout.',
    coreStack: ['Flutter', 'Dart', 'Supabase', 'Firebase'],
    alsoInRepo: [
      'Dart SDK ^3.10.4',
      'flutter_bloc + Cubit',
      'go_router (StatefulShellRoute)',
      'Supabase (PostgreSQL, Auth, Storage, Postgres RPC)',
      'Firebase Cloud Messaging',
      'injectable + get_it',
      'freezed + json_serializable',
      'geolocator + PostgREST RPC',
      'shared_preferences',
      'skeletonizer + iconsax',
      'image_picker + url_launcher',
    ],
    implementationTitle: 'IMPLEMENTATION OVERVIEW',
    implementation: [
      {
        number: '01',
        title: 'Feature-first Clean Architecture',
        description:
          'Each feature has data (datasource, model, repository), domain (entity, repository contract, usecase) and presentation (bloc/cubit, page, widget) layers. Dependencies point inward to domain.',
      },
      {
        number: '02',
        title: 'State & errors',
        description:
          'Cubit/Bloc with sealed state classes, Result<T> returns and Failure conversion at repository boundaries.',
      },
      {
        number: '03',
        title: 'Backend boundary',
        description:
          'Supabase is the sole backend: PostgREST for simple CRUD, Postgres RPC functions (create_appointment, cancel_appointment) for atomic or multi-step transactions; PostgreSQL schema includes RLS and indexes.',
      },
      {
        number: '04',
        title: 'Platform services',
        description:
          'GoRouter StatefulShellRoute for persistent bottom navigation; FCM notifications and in-app inbox; geolocation + PostgREST nearby-clinics RPC; injectable/get_it wiring.',
      },
      {
        number: '05',
        title: 'Documentation',
        description:
          'docs/ includes BRD, PRD, API contract, ERD, user flows, 21 per-page wireframes, 12 TDD documents and sprint audits (per README).',
      },
    ],
  },
  evidence: {
    eyebrow: '04 / EVIDENCE',
    title: 'Availability & evidence',
    lead: 'What the repository publishes — and what it does not.',
    stats: [
      { value: 'Ongoing', label: 'CURRENT STATUS' },
      { value: '331', label: 'COMMITS' },
      { value: '≈ 892 KB', label: 'DART SOURCE (LIB/)' },
      { value: 'Flutter + Supabase', label: 'CORE STACK' },
    ],
    notPublishedTitle: 'NOT PUBLISHED IN THE REPO',
    notPublished: [
      'Screenshots — not yet published',
      'Live demo — none published yet',
      'Scope — ongoing; features continue to evolve',
    ],
    documentsTitle: 'WHAT THE REPO DOCUMENTS',
    documents: [
      'Business & product requirements (BRD, PRD)',
      'API contract, ERD with RLS and indexes',
      'User flows and 21 per-page wireframes',
      '12 technical design documents',
      'Sprint audits and progress tracker',
      'Tests — 332 tests, ~50% tracked coverage (sprint progress, Jul 2026)',
    ],
    snapshotNote:
      'Snapshot 21 Dec 2026. No UI screenshot is published yet; this page documents the project honestly.',
    source: {
      title: 'SOURCE & TRANSPARENCY',
      lead: 'One public repository. No live demo.',
      repo: { label: 'GitHub · health_pal ↗', href: site.healthPalRepoUrl },
      demoNote: 'No live demo published',
      repoNote: 'github.com/fahrezahaydar/health_pal · read 21 Dec 2026',
    },
    projectNotes: {
      title: 'PROJECT NOTES',
      items: [
        { label: 'Type', value: 'Personal project · Ongoing' },
        {
          label: 'Status',
          value:
            'implementing Figma designs in Flutter; some features and sections still use dummy data.',
        },
      ],
    },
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
        meta: '03 · WEB · COMPLETED',
        name: 'Nutritionist Website',
        description: 'One Figma design implemented with Next.js, SvelteKit, and Jaspr.',
        cta: { label: 'View Project →', href: '/projects/nutritionist-website' },
      },
    ],
  },
};
