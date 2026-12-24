import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "@/components/ui/glyphs";
import { COMPANY_INFO, DIFFERENTIATORS, METHODOLOGY_STEPS } from "@/data/companyData";
import { PageHero, ProcessTimeline, Section, TwoColHeader } from "@/components/pages/PageBlocks";
import { PlatformProof } from "@/components/home/PlatformProof";
import { FinalCTA } from "@/components/home/FinalCTA";
import { DemoButton } from "@/components/site/DemoModal";

export const metadata: Metadata = {
  title: "About BridgeOne",
  description:
    "BridgeOne is a Dhaka-based technology company that builds and operates BridgeOne ERP, BridgeOne CRM, BridgeOne HRM, Biniyog Club and Marine Shadi, and engineers custom software for organisations.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About BridgeOne"
        title={
          <>
            Technology built around
            <br />
            <span className="text-blue-600">real business needs.</span>
          </>
        }
        description="BridgeOne builds practical software from our Dhaka engineering hub — focused on the operational bottlenecks organisations actually face in accounting, sales, investment administration and community platforms."
        actions={
          <>
            <DemoButton source="About hero" className="h-12 px-6">
              Book a demo
            </DemoButton>
            <Link href="/products" className="btn btn-secondary h-12 px-6">
              Explore our products
            </Link>
          </>
        }
      />

      <PlatformProof />

      <Section tone="white" labelledBy="vision-heading">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article data-reveal="" className="on-dark relative overflow-hidden rounded-3xl bg-obsidian p-8 sm:p-10">
            <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative">
              <h2 id="vision-heading" className="t-section text-white">
                {COMPANY_INFO.supportingHeadline}
              </h2>
            </div>
          </article>
          <article data-reveal="" className="card rounded-3xl p-8 sm:p-10">
            <p className="t-card !text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] !font-medium !leading-snug text-slate-900">{COMPANY_INFO.supportingDescription}</p>
            <p className="mt-5 text-[15.5px] leading-relaxed text-slate-600">
              Operating five active platforms across distinct industries gives our engineers continuous feedback from real operators — and that
              experience informs every custom and enterprise system we deliver.
            </p>
          </article>
        </div>
      </Section>

      <Section tone="subtle" labelledBy="phil-heading">
        <TwoColHeader id="phil-heading" eyebrow="Technology philosophy" title="How we think about building software" />
        <ol className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIATORS.map((d, i) => (
            <li key={d.title} data-reveal="" className="bg-white p-7">
              <span className="font-mono text-[12px] text-blue-700">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-[17px] font-medium text-slate-900">{d.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{d.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white" labelledBy="method-heading">
        <TwoColHeader id="method-heading" eyebrow="Methodology" title="Discover, design, engineer, validate, evolve" />
        <div className="mt-8">
          <ProcessTimeline steps={METHODOLOGY_STEPS} />
        </div>
      </Section>

      <Section tone="subtle" labelledBy="office-heading">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="office-heading" className="t-section text-slate-900">
              Our Mohakhali office
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">Scheduled visits and live demonstrations are welcome during office hours.</p>
          </div>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              [MapPin, "Address", COMPANY_INFO.address, COMPANY_INFO.mapUrl],
              [Phone, "Phone", null, null],
              [Mail, "Email", COMPANY_INFO.email, `mailto:${COMPANY_INFO.email}`],
              [Clock, "Office hours", COMPANY_INFO.hours, null],
            ].map(([Icon, label, value, href]) => {
              const I = Icon as typeof MapPin;
              return (
                <div key={label as string} className="card rounded-2xl p-5">
                  <dt className="flex items-center gap-2 text-[12.5px] font-medium uppercase tracking-wider text-slate-500">
                    <I className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    {label as string}
                  </dt>
                  <dd className="mt-2 text-[15px] text-slate-800">
                    {label === "Phone" ? (
                      COMPANY_INFO.phones.map((phone) => (
                        <a key={phone.href} href={phone.href} className="tabular block min-h-6 w-fit hover:text-blue-700">
                          {phone.label}
                        </a>
                      ))
                    ) : href ? (
                      <a href={href as string} className="hover:text-blue-700" {...((href as string).startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {value as string}
                      </a>
                    ) : (
                      (value as string)
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
