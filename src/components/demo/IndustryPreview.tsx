"use client";

import type { CSSProperties } from "react";
import { ArrowRight, Building2, Store } from "@/components/ui/glyphs";
import type { IndustrySolution } from "@/data/solutionsData";
import { BarChart, Delta, Status } from "./charts";
import { cn } from "@/lib/utils";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Industry-specific dashboard preview (fictional demo data). */
export function IndustryPreview({ industry }: { industry: IndustrySolution }) {
  return (
    <div className="flex h-full flex-col gap-3 bg-[var(--surface-app)] p-4">
      <div className="grid grid-cols-3 gap-2">
        {industry.kpis.map((k, i) => (
          <div key={k.label} className="anim-rise rounded-xl border border-slate-200/90 bg-white p-2.5" style={d(i * 80)}>
            <p className="truncate text-[10.5px] text-slate-500">{k.label}</p>
            <div className="mt-1 flex items-end justify-between gap-1">
              <span className="tabular truncate text-[15px] font-semibold tracking-tight">{k.value}</span>
              {k.delta ? <Delta value={k.delta} tone={k.tone === "down" ? "down" : k.tone === "up" ? "up" : "neutral"} /> : null}
            </div>
          </div>
        ))}
      </div>
      <div className="anim-rise min-h-0 flex-1 rounded-xl border border-slate-200/90 bg-white p-3" style={d(200)}>
        {industry.preview === "production" && <Production />}
        {industry.preview === "outlets" && <Outlets />}
        {industry.preview === "routes" && <Accounts />}
        {industry.preview === "consolidated" && <Consolidated />}
        {industry.preview === "fleet" && <CostCenters />}
        {industry.preview === "projects" && <Funnel />}
      </div>
    </div>
  );
}

function Title({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-[11.5px] font-medium text-slate-700">{children}</p>;
}

function Production() {
  const stages = [
    ["Raw material store", 4820, "#2563EB"],
    ["Issued to production", 3150, "#0284C7"],
    ["Finished goods", 2740, "#059669"],
  ] as const;
  return (
    <div>
      <Title>Material flow · this week (units)</Title>
      <div className="flex items-center gap-1.5">
        {stages.map(([l, v, c], i) => (
          <div key={l} className="flex min-w-0 flex-1 items-center gap-1.5">
            <div className="anim-rise min-w-0 flex-1 rounded-lg border border-slate-200 p-2" style={d(300 + i * 120)}>
              <p className="truncate text-[10px] text-slate-500">{l}</p>
              <p className="tabular text-[14px] font-semibold" style={{ color: c }}>
                {v.toLocaleString("en-US")}
              </p>
            </div>
            {i < stages.length - 1 ? <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden="true" /> : null}
          </div>
        ))}
      </div>
      <div className="mt-4 h-[84px]">
        <BarChart values={[42, 55, 48, 61, 58, 66, 52]} labels={["Sa", "Su", "Mo", "Tu", "We", "Th", "Fr"]} highlight={5} delay={500} />
      </div>
    </div>
  );
}

function Outlets() {
  const outlets = [
    ["Gulshan", 86, "green"],
    ["Dhanmondi", 72, "green"],
    ["Uttara", 41, "amber"],
    ["Mirpur", 64, "green"],
    ["Banani", 23, "red"],
    ["Bashundhara", 58, "green"],
  ] as const;
  return (
    <div>
      <Title>Outlet stock health</Title>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {outlets.map(([n, v, t], i) => (
          <div key={n} className="anim-rise rounded-lg border border-slate-200 p-2" style={d(300 + i * 70)}>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-[11px] font-medium">
                <Store className="h-3 w-3 text-slate-400" aria-hidden="true" />
                {n}
              </span>
              <span className={cn("h-1.5 w-1.5 rounded-full", t === "green" ? "bg-emerald-500" : t === "amber" ? "bg-amber-500" : "bg-rose-500")} />
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-slate-100">
              <div className="anim-grow-x h-full rounded-full bg-blue-600" style={{ width: `${v}%`, ...d(450 + i * 70) }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Accounts() {
  const rows = [
    ["Harbor Foods Ltd.", "Quotation sent", "blue", "BDT 8.2 L"],
    ["Lakeside Retail", "Negotiation", "amber", "BDT 2.1 L"],
    ["Bayview Pharma", "Order confirmed", "green", "BDT 5.0 L"],
    ["Metro Logistics", "New enquiry", "teal", "BDT 4.6 L"],
  ] as const;
  return (
    <div>
      <Title>Account pipeline · trading desk</Title>
      <div className="divide-y divide-slate-100">
        {rows.map(([n, s, t, v], i) => (
          <div key={n} className="anim-rise grid grid-cols-[1fr_auto_auto] items-center gap-3 py-2" style={d(300 + i * 90)}>
            <span className="truncate text-[12px] font-medium">{n}</span>
            <Status tone={t}>{s}</Status>
            <span className="tabular w-16 text-right text-[11px] font-medium">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Consolidated() {
  const ents = [
    ["Group trading", 38],
    ["Food & agro", 27],
    ["Logistics", 19],
    ["Retail", 16],
  ] as const;
  return (
    <div>
      <Title>Consolidated revenue by entity</Title>
      <div className="flex items-center gap-4">
        <div className="anim-scale flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-slate-900 text-white" style={d(300)}>
          <Building2 className="h-4 w-4" aria-hidden="true" />
          <span className="mt-0.5 text-[9px]">Group</span>
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          {ents.map(([n, v], i) => (
            <div key={n}>
              <div className="flex justify-between text-[10.5px] text-slate-500">
                <span>{n}</span>
                <span className="tabular">{v}%</span>
              </div>
              <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="anim-grow-x h-full rounded-full bg-blue-600" style={{ width: `${v * 2.4}%`, ...d(400 + i * 90) }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CostCenters() {
  return (
    <div>
      <Title>Expense by cost center · this month</Title>
      <div className="h-[120px]">
        <BarChart values={[64, 48, 71, 39, 55, 30, 44]} labels={["CC1", "CC2", "CC3", "CC4", "CC5", "CC6", "CC7"]} color="#0284C7" highlight={2} delay={300} />
      </div>
    </div>
  );
}

function Funnel() {
  const f = [
    ["Leads", 100],
    ["Qualified", 64],
    ["Proposal", 38],
    ["Won", 21],
  ] as const;
  return (
    <div>
      <Title>Conversion funnel · this quarter</Title>
      <div className="space-y-1.5">
        {f.map(([n, v], i) => (
          <div key={n} className="flex items-center gap-3">
            <span className="w-16 shrink-0 text-[11px] text-slate-500">{n}</span>
            <div className="h-6 flex-1">
              <div className="anim-grow-x flex h-full items-center rounded-md bg-teal-600 px-2 text-[10px] font-medium text-white" style={{ width: `${v}%`, ...d(300 + i * 110) }}>
                <span className="tabular">{v}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
