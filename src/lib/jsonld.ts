import enMessages from '@/messages/en.json';
import idMessages from '@/messages/id.json';
import type { ContentBundle } from '@/content/schema';
import { site } from '@/content/site';
import type { Locale } from '@/i18n/routing';
import { localizedPath } from './seo';
import { SITE_URL } from './site';

type JsonLdNode = Record<string, unknown>;

export type JsonLdGraph = {
  '@context': 'https://schema.org';
  '@graph': JsonLdNode[];
};

const MESSAGES = { en: enMessages, id: idMessages } as const;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function urlFor(locale: Locale, path: string): string {
  return `${SITE_URL}${localizedPath(locale, path)}`;
}

function personNode(locale: Locale, content: ContentBundle): JsonLdNode {
  const knowsAbout = [...new Set(content.home.tools.groups.flatMap((group) => group.items))];
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.fullName,
    alternateName: site.shortName,
    url: urlFor(locale, '/'),
    email: `mailto:${site.email}`,
    jobTitle: content.home.hero.role,
    description: content.about.header.intro,
    knowsAbout,
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'ID',
    },
    sameAs: [site.githubUrl, site.linkedinUrl, site.instagramUrl],
  };
}

function websiteNode(locale: Locale, content: ContentBundle): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: urlFor(locale, '/'),
    name: site.fullName,
    description: content.meta.home.description,
    inLanguage: locale,
    publisher: { '@id': PERSON_ID },
  };
}

function websiteRef(): JsonLdNode {
  return { '@id': WEBSITE_ID };
}

function breadcrumbNode(locale: Locale, items: Array<{ name: string; path: string }>): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: urlFor(locale, item.path),
    })),
  };
}

function webPageNode(
  locale: Locale,
  path: string,
  type: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage' | 'ProfilePage',
  content: ContentBundle,
  metaKey: keyof ContentBundle['meta'],
): JsonLdNode {
  const url = urlFor(locale, path);
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: content.meta[metaKey].title,
    description: content.meta[metaKey].description,
    inLanguage: locale,
    isPartOf: websiteRef(),
  };
}

function caseStudyNames(locale: Locale, content: ContentBundle): Record<string, string> {
  const m = MESSAGES[locale];
  return {
    home: m.Nav.home,
    projects: m.Nav.projects,
    'health-pal': content.caseStudies.healthPal.header.title,
    weatherly: content.caseStudies.weatherly.header.title,
    'nutritionist-website': content.caseStudies.nutritionist.header.title.split(' — ')[0],
  };
}

function projectNode(locale: Locale, slug: string, content: ContentBundle): JsonLdNode {
  const url = urlFor(locale, `/projects/${slug}`);

  if (slug === 'health-pal') {
    const project = content.caseStudies.healthPal;
    return {
      '@type': 'SoftwareSourceCode',
      '@id': `${url}#project`,
      name: project.header.title,
      description: project.header.intro,
      url,
      inLanguage: locale,
      creator: { '@id': PERSON_ID },
      codeRepository: site.healthPalRepoUrl,
      programmingLanguage: ['Dart'],
      runtimePlatform: 'Flutter',
      keywords: project.architecture.coreStack,
    };
  }

  if (slug === 'weatherly') {
    const project = content.caseStudies.weatherly;
    return {
      // No repository / demo published yet (skipped by decision) — CreativeWork only.
      '@type': 'CreativeWork',
      '@id': `${url}#project`,
      name: project.header.title,
      description: project.header.intro,
      url,
      inLanguage: locale,
      creator: { '@id': PERSON_ID },
      keywords: ['Flutter'],
    };
  }

  const project = content.caseStudies.nutritionist;
  const languages: Record<string, string> = {
    next_nutritionist: 'TypeScript',
    svelte_nutritionist: 'TypeScript',
    jaspr_nutritionists: 'Dart',
  };
  return {
    '@type': 'CreativeWork',
    '@id': `${url}#project`,
    name: project.header.title.split(' — ')[0],
    description: project.header.intro,
    url,
    inLanguage: locale,
    creator: { '@id': PERSON_ID },
    keywords: project.architecture.coreStack,
    hasPart: project.showcase.implementations.map((implementation) => ({
      '@type': 'SoftwareSourceCode',
      name: implementation.repo,
      description: `${implementation.framework} — ${implementation.detail}`,
      codeRepository: implementation.repoUrl,
      url: implementation.demoUrl,
      programmingLanguage: languages[implementation.repo] ?? 'TypeScript',
    })),
  };
}

