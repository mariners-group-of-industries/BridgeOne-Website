"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "@/components/ui/glyphs";
import { AppWindow, DemoDataTag, SectionHeader } from "@/components/ui/primitives";
import { DashboardShell } from "@/components/demo/DashboardShell";
import { ERP_ACCENT, ERP_MODULES, ErpModuleView } from "@/components/demo/ERPModules";
import Link from "next/link";
import { DemoButton } from "@/components/site/DemoModal";
import { track } from "@/lib/analytics";
import { loadGsap, smoothScrollTo, useMediaQuery } from "@/lib/motion";
import { cn } from "@/lib/utils";

const NOTIFY: Record<string, [string, string]> = {
  overview: ["Board pack ready", "Consolidated · 4 branches"],
  finance: ["Voucher PV-1182 approved", "Finance · just now"],
  inventory: ["Reorder alert · Label roll 80mm", "Central WH · 2m"],
  hr: ["Salary sheet generated", "Payroll · March"],
  workspace: ["Approval time down 18%", "Weekly digest"],
  sales: ["SO-3311 dispatched", "Dhaka North · 5m"],
  assets: ["Generator service due", "Gazipur plant · 3 days"],
  procurement: ["PO-7782 issued to vendor", "Procurement · 1m"],
  access: ["Role updated · Branch Manager", "Audit trail recorded"],
};

const CHAPTERS = [
  {
    id: "overview",
    anchor: "erp-overview",
    kicker: "01 · Executive overview",
    title: "See the whole business before the meeting starts.",
    body: "Revenue, margin, receivables, attendance and pending approvals across every branch, consolidated from live operational records.",
    points: ["Consolidated and branch-level reporting", "Approval queue for leadership", "Figures traceable to source entries"],
  },
  {
    id: "finance",
    anchor: "finance",
    kicker: "02 · Finance & accounting",
    title: "Close the month without chasing spreadsheets.",
    body: "A double-entry general ledger with voucher approval flows, bank reconciliation and profit & loss reporting.",
    points: ["Voucher approvals by role", "Customer and vendor ledgers", "Bank reconciliation and P&L"],
  },
  {
    id: "inventory",
    anchor: "inventory",
    kicker: "03 · Inventory management",
    title: "One stock position across every warehouse.",
    body: "Multi-warehouse visibility with live stock levels, inter-branch transfers and reorder threshold monitoring.",
    points: ["Warehouse capacity and stock levels", "Inter-branch stock movement", "Reorder level alerts"],
  },
  {
    id: "hr",
    anchor: "hr",
    kicker: "04 · HRM & attendance",
    title: "From check-in to salary sheet, in one flow.",
    body: "Employee records, attendance integration, leave management and automated monthly salary sheet processing.",
    points: ["Attendance device integration", "Late and leave tracking", "Monthly salary sheet generation"],
  },
  {
    id: "workspace",
    anchor: "workspace",
    kicker: "05 · Workspace analytics",
    title: "See where work flows — and where it stalls.",
    body: "Team activity, task throughput, approval turnaround and workload balance across departments, updated from everyday operations.",
    points: ["Activity by department", "Approval turnaround tracking", "Workload balance and overdue items"],
  },
  {
    id: "sales",
    anchor: "sales",
    kicker: "06 · Sales & distribution",
    title: "From order to dispatch to collection.",
    body: "Sales orders, territory performance, dispatch queues and collections connected to inventory and finance.",
    points: ["Territory-level sales tracking", "Dispatch and delivery status", "Collections linked to ledgers"],
  },
  {
    id: "assets",
    anchor: "assets",
    kicker: "07 · Asset management",
    title: "Every asset, assignment and service date.",
    body: "A central asset register with assignments, locations, depreciation and maintenance schedules.",
    points: ["Asset register and assignment", "Depreciation and book value", "Maintenance scheduling"],
  },
  {
    id: "procurement",
    anchor: "procurement",
    kicker: "08 · Procurement & reporting",
    title: "Purchasing with an audit trail built in.",
    body: "Requisition → approval → purchase order → goods receipt → vendor bill, with scheduled reports delivered to management.",
    points: ["Multi-step purchase approvals", "Vendor ledgers and purchase orders", "Scheduled PDF and Excel reports"],
  },
  {
    id: "access",
    anchor: "access",
    kicker: "09 · Branches & access control",
    title: "Governance that matches your organisation chart.",
    body: "Multi-company and multi-branch structures with cost-center tracking, role-based access control and configurable approval hierarchies.",
    points: ["Branch and cost-center visibility", "Granular role permissions", "Configurable approval chains"],
  },
] as const;

