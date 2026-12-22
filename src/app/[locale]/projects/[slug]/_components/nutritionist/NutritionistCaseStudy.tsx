import type { NutritionistContent } from '@/content/schema';
import { NutritionistArchitecture } from './NutritionistArchitecture';
import { NutritionistCapabilities } from './NutritionistCapabilities';
import { NutritionistEvidence } from './NutritionistEvidence';
import { NutritionistHeader } from './NutritionistHeader';
import { NutritionistOverview } from './NutritionistOverview';
import { NutritionistRelated } from './NutritionistRelated';
import { NutritionistShowcase } from './NutritionistShowcase';
import { NutritionistSourceSection } from './NutritionistSourceSection';

/** Nutritionist Website case study (M5f) — composed from page-specific sections. */
export function NutritionistCaseStudy({ content }: { content: NutritionistContent }) {
  return (
    <div className="mx-auto flex w-full max-w-site flex-col gap-14 px-5 py-10 md:px-10 md:py-14 xl:px-0">
      <NutritionistHeader header={content.header} facts={content.facts} />
      <NutritionistShowcase showcase={content.showcase} />
      <NutritionistOverview overview={content.overview} />
      <NutritionistCapabilities capabilities={content.capabilities} />
      <NutritionistArchitecture architecture={content.architecture} />
      <NutritionistEvidence evidence={content.evidence} />
      <NutritionistSourceSection source={content.source} licenses={content.licenses} />
      <NutritionistRelated related={content.related} />
    </div>
  );
}
