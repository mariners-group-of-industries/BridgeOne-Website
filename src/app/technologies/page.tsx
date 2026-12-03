import { Icon3D } from "@/components/ui/Icon3D";
import type { Icon3DName } from "@/components/ui/icon3d-manifest";
import type { Metadata } from "next";
import { METHODOLOGY_STEPS, TECH_ARCHITECTURE } from "@/data/companyData";
import { PageHero, ProcessTimeline, Section, TwoColHeader } from "@/components/pages/PageBlocks";
import { IntegrationsSection } from "@/components/home/IntegrationsSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { DemoButton } from "@/components/site/DemoModal";

export const metadata: Metadata = {
  title: "Technology & Engineering Stack",
  description:
    "How BridgeOne engineers software: Next.js, React, TypeScript, Node.js, PostgreSQL, Prisma, Redis, Docker and Linux infrastructure, delivered through a five-stage methodology.",
  alternates: { canonical: "/technologies" },
};

const ICONS: Icon3DName[] = ["services/web", "services/api", "integrations/database", "services/cloud"];

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Technology" }]}
        eyebrow="Engineering"
        title={
          <>
            A modern stack,
            <br />
            <span className="text-blue-600">chosen for longevity.</span>
          </>
        }
        description="Typed frontends, relational data models and containerised infrastructure — the same foundations behind BridgeOne's own platforms."
        actions={
          <DemoButton interest="Custom Software Development" source="Technologies hero" className="h-12 px-6">
            Talk to an engineer
          </DemoButton>
        }
      />

      <Section tone="white" labelledBy="stack-heading">
        <TwoColHeader id="stack-heading" eyebrow="Architecture" title="Layers of the stack" />
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {TECH_ARCHITECTURE.map((t, i) => {
            const icon = ICONS[i % ICONS.length];
            return (
              <article key={t.area} data-reveal="" className="card rounded-3xl p-7">
                <div className="flex items-center gap-3">
                  <Icon3D name={icon} size={44} />
                  <h3 className="t-card text-slate-900">{t.area}</h3>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{t.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {t.technologies.map((x) => (
                    <li key={x} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[12px] text-slate-700">
                      {x}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Section>

      <IntegrationsSection />

      <Section tone="subtle" labelledBy="tm-heading">
        <TwoColHeader id="tm-heading" eyebrow="Methodology" title="How we deliver" />
        <div className="mt-12">
          <ProcessTimeline steps={METHODOLOGY_STEPS} />
        </div>
      </Section>

      <FinalCTA interest="Custom Software Development" />
    </>
  );
}
