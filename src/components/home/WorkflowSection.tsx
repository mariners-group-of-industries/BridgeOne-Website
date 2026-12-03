"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Banknote, BarChart3, ClipboardCheck, FileSignature, Inbox, PackageCheck, Receipt, Target, type LucideIcon } from "@/components/ui/glyphs";
import { SectionHeader } from "@/components/ui/primitives";
import { AreaChart, Avatar, Status } from "@/components/demo/charts";
import { cn } from "@/lib/utils";

interface Stage {
  id: string;
  label: string;
  icon: LucideIcon;
  owner: "CRM" | "ERP";
  dept: "Sales" | "Warehouse" | "Finance";
  title: string;
  body: string;
  mini: ReactNode;
}

const STAGES: Stage[] = [
  {
    id: "lead",
    label: "New lead",
    icon: Inbox,
    owner: "CRM",
    dept: "Sales",
    title: "An enquiry is captured",
    body: "The request is logged with its source and contact details so nothing depends on a personal inbox.",
    mini: (
      <MiniRow rows={[["Account", "Crescent Textiles"], ["Source", "Website form"], ["Need", "ERP rollout, 3 branches"]]} badge={<Status tone="teal">New</Status>} />
    ),
  },
  {
    id: "opportunity",
    label: "Opportunity",
    icon: Target,
    owner: "CRM",
    dept: "Sales",
    title: "It becomes a tracked opportunity",
    body: "An owner, a stage and an estimated value make the deal visible to the sales manager.",
    mini: (
      <MiniRow rows={[["Stage", "Qualified"], ["Value", "BDT 6.4 L"], ["Owner", "Sadia M."]]} badge={<Avatar initials="SM" color="#0D9488" size={22} />} />
    ),
  },
  {
    id: "quotation",
    label: "Quotation",
    icon: FileSignature,
    owner: "CRM",
    dept: "Sales",
    title: "A consistent quotation goes out",
    body: "Quotations are prepared from the customer record, so pricing and terms stay consistent across the team.",
    mini: (
      <div className="space-y-1.5 text-[12px]">
        {[
          ["ERP licence · 3 branches", "4,20,000"],
          ["Implementation", "1,60,000"],
          ["Training", "60,000"],
        ].map(([a, b]) => (
          <div key={a} className="flex justify-between gap-3">
            <span className="text-slate-400">{a}</span>
            <span className="tabular text-slate-200">{b}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-white/10 pt-1.5 font-medium text-white">
          <span>QT-0912 total</span>
          <span className="tabular">BDT 6,40,000</span>
        </div>
      </div>
    ),
  },
  {
    id: "order",
    label: "Sales order",
    icon: ClipboardCheck,
    owner: "ERP",
    dept: "Sales",
    title: "The accepted quote becomes an order",
    body: "Order details carry forward, so operations work from what the customer actually accepted.",
    mini: <MiniRow rows={[["Order", "SO-5521"], ["Delivery", "Within 14 days"], ["Approved by", "Sales head"]]} badge={<Status tone="green">Confirmed</Status>} />,
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: PackageCheck,
    owner: "ERP",
    dept: "Warehouse",
    title: "Stock is reserved and issued",
    body: "The warehouse sees the requirement and stock levels update when goods are issued.",
    mini: (
      <div className="text-[12px]">
        <div className="flex justify-between text-slate-400">
          <span>Central WH · reserved</span>
          <span className="tabular text-slate-200">1,200 units</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[64%] rounded-full bg-sky-500" />
        </div>
        <p className="mt-2 text-slate-400">Remaining after issue · 3,410 units</p>
      </div>
    ),
  },
  {
    id: "invoice",
    label: "Invoice",
    icon: Receipt,
    owner: "ERP",
    dept: "Finance",
    title: "Finance raises the invoice",
    body: "The invoice posts to the customer ledger, keeping receivables accurate without re-typing.",
    mini: <MiniRow rows={[["Invoice", "INV-2043"], ["Amount", "BDT 6,40,000"], ["Terms", "Net 30"]]} badge={<Status tone="blue">Sent</Status>} />,
  },
  {
    id: "payment",
    label: "Payment",
    icon: Banknote,
    owner: "ERP",
    dept: "Finance",
    title: "Payment is received and matched",
    body: "The receipt is recorded against the invoice and reconciled with the bank statement.",
    mini: <MiniRow rows={[["Receipt", "RV-7730"], ["Channel", "Bank transfer"], ["Matched to", "INV-2043"]]} badge={<Status tone="green">Paid</Status>} />,
  },
  {
    id: "report",
    label: "Financial report",
    icon: BarChart3,
    owner: "ERP",
    dept: "Finance",
    title: "Reports reflect it immediately",
    body: "Revenue, receivables and margin update from the same records leadership already relies on.",
    mini: (
      <div>
        <div className="flex items-baseline justify-between">
          <span className="text-[12px] text-slate-400">Revenue · this month</span>
          <span className="tabular text-[15px] font-semibold text-white">BDT 4.82 Cr</span>
        </div>
        <div className="mt-2 h-14">
          <AreaChart values={[30, 34, 33, 38, 41, 40, 46]} color="#38BDF8" dark gridLines={2} />
        </div>
      </div>
    ),
  },
];

const DEPTS = ["Sales", "Warehouse", "Finance"] as const;

export function WorkflowSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Scroll position through the section drives the active stage (no pinning).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh * 0.7 - r.top) / (r.height * 0.75);
      const idx = Math.max(0, Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length)));
      if (progress > -0.1 && progress < 1.2) setActive(idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const stage = STAGES[active];

  return (
    <section aria-labelledby="flow-heading" className="on-dark env env-erp relative overflow-hidden py-20 lg:py-28">
      <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,black,transparent)]" aria-hidden="true" />
      <div ref={sectionRef} className="container-site relative">
        <SectionHeader
          dark
          id="flow-heading"
          eyebrow="Connected workflow"
          title={
            <>
              From first contact
              <br />
              <span className="text-sky-400">to final transaction.</span>
            </>
          }
          description="How information moves across sales, warehouse and finance when every department works on connected records."
        />

        {/* Department lanes */}
        <div className="mt-12 flex justify-center gap-2" aria-hidden="true">
          {DEPTS.map((dpt) => (
            <span
              key={dpt}
              className={cn(
                "rounded-sm border px-3 py-1 text-[12px] font-medium transition-colors duration-500",
                stage.dept === dpt ? "border-sky-400/50 bg-sky-400/10 text-sky-300" : "border-white/10 text-slate-500"
              )}
            >
              {dpt}
            </span>
          ))}
        </div>

        {/* Stage track */}
        <div className="relative mt-8">
          <div className="absolute left-[6.25%] right-[6.25%] top-6 hidden h-px bg-white/10 md:block" aria-hidden="true" />
          <div
            className="absolute left-[6.25%] top-6 hidden h-px origin-left bg-gradient-to-r from-teal-400 via-sky-400 to-blue-500 transition-[width] duration-700 ease-out md:block"
            style={{ width: `${(active / (STAGES.length - 1)) * 87.5}%` }}
            aria-hidden="true"
          />
          {/* traveling pulse */}
          <div
            className="absolute top-6 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 shadow-[0_0_16px_4px_rgba(56,189,248,0.6)] transition-[left] duration-700 ease-out md:block"
            style={{ left: `${6.25 + (active / (STAGES.length - 1)) * 87.5}%` }}
            aria-hidden="true"
          />
          <ol className="scrollbar-none -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-8 md:overflow-visible md:px-0">
            {STAGES.map((s, i) => {
              const Icon = s.icon;
              const on = i <= active;
              return (
                <li key={s.id} className="shrink-0 snap-start md:shrink">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={i === active ? "step" : undefined}
                    className="group flex w-[92px] flex-col items-center gap-2.5 text-center md:w-full"
                  >
                    <span
                      className={cn(
                        "relative flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-500",
                        i === active
                          ? "border-sky-400/60 bg-sky-400/15 text-sky-300 shadow-[0_0_0_6px_rgba(56,189,248,0.08)]"
                          : on
                            ? "border-white/15 bg-white/[0.06] text-slate-200"
                            : "border-white/10 bg-[var(--band-card)] text-slate-500 group-hover:text-slate-300"
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className={cn("text-[12.5px] font-medium leading-tight", i === active ? "text-white" : "text-slate-400")}>{s.label}</span>
                    <span className="font-mono text-[10px] text-slate-600">{s.owner}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Stage detail */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 rounded-3xl border border-white/10 bg-[var(--band-card)]/80 p-6 sm:p-8 md:grid-cols-2" aria-live="polite">
          <div key={`t-${stage.id}`} className="anim-rise">
            <p className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
              Step {active + 1} of {STAGES.length} · {stage.dept}
            </p>
            <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">{stage.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{stage.body}</p>
          </div>
          <div key={`m-${stage.id}`} className="anim-scale rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-medium text-slate-300">
                BridgeOne <span className={stage.owner === "CRM" ? "text-teal-400" : "text-sky-400"}>{stage.owner}</span>
              </span>
              <span className="font-mono text-[10px] text-slate-500">{stage.label}</span>
            </div>
            {stage.mini}
          </div>
        </div>
        <p className="mt-5 text-center text-[12.5px] text-slate-500">
          Illustrative workflow with demo data. Connections between BridgeOne ERP and CRM are configured per implementation — ask us
          about your setup.
        </p>
      </div>
    </section>
  );
}

function MiniRow({ rows, badge }: { rows: [string, string][]; badge?: ReactNode }) {
  return (
    <div className="space-y-1.5 text-[12px]">
      {rows.map(([k, v], i) => (
        <div key={k} className="flex items-center justify-between gap-3">
          <span className="text-slate-400">{k}</span>
          <span className="flex items-center gap-2 text-slate-200">
            {v}
            {i === 0 && badge ? badge : null}
          </span>
        </div>
      ))}
    </div>
  );
}
