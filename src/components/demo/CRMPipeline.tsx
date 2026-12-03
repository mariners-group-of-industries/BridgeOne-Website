"use client";

import type { CSSProperties } from "react";
import {
  BellRing,
  CalendarClock,
  CheckCircle2,
  FileText,
  Inbox,
  KanbanSquare,
  LineChart,
  Phone,
  Trophy,
  UserPlus,
  Users,
} from "@/components/ui/glyphs";
import { Avatar, CountUp, Status } from "./charts";
import { DashboardShell, type ShellModule } from "./DashboardShell";
import { cn } from "@/lib/utils";

/** Fictional demo data only. */
export const CRM_ACCENT = "#0D9488";

export const CRM_STEPS = [
  { id: "lead", title: "A new lead arrives", body: "An enquiry from the website form lands in one shared queue instead of a personal inbox.", toast: "New lead · Crescent Textiles", icon: Inbox },
  { id: "assign", title: "Assigned to a sales rep", body: "The lead gets an owner immediately, so nobody has to ask who is following up.", toast: "Assigned to Sadia M.", icon: UserPlus },
  { id: "task", title: "Follow-up scheduled", body: "A call reminder is created and tied to the account, with notes kept on record.", toast: "Follow-up call · tomorrow 11:00", icon: CalendarClock },
  { id: "qualified", title: "Qualified opportunity", body: "After the call, the deal moves to Qualified with the requirement documented.", toast: "Stage → Qualified", icon: Phone },
  { id: "proposal", title: "Quotation prepared", body: "A consistent, branded quotation is generated from the customer record.", toast: "Quotation QT-0912 sent", icon: FileText },
  { id: "negotiation", title: "In negotiation", body: "Every revision and conversation stays on the timeline for the whole team to see.", toast: "Stage → Negotiation", icon: Users },
  { id: "won", title: "Closed won", body: "The deal is marked won and the full interaction history stays with the account.", toast: "Deal won · BDT 6.4 L", icon: Trophy },
  { id: "report", title: "Reporting updates", body: "Managers see pipeline value and conversion change without a status meeting.", toast: "Pipeline report refreshed", icon: LineChart },
] as const;

const COLUMNS = ["New", "Qualified", "Proposal", "Negotiation", "Won"] as const;

/** Which column the featured deal sits in for each journey step. */
const STEP_COLUMN = [0, 0, 0, 1, 2, 3, 4, 4];

const STATIC_CARDS: Record<number, { name: string; value: string; owner: string; color: string }[]> = {
  0: [
    { name: "Lakeside Retail", value: "2.1 L", owner: "TA", color: "#0284C7" },
    { name: "Northfield Agro", value: "1.4 L", owner: "NR", color: "#2563EB" },
  ],
  1: [{ name: "Harbor Foods", value: "8.2 L", owner: "SM", color: "#0D9488" }],
  2: [
    { name: "Summit Builders", value: "3.9 L", owner: "TA", color: "#0284C7" },
    { name: "Bayview Pharma", value: "5.0 L", owner: "NR", color: "#2563EB" },
  ],
  3: [{ name: "Metro Logistics", value: "4.6 L", owner: "SM", color: "#0D9488" }],
  4: [{ name: "Greenfield Agro", value: "7.3 L", owner: "NR", color: "#2563EB" }],
};

const CRM_MODULES: ShellModule[] = [
  { id: "pipeline", label: "Pipeline", icon: KanbanSquare },
  { id: "leads", label: "Leads", icon: Inbox },
  { id: "accounts", label: "Customers", icon: Users },
  { id: "tasks", label: "Follow-ups", icon: BellRing },
  { id: "reports", label: "Reports", icon: LineChart },
];

