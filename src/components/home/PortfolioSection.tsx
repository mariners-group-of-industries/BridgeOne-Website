import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, EyeOff, Lock, PhoneCall, ShieldCheck } from "@/components/ui/glyphs";
import { AppWindow, DemoDataTag, SectionHeader } from "@/components/ui/primitives";
import { ClientProjects } from "@/components/pages/ClientProjects";
import { ProductMark } from "@/components/site/ProductMark";
import { cn } from "@/lib/utils";

const LIFECYCLE = ["Sourcing", "Due diligence", "Approval & listing", "Monitoring & reporting"];

export function PortfolioSection() {
  return (
    <section aria-labelledby="portfolio-heading" className="env env-subtle section-y">
      <div className="container-site">
        <SectionHeader
          id="portfolio-heading"
          eyebrow="Product portfolio"
          title={
            <>
              Platforms people rely on,
              <br />
              <span className="text-blue-600">beyond the enterprise.</span>
            </>
          }
          description="BridgeOne also builds and operates consumer-facing platforms where trust, documentation and privacy matter most."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Biniyog Club */}
          <article data-reveal="" className="card flex flex-col overflow-hidden rounded-3xl">
            <div className="relative bg-gradient-to-b from-emerald-50 to-transparent p-5 sm:p-8">
              <AppWindow url="biniyogclub.com / projects" label="Illustrative Biniyog Club project discovery interface with lifecycle stages and funding progress">
                <div className="grid grid-cols-1 gap-3 bg-[var(--surface-app)] p-4 sm:grid-cols-[1fr_1.15fr]">
                  <div className="space-y-2">
                    <div className="flex gap-1.5 overflow-hidden">
                      {["All", "Packaging", "Food", "Transport"].map((t, i) => (
                        <span key={t} className={cn("shrink-0 rounded-md px-2 py-1 text-[10px] font-medium", i === 1 ? "bg-[#008652] text-white" : "border border-slate-200 bg-white text-slate-600")}>
                          {t}
                        </span>
                      ))}
                    </div>
                    {[
                      ["Packaging unit expansion", "Printing & Packaging", 68, true],
                      ["Corrugated box line", "Printing & Packaging", 41, false],
                    ].map(([t, s, p, on]) => (
                      <div key={t as string} className={cn("rounded-xl border bg-white p-2.5", on ? "border-emerald-300 ring-2 ring-emerald-600/10" : "border-slate-200")}>
                        <p className="truncate text-[11.5px] font-medium">{t as string}</p>
                        <p className="text-[10px] text-slate-500">{s as string}</p>
                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-emerald-100">
                          <div className="h-full rounded-full bg-[#008652]" style={{ width: `${p}%` }} />
                        </div>
                        <p className="tabular mt-1 text-[9.5px] text-slate-500">{p as number}% funded</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3">
                    <p className="text-[12px] font-medium">Packaging unit expansion</p>
                    <p className="text-[10px] text-slate-500">Demo project · 24-month term · entry from BDT 5,000</p>
                    <ol className="mt-3 space-y-2">
                      {LIFECYCLE.map((l, i) => (
                        <li key={l} className="flex items-center gap-2 text-[10.5px]">
                          <span className={cn("flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-semibold", i < 3 ? "bg-[#008652] text-white" : "border border-dashed border-slate-300 text-slate-400")}>{i + 1}</span>
                          <span className={i < 3 ? "text-slate-800" : "text-slate-500"}>{l}</span>
                        </li>
                      ))}
                    </ol>
                    <div className="mt-3 rounded-lg bg-slate-50 p-2 text-[9.5px] leading-snug text-slate-500">
                      Segregated project account · numbered legal deed · returns are not guaranteed and carry business risk.
                    </div>
                  </div>
                </div>
              </AppWindow>
            </div>
            <PortfolioBody
              slug="biniyog-club"
              name="Biniyog Club"
              tagline="Structured co-investment with transparent administration"
              body="Verified investors discover vetted commercial projects, complete NID/Passport KYC, and follow a documented four-stage lifecycle with investor reporting."
              href="/products/biniyog-club"
              live="https://www.biniyogclub.com"
              domain="biniyogclub.com"
              accent="#008652"
            />
          </article>

          {/* Marine Shadi */}
          <article data-reveal="" className="card flex flex-col overflow-hidden rounded-3xl">
            <div className="relative bg-gradient-to-b from-rose-50 to-transparent p-5 sm:p-8">
              <AppWindow url="marineshadi.com" label="Marine Shadi public homepage with biodata search">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src="/images/products/marine-shadi/desktop-hero.webp"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 90vw, 560px"
                    className="object-cover object-top"
                  />
                </div>
              </AppWindow>
              <div className="absolute bottom-3 right-3 w-[230px] rounded-2xl border border-slate-200 bg-white p-3 shadow-[var(--shadow-modal)] sm:bottom-6 sm:right-6" aria-hidden="true">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-400">
                    <EyeOff className="h-3.5 w-3.5" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-mono text-[10.5px] font-medium">Biodata #MS-2214</p>
                    <p className="flex items-center gap-1 text-[10px] text-emerald-700">
                      <BadgeCheck className="h-3 w-3" />
                      Manually verified
                    </p>
                  </div>
                </div>
                <div className="mt-2 space-y-1 text-[10px] text-slate-600">
                  <p className="flex items-center gap-1.5">
                    <Lock className="h-3 w-3 text-slate-400" />
                    Name and guardian number private
                  </p>
                  <p className="flex items-center gap-1.5">
                    <PhoneCall className="h-3 w-3 text-slate-400" />
                    Introductions via official helpline
                  </p>
                </div>
              </div>
            </div>
            <PortfolioBody
              slug="marine-shadi"
              name="Marine Shadi"
              tagline="Privacy-first Islamic matrimony for families"
              body="Structured biodata search with manual verification. Full names and guardian contact numbers are never published; introductions are coordinated through the helpline."
              href="/products/marine-shadi"
              live="https://www.marineshadi.com"
              domain="marineshadi.com"
              accent="#E11D48"
            />
          </article>
        </div>
        <div className="mt-6 flex justify-center">
          <DemoDataTag />
        </div>
        <div className="mt-20 border-t border-slate-200 pt-14">
          <h3 data-reveal-mask="" className="t-section text-slate-900">Delivered for clients</h3>
          <p data-reveal="" className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-slate-600">Websites and mobile apps engineered by BridgeOne.</p>
          <div className="mt-10">
            <ClientProjects compact />
          </div>
          <div className="mt-8">
            <Link href="/portfolio" className="btn btn-secondary btn-sm">View full portfolio</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function PortfolioBody({
  slug,
  name,
  tagline,
  body,
  href,
  live,
  domain,
  accent,
}: {
  slug: "biniyog-club" | "marine-shadi";
  name: string;
  tagline: string;
  body: string;
  href: string;
  live: string;
  domain: string;
  accent: string;
}) {
  return (
    <div className="flex flex-1 flex-col border-t border-slate-200/80 p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <ProductMark slug={slug} size={36} />
        <div>
          <h3 className="t-card text-slate-900">{name}</h3>
          <p className="text-[13px]" style={{ color: accent }}>
            {tagline}
          </p>
        </div>
      </div>
      <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{body}</p>
      <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-slate-500">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        Engineered and operated by BridgeOne
      </p>
      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        <Link href={href} className="btn btn-dark btn-sm group">
          Explore {name}
        </Link>
        <a href={live} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
          Visit {domain}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
