import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Lock } from "@/components/ui/glyphs";
import { PRODUCTS } from "@/data/productsData";
import { PageHero, Section, TwoColHeader } from "@/components/pages/PageBlocks";
import { ProductHeroVisual } from "@/components/pages/ProductHeroVisual";
import { ClientProjects } from "@/components/pages/ClientProjects";
import { FinalCTA } from "@/components/home/FinalCTA";
import { ProductMark } from "@/components/site/ProductMark";
import { AppWindow } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Platform Portfolio",
  description: "BridgeOne's five platforms in production — BridgeOne ERP, BridgeOne CRM, BridgeOne HRM, Biniyog Club and Marine Shadi — plus the client websites and mobile apps BridgeOne has delivered.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        align="center"
        crumbs={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
        eyebrow="Platform portfolio"
        title={
          <>
            Five platforms,
            <br />
            <span className="text-blue-600">live in production.</span>
          </>
        }
        description="Five platforms we build and run ourselves, plus the websites and mobile apps we have delivered for clients."
      />

      <Section tone="white">
        <div className="space-y-12 lg:space-y-16">
          {PRODUCTS.map((p, i) => {
            const flagship = p.slug === "erp" || p.slug === "crm" || p.slug === "hrm";
            return (
              <article key={p.slug} data-reveal="" className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-2 lg:col-start-8")}>
                  <div className="flex items-center gap-3">
                    <ProductMark slug={p.slug} size={40} />
                    <span className="font-mono text-[12px] text-slate-500">{p.index} · {p.category}</span>
                  </div>
                  <h2 className="t-section mt-5 text-slate-900">{p.name}</h2>
                  <p className="mt-2 text-[17px] font-medium" style={{ color: p.slug === "hrm" ? "var(--color-indigo-700)" : p.accentHex }}>
                    {p.tagline}
                  </p>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">{p.overview}</p>
                  {flagship ? (
                    <p className="mt-4 flex items-start gap-2 text-[13.5px] text-slate-500">
                      <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      Authenticated production platform — preview uses illustrative demo data.
                    </p>
                  ) : null}
                  <div className="mt-6 flex flex-wrap gap-2">
                    <Link href={`/products/${p.slug}`} className="btn btn-dark btn-sm group">
                      Product details
                    </Link>
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                      {p.domainLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </div>
                <div className={cn("lg:col-span-7", i % 2 === 1 && "lg:order-1 lg:col-start-1")}>
                  {flagship ? (
                    <ProductHeroVisual slug={p.slug} />
                  ) : (
                    <AppWindow url={p.domainLabel}>
                      <div className="relative aspect-[1440/1000] bg-slate-100">
                        <Image src={p.screenshots[0].src} alt={p.screenshots[0].alt} fill sizes="(max-width: 1024px) 100vw, 720px" className="object-cover object-top" />
                      </div>
                    </AppWindow>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="subtle" labelledBy="delivered-heading">
        <TwoColHeader id="delivered-heading" title="Delivered projects" description="Websites and mobile apps engineered by BridgeOne. Each website link opens the live site." />
        <div className="mt-8">
          <ClientProjects />
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
