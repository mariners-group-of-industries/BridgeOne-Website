"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { BellRing, CheckCircle2, Clock3, TriangleAlert, UserPlus } from "@/components/ui/glyphs";
import { AppWindow, DemoDataTag } from "@/components/ui/primitives";
import { DashboardShell } from "@/components/demo/DashboardShell";
import { ERP_ACCENT, ERP_MODULES, ErpOverview } from "@/components/demo/ERPModules";
import { Avatar, Ring } from "@/components/demo/charts";
import { loadGsap, prefersReducedMotion, useInView } from "@/lib/motion";
import { Icon3D } from "@/components/ui/Icon3D";
import type { Icon3DName } from "@/components/ui/icon3d-manifest";

const MODULE_CHIPS: { icon: Icon3DName; label: string; meta: string; x: number }[] = [
  { icon: "erp/finance", label: "Finance", meta: "Ledger synced", x: -405 },
  { icon: "erp/inventory", label: "Inventory", meta: "4 warehouses", x: -135 },
  { icon: "erp/hr", label: "HRM & payroll", meta: "386 present", x: 135 },
  { icon: "crm/pipeline", label: "CRM pipeline", meta: "12 open deals", x: 405 },
];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Hero product composition. Entrance is CSS-timed (grid → dashboard → KPIs →
 * charts → CRM cards → notifications → connectors). Scroll choreography
 * (perspective flattening + float parallax) is GSAP ScrollTrigger on separate
 * wrapper elements so the two engines never animate the same node. Phones get a
 * lighter version of the same scene (tilt flattens, dashboard grows, glow swells).
 */
