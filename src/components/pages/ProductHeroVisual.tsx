"use client";

import Image from "next/image";
import type { ProductSlug } from "@/data/productsData";
import { AppWindow, DemoDataTag } from "@/components/ui/primitives";
import { DashboardShell } from "@/components/demo/DashboardShell";
import { ERP_ACCENT, ERP_MODULES, ErpFinance } from "@/components/demo/ERPModules";
import { CRM_STEPS, CRMPipelineDemo } from "@/components/demo/CRMPipeline";
import { HRM_ACCENT, HRM_MODULES, HrmDashboard } from "@/components/demo/HRMModules";
import { useAutoStep, useInView } from "@/lib/motion";

export function ProductHeroVisual({ slug }: { slug: ProductSlug }) {
  if (slug === "erp") {
    return (
      <div>
        <AppWindow url="erp.brg1.io / finance" label="Illustrative BridgeOne ERP finance and accounting screen">
          <div className="h-[380px] sm:h-[420px]">
            <DashboardShell product="ERP" accent={ERP_ACCENT} modules={ERP_MODULES} active="finance" title="Finance & accounting" subtitle="General ledger · vouchers · receivables">
              <ErpFinance />
            </DashboardShell>
          </div>
        </AppWindow>
        <div className="mt-3 flex justify-end">
          <DemoDataTag />
        </div>
      </div>
    );
  }
  if (slug === "crm") return <CrmHero />;
  if (slug === "hrm") {
    return (
      <div>
        <AppWindow url="erp.brg1.io / hrm" label="Illustrative BridgeOne HRM dashboard with headcount, attendance and approvals">
          <div className="h-[540px] sm:h-[440px]">
            <DashboardShell product="HRM" accent={HRM_ACCENT} modules={HRM_MODULES} active="dashboard" title="HR dashboard" subtitle="All offices · this month">
              <HrmDashboard />
            </DashboardShell>
          </div>
        </AppWindow>
        <div className="mt-3 flex justify-end">
          <DemoDataTag />
        </div>
      </div>
    );
  }

  const src = slug === "biniyog-club" ? "/images/products/biniyog-club/desktop-hero.webp" : "/images/products/marine-shadi/desktop-hero.webp";
  const url = slug === "biniyog-club" ? "biniyogclub.com" : "marineshadi.com";
  return (
    <AppWindow url={url}>
      <div className="relative aspect-[1440/1000] bg-slate-100">
        <Image src={src} alt={`${url} homepage`} fill priority sizes="(max-width: 1024px) 100vw, 620px" className="object-cover object-top" />
      </div>
    </AppWindow>
  );
}

function CrmHero() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const [step] = useAutoStep(CRM_STEPS.length, 2400, inView);
  return (
    <div ref={ref}>
      <AppWindow url="crm.brg1.io / pipeline" label="Illustrative BridgeOne CRM pipeline with a deal moving through stages">
        <div className="h-[380px] sm:h-[420px]">
          <CRMPipelineDemo step={step} />
        </div>
      </AppWindow>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-[13px] font-medium text-slate-600" aria-live="polite">
          {CRM_STEPS[step].title}
        </span>
        <DemoDataTag />
      </div>
    </div>
  );
}
