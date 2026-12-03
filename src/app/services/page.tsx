import type { Metadata } from "next";
import Link from "next/link";
import { CORE_SERVICES } from "@/data/servicesData";
import { METHODOLOGY_STEPS } from "@/data/companyData";
import { PageHero, ProcessTimeline, Section, TwoColHeader } from "@/components/pages/PageBlocks";
import { ServiceVisual } from "@/components/pages/ServiceVisual";
import { FinalCTA } from "@/components/home/FinalCTA";
import { DemoButton } from "@/components/site/DemoModal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Technology Services — Custom Software, Web, Mobile & Cloud",
  description:
    "BridgeOne engineering services: ERP & CRM software, custom software development, website development, mobile apps, POS & inventory, cloud deployment, branding and video production.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        align="center"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Technology services"
        title={
          <>
            Beyond software.
            <br />
            <span className="text-blue-600">We build digital possibilities.</span>
          </>
        }
        description="The same team that builds and operates BridgeOne's own platforms designs, engineers and deploys software for clients."
        actions={
          <>
            <DemoButton interest="Custom Software Development" source="Services hero" className="h-12 px-6">
              Request a consultation
            </DemoButton>
            <Link href="/portfolio" className="btn btn-secondary h-12 px-6">
              See our platforms
            </Link>
          </>
        }
      />

      <Section tone="white" labelledBy="svc-list-heading">
        <h2 id="svc-list-heading" className="sr-only">
          All services
        </h2>
        <ul className="space-y-6">
          {CORE_SERVICES.map((s, i) => (
            <li key={s.slug} data-reveal="">
              <Link href={`/services/${s.slug}`} className="card card-interactive group grid grid-cols-1 overflow-hidden rounded-3xl md:grid-cols-2">
                <ServiceVisual slug={s.slug} className={cn("m-3 h-[220px] md:h-auto md:min-h-[260px]", i % 2 === 1 && "md:order-2")} />
                <div className="flex flex-col justify-center p-6 sm:p-10">
                  <span className="font-mono text-[12px] text-blue-700">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="t-section mt-2 !text-[clamp(1.5rem,1.3rem+0.8vw,2rem)] text-slate-900">{s.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">{s.shortDesc}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.keyHighlights.map((h) => (
                      <li key={h} className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[12.5px] text-slate-700">
                        {h}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-blue-700">
                    Explore service
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="subtle" labelledBy="process-heading">
        <TwoColHeader id="process-heading" eyebrow="How we work" title="A delivery process built on product discipline" description="Every engagement follows the same five-stage method we use on our own platforms." />
        <div className="mt-12">
          <ProcessTimeline steps={METHODOLOGY_STEPS} />
        </div>
      </Section>

      <FinalCTA interest="Custom Software Development" />
    </>
  );
}
