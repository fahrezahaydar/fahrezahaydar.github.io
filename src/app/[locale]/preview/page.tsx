import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getContent } from '@/content';
import { site } from '@/content/site';
import { routing } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SocialLink } from '@/components/ui/SocialLink';
import { Tag } from '@/components/ui/Tag';
import { AtlasArtwork } from '@/components/artwork/AtlasArtwork';
import { ContactRings } from '@/components/artwork/ContactRings';
import { Monogram } from '@/components/artwork/Monogram';
import { OrbitArtwork } from '@/components/artwork/OrbitArtwork';
import { SignalArtwork } from '@/components/artwork/SignalArtwork';
import { ContactBanner } from '@/components/sections/ContactBanner';

/**
 * TEMPORARY M3 preview page (noindex, unlinked, excluded from sitemap).
 * Shows shell + shared UI primitives + artwork. Remove before launch (M7).
 * Not part of the content schema/validator by design.
 */
const PREVIEW_META = {
  en: {
    title: 'UI Preview (M3) — Fahreza Haidar Avif',
    description:
      'Temporary preview of the M3 shell and shared UI components. Noindex, unlinked, removed before launch.',
  },
  id: {
    title: 'Pratinjau UI (M3) — Fahreza Haidar Avif',
    description:
      'Pratinjau sementara shell M3 dan komponen UI bersama. Noindex, tanpa tautan navigasi, dihapus sebelum launch.',
  },
} as const;

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return buildPageMetadata({
    locale,
    path: '/preview',
    meta: PREVIEW_META[locale],
    noindex: true,
  });
}

const TOKENS = [
  { label: 'background', className: 'bg-background' },
  { label: 'surface', className: 'bg-surface' },
  { label: 'surface-subtle', className: 'bg-surface-subtle' },
  { label: 'surface-secondary', className: 'bg-surface-secondary' },
  { label: 'input-background', className: 'bg-input-background' },
  { label: 'primary', className: 'bg-primary' },
  { label: 'primary-hover', className: 'bg-primary-hover' },
  { label: 'accent', className: 'bg-accent' },
  { label: 'highlight', className: 'bg-highlight' },
  { label: 'accent-soft', className: 'bg-accent-soft' },
  { label: 'accent-border', className: 'bg-accent-border' },
  { label: 'success', className: 'bg-success' },
  { label: 'warning', className: 'bg-warning' },
  { label: 'error', className: 'bg-error' },
  { label: 'border', className: 'bg-border' },
  { label: 'border-strong', className: 'bg-border-strong' },
] as const;

