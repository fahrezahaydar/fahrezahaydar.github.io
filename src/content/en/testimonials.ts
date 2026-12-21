import { site } from '../site.ts';
import type { TestimonialsContent } from '../schema.ts';

export const testimonials: TestimonialsContent = {
  header: {
    eyebrow: 'TESTIMONIALS · COMING SOON',
    title: 'What collaborators say.',
    lead: "I'm preparing this page for feedback from teammates, mentors, clients, and collaborators. No testimonials are published yet — when real quotes arrive, they will appear here with clear attribution and permission.",
    primaryCta: { label: 'Start a conversation', href: '/contact' },
    secondaryCta: { label: 'Connect on LinkedIn ↗', href: site.linkedinUrl },
  },
  emptyState: {
    eyebrow: 'NO QUOTES YET',
    quoteMark: '“',
    title: 'Real feedback only.',
    body: "This space is reserved for future testimonials. Nothing is fabricated, and no quote will be shown without the author's permission.",
    tags: 'Collaboration · Mentoring · Product work',
  },
  howItWorks: {
    title: 'HOW THIS PAGE WORKS',
    items: [
      {
        label: 'WHO',
        title: 'Teammates & collaborators',
        description:
          'People I have worked with on teams, projects, mentoring, or client engagements.',
      },
      {
        label: 'WHAT',
        title: 'Attributed and permissioned',
        description: 'Name, role, relationship, and quote — shown only when the author has agreed.',
      },
      {
        label: 'HOW',
        title: 'Share your experience',
        description: 'If we have worked together, reach out by email or LinkedIn. Thank you.',
      },
    ],
  },
};
