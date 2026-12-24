import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INDUSTRIES, getIndustry } from "@/data/solutionsData";
import { PageHero, Section, ProblemList, TwoColHeader } from "@/components/pages/PageBlocks";
import { IndustryPreviewFrame } from "@/components/pages/IndustryPreviewFrame";
import { FinalCTA } from "@/components/home/FinalCTA";
import { DemoButton } from "@/components/site/DemoModal";
import { cn } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

/** All slugs are enumerated by generateStaticParams and prerendered; unknown slugs 404. */
export const instant = false;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return { title: "Solution not found" };
  return {
    title: `${ind.name} Software Solutions`,
    description: ind.summary,
    alternates: { canonical: `/solutions/${ind.slug}` },
  };
}

const PRODUCT_LINK = { ERP: "/products/erp", CRM: "/products/crm", HRM: "/products/hrm", Service: "/services" } as const;

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const others = INDUSTRIES.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: ind.shortName }]}
        eyebrow={ind.name}
        title={ind.headline}
        description={ind.summary}
        actions={
          <>
            <DemoButton interest={ind.ctaService} source={`Industry page · ${ind.shortName}`} className="h-12 px-6">
              Book a demo
            </DemoButton>
            <Link href="/contact" className="btn btn-secondary h-12 px-6">
              Discuss your requirements
            </Link>
          </>
        }
        visual={<IndustryPreviewFrame slug={ind.slug} />}
      />

      <Section tone="white" labelledBy="ch-heading">
        <TwoColHeader id="ch-heading" eyebrow="Challenges" title={`Where ${ind.shortName.toLowerCase()} operations lose time`} />
        <div className="mt-8">
          <ProblemList items={ind.challenges} />
        </div>
      </Section>

      <Section tone="subtle" labelledBy="mod-heading">
        <TwoColHeader id="mod-heading" eyebrow="Solution" title="Modules that address them" description="Each module maps to capabilities available today in BridgeOne products or delivered through our engineering services." />
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {ind.modules.map((m) => (
            <Link key={m.name} href={PRODUCT_LINK[m.product]} data-reveal="" className="card card-interactive group flex flex-col rounded-2xl p-6">
              <span
                className={cn(
                  "w-fit rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold",
                  m.product === "ERP" ? "bg-blue-50 text-blue-700" : m.product === "CRM" ? "bg-teal-50 text-teal-700" : m.product === "HRM" ? "bg-indigo-50 text-indigo-700" : "bg-slate-100 text-slate-700"
                )}
              >
                {m.product === "Service" ? "BridgeOne Services" : `BridgeOne ${m.product}`}
              </span>
              <h3 className="t-card mt-4 text-slate-900">{m.name}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{m.description}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-medium text-blue-700">
                Learn more
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="white" labelledBy="other-heading">
        <h2 id="other-heading" className="t-card text-slate-900">
          Other industries
        </h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/solutions/${o.slug}`} className="btn btn-secondary btn-sm">
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCTA interest={ind.ctaService} />
    </>
  );
}
