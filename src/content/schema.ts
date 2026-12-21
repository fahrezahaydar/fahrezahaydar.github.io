import { z } from 'zod';

/**
 * Content schema (Zod) — build/test only. Never import this file from client
 * components; `zod` is a devDependency and must stay out of the bundle.
 */

const nonEmpty = z.string().trim().min(1);

export const projectStatusSchema = z.enum(['ongoing', 'completed']);

export const linkSchema = z.object({
  label: nonEmpty,
  href: nonEmpty,
});

export const factSchema = z.object({
  label: nonEmpty,
  value: nonEmpty,
});

const metaSchema = z.object({
  title: nonEmpty,
  description: nonEmpty,
});

/* -------------------------------------------------------------------------- */
/* Locale-neutral site data                                                   */
/* -------------------------------------------------------------------------- */

export const siteSchema = z.object({
  fullName: nonEmpty,
  shortName: nonEmpty,
  monogramShort: nonEmpty,
  monogramLong: nonEmpty,
  email: nonEmpty,
  githubUrl: nonEmpty,
  linkedinUrl: nonEmpty,
  instagramHandle: nonEmpty,
  instagramUrl: nonEmpty,
  healthPalRepoUrl: nonEmpty,
  weatherlyRepoUrl: z.null(),
  nutritionist: z.object({
    nextRepoUrl: nonEmpty,
    svelteRepoUrl: nonEmpty,
    jasprRepoUrl: nonEmpty,
    nextDemoUrl: nonEmpty,
    svelteDemoUrl: nonEmpty,
    jasprDemoUrl: nonEmpty,
    svelteComparisonUrl: nonEmpty,
    templateCreditUrl: nonEmpty,
  }),
});

/* -------------------------------------------------------------------------- */
/* Pages                                                                      */
/* -------------------------------------------------------------------------- */

export const homeContentSchema = z.object({
  hero: z.object({
    status: nonEmpty,
    headline: nonEmpty,
    role: nonEmpty,
    intro: nonEmpty,
    artworkLabel: nonEmpty,
    facts: z.array(factSchema).min(1),
    primaryCta: linkSchema,
    emailCtaPrefix: nonEmpty,
  }),
  selectedWork: z.object({
    index: nonEmpty,
    title: nonEmpty,
    lead: nonEmpty,
    action: linkSchema,
    cards: z
      .array(
        z.object({
          id: z.enum(['health-pal', 'weatherly', 'nutritionist-website']),
          visualTag: nonEmpty,
          number: nonEmpty.nullable(),
          index: nonEmpty,
          name: nonEmpty,
          description: nonEmpty,
          tags: z.array(nonEmpty).min(1),
          cta: linkSchema,
          status: projectStatusSchema,
        }),
      )
      .length(3),
  }),
  tools: z.object({
    title: nonEmpty,
    lead: nonEmpty,
    groups: z.array(z.object({ label: nonEmpty, items: z.array(nonEmpty).min(1) })).min(1),
  }),
  experiencePreview: z.object({
    title: nonEmpty,
    lead: nonEmpty,
    action: linkSchema,
    items: z
      .array(
        z.object({
          period: nonEmpty,
          role: nonEmpty,
          company: nonEmpty,
          summary: nonEmpty,
        }),
      )
      .min(1),
  }),
  aboutPreview: z.object({
    title: nonEmpty,
    body: nonEmpty,
    action: linkSchema,
    facts: z.array(factSchema).min(1),
  }),
});

export const aboutContentSchema = z.object({
  header: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    intro: nonEmpty,
    facts: z.array(factSchema).min(1),
  }),
  howIWork: z.object({
    title: nonEmpty,
    note: nonEmpty,
    action: linkSchema,
    paragraphs: z.array(nonEmpty).min(1),
    quote: nonEmpty,
    closing: nonEmpty,
  }),
  values: z.object({
    title: nonEmpty,
    lead: nonEmpty,
    items: z.array(z.object({ number: nonEmpty, title: nonEmpty, description: nonEmpty })).min(1),
  }),
  toolkit: z.object({
    title: nonEmpty,
    lead: nonEmpty,
    groups: z.array(z.object({ label: nonEmpty, items: z.array(nonEmpty).min(1) })).min(1),
  }),
  education: z.object({
    title: nonEmpty,
    degree: nonEmpty,
    institution: nonEmpty,
    period: nonEmpty,
    detail: nonEmpty,
  }),
  continuousLearning: z.object({
    title: nonEmpty,
    subtitle: nonEmpty,
    description: nonEmpty,
  }),
  currentlyLearning: z.object({
    title: nonEmpty,
    items: z.array(z.object({ title: nonEmpty, meta: nonEmpty })).min(1),
  }),
});