/**
 * JSON-LD graph per logical page path + locale.
 * - Home: WebSite + Person + ProfilePage
 * - Inner pages: page type + BreadcrumbList (Testimonials is noindex → no JSON-LD)
 * - Case studies: page + CreativeWork/SoftwareSourceCode (valid links only) + BreadcrumbList
 * No aggregateRating / review nodes anywhere.
 */
export function buildJsonLd(
  locale: Locale,
  path: string,
  content: ContentBundle,
): JsonLdGraph | null {
  const m = MESSAGES[locale];
  const graph = (nodes: JsonLdNode[]): JsonLdGraph => ({
    '@context': 'https://schema.org',
    '@graph': nodes,
  });
  const homeCrumb = { name: m.Nav.home, path: '/' };

  switch (path) {
    case '/': {
      const profilePage = webPageNode(locale, '/', 'ProfilePage', content, 'home');
      return graph([
        websiteNode(locale, content),
        personNode(locale, content),
        { ...profilePage, about: { '@id': PERSON_ID }, mainEntity: { '@id': PERSON_ID } },
      ]);
    }
    case '/about':
      return graph([
        {
          ...webPageNode(locale, '/about', 'AboutPage', content, 'about'),
          about: { '@id': PERSON_ID },
          mainEntity: { '@id': PERSON_ID },
        },
        breadcrumbNode(locale, [homeCrumb, { name: m.Nav.about, path: '/about' }]),
      ]);
    case '/projects': {
      const projectsPage = webPageNode(locale, '/projects', 'CollectionPage', content, 'projects');
      return graph([
        {
          ...projectsPage,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: content.projects.cards.length,
            itemListElement: content.projects.cards.map((card, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: card.name,
              url: urlFor(locale, `/projects/${card.id}`),
            })),
          },
        },
        breadcrumbNode(locale, [homeCrumb, { name: m.Nav.projects, path: '/projects' }]),
      ]);
    }
    case '/projects/health-pal':
    case '/projects/weatherly':
    case '/projects/nutritionist-website': {
      const slug = path.split('/')[2];
      const names = caseStudyNames(locale, content);
      const metaKey = (
        {
          'health-pal': 'healthPal',
          weatherly: 'weatherly',
          'nutritionist-website': 'nutritionist',
        } as const
      )[slug as 'health-pal' | 'weatherly' | 'nutritionist-website'];
      const page = webPageNode(locale, path, 'WebPage', content, metaKey);
      return graph([
        { ...page, about: { '@id': `${urlFor(locale, path)}#project` } },
        projectNode(locale, slug, content),
        breadcrumbNode(locale, [
          homeCrumb,
          { name: m.Nav.projects, path: '/projects' },
          { name: names[slug] ?? slug, path },
        ]),
      ]);
    }
    case '/experience':
      return graph([
        webPageNode(locale, '/experience', 'WebPage', content, 'experience'),
        breadcrumbNode(locale, [homeCrumb, { name: m.Nav.experience, path: '/experience' }]),
      ]);
    case '/resume':
      return graph([
        webPageNode(locale, '/resume', 'WebPage', content, 'resume'),
        breadcrumbNode(locale, [homeCrumb, { name: m.Nav.resume, path: '/resume' }]),
      ]);
    case '/contact':
      return graph([
        webPageNode(locale, '/contact', 'ContactPage', content, 'contact'),
        breadcrumbNode(locale, [homeCrumb, { name: m.Nav.contact, path: '/contact' }]),
      ]);
    default:
      // Testimonials (noindex), /preview (temporary), and unknown paths get no JSON-LD.
      return null;
  }
}
