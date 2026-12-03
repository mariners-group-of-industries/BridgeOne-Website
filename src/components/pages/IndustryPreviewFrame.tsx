"use client";

import { getIndustry } from "@/data/solutionsData";
import { AppWindow, DemoDataTag } from "@/components/ui/primitives";
import { IndustryPreview } from "@/components/demo/IndustryPreview";

export function IndustryPreviewFrame({ slug }: { slug: string }) {
  const ind = getIndustry(slug);
  if (!ind) return null;
  return (
    <div>
      <AppWindow url={`erp.brg1.io / ${ind.slug}`} label={`Illustrative dashboard preview for ${ind.name}`}>
        <div className="h-[320px] sm:h-[340px]">
          <IndustryPreview industry={ind} />
        </div>
      </AppWindow>
      <div className="mt-3 flex justify-end">
        <DemoDataTag />
      </div>
    </div>
  );
}
