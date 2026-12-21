import { getLocale } from 'next-intl/server';

const SWATCHES = [
  { label: 'background', className: 'bg-background' },
  { label: 'surface', className: 'bg-surface' },
  { label: 'primary', className: 'bg-primary' },
  { label: 'accent', className: 'bg-accent' },
  { label: 'highlight', className: 'bg-highlight' },
  { label: 'accent-soft', className: 'bg-accent-soft' },
  { label: 'success', className: 'bg-success' },
  { label: 'error', className: 'bg-error' },
] as const;

type PageStubProps = {
  route: string;
  title: string;
  description: string;
};

/**
 * Temporary M2 placeholder. Confirms content layer + metadata wiring per
 * locale; replaced by the real page sections in M4–M5.
 */
export async function PageStub({ route, title, description }: PageStubProps) {
  const locale = await getLocale();

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-narrow flex-col gap-10 px-5 py-12 md:px-10">
      <header className="flex flex-col gap-3 border-b border-border pb-8">
        <p className="text-label-caps text-accent-text uppercase">M2 content layer</p>
        <h1 className="font-display text-mobile-display text-text-primary md:text-display-lg">
          {title}
        </h1>
        <p className="max-w-prose text-lead text-text-secondary">{description}</p>
      </header>

      <dl className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-5">
          <dt className="text-label-caps text-text-muted uppercase">Locale</dt>
          <dd className="mt-1 font-display text-heading-h4 text-text-primary">{locale}</dd>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <dt className="text-label-caps text-text-muted uppercase">Route</dt>
          <dd className="mt-1 font-display text-heading-h4 text-text-primary">{route}</dd>
        </div>
      </dl>

      <section className="flex flex-col gap-3">
        <h2 className="font-display text-heading-h4 text-text-primary">Tokens</h2>
        <ul className="flex flex-wrap gap-3">
          {SWATCHES.map((swatch) => (
            <li
              key={swatch.label}
              className="flex items-center gap-2 rounded-pill border border-border bg-surface px-3 py-1.5 text-caption text-text-secondary"
            >
              <span
                aria-hidden="true"
                className={`size-4 rounded-pill border border-border-control ${swatch.className}`}
              />
              {swatch.label}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