export function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const [viewRef, inView] = useInView<HTMLDivElement>({ threshold: 0 });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    let revert: (() => void) | undefined;
    let cancelled = false;
    loadGsap().then(({ gsap }) => {
      if (cancelled || !stageRef.current) return;
      const ctx = gsap.context(() => {
        if (!desktop) {
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stageRef.current, start: "top 92%", end: "bottom 20%", scrub: 0.6 } })
            .fromTo(tiltRef.current, { rotateX: 12, scale: 0.92, y: 24 }, { rotateX: 0, scale: 1, y: 0, duration: 0.5 }, 0)
            .fromTo(glowRef.current, { opacity: 0.45, scale: 0.85 }, { opacity: 1, scale: 1.1, duration: 0.6 }, 0)
            .to(tiltRef.current, { scale: 0.97, y: -16, duration: 0.3 }, 0.7);
          return;
        }
        const chips = gsap.utils.toArray<HTMLElement>("[data-chip]", stageRef.current);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: stageRef.current, start: "top 80%", end: "bottom 15%", scrub: 0.7 },
        });
        // Stage 2 — product focus: dashboard moves forward and grows
        tl.fromTo(tiltRef.current, { rotateX: 14, scale: 0.94, y: 0 }, { rotateX: 6, scale: 1.02, y: -18, duration: 0.3 }, 0)
          .fromTo(leftRef.current, { y: 40, x: 0 }, { y: -30, x: -24, duration: 0.45 }, 0)
          .fromTo(rightRef.current, { y: 70, x: 0 }, { y: -20, x: 24, duration: 0.45 }, 0)
          // Stage 3 — interface expansion: perspective flattens fully
          .to(tiltRef.current, { rotateX: 0, scale: 1.04, y: -28, duration: 0.25 }, 0.3)
          .fromTo(glowRef.current, { opacity: 0.55, scale: 0.9 }, { opacity: 1, scale: 1.08, duration: 0.55 }, 0)
          // Stage 4 — ecosystem: modules separate out of the dashboard, connectors light up
          .fromTo(linesRef.current, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.42)
          .fromTo(
            chips,
            { x: 0, y: -60, scale: 0.7, opacity: 0 },
            { x: (i: number) => MODULE_CHIPS[i].x, y: 0, scale: 1, opacity: 1, duration: 0.3, stagger: 0.04, ease: "power2.out" },
            0.45
          )
          // Stage 5 — hand-off into the next section
          .to(tiltRef.current, { scale: 0.98, y: -48, duration: 0.25 }, 0.75)
          .to([leftRef.current, rightRef.current], { opacity: 0.35, duration: 0.25 }, 0.75);
      }, stageRef);
      revert = () => ctx.revert();
    });
    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <div
      ref={(el) => {
        stageRef.current = el;
        viewRef.current = el;
      }}
      data-paused={!inView}
      className="relative mx-auto mt-14 max-w-6xl pb-16 sm:mt-16 lg:mt-20 lg:pb-24 [perspective:1800px]"
    >
      {/* Localized blue glow behind the dashboard */}
      <div ref={glowRef} className="pointer-events-none absolute inset-x-[-10%] top-[8%] h-[80%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(37,99,235,0.35),transparent_70%)]" aria-hidden="true" />
      {/* Halftone band behind the product (reference-style texture) */}
      <div className="halftone pointer-events-none absolute inset-x-[-20%] bottom-0 h-56 opacity-25 [mask-image:linear-gradient(to_top,black,transparent)]" aria-hidden="true" />

      <div
        ref={tiltRef}
        className="relative origin-top lg:[transform:rotateX(14deg)_scale(0.95)] motion-reduce:!transform-none"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* 2. Main ERP dashboard */}
        <div className="anim-scale" style={d(200)}>
          <AppWindow
            url="erp.brg1.io / executive-overview"
            label="Illustrative BridgeOne ERP executive dashboard showing revenue, margin, receivables, attendance, branch performance and pending approvals."
            className="ring-1 ring-slate-900/[0.03]"
          >
            <div className="h-[380px] sm:h-[460px] lg:h-[540px]">
              <DashboardShell product="ERP" accent={ERP_ACCENT} modules={ERP_MODULES} active="overview" title="Executive overview" subtitle="All branches · consolidated">
                <ErpOverview base={500} />
              </DashboardShell>
            </div>
          </AppWindow>
        </div>

        {/* 7. Connection lines between floating modules and the core dashboard */}
        <svg viewBox="0 0 1152 580" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block" aria-hidden="true">
          <path d="M 70 470 C 140 470, 140 380, 230 380" fill="none" stroke="#0D9488" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="flow-dash anim-fade" style={d(1800)} />
          <path d="M 1080 150 C 1010 150, 1010 230, 930 230" fill="none" stroke="#2563EB" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="flow-dash anim-fade" style={d(1900)} />
          <path d="M 1100 420 C 1030 420, 1030 330, 960 330" fill="none" stroke="#0284C7" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="flow-dash anim-fade" style={d(2000)} />
        </svg>
      </div>

      {/* 5. Floating CRM pipeline (left) */}
      <div ref={leftRef} className="pointer-events-none absolute -left-10 bottom-28 hidden w-[250px] lg:block xl:-left-16">
        <div className="anim-float" style={d(0)}>
          <div className="anim-toast rounded-2xl border border-[var(--line-soft)] bg-[var(--surface-float)] p-3 shadow-[var(--shadow-modal)] backdrop-blur" style={d(1000)}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-semibold">
                BridgeOne <span className="text-teal-600">CRM</span>
              </span>
              <span className="text-[10px] text-slate-500">Pipeline</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                ["New", "Lakeside Retail", "TA", "#0284C7", 1100],
                ["Proposal", "Crescent Tex.", "SM", "#0D9488", 1220],
                ["Won", "Harbor Foods", "NR", "#2563EB", 1340],
              ].map(([col, name, ini, c, delay]) => (
                <div key={col as string} className="rounded-lg bg-slate-50 p-1.5">
                  <p className="mb-1 text-[9px] font-medium text-slate-500">{col}</p>
                  <div className="anim-toast rounded-md border border-slate-200 bg-white p-1.5" style={d(delay as number)}>
                    <p className="truncate text-[9.5px] font-medium">{name}</p>
                    <div className="mt-1 flex justify-end">
                      <Avatar initials={ini as string} color={c as string} size={14} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 6. Notifications + attendance (right) */}
      <div ref={rightRef} className="pointer-events-none absolute -right-10 top-16 hidden w-[250px] space-y-2.5 lg:block xl:-right-16">
        {[
          [CheckCircle2, "Voucher PV-1182 approved", "Finance · just now", "text-emerald-600", 1500],
          [TriangleAlert, "Low stock · Label roll 80mm", "Central WH · 2m", "text-amber-500", 1650],
          [UserPlus, "New lead assigned to Sadia M.", "CRM · 4m", "text-teal-600", 1800],
        ].map(([Icon, title, meta, color, delay]) => {
          const I = Icon as typeof BellRing;
          return (
            <div key={title as string} className="anim-toast flex items-start gap-2.5 rounded-xl border border-[var(--line-soft)] bg-[var(--surface-float)] p-2.5 shadow-[var(--shadow-window)] backdrop-blur" style={d(delay as number)}>
              <I className={`mt-0.5 h-4 w-4 shrink-0 ${color}`} aria-hidden="true" />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[11px] font-medium">{title as string}</p>
                <p className="mt-0.5 font-mono text-[9.5px] text-slate-500">{meta as string}</p>
              </div>
            </div>
          );
        })}
        <div className="anim-toast mt-16 flex items-center gap-3 rounded-2xl border border-[var(--line-soft)] bg-[var(--surface-float)] p-3 shadow-[var(--shadow-modal)] backdrop-blur" style={d(1950)}>
          <Ring value={94} size={48} stroke={6} color="#0284C7" delay={2000}>
            <span className="tabular text-[10px] font-semibold">94%</span>
          </Ring>
          <div className="leading-tight">
            <p className="text-[11px] font-medium">Attendance today</p>
            <p className="tabular mt-0.5 flex items-center gap-1 text-[10px] text-slate-500">
              <Clock3 className="h-3 w-3" aria-hidden="true" />
              386 of 412 checked in
            </p>
          </div>
        </div>
      </div>

      {/* Stage 4: business modules that separate from the dashboard (desktop) */}
      <div ref={linesRef} className="pointer-events-none relative hidden h-24 lg:block" aria-hidden="true">
        <svg viewBox="0 0 1152 96" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {MODULE_CHIPS.map((c) => (
            <path key={c.label} d={`M 576 0 C 576 40, ${576 + c.x} 30, ${576 + c.x} 58`} fill="none" stroke="rgba(96,165,250,0.55)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" className="flow-dash" />
          ))}
        </svg>
        {MODULE_CHIPS.map((c) => (
          <div key={c.label} data-chip className="absolute left-1/2 top-[52px] -ml-[96px] flex w-[192px] items-center gap-2.5 rounded-md border border-[var(--line-soft)] bg-[var(--surface-float)] p-2 pr-3 opacity-0 shadow-[var(--shadow-float)]">
            <Icon3D name={c.icon} size={30} />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[12px] font-medium text-slate-900">{c.label}</span>
              <span className="block truncate font-mono text-[10px] text-slate-500">{c.meta}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="relative mt-5 flex justify-center lg:mt-10">
        <DemoDataTag />
      </div>
    </div>
  );
}
