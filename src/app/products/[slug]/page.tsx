import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Lock, Users } from "@/components/ui/glyphs";
import { PRODUCTS, getProductBySlug, type ProductDefinition } from "@/data/productsData";
import { COMPANY_INFO } from "@/data/companyData";
import { INDUSTRIES } from "@/data/solutionsData";
import { PageHero, Section, ProblemList, CapabilityGrid, TwoColHeader } from "@/components/pages/PageBlocks";
import { ScreenshotGallery } from "@/components/pages/ScreenshotGallery";
import { ProductHeroVisual } from "@/components/pages/ProductHeroVisual";
import { ERPShowcase } from "@/components/showcase/ERPShowcase";
import { CRMShowcase } from "@/components/showcase/CRMShowcase";
import { HRMShowcase } from "@/components/showcase/HRMShowcase";
import { WorkflowSection } from "@/components/home/WorkflowSection";
import { FAQList, FAQJsonLd } from "@/components/home/FAQSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { DemoButton } from "@/components/site/DemoModal";
import { ProductMark } from "@/components/site/ProductMark";

interface Props {
  params: Promise<{ slug: string }>;
}

/** All slugs are enumerated by generateStaticParams and prerendered; unknown slugs 404. */
export const instant = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return { title: "Product not found" };
  return {
    title: `${p.name} — ${p.category}`,
    description: p.positioning,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: `${p.name} | BridgeOne`, description: p.positioning, url: `/products/${p.slug}` },
  };
}

