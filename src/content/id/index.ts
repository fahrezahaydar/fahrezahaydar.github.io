import type { ContentBundle } from '../schema.ts';
import { meta } from './meta.ts';
import { home } from './home.ts';
import { about } from './about.ts';
import { projects } from './projects.ts';
import { healthPal } from './healthPal.ts';
import { weatherly } from './weatherly.ts';
import { nutritionist } from './nutritionist.ts';
import { experience } from './experience.ts';
import { resume } from './resume.ts';
import { contact } from './contact.ts';
import { testimonials } from './testimonials.ts';

export const id: ContentBundle = {
  meta,
  home,
  about,
  projects,
  caseStudies: {
    healthPal,
    weatherly,
    nutritionist,
  },
  experience,
  resume,
  contact,
  testimonials,
};
