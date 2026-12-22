import type { JsonLdGraph } from '@/lib/jsonld';

/** Renders a JSON-LD graph as an inline script, escaping `<` to keep HTML safe. */
export function JsonLd({ data }: { data: JsonLdGraph | null }) {
  if (!data) return null;
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
