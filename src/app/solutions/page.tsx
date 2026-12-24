import { Icon3D } from "@/components/ui/Icon3D";
import type { Icon3DName } from "@/components/ui/icon3d-manifest";
import type { Metadata } from "next";
import Link from "next/link";
import { } from "@/components/ui/glyphs";
import { INDUSTRIES } from "@/data/solutionsData";
import { FUNCTION_NAV } from "@/data/siteNav";
import { PageHero, Section, TwoColHeader } from "@/components/pages/PageBlocks";
import { SolutionsSwitcher } from "@/components/home/SolutionsSwitcher";
import { FinalCTA } from "@/components/home/FinalCTA";
import { DemoButton } from "@/components/site/DemoModal";

export const metadata: Metadata = {
  title: "Solutions by Industry & Business Function",
  description:
    "BridgeOne ERP, CRM and custom software solutions for manufacturing, retail, distribution, corporate groups, logistics and professional services in Bangladesh.",
  alternates: { canonical: "/solutions" },
};

const IND_ICON: Record<string, Icon3DName> = {
  Factory: "industries/manufacturing",
  Store: "industries/retail",
  Truck: "industries/distribution",
  Building2: "industries/corporate",
  Ship: "industries/logistics",
  Briefcase: "industries/professional",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        align="center"
        crumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        eyebrow="Solutions"
        title={
          <>
            Software shaped around
            <br />
            <span className="text-blue-600">how your industry operates.</span>
          </>
        }
        description="Combine BridgeOne ERP, CRM and custom engineering for the workflows, controls and reporting your business actually needs."
        actions={
          <>
            <DemoButton source="Solutions hero" className="h-12 px-6">
              Book a demo
            </DemoButton>
            <Link href="/products" className="btn btn-secondary h-12 px-6">
              Explore products
            </Link>
          </>
        }
      />

      <SolutionsSwitcher />

      <Section tone="white" labelledBy="ind-heading">
        <TwoColHeader id="ind-heading" eyebrow="By industry" title="Choose your industry" description="Each solution page explains the operational challenges we address and the modules involved." />
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((i) => {
            return (
              <li key={i.slug} data-reveal="">
                <Link href={`/solutions/${i.slug}`} className="card card-interactive group flex h-full flex-col rounded-2xl p-6">
                  <Icon3D name={IND_ICON[i.icon]} size={48} className="-ml-1" />
                  <h3 className="t-card mt-4 text-slate-900">{i.name}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{i.headline}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-medium text-blue-700">
                    View solution
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="subtle" labelledBy="fn-heading">
        <TwoColHeader id="fn-heading" eyebrow="By business function" title="Or start from a department" />
        <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {FUNCTION_NAV.map((f) => (
            <li key={f.label}>
              <Link href={f.href} className="group flex h-full flex-col bg-white p-6 transition-colors hover:bg-slate-50">
                <span className="text-[16.5px] font-medium text-slate-900">{f.label}</span>
                <span className="mt-1 text-[14px] text-slate-600">{f.description}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-medium text-blue-700">
                  {f.href.includes("crm") ? "BridgeOne CRM" : f.href.includes("hrm") ? "BridgeOne HRM" : "BridgeOne ERP"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCTA />
    </>
  );
}
