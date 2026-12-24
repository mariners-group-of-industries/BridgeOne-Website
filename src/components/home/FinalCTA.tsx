import Link from "next/link";
import { Globe, Phone } from "@/components/ui/glyphs";
import { COMPANY_INFO } from "@/data/companyData";
import { DemoButton } from "@/components/site/DemoModal";
import { ProductMark } from "@/components/site/ProductMark";
import type { ProductSlug } from "@/data/productsData";

const ORBIT: { slug: ProductSlug; x: string; y: string; delay: string }[] = [
  { slug: "erp", x: "8%", y: "22%", delay: "0s" },
  { slug: "crm", x: "86%", y: "18%", delay: "1.5s" },
  { slug: "hrm", x: "4%", y: "48%", delay: "2.2s" },
  { slug: "biniyog-club", x: "12%", y: "74%", delay: "3s" },
  { slug: "marine-shadi", x: "84%", y: "72%", delay: "4.5s" },
];

export function FinalCTA({
  title = (
    <>
      The future of your business
      <br />
      <span className="text-blue-400">starts here.</span>
    </>
  ),
  body = "Discover how BridgeOne can connect your operations, simplify workflows and build a stronger digital foundation.",
  interest,
}: {
  title?: React.ReactNode;
  body?: string;
  interest?: string;
}) {
  return (
    <section aria-labelledby="cta-heading" className="section-y">
      <div className="container-site">
        <div className="on-dark env env-cta relative overflow-hidden rounded-3xl border border-white/10 px-6 py-12 text-center shadow-[0_40px_120px_-40px_rgba(37,99,235,0.55)] sm:px-12 lg:py-16">
          <div className="bg-obsidian-grid grid-fade-mask pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.35),transparent)]" aria-hidden="true" />
          {/* ambient product ecosystem */}
          <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
            <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              {ORBIT.map((o) => (
                <line key={o.slug} x1="50" y1="50" x2={parseFloat(o.x) + 2} y2={parseFloat(o.y) + 3} stroke="rgba(96,165,250,0.18)" strokeWidth="0.15" strokeDasharray="0.8 0.8" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            {ORBIT.map((o) => (
              <div key={o.slug} className="anim-float absolute rounded-2xl border border-white/10 bg-white/[0.04] p-2.5" style={{ left: o.x, top: o.y, animationDelay: o.delay }}>
                <ProductMark slug={o.slug} size={34} />
              </div>
            ))}
          </div>

          <div className="relative mx-auto max-w-2xl">
            <h2 id="cta-heading" className="t-section text-white">
              {title}
            </h2>
            <p className="t-lead mx-auto mt-4 max-w-xl text-slate-300">{body}</p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <DemoButton interest={interest} source="Final CTA" className="h-12 px-6">
                Book a demo
              </DemoButton>
              <Link href="/contact" className="btn btn-secondary h-12 px-6">
                Talk to our team
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-slate-400">
              <a href={COMPANY_INFO.phoneHref} className="inline-flex min-h-6 items-center gap-2 hover:text-white">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular">{COMPANY_INFO.phone}</span>
              </a>
              <a href="https://brg1.io" className="inline-flex min-h-6 items-center gap-2 hover:text-white">
                <Globe className="h-4 w-4" aria-hidden="true" />
                brg1.io
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
