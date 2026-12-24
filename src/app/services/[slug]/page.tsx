import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "@/components/ui/glyphs";
import { CORE_SERVICES } from "@/data/servicesData";
import { COMPANY_INFO, METHODOLOGY_STEPS } from "@/data/companyData";
import { PRODUCTS } from "@/data/productsData";
import { CapabilityGrid, PageHero, ProcessTimeline, Section, TwoColHeader } from "@/components/pages/PageBlocks";
import { ServiceVisual } from "@/components/pages/ServiceVisual";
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
  return CORE_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = CORE_SERVICES.find((x) => x.slug === slug);
  if (!s) return { title: "Service not found" };
  return { title: s.title, description: s.shortDesc, alternates: { canonical: `/services/${s.slug}` } };
}

/** Verified portfolio: BridgeOne's own platforms relevant to each service. */
const PORTFOLIO: Record<string, string[]> = {
  "erp-crm-software": ["erp", "crm", "hrm"],
  "custom-software-development": ["biniyog-club", "marine-shadi"],
  "website-development": ["biniyog-club", "marine-shadi"],
  "mobile-app-development": ["marine-shadi", "biniyog-club"],
  "cloud-hosting-deployment": ["erp", "crm", "hrm", "biniyog-club", "marine-shadi"],
  "pos-inventory-solutions": ["erp"],
};

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = CORE_SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const portfolio = PRODUCTS.filter((p) => PORTFOLIO[s.slug]?.includes(p.slug));
  const others = CORE_SERVICES.filter((x) => x.slug !== s.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.shortDesc,
    provider: { "@type": "Organization", name: COMPANY_INFO.brand, url: COMPANY_INFO.siteUrl },
    areaServed: "BD",
    url: `${COMPANY_INFO.siteUrl}/services/${s.slug}`,
  };

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.title }]}
        eyebrow={s.title}
        title={s.heroHeadline}
        description={s.heroSubheadline}
        actions={
          <>
            <DemoButton interest={s.title} source={`Service · ${s.title}`} className="h-12 px-6">
              Request a consultation
            </DemoButton>
            <a href={COMPANY_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-secondary h-12 px-6">
              WhatsApp our team
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </>
        }
        visual={<ServiceVisual slug={s.slug} className="h-[300px] bg-white sm:h-[360px]" />}
      />

      <Section tone="white" labelledBy="feat-heading">
        <TwoColHeader id="feat-heading" eyebrow="What we deliver" title="Capabilities" description={s.shortDesc} />
        <div className="mt-8">
          <CapabilityGrid items={s.features} />
        </div>
      </Section>

      <Section tone="subtle" labelledBy="benefit-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="benefit-heading" className="t-section text-slate-900">
              Why it matters
            </h2>
            <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-[15px] font-medium text-slate-900">Deliverables</h3>
              <ul className="mt-4 space-y-2.5">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-[14.5px] text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 text-[15px] font-medium text-slate-900">Typical stack</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {s.techStack.map((t) => (
                  <li key={t} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[12px] text-slate-600">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-4 lg:col-span-7">
            {s.businessBenefits.map((b, i) => (
              <article key={b.title} data-reveal="" className="card rounded-2xl p-6">
                <span className="font-mono text-[12px] text-blue-700">0{i + 1}</span>
                <h3 className="mt-2 text-[17px] font-medium text-slate-900">{b.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{b.description}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="proc-heading">
        <TwoColHeader id="proc-heading" eyebrow="Development process" title="From discovery to continuous improvement" />
        <div className="mt-8">
          <ProcessTimeline steps={METHODOLOGY_STEPS} />
        </div>
      </Section>

      {portfolio.length ? (
        <Section tone="subtle" labelledBy="pf-heading">
          <TwoColHeader id="pf-heading" eyebrow="Verified portfolio" title="Built and operated by BridgeOne" description="Our own live platforms that rely on this capability." />
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {portfolio.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="card card-interactive group flex items-start gap-4 rounded-2xl p-5">
                <ProductMark slug={p.slug} size={40} />
                <span>
                  <span className="flex items-center gap-1.5 text-[16px] font-medium text-slate-900">
                    {p.name}
                  </span>
                  <span className="mt-1 block text-[14px] text-slate-600">{p.tagline}</span>
                  <span className="mt-2 block font-mono text-[12px] text-slate-500">{p.domainLabel}</span>
                </span>
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      <Section tone="white" labelledBy="sfaq-heading">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="sfaq-heading" className="t-section text-slate-900">
              Common questions
            </h2>
            <h3 className="mt-8 text-[14px] font-medium text-slate-900">Other services</h3>
            <ul className="mt-3 space-y-1">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/services/${o.slug}`} className="inline-flex min-h-8 items-center text-[14.5px] text-slate-600 hover:text-blue-700">
                    {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <FAQList items={s.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
          </div>
        </div>
        <FAQJsonLd items={s.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
      </Section>

      <FinalCTA
        interest={s.title}
        title={
          <>
            Let&apos;s scope your
            <br />
            <span className="text-blue-400">{s.title.toLowerCase()} project.</span>
          </>
        }
        body="Share your requirements and our engineering team will come back with a clear plan, timeline and next steps."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
