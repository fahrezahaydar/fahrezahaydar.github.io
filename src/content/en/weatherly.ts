import { site } from '../site.ts';
import type { WeatherlyContent } from '../schema.ts';

export const weatherly: WeatherlyContent = {
  header: {
    back: { label: '← All projects', href: '/projects' },
    eyebrow: 'CASE STUDY 02 / 03 · PERSONAL PROJECT',
    title: 'Weatherly',
    intro:
      'A personal Flutter project focused on building a clean weather app experience. Currently in progress — features and details will be added as the project develops.',
  },
  facts: [
    { label: 'ROLE', value: 'Personal project' },
    { label: 'TIMELINE', value: 'Ongoing' },
    { label: 'STACK', value: 'Flutter · Dart' },
    { label: 'STATUS', value: 'Ongoing' },
  ],
  visual: {
    number: '02',
    label: 'PROJECT VISUAL · PREVIEW COMING SOON',
    note: 'Weatherly is still in progress — no screenshot is published yet.',
  },
  overview: {
    title: 'Overview',
    paragraphs: [
      'Weatherly is an ongoing personal project built with Flutter. It explores a clean weather app experience, with the interface and core structure under active development.',
      'Because the project is still in progress, this case study stays deliberately short: no performance claims, screenshots, or feature lists are shown until they are real and ready.',
    ],
    statusTitle: 'Project status',
    statusItems: [
      { number: '01', text: 'Status — Ongoing personal project.' },
      { number: '02', text: 'Technology — Flutter for the mobile application.' },
      { number: '03', text: 'Source — repository not published yet.' },
      {
        number: '04',
        text: 'Next steps — features, screenshots, and notes will be added as the app develops.',
      },
    ],
  },
  stack: {
    title: 'STACK & DELIVERABLES',
    items: ['Flutter', 'Dart', 'Ongoing', 'Personal project', 'Mobile UI'],
  },
  links: {
    title: 'LINKS',
    items: [
      { label: 'GitHub profile ↗', href: site.githubUrl },
      { label: 'Read more on GitHub ↗', href: site.githubUrl },
    ],
  },
  related: {
    title: 'RELATED PROJECT',
    project: {
      meta: '03 · WEB · COMPLETED',
      name: 'Nutritionist Website',
      description: 'One Figma design implemented with Next.js, SvelteKit, and Jaspr.',
      cta: { label: 'View Project →', href: '/projects/nutritionist-website' },
    },
  },
};