/** Compact project card shared by Home + Projects (page-specific wording lives in the data). */
const projectCardSchema = z.object({
  id: z.enum(['health-pal', 'weatherly', 'nutritionist-website']),
  visualTag: nonEmpty,
  number: nonEmpty.nullable(),
  index: nonEmpty,
  name: nonEmpty,
  description: nonEmpty,
  tags: z.array(nonEmpty).min(1),
  cta: linkSchema,
  status: projectStatusSchema,
});

/** Related-project card on case studies. */
const relatedProjectSchema = z.object({
  meta: nonEmpty,
  name: nonEmpty,
  description: nonEmpty,
  cta: linkSchema,
});

export const projectsContentSchema = z.object({
  header: z.object({ eyebrow: nonEmpty, title: nonEmpty, lead: nonEmpty }),
  cards: z.array(projectCardSchema).length(3),
  more: z.object({
    title: nonEmpty,
    lead: nonEmpty,
    links: z
      .array(
        z.object({
          number: nonEmpty,
          title: nonEmpty,
          description: nonEmpty,
          href: nonEmpty,
          external: z.boolean(),
        }),
      )
      .min(1),
  }),
});

/* ------------------------------- Case studies ------------------------------ */

export const weatherlyContentSchema = z.object({
  header: z.object({
    back: linkSchema,
    eyebrow: nonEmpty,
    title: nonEmpty,
    intro: nonEmpty,
  }),
  facts: z.array(factSchema).min(1),
  visual: z.object({ number: nonEmpty, label: nonEmpty, note: nonEmpty }),
  overview: z.object({
    title: nonEmpty,
    paragraphs: z.array(nonEmpty).min(1),
    statusTitle: nonEmpty,
    statusItems: z.array(z.object({ number: nonEmpty, text: nonEmpty })).min(1),
  }),
  stack: z.object({ title: nonEmpty, items: z.array(nonEmpty).min(1) }),
  links: z.object({ title: nonEmpty, items: z.array(linkSchema).min(1) }),
  related: z.object({ title: nonEmpty, project: relatedProjectSchema }),
});

export const healthPalContentSchema = z.object({
  header: z.object({
    back: linkSchema,
    eyebrow: nonEmpty,
    tags: nonEmpty,
    title: nonEmpty,
    intro: nonEmpty,
    primaryCta: linkSchema,
    noDemoLabel: nonEmpty,
    repoDisplay: nonEmpty,
  }),
  facts: z.array(factSchema).min(1),
  architectureView: z.object({
    eyebrow: nonEmpty,
    badge: nonEmpty,
    title: nonEmpty,
    note: nonEmpty,
    snapshotNote: nonEmpty,
    layers: z
      .array(
        z.object({
          number: nonEmpty,
          label: nonEmpty,
          title: nonEmpty,
          description: nonEmpty,
          short: nonEmpty,
        }),
      )
      .min(1),
    featureAreasTitle: nonEmpty,
    featureAreas: z.array(nonEmpty).min(1),
    currentFocus: z.object({ label: nonEmpty, title: nonEmpty, note: nonEmpty }),
  }),
  overview: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    paragraph: nonEmpty,
    brief: z.object({ title: nonEmpty, text: nonEmpty, basis: nonEmpty }),
    approach: z.object({ title: nonEmpty, text: nonEmpty, basis: nonEmpty }),
  }),
  capabilities: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    lead: nonEmpty,
    items: z.array(z.object({ number: nonEmpty, text: nonEmpty })).min(1),
  }),
  architecture: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    lead: nonEmpty,
    coreStack: z.array(nonEmpty).min(1),
    alsoInRepo: z.array(nonEmpty).min(1),
    implementationTitle: nonEmpty,
    implementation: z
      .array(z.object({ number: nonEmpty, title: nonEmpty, description: nonEmpty }))
      .min(1),
  }),
  evidence: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    lead: nonEmpty,
    stats: z.array(z.object({ value: nonEmpty, label: nonEmpty })).min(1),
    notPublishedTitle: nonEmpty,
    notPublished: z.array(nonEmpty).min(1),
    documentsTitle: nonEmpty,
    documents: z.array(nonEmpty).min(1),
    snapshotNote: nonEmpty,
    source: z.object({
      title: nonEmpty,
      lead: nonEmpty,
      repo: linkSchema,
      demoNote: nonEmpty,
      repoNote: nonEmpty,
    }),
    projectNotes: z.object({
      title: nonEmpty,
      items: z.array(factSchema).min(1),
    }),
  }),
  related: z.object({
    title: nonEmpty,
    lead: nonEmpty,
    action: linkSchema,
    projects: z.array(relatedProjectSchema).min(1),
  }),
});

