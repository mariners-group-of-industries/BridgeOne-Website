"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Check } from "@/components/ui/glyphs";
import { AppWindow, DemoDataTag, SectionHeader } from "@/components/ui/primitives";
import { DashboardShell } from "@/components/demo/DashboardShell";
import { HRM_ACCENT, HRM_MODULES, HrmModuleView, type HrmModuleId } from "@/components/demo/HRMModules";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const CHAPTERS: Record<HrmModuleId, { title: string; body: string; points: string[] }> = {
  dashboard: {
    title: "Every office's workforce on one screen.",
    body: "Headcount, joiners and exits, attendance, leave, overtime and payroll cost, compared by office and department.",
    points: ["Month-by-month trends", "Office and department comparison", "Pending approvals in the same view"],
  },
  attendance: {
    title: "Punches come in from the device.",
    body: "Biometric devices feed the daily log. Each day is checked against the employee's assigned shift, off days and holidays.",
    points: ["ZKTeco device integration", "Shift calendars and rosters", "Overtime calculated, then approved"],
  },
  leave: {
    title: "Leave and field visits, applied for and approved.",
    body: "Employees see their balance before applying. An approved official visit is recorded as movement, so it never counts as an absence.",
    points: ["Balance by leave type", "Attachments on applications", "One pending-approval queue for HR"],
  },
  payroll: {
    title: "Attendance to approved salary sheet.",
    body: "Generate the month for an office, review each line, then send it through your approval stages before payslips are published.",
    points: ["Late, absence and PF deductions", "Allowances, bonuses and increments", "Bank, cash or MFS payment"],
  },
  "self-service": {
    title: "Fewer questions for the HR desk.",
    body: "Employees check their own attendance, leave, calendar and payslips, and ask for a correction when a punch is missing.",
    points: ["Own records only", "Correction requests to HR", "Notices and policies with acknowledgement"],
  },
};

export function HRMShowcase({ headingId = "hrm-heading", eyebrow = "BridgeOne HRM" }: { headingId?: string; eyebrow?: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const mod = HRM_MODULES[active];
  const chapter = CHAPTERS[mod.id];

  const select = (i: number) => {
    setActive(i);
    track("product_module_view", { product: "hrm", module: HRM_MODULES[i].id });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const last = HRM_MODULES.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-labelledby={headingId} className="env env-crm section-y relative">
      <div className="container-site">
        <SectionHeader
          id={headingId}
          eyebrow={eyebrow}
          title={
            <>
              From the first punch
              <br />
              <span className="text-indigo-700">to the final payslip.</span>
            </>
          }
          description="Attendance, leave, payroll and employee self-service work from the same employee record."
        />

        <div className="mt-8 flex justify-center">
          <div role="tablist" aria-label="HRM modules" onKeyDown={onKeyDown} className="scrollbar-none flex max-w-full gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-white p-1">
            {HRM_MODULES.map((m, i) => (
              <button
                key={m.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`hrm-tab-${m.id}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls="hrm-demo-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => select(i)}
                className={cn(
                  "flex min-h-[44px] shrink-0 items-center gap-2 rounded-md px-3 text-[13px] font-medium transition-colors duration-200",
                  active === i ? "bg-[#4F46E5] text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <m.icon className="h-4 w-4" aria-hidden="true" />
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div id="hrm-demo-panel" role="tabpanel" aria-labelledby={`hrm-tab-${mod.id}`} className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div key={mod.id} className="anim-rise lg:col-span-4">
            <h3 className="text-2xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-[28px]">{chapter.title}</h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">{chapter.body}</p>
            <ul className="mt-5 space-y-2">
              {chapter.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[14.5px] text-slate-700">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-indigo-700" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <AppWindow url="erp.brg1.io / hrm" label={`Illustrative BridgeOne HRM ${mod.label} screen`}>
              <div className="h-[540px] sm:h-[440px]">
                <DashboardShell product="HRM" accent={HRM_ACCENT} modules={HRM_MODULES} active={mod.id} title={mod.title} subtitle={mod.subtitle}>
                  <div key={mod.id} className="h-full">
                    <HrmModuleView id={mod.id} />
                  </div>
                </DashboardShell>
              </div>
            </AppWindow>
            <div className="mt-3 flex justify-end">
              <DemoDataTag />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