export default async function PreviewPage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const content = getContent(locale);
  const newTab = locale === 'en' ? '(opens in a new tab)' : '(membuka di tab baru)';
  const section = content.home.selectedWork;

  return (
    <div>
      <div className="mx-auto flex w-full max-w-site flex-col gap-16 px-5 py-12 md:px-10 xl:px-0">
        <header className="flex flex-col gap-4 border-b border-border pb-8">
          <div>
            <Badge variant="accent">M3 preview · temporary</Badge>
          </div>
          <h1 className="font-display text-mobile-hero text-text-primary md:text-display-xl">
            {locale === 'en'
              ? 'Shell & shared UI preview'
              : 'Pratinjau shell & komponen UI bersama'}
          </h1>
          <p className="max-w-measure text-lead text-text-secondary">
            {locale === 'en'
              ? 'Temporary preview of the M3 shell and shared components: header, mobile drawer, theme toggle, language switcher, footer, buttons, badges, tags, section heading, artwork and the contact banner. This page is noindex, not linked in navigation, excluded from the sitemap, and will be removed before launch.'
              : 'Pratinjau sementara shell M3 dan komponen bersama: header, drawer mobile, theme toggle, language switcher, footer, tombol, badge, tag, section heading, artwork, dan banner kontak. Halaman ini noindex, tidak ditautkan di navigasi, tidak masuk sitemap, dan akan dihapus sebelum launch.'}
          </p>
        </header>

        {/* Buttons */}
        <section aria-labelledby="preview-buttons" className="flex flex-col gap-5">
          <h2 id="preview-buttons" className="font-display text-heading-h3 text-text-primary">
            Buttons
          </h2>
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-surface p-6">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button disabled>Disabled</Button>
            <Button href="/projects" variant="primary">
              Link to /projects
            </Button>
          </div>
          <div className="art-banner-bg rounded-xl p-6">
            <Button variant="inverse">Inverse on banner</Button>
          </div>
        </section>

        {/* Badges & tags */}
        <section aria-labelledby="preview-badges" className="flex flex-col gap-5">
          <h2 id="preview-badges" className="font-display text-heading-h3 text-text-primary">
            Badges &amp; tags
          </h2>
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface p-6">
            <Badge variant="accent">Accent badge</Badge>
            <Badge variant="neutral">Neutral badge</Badge>
            <Tag>Flutter</Tag>
            <Tag>Supabase</Tag>
            <Tag>Next.js</Tag>
            <Tag>Tailwind CSS</Tag>
          </div>
        </section>

        {/* Links */}
        <section aria-labelledby="preview-links" className="flex flex-col gap-5">
          <h2 id="preview-links" className="font-display text-heading-h3 text-text-primary">
            Links
          </h2>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 rounded-xl border border-border bg-surface p-6">
            <ArrowLink href="/projects">Internal arrow link →</ArrowLink>
            <ArrowLink href={site.githubUrl} externalLabel={newTab}>
              External arrow link ↗
            </ArrowLink>
            <SocialLink href={site.linkedinUrl} externalLabel={newTab}>
              LinkedIn ↗
            </SocialLink>
            <SocialLink href={`mailto:${site.email}`}>{site.email}</SocialLink>
          </div>
        </section>

        {/* Section heading */}
        <section aria-labelledby="preview-heading" className="flex flex-col gap-5">
          <h2 id="preview-heading" className="font-display text-heading-h3 text-text-primary">
            Section heading
          </h2>
          <div className="rounded-xl border border-border bg-surface p-6">
            <SectionHeading
              index={section.index}
              title={section.title}
              lead={section.lead}
              action={section.action}
            />
          </div>
        </section>

        {/* Typography */}
        <section aria-labelledby="preview-type" className="flex flex-col gap-5">
          <h2 id="preview-type" className="font-display text-heading-h3 text-text-primary">
            Typography scale
          </h2>
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6">
            <p className="font-display text-mobile-hero text-text-primary md:text-display-hero">
              Hero 68 / 70
            </p>
            <p className="font-display text-mobile-display text-text-primary md:text-display-xl">
              Display XL 52 / 56
            </p>
            <p className="font-display text-mobile-h2 text-text-primary md:text-display-lg">
              Display LG 40 / 46
            </p>
            <p className="font-display text-heading-h2 text-text-primary">Heading H2 32 / 38</p>
            <p className="font-display text-heading-h3 text-text-primary">Heading H3 26 / 32</p>
            <p className="font-display text-heading-h4 text-text-primary">Heading H4 20 / 26</p>
            <p className="text-lead text-text-secondary">Lead 19 / 32 — body supporting copy.</p>
            <p className="text-body-lg text-text-secondary">
              Body LG 17 / 28 — supporting paragraph.
            </p>
            <p className="text-body-md text-text-primary">
              Body MD 16 / 26 — primary paragraph text.
            </p>
            <p className="text-body-sm text-text-secondary">Body SM 14 / 22 — secondary text.</p>
            <p className="text-caption text-text-muted">Caption 13 / 20 — meta and captions.</p>
            <p className="text-label-caps text-accent-text uppercase">
              Label caps 12 / 16 · +1 tracking
            </p>
            <p className="font-display text-quote text-text-primary">
              “Quote 24 / 34 — Good software starts with clear structure.”
            </p>
          </div>
        </section>

        {/* Artwork */}
        <section aria-labelledby="preview-artwork" className="flex flex-col gap-5">
          <h2 id="preview-artwork" className="font-display text-heading-h3 text-text-primary">
            Artwork
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="flex flex-col gap-2">
              <SignalArtwork className="aspect-[4/3] w-full" />
              <p className="text-caption text-text-muted">SignalArtwork — Health Pal</p>
            </div>
            <div className="flex flex-col gap-2">
              <AtlasArtwork className="aspect-[4/3] w-full" />
              <p className="text-caption text-text-muted">AtlasArtwork — Weatherly</p>
            </div>
            <div className="flex flex-col gap-2">
              <OrbitArtwork className="aspect-[4/3] w-full" />
              <p className="text-caption text-text-muted">OrbitArtwork — Nutritionist Website</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-8 rounded-xl border border-border bg-surface p-6">
            <div className="flex flex-col items-center gap-2">
              <ContactRings className="h-28 w-28" />
              <p className="text-caption text-text-muted">ContactRings</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Monogram label={site.monogramShort} className="h-24 w-24" />
              <p className="text-caption text-text-muted">Monogram FH</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Monogram label={site.monogramLong} className="h-24 w-24" />
              <p className="text-caption text-text-muted">Monogram FHA</p>
            </div>
          </div>
        </section>

        {/* Tokens */}
        <section aria-labelledby="preview-tokens" className="flex flex-col gap-5">
          <h2 id="preview-tokens" className="font-display text-heading-h3 text-text-primary">
            Semantic colour tokens
          </h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {TOKENS.map((token) => (
              <li
                key={token.label}
                className="flex flex-col gap-2 rounded-lg border border-border bg-surface p-3"
              >
                <span
                  aria-hidden="true"
                  className={`h-10 w-full rounded-md border border-border-control ${token.className}`}
                />
                <span className="text-caption break-words text-text-secondary">{token.label}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-16">
        <ContactBanner />
      </div>
    </div>
  );
}