export const nutritionistContentSchema = z.object({
  header: z.object({
    back: linkSchema,
    eyebrow: nonEmpty,
    tags: nonEmpty,
    title: nonEmpty,
    intro: nonEmpty,
    primaryCta: linkSchema,
    secondaryCta: linkSchema,
    deploymentsNote: nonEmpty,
  }),
  facts: z.array(factSchema).min(1),
  showcase: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    implementations: z
      .array(
        z.object({
          repo: nonEmpty,
          framework: nonEmpty,
          detail: nonEmpty,
          repoUrl: nonEmpty,
          demoUrl: nonEmpty,
        }),
      )
      .min(1),
    note: nonEmpty,
    captures: z
      .array(
        z.object({
          key: z.enum([
            'nextnutri-home',
            'nextnutri-pricing',
            'svelte-home',
            'svelte-team',
            'jaspr-home',
          ]),
          alt: nonEmpty,
        }),
      )
      .length(5),
  }),
  overview: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    paragraph: nonEmpty,
    brief: z.object({ title: nonEmpty, text: nonEmpty, basis: nonEmpty }),
    approach: z.object({ title: nonEmpty, text: nonEmpty, basis: nonEmpty }),
  }),
  capabilities: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    lead: nonEmpty,
    items: z.array(nonEmpty).min(1),
  }),
  architecture: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    lead: nonEmpty,
    coreStack: z.array(nonEmpty).min(1),
    alsoInRepos: z.array(nonEmpty).min(1),
    implementation: z
      .array(z.object({ number: nonEmpty, title: nonEmpty, description: nonEmpty }))
      .min(1),
  }),
  evidence: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    lead: nonEmpty,
    stats: z.array(z.object({ value: nonEmpty, label: nonEmpty })).min(1),
    captureNotes: z.array(z.object({ label: nonEmpty, value: nonEmpty })).min(1),
    captureNote: nonEmpty,
  }),
  source: z.object({
    title: nonEmpty,
    lead: nonEmpty,
    repos: z
      .array(
        z.object({
          name: nonEmpty,
          title: nonEmpty,
          repoUrl: nonEmpty,
          demoUrl: nonEmpty,
          repoLabel: nonEmpty,
          demoLabel: nonEmpty,
        }),
      )
      .min(1),
    comparison: z.object({
      name: nonEmpty,
      note: nonEmpty,
      links: z.array(linkSchema).min(1),
    }),
  }),
  licenses: z.object({
    title: nonEmpty,
    licenseNote: nonEmpty,
    designCredit: z.object({
      prefix: nonEmpty,
      linkLabel: nonEmpty,
      href: nonEmpty,
      suffix: nonEmpty,
    }),
    projectNote: nonEmpty,
    snapshotNote: nonEmpty,
  }),
  related: z.object({
    title: nonEmpty,
    lead: nonEmpty,
    action: linkSchema,
    projects: z.array(relatedProjectSchema).min(1),
  }),
});

/* -------------------------------- Other pages ------------------------------- */