export function ERPShowcase({ headingId = "erp-heading", eyebrow = "BridgeOne ERP" }: { headingId?: string; eyebrow?: string }) {
  const [active, setActive] = useState(0);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  // Phones: tabs + demo pin while scrolling and step through the modules (scrubs both ways)
  const mobileScroll = useMediaQuery("(max-width: 1023px) and (prefers-reduced-motion: no-preference)");
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<{ start: number; end: number } | null>(null);

  useEffect(() => {
    if (!mobileScroll || !mobileTrackRef.current) return;
    let kill: (() => void) | undefined;
    let cancelled = false;
    loadGsap().then(({ ScrollTrigger }) => {
      if (cancelled || !mobileTrackRef.current) return;
      const st = ScrollTrigger.create({
        trigger: mobileTrackRef.current,
        start: "top top+=76",
        end: "bottom bottom",
        onUpdate: (self) => setActive(Math.min(CHAPTERS.length - 1, Math.floor(self.progress * CHAPTERS.length))),
        onRefresh: (self) => (triggerRef.current = { start: self.start, end: self.end }),
      });
      triggerRef.current = { start: st.start, end: st.end };
      kill = () => st.kill();
    });
    return () => {
      cancelled = true;
      triggerRef.current = null;
      kill?.();
    };
  }, [mobileScroll]);

  // Keep the active tab visible in the horizontally scrolling tab strip
  useEffect(() => {
    const list = tablistRef.current;
    const tab = list?.children[active] as HTMLElement | undefined;
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - list.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    const els = chapterRefs.current.filter(Boolean) as HTMLElement[];
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.index);
            setActive(idx);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    track("product_module_view", { product: "erp", module: CHAPTERS[active].id });
  }, [active]);

  const goTo = (i: number) => {
    setActive(i);
    const range = triggerRef.current;
    if (mobileScroll && range) {
      // Glide to the middle of that module's slice of the pinned scroll
      smoothScrollTo(range.start + ((i + 0.5) / CHAPTERS.length) * (range.end - range.start));
      return;
    }
    const el = chapterRefs.current[i];
    if (el && window.matchMedia("(min-width: 1024px)").matches) {
      smoothScrollTo(el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.38);
    }
  };

  const chapter = CHAPTERS[active];
  const mod = ERP_MODULES.find((m) => m.id === chapter.id)!;

  return (
    <section aria-labelledby={headingId} className="env env-erp section-y relative">
      <div className="container-site">
        <SectionHeader
          id={headingId}
          eyebrow={eyebrow}
          title={
            <>
              Your entire business.
              <br />
              <span className="text-blue-600">One intelligent operating system.</span>
            </>
          }
          description="Finance, inventory, procurement, people and governance in a single role-controlled platform built for multi-branch organisations."
        />

        <div ref={mobileTrackRef} className={cn(mobileScroll && "h-[420vh]")}>
        <div className={cn(mobileScroll && "sticky top-[76px]")}>
        {/* Module tabs */}
        <div className={cn("mt-12 flex justify-center", mobileScroll && "mt-0")}>
          <div ref={tablistRef} role="tablist" aria-label="ERP modules" className="scrollbar-none flex max-w-full gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-white p-1">
            {CHAPTERS.map((c, i) => {
              const M = ERP_MODULES[i].icon;
              return (
                <button
                  key={c.id}
                  role="tab"
                  type="button"
                  aria-selected={active === i}
                  aria-controls="erp-demo-panel"
                  onClick={() => goTo(i)}
                  className={cn(
                    "flex min-h-[40px] shrink-0 items-center gap-2 rounded-md px-3 text-[13px] font-medium transition-[background-color,color,box-shadow] duration-200",
                    active === i ? "bg-blue-600 text-white shadow-[0_0_0_1px_rgba(96,165,250,0.5),0_8px_20px_-10px_rgba(59,130,246,0.8)]" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  )}
                >
                  <M className="h-4 w-4" aria-hidden="true" />
                  {ERP_MODULES[i].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={cn("mt-10 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12", mobileScroll && "mt-4")}>
          {/* Left: storytelling chapters (desktop) */}
          <div className="relative hidden lg:col-span-5 lg:block">
            {/* progress rail */}
            <div className="absolute bottom-[20vh] left-0 top-[20vh] w-px bg-slate-200" aria-hidden="true">
              <div
                className="w-px origin-top bg-blue-600 transition-transform duration-500 ease-out"
                style={{ height: "100%", transform: `scaleY(${(active + 1) / CHAPTERS.length})` }}
              />
            </div>
            {CHAPTERS.map((c, i) => (
              <article
                key={c.id}
                id={c.anchor}
                data-index={i}
                ref={(el) => {
                  chapterRefs.current[i] = el;
                }}
                className="flex min-h-[62vh] flex-col justify-center pl-10"
              >
                <ChapterText chapter={c} active={active === i} />
              </article>
            ))}
          </div>

          {/* Right: sticky product demo */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-[calc(50vh-260px)]">
              <div id="erp-demo-panel" role="tabpanel" aria-label={`${mod.label} demo`} className="relative">
                <AppWindow url={`erp.brg1.io / ${chapter.id}`} label={`Illustrative BridgeOne ERP ${mod.label} screen`}>
                  <div className={cn("h-[420px] sm:h-[480px]", mobileScroll && "h-[min(360px,42svh)] sm:h-[min(420px,46svh)]")}>
                    <DashboardShell
                      product="ERP"
                      accent={ERP_ACCENT}
                      modules={ERP_MODULES}
                      active={chapter.id}
                      onSelect={(id) => goTo(CHAPTERS.findIndex((c) => c.id === id))}
                      title={mod.title}
                      subtitle={mod.subtitle}
                    >
                      <div key={chapter.id} className="h-full">
                        <ErpModuleView id={chapter.id} />
                      </div>
                    </DashboardShell>
                  </div>
                </AppWindow>
                <div
                  key={`n-${chapter.id}`}
                  className="anim-toast pointer-events-none absolute -right-3 top-16 hidden items-start gap-2.5 rounded-md border border-[var(--line-soft)] bg-[var(--surface-float)] p-2.5 shadow-[var(--shadow-float)] backdrop-blur sm:flex xl:-right-8"
                  style={{ "--d": "450ms" } as React.CSSProperties}
                  aria-hidden="true"
                >
                  <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  <span className="leading-tight">
                    <span className="block text-[11px] font-medium text-slate-900">{NOTIFY[chapter.id][0]}</span>
                    <span className="mt-0.5 block font-mono text-[9.5px] text-slate-500">{NOTIFY[chapter.id][1]}</span>
                  </span>
                </div>
              </div>
              <div className={cn("mt-4 flex flex-wrap items-center justify-between gap-3", mobileScroll && "hidden")}>
                <DemoDataTag />
                <div className="hidden items-center gap-1.5 lg:flex" aria-hidden="true">
                  {CHAPTERS.map((c, i) => (
                    <span key={c.id} className={cn("h-1.5 rounded-full transition-all duration-500", active === i ? "w-6 bg-blue-600" : "w-1.5 bg-slate-300")} />
                  ))}
                </div>
              </div>

              {/* Mobile / tablet: active chapter text below the demo */}
              <div className={cn("mt-8 lg:hidden", mobileScroll && "mt-4")} aria-live="polite">
                <ChapterText key={mobileScroll ? chapter.id : undefined} chapter={chapter} active compact={mobileScroll} />
              </div>
            </div>
          </div>
        </div>
        </div>
        </div>
        {mobileScroll ? (
          <div className="mt-6 flex justify-center">
            <DemoDataTag />
          </div>
        ) : null}

        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row lg:mt-4">
          <DemoButton interest="BridgeOne ERP" source="ERP showcase">
            Book an ERP demo
          </DemoButton>
          <Link href="/products/erp" className="btn btn-secondary">
            Explore BridgeOne ERP
          </Link>
        </div>
      </div>
    </section>
  );
}

function ChapterText({ chapter, active, compact = false }: { chapter: (typeof CHAPTERS)[number]; active: boolean; compact?: boolean }) {
  return (
    <div className={cn("transition-opacity duration-500", active ? "opacity-100" : "opacity-35", compact && "anim-rise")} style={compact ? { animationDuration: "420ms" } : undefined}>
      <h3 className={cn("text-2xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-[28px]", compact && "text-xl sm:text-2xl")}>{chapter.title}</h3>
      <p className={cn("mt-3 text-[15.5px] leading-relaxed text-slate-600", compact && "mt-1.5 line-clamp-3 text-[14px]")}>{chapter.body}</p>
      <ul className={cn("mt-5 space-y-2", compact && "hidden")}>
        {chapter.points.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-[14.5px] text-slate-700">
            <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-sm bg-blue-50 text-blue-600">
              <Check className="h-3 w-3" aria-hidden="true" />
            </span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
