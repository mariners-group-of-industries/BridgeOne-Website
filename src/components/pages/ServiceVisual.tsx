"use client";

import {
  ArchitectureVisual,
  AutomationVisual,
  BrandVisual,
  CloudVisual,
  CommerceVisual,
  MobileVisual,
  VideoVisual,
  WebVisual,
} from "@/components/home/ServicesSection";
import { cn } from "@/lib/utils";

const MAP: Record<string, () => React.JSX.Element> = {
  "erp-crm-software": AutomationVisual,
  "custom-software-development": ArchitectureVisual,
  "website-development": WebVisual,
  "mobile-app-development": MobileVisual,
  "cloud-hosting-deployment": CloudVisual,
  "pos-inventory-solutions": CommerceVisual,
  "graphics-design-branding": BrandVisual,
  "video-editing-production": VideoVisual,
};

export function ServiceVisual({ slug, className }: { slug: string; className?: string }) {
  const V = MAP[slug] ?? ArchitectureVisual;
  return (
    <div className={cn("bg-tech-grid-subtle relative overflow-hidden rounded-3xl border border-slate-200", className)} aria-hidden="true">
      <V />
    </div>
  );
}