export const experienceContentSchema = z.object({
  header: z.object({ eyebrow: nonEmpty, title: nonEmpty, lead: nonEmpty }),
  work: z.object({
    title: nonEmpty,
    lead: nonEmpty,
    action: linkSchema,
    items: z
      .array(
        z.object({
          period: nonEmpty,
          role: nonEmpty,
          company: nonEmpty,
          bullets: z.array(nonEmpty).min(1),
        }),
      )
      .min(1),
  }),
  education: z.object({
    title: nonEmpty,
    lead: nonEmpty,
    education: z.object({
      label: nonEmpty,
      degree: nonEmpty,
      institution: nonEmpty,
      period: nonEmpty,
      detail: nonEmpty,
    }),
    continuousLearning: z.object({
      title: nonEmpty,
      subtitle: nonEmpty,
      description: nonEmpty,
    }),
    currentlyLearning: z.object({
      title: nonEmpty,
      items: z.array(z.object({ title: nonEmpty, meta: nonEmpty })).min(1),
    }),
  }),
});

export const resumeContentSchema = z.object({
  header: z.object({ eyebrow: nonEmpty, title: nonEmpty, lead: nonEmpty }),
  profile: z.object({
    label: nonEmpty,
    title: nonEmpty,
    description: nonEmpty,
    meta: nonEmpty,
    action: linkSchema,
    cardTag: nonEmpty,
    monogram: nonEmpty,
  }),
  atAGlance: z.object({
    title: nonEmpty,
    cards: z
      .array(
        z.object({
          id: z.enum(['experience', 'education', 'skills']),
          label: nonEmpty,
          value: nonEmpty,
          sub: nonEmpty,
          title: nonEmpty,
          description: nonEmpty,
          action: linkSchema,
        }),
      )
      .length(3),
  }),
});

export const contactContentSchema = z.object({
  header: z.object({ eyebrow: nonEmpty, title: nonEmpty, lead: nonEmpty }),
  email: z.object({ label: nonEmpty, note: nonEmpty }),
  elsewhere: z.object({ label: nonEmpty }),
  location: z.object({ label: nonEmpty, value: nonEmpty }),
});

export const testimonialsContentSchema = z.object({
  header: z.object({
    eyebrow: nonEmpty,
    title: nonEmpty,
    lead: nonEmpty,
    primaryCta: linkSchema,
    secondaryCta: linkSchema,
  }),
  emptyState: z.object({
    eyebrow: nonEmpty,
    quoteMark: nonEmpty,
    title: nonEmpty,
    body: nonEmpty,
    tags: nonEmpty,
  }),
  howItWorks: z.object({
    title: nonEmpty,
    items: z.array(z.object({ label: nonEmpty, title: nonEmpty, description: nonEmpty })).min(1),
  }),
});

/* -------------------------------------------------------------------------- */
/* Bundle                                                                     */
/* -------------------------------------------------------------------------- */

export const metaCollectionSchema = z.object({
  home: metaSchema,
  about: metaSchema,
  projects: metaSchema,
  healthPal: metaSchema,
  weatherly: metaSchema,
  nutritionist: metaSchema,
  experience: metaSchema,
  resume: metaSchema,
  contact: metaSchema,
  testimonials: metaSchema,
});

export const contentBundleSchema = z.object({
  meta: metaCollectionSchema,
  home: homeContentSchema,
  about: aboutContentSchema,
  projects: projectsContentSchema,
  caseStudies: z.object({
    healthPal: healthPalContentSchema,
    weatherly: weatherlyContentSchema,
    nutritionist: nutritionistContentSchema,
  }),
  experience: experienceContentSchema,
  resume: resumeContentSchema,
  contact: contactContentSchema,
  testimonials: testimonialsContentSchema,
});

export type SiteContent = z.infer<typeof siteSchema>;
export type MetaEntry = z.infer<typeof metaSchema>;
export type MetaCollection = z.infer<typeof metaCollectionSchema>;
export type ContentBundle = z.infer<typeof contentBundleSchema>;
export type HomeContent = z.infer<typeof homeContentSchema>;
export type AboutContent = z.infer<typeof aboutContentSchema>;
export type ProjectsContent = z.infer<typeof projectsContentSchema>;
export type WeatherlyContent = z.infer<typeof weatherlyContentSchema>;
export type HealthPalContent = z.infer<typeof healthPalContentSchema>;
export type NutritionistContent = z.infer<typeof nutritionistContentSchema>;
export type ExperienceContent = z.infer<typeof experienceContentSchema>;
export type ResumeContent = z.infer<typeof resumeContentSchema>;
export type ContactContent = z.infer<typeof contactContentSchema>;
export type TestimonialsContent = z.infer<typeof testimonialsContentSchema>;