export function CRMPipelineDemo({ step, className }: { step: number; className?: string }) {
  const col = STEP_COLUMN[step];
  const won = step >= 6;
  const pipelineValue = 32.6 + (step >= 0 ? 6.4 : 0) - (won ? 6.4 : 0);
  const wonValue = 7.3 + (won ? 6.4 : 0);
  const conversion = won ? 28 : 24;

  return (
    <DashboardShell
      product="CRM"
      accent={CRM_ACCENT}
      modules={CRM_MODULES}
      active={step === 7 ? "reports" : step === 2 ? "tasks" : "pipeline"}
      title="Sales pipeline"
      subtitle="All reps · this quarter"
      className={className}
    >
      <div className="flex h-full flex-col gap-2.5">
        {/* Pipeline KPIs */}
        <div className="grid grid-cols-3 gap-2">
          <Metric label="Open pipeline" highlight={step === 7}>
            <CountUp key={`p${pipelineValue}`} to={pipelineValue} decimals={1} prefix="BDT " suffix=" L" duration={700} />
          </Metric>
          <Metric label="Won this quarter" highlight={step >= 6}>
            <CountUp key={`w${wonValue}`} to={wonValue} decimals={1} prefix="BDT " suffix=" L" duration={700} />
          </Metric>
          <Metric label="Lead → won" highlight={step === 7}>
            <CountUp key={`c${conversion}`} to={conversion} suffix="%" duration={700} />
          </Metric>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 @3xl:grid-cols-[1fr_200px]">
          {/* Board (wide containers) */}
          <div className="relative hidden min-h-[210px] @xl:block">
            <div className="grid h-full grid-cols-5 gap-2">
              {COLUMNS.map((c, i) => (
                <div key={c} className={cn("flex min-w-0 flex-col rounded-lg border bg-slate-50/80 p-1.5 transition-colors duration-500", col === i ? "border-teal-300 bg-teal-50/40" : "border-slate-200/80")}>
                  <div className="mb-1.5 flex items-center justify-between px-0.5">
                    <span className="truncate text-[10px] font-semibold text-slate-600">{c}</span>
                    <span className="tabular rounded bg-white px-1 text-[9px] text-slate-500 ring-1 ring-slate-200">{(STATIC_CARDS[i]?.length ?? 0) + (col === i ? 1 : 0)}</span>
                  </div>
                  {/* reserved slot for featured deal */}
                  <div className="h-[100px] shrink-0" />
                  <div className="space-y-1.5">
                    {STATIC_CARDS[i]?.map((card) => (
                      <div key={card.name} className="rounded-md border border-slate-200 bg-white p-1.5">
                        <p className="truncate text-[10px] font-medium text-slate-700">{card.name}</p>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="tabular text-[9px] text-slate-500">BDT {card.value}</span>
                          <Avatar initials={card.owner} color={card.color} size={14} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {/* Featured deal card travels between columns */}
            <div
              className="absolute top-[26px] px-1.5 transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{ width: "calc((100% - 2rem) / 5)", left: 0, transform: `translateX(calc(${col} * (100% + 0.5rem)))` } as CSSProperties}
            >
              <DealCard step={step} />
            </div>
          </div>

          {/* Compact stage tracker (narrow containers) */}
          <div className="@xl:hidden">
            <div className="mb-2 grid grid-cols-5 gap-1">
              {COLUMNS.map((c, i) => (
                <div key={c} className="min-w-0">
                  <div className={cn("h-1.5 rounded-full transition-colors duration-500", i <= col ? "bg-teal-600" : "bg-slate-200")} />
                  <p className={cn("mt-1 truncate text-[9px]", i === col ? "font-semibold text-teal-700" : "text-slate-400")}>{c}</p>
                </div>
              ))}
            </div>
            <DealCard step={step} />
          </div>

          {/* Customer timeline */}
          <div className="hidden min-w-0 flex-col rounded-xl border border-slate-200/90 bg-white p-2.5 @3xl:flex">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-50 font-bold text-teal-700 text-[10px]">CT</span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[11px] font-semibold">Crescent Textiles</p>
                <p className="truncate text-[10px] text-slate-500">Corporate account</p>
              </div>
            </div>
            <ol className="mt-2 space-y-2">
              {CRM_STEPS.slice(0, Math.min(step + 1, 7)).map((s, i) => {
                const Icon = s.icon;
                return (
                  <li key={s.id} className="anim-rise flex items-start gap-2" style={{ animationDuration: "450ms" }}>
                    <span className={cn("mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm", i === step ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-500")}>
                      <Icon className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                    <span className={cn("text-[10px] leading-snug", i === step ? "font-semibold text-slate-900" : "text-slate-500")}>{s.toast}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function Metric({ label, children, highlight }: { label: string; children: React.ReactNode; highlight?: boolean }) {
  return (
    <div className={cn("rounded-xl border bg-white px-2.5 py-2 transition-colors duration-500", highlight ? "border-teal-300 ring-2 ring-teal-600/10" : "border-slate-200/90")}>
      <p className="truncate text-[10px] text-slate-500">{label}</p>
      <p className="mt-0.5 truncate text-[13px] font-bold tracking-tight">{children}</p>
    </div>
  );
}

function DealCard({ step }: { step: number }) {
  const won = step >= 6;
  return (
    <div
      key={step < 1 ? "enter" : "card"}
      className={cn(
        "anim-scale rounded-lg border bg-white p-2 shadow-[0_12px_28px_-12px_rgba(13,148,136,0.45)] transition-colors duration-500",
        won ? "border-emerald-300" : "border-teal-300"
      )}
    >
      <div className="flex items-start justify-between gap-1">
        <p className="truncate text-[10.5px] font-semibold">Crescent Textiles</p>
        {won ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" /> : null}
      </div>
      <p className="tabular text-[10px] text-slate-500">BDT 6.4 L · ERP rollout</p>
      <div className="mt-1.5 flex items-center justify-between gap-1">
        <div className="flex flex-wrap gap-1">
          {step >= 2 && step < 6 ? <Status tone="amber">Call 11:00</Status> : null}
          {step >= 4 && step < 6 ? <Status tone="blue">QT-0912</Status> : null}
          {won ? <Status tone="green">Won</Status> : null}
          {step === 0 ? <Status tone="teal">New</Status> : null}
        </div>
        {step >= 1 ? <Avatar initials="SM" color="#0D9488" size={16} /> : <span className="h-4 w-4 rounded-full border border-dashed border-slate-300" />}
      </div>
    </div>
  );
}