const SHOWCASE_INDUSTRIES: Record<string, string[]> = {
  erp: ["manufacturing", "retail", "corporate", "logistics"],
  hrm: ["manufacturing", "corporate", "logistics"],
  crm: ["distribution", "professional-services", "corporate"],
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) notFound();

  const flagship = p.slug === "erp" || p.slug === "crm" || p.slug === "hrm";
  const related = PRODUCTS.filter((x) => x.slug !== p.slug);
  const industries = INDUSTRIES.filter((i) => SHOWCASE_INDUSTRIES[p.slug]?.includes(i.slug));
  // Exclude captures that display project return figures (no financial return claims on this site).
  const shots = p.screenshots.filter((s) => !s.src.includes("biniyog-club/desktop-page-1"));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: p.overview,
    url: `${COMPANY_INFO.siteUrl}/products/${p.slug}`,
    publisher: { "@type": "Organization", name: COMPANY_INFO.brand, url: COMPANY_INFO.siteUrl },
  };

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: p.name }]}
        eyebrow={<ProductMark slug={p.slug} size={36} />}
        title={
          <>
            {p.name}
            <span className="mt-2 block text-[0.62em] leading-tight" style={{ color: p.slug === "hrm" ? "var(--color-indigo-700)" : p.accentHex }}>
              {p.tagline}
            </span>
          </>
        }
        description={p.overview}
        actions={
          <>
            {flagship ? (
              <DemoButton interest={p.name} source={`${p.name} hero`} className="h-12 px-6">
                Book a live demo
              </DemoButton>
            ) : (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-12 px-6">
                Visit {p.domainLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            {flagship ? (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary h-12 px-6">
                <Lock className="h-4 w-4 text-slate-500" aria-hidden="true" />
                Sign in at {p.domainLabel}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <DemoButton interest={p.name} source={`${p.name} hero`} variant="secondary" className="h-12 px-6">
                Talk to our team
              </DemoButton>
            )}
          </>
        }
        visual={<ProductHeroVisual slug={p.slug} />}
      />

      {/* Problems solved */}
      <Section tone="white" labelledBy="problems-heading">
        <TwoColHeader id="problems-heading" eyebrow="Problems solved" title={<>What {p.name} fixes</>} description={p.positioning} />
        <div className="mt-8">
          <ProblemList items={p.problemsSolved} accent={p.accentHex} />
        </div>
      </Section>

      {/* Interactive showcase for flagship products */}
      {p.slug === "erp" ? <ERPShowcase headingId="erp-demo-heading" eyebrow="Interactive module tour" /> : null}
      {p.slug === "crm" ? <CRMShowcase headingId="crm-demo-heading" eyebrow="Interactive pipeline demo" /> : null}

      {p.slug === "hrm" ? <HRMShowcase headingId="hrm-demo-heading" eyebrow="Interactive module tour" /> : null}

      {/* Capability directory */}
      <Section tone={flagship ? "white" : "subtle"} labelledBy="cap-heading">
        <TwoColHeader id="cap-heading" eyebrow="Capabilities" title="Verified module directory" description={`Capabilities currently available in ${p.name}. Specific configuration is confirmed during your demo.`} />
        <div className="mt-8">
          <CapabilityGrid items={p.verifiedCapabilities} accent={p.accentHex} />
        </div>
      </Section>

      {p.slug === "erp" || p.slug === "crm" ? <WorkflowSection /> : null}

      {/* Real product captures (portfolio products) */}
      {!flagship ? (
        <Section tone="white" labelledBy="shots-heading">
          <TwoColHeader id="shots-heading" eyebrow="Live platform" title={`Inside ${p.name}`} description={`Captures of the public ${p.domainLabel} experience.`} />
          <div className="mt-8">
            <ScreenshotGallery shots={shots} domain={p.domainLabel} accent={p.accentHex} />
          </div>
        </Section>
      ) : null}

      {/* Who it's for + benefits */}
      <Section tone="subtle" labelledBy="users-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="users-heading" className="t-section text-slate-900">
              Who uses {p.name}
            </h2>
            <ul className="mt-6 space-y-3">
              {p.targetUsers.map((u) => (
                <li key={u} className="flex items-start gap-3 text-[15.5px] text-slate-700">
                  <Users className="mt-1 h-4 w-4 shrink-0" style={{ color: p.accentHex }} aria-hidden="true" />
                  {u}
                </li>
              ))}
            </ul>
            {industries.length ? (
              <div className="mt-8 flex flex-wrap gap-2">
                {industries.map((i) => (
                  <Link key={i.slug} href={`/solutions/${i.slug}`} className="btn btn-secondary btn-sm">
                    {i.shortName} solutions
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <div className="grid grid-cols-1 gap-4 lg:col-span-7">
            {p.benefits.map((b, i) => (
              <article key={b.title} data-reveal="" className="card rounded-2xl p-6">
                <span className="font-mono text-[12px]" style={{ color: p.slug === "hrm" ? "var(--color-indigo-700)" : p.accentHex }}>
                  Benefit {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-[17px] font-medium text-slate-900">{b.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{b.description}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* Access note + FAQ */}
      <Section tone="white" labelledBy="pfaq-heading">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="pfaq-heading" className="t-section text-slate-900">
              {p.name} questions
            </h2>
            {p.authNote ? (
              <p className="mt-5 flex gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-[14px] leading-relaxed text-slate-600">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                {flagship
                  ? `${p.domainLabel} is a live production platform behind authenticated sign-in. The full workspace is shown in a scheduled live demo; the interactive previews on this page use illustrative demo data.`
                  : p.authNote}
              </p>
            ) : null}
          </div>
          <div className="lg:col-span-8">
            <FAQList items={p.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
          </div>
        </div>
        <FAQJsonLd items={p.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
      </Section>

      {/* Related products */}
      <Section tone="subtle" labelledBy="related-heading">
        <h2 id="related-heading" className="t-card text-slate-900">
          More from the BridgeOne ecosystem
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => (
            <RelatedCard key={r.slug} product={r} />
          ))}
        </div>
      </Section>

      <FinalCTA
        interest={p.name}
        title={
          <>
            See {p.name}
            <br />
            <span className="text-blue-400">with your own workflows.</span>
          </>
        }
        body={`Book a guided walkthrough of ${p.name} with the BridgeOne team — we'll map it to how your organisation works.`}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

function RelatedCard({ product }: { product: ProductDefinition }) {
  return (
    <Link href={`/products/${product.slug}`} className="card card-interactive group flex items-start gap-4 rounded-2xl p-5">
      <ProductMark slug={product.slug} size={40} />
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 text-[15.5px] font-medium text-slate-900">
          {product.name}
        </span>
        <span className="mt-1 block text-[13.5px] leading-snug text-slate-600">{product.tagline}</span>
      </span>
    </Link>
  );
}
