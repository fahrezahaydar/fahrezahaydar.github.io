import type { HealthPalContent } from '@/content/schema';
import { HealthPalArchitectureView } from './HealthPalArchitectureView';
import { HealthPalCapabilities } from './HealthPalCapabilities';
import { HealthPalEvidence } from './HealthPalEvidence';
import { HealthPalHeader } from './HealthPalHeader';
import { HealthPalOverview } from './HealthPalOverview';
import { HealthPalRelated } from './HealthPalRelated';
import { HealthPalStackSection } from './HealthPalStackSection';

/** Health Pal case study (M5e) — composed from page-specific sections. */
export function HealthPalCaseStudy({ content }: { content: HealthPalContent }) {
  return (
    <div className="mx-auto flex w-full max-w-site flex-col gap-14 px-5 py-10 md:px-10 md:py-14 xl:px-0">
      <HealthPalHeader header={content.header} facts={content.facts} />
      <HealthPalArchitectureView architectureView={content.architectureView} />
      <HealthPalOverview overview={content.overview} />
      <HealthPalCapabilities capabilities={content.capabilities} />
      <HealthPalStackSection architecture={content.architecture} />
      <HealthPalEvidence evidence={content.evidence} />
      <HealthPalRelated related={content.related} />
    </div>
  );
}
