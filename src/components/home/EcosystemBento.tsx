import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, BadgeCheck, Check, EyeOff, Lock, MapPin, Search } from "@/components/ui/glyphs";
import { getProductBySlug, type ProductSlug } from "@/data/productsData";
import { SectionHeader } from "@/components/ui/primitives";
import { ProductMark } from "@/components/site/ProductMark";
import { AreaChart, Avatar, BarChart, Status } from "@/components/demo/charts";
import { cn } from "@/lib/utils";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function EcosystemBento() {
  return (
    <section id="products" aria-labelledby="eco-heading" className="env env-eco section-y relative">
      <div className="container-site">
        <SectionHeader
          id="eco-heading"
          eyebrow="Product ecosystem"
          title={
            <>
              Powerful products.
              <br />
              <span className="text-blue-600">One connected vision.</span>
            </>
          }
          description="Three flagship enterprise platforms for operations, sales and people, and two specialised products serving investment and community needs — all engineered and operated by BridgeOne."
        />

        <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          <ProductCard slug="erp" from="left" className="lg:col-span-7" visualClass="bg-gradient-to-b from-blue-50/80 to-transparent" flagship>
            <ErpVisual />
          </ProductCard>
          <ProductCard slug="crm" from="right" className="lg:col-span-5" visualClass="bg-gradient-to-b from-teal-50/80 to-transparent" flagship>
            <CrmVisual />
          </ProductCard>
          <ProductCard slug="hrm" className="lg:col-span-12" visualClass="bg-gradient-to-b from-indigo-50/80 to-transparent" flagship wide>
            <HrmVisual />
          </ProductCard>
          <ProductCard slug="biniyog-club" className="lg:col-span-6" visualClass="bg-gradient-to-b from-emerald-50/70 to-transparent">
            <BiniyogVisual />
          </ProductCard>
          <ProductCard slug="marine-shadi" className="lg:col-span-6" visualClass="bg-gradient-to-b from-rose-50/70 to-transparent">
            <ShadiVisual />
          </ProductCard>
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  slug,
  className,
  visualClass,
  flagship = false,
  wide = false,
  from = "up",
  children,
}: {
  from?: "left" | "right" | "up";
  slug: ProductSlug;
  className?: string;
  visualClass?: string;
  flagship?: boolean;
  /** Full-row card: visual beside the copy on desktop. */
  wide?: boolean;
  children: ReactNode;
}) {
  const p = getProductBySlug(slug)!;
  return (
    <article
      data-reveal={from}
      className={cn(
        "card card-interactive group relative flex flex-col overflow-hidden rounded-3xl",
        wide && "lg:flex-row",
        flagship && (slug === "crm" ? "shadow-[0_0_0_1px_rgba(45,212,191,0.18),0_30px_80px_-40px_rgba(13,148,136,0.6)]" : "shadow-[0_0_0_1px_rgba(96,165,250,0.2),0_30px_80px_-40px_rgba(37,99,235,0.7)]"),
        className
      )}
    >
      <div className={cn("relative h-[230px] overflow-hidden border-b border-slate-200/80 sm:h-[260px]", wide && "lg:h-auto lg:min-h-[320px] lg:w-7/12 lg:border-b-0 lg:border-r", visualClass)} aria-hidden="true">
        <div className="absolute inset-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:scale-[1.015]">
          {children}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <ProductMark slug={slug} size={36} />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="t-card text-slate-900">{p.name}</h3>
              {flagship ? <span className="rounded-sm border border-blue-400/30 bg-blue-500/10 px-1.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider text-blue-300">Flagship</span> : null}
            </div>
            <p className="text-[13px] text-slate-500">{p.category}</p>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{p.positioning}</p>
        <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
          {p.highlights.slice(0, 4).map((h) => (
            <li key={h} className="flex items-start gap-2 text-[13.5px] text-slate-700">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: p.accentHex }} aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <Link href={`/products/${slug}`} className="btn btn-dark btn-sm group/btn">
            Explore {p.shortName}
          </Link>
          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
            Visit {p.domainLabel}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}

/* ---------------- Product-specific visuals (fictional demo data) ---------------- */

function ErpVisual() {
  return (
    <div className="absolute inset-x-6 top-6 sm:inset-x-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[var(--shadow-window)] transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] text-slate-500">Consolidated revenue · FY26</p>
            <p className="tabular text-xl font-semibold tracking-tight">BDT 48.6 Cr</p>
          </div>
          <div className="flex gap-1.5">
            <Status tone="green">Ledger balanced</Status>
            <span className="hidden sm:inline-flex">
              <Status tone="blue">4 branches</Status>
            </span>
          </div>
        </div>
        <div className="mt-2 h-[90px]">
          <AreaChart values={[20, 26, 24, 31, 35, 33, 41, 44, 42, 49, 53, 58]} compare={[18, 20, 22, 23, 25, 27, 26, 30, 31, 33, 35, 37]} />
        </div>
      </div>
      <div className="absolute -bottom-10 right-4 hidden w-48 rounded-xl border border-slate-200 bg-white p-3 shadow-[var(--shadow-window)] transition-transform duration-500 group-hover:-translate-y-2 sm:block">
        <p className="text-[10px] font-medium text-slate-600">Payroll · March</p>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[82%] rounded-full bg-blue-600" />
        </div>
        <p className="tabular mt-1 text-[10px] text-slate-500">412 employees · processing</p>
      </div>
    </div>
  );
}

function HrmVisual() {
  const rows = [
    ["NR", "Nusrat R.", "08:52", "Present", "green"],
    ["TA", "Tanvir A.", "09:24", "Late", "amber"],
    ["SM", "Sadia M.", "Official visit", "Movement", "blue"],
  ] as const;
  return (
    <div className="absolute inset-x-6 top-6 grid grid-cols-5 gap-3 sm:inset-x-10 lg:inset-y-0 lg:content-center">
      <div className="col-span-5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[var(--shadow-window)] sm:col-span-3">
        <p className="text-[11px] font-medium text-slate-600">Attendance today</p>
        <div className="mt-1.5 divide-y divide-slate-100">
          {rows.map(([ini, name, time, status, tone]) => (
            <div key={name} className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-2.5 py-2">
              <Avatar initials={ini} color="#4F46E5" />
              <span className="truncate text-[11px] font-medium">{name}</span>
              <span className="tabular text-[10px] text-slate-500">{time}</span>
              <Status tone={tone}>{status}</Status>
            </div>
          ))}
        </div>
      </div>
      <div className="col-span-2 hidden self-start rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[var(--shadow-window)] transition-transform duration-500 group-hover:-translate-y-1 sm:block">
        <p className="text-[11px] font-medium text-slate-600">Salary sheet</p>
        <ul className="mt-2.5 space-y-2.5 text-[11px] text-slate-700">
          {["Calculated", "HR approved", "Finance approved"].map((s) => (
            <li key={s} className="flex items-center gap-2">
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-indigo-700" aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CrmVisual() {
  const cols = [
    { name: "Qualified", cards: [["Harbor Foods", "SM", "#0D9488"]] },
    { name: "Proposal", cards: [["Crescent Tex.", "NR", "#2563EB"], ["Summit Bld.", "TA", "#0284C7"]] },
    { name: "Won", cards: [["Greenfield", "SM", "#0D9488"]] },
  ];
  return (
    <div className="absolute inset-x-5 top-6 grid grid-cols-3 gap-2 sm:inset-x-8">
      {cols.map((c, i) => (
        <div key={c.name} className="rounded-xl border border-[var(--line-soft)] bg-slate-50 p-2">
          <p className="mb-2 text-[10px] font-medium text-slate-500">{c.name}</p>
          <div className="space-y-1.5">
            {c.cards.map(([n, ini, col], j) => (
              <div
                key={n}
                className={cn(
                  "rounded-lg border border-slate-200 bg-white p-2 shadow-sm transition-transform duration-500",
                  i === 1 && j === 0 && "border-teal-300 shadow-[0_10px_24px_-12px_rgba(13,148,136,0.55)] group-hover:translate-x-[calc(100%+0.5rem)]"
                )}
              >
                <p className="truncate text-[10.5px] font-medium">{n}</p>
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="h-1 w-8 rounded bg-slate-200" />
                  <Avatar initials={ini} color={col} size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="col-span-3 mt-1 rounded-xl border border-slate-200 bg-white p-2.5">
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-medium text-slate-600">Follow-ups this week</span>
          <span className="tabular text-teal-700">18 completed</span>
        </div>
        <div className="mt-1.5 h-10">
          <BarChart values={[3, 5, 4, 6, 2, 5, 4]} color="#0D9488" muted="#CCFBF1" highlight={3} />
        </div>
      </div>
    </div>
  );
}

function BiniyogVisual() {
  return (
    <div className="absolute inset-x-6 top-6 grid grid-cols-5 gap-3 sm:inset-x-10">
      <div className="col-span-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[var(--shadow-window)]">
        <div className="flex items-center justify-between">
          <Status tone="green">Listed</Status>
          <span className="font-mono text-[10px] text-slate-400">Demo project</span>
        </div>
        <p className="mt-2 text-[13px] font-medium">Packaging unit expansion</p>
        <p className="text-[11px] text-slate-500">Printing &amp; Packaging · 24-month term</p>
        <div className="mt-3 flex items-end justify-between text-[10px]">
          <span className="text-slate-500">Funding progress</span>
          <span className="tabular font-medium text-emerald-700">68%</span>
        </div>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-emerald-100">
          <div className="h-full w-[68%] rounded-full bg-[#008652] transition-[width] duration-700 group-hover:w-[74%]" />
        </div>
        <p className="mt-2 text-[10px] text-slate-500">Entry from BDT 5,000 · returns not guaranteed</p>
      </div>
      <div className="col-span-2 space-y-2">
        {["KYC verified", "Deed #BC-0418", "Payment proof received"].map((t, i) => (
          <div key={t} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-[10.5px] shadow-sm" style={d(i * 80)}>
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#008652]" aria-hidden="true" />
            <span className="truncate">{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShadiVisual() {
  return (
    <div className="absolute inset-x-6 top-6 sm:inset-x-10">
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] text-slate-500 shadow-sm">
        <Search className="h-3.5 w-3.5" aria-hidden="true" />
        Biodata ID, age, district, education…
        <span className="ml-auto rounded-md bg-rose-50 px-1.5 py-0.5 text-[10px] font-medium text-rose-700">Marine filter</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {[
          ["Biodata #MS-2214", "28 yrs · Engineer", "Chattogram"],
          ["Biodata #MS-1987", "26 yrs · Physician", "Dhaka"],
        ].map(([id, meta, loc]) => (
          <div key={id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-[var(--shadow-window)] transition-transform duration-500 group-hover:-translate-y-1">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-400">
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate font-mono text-[10.5px] font-medium">{id}</p>
                <p className="flex items-center gap-1 text-[10px] text-emerald-700">
                  <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                  Verified by team
                </p>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-slate-700">{meta}</p>
            <p className="flex items-center gap-1 text-[10px] text-slate-500">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {loc}
            </p>
            <p className="mt-2 flex items-center gap-1 rounded-md bg-slate-50 px-1.5 py-1 text-[9.5px] text-slate-500">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Contact via helpline only
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
