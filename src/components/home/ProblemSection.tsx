"use client";

import { Icon3D } from "@/components/ui/Icon3D";
import type { Icon3DName } from "@/components/ui/icon3d-manifest";
import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  CalendarX2,
  ClipboardList,
  FileSpreadsheet,
  FileWarning,
  PackageX,
  UserX,
  UsersRound,
  type LucideIcon,
} from "@/components/ui/glyphs";
import { SectionHeader } from "@/components/ui/primitives";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";

interface Silo {
  icon: LucideIcon;
  title: string;
  issue: string;
  tag: string;
  /** desktop position (% of stage) */
  x: number;
  y: number;
  /** scattered offset (px) + rotation (deg) */
  dx: number;
  dy: number;
  r: number;
  tone: string;
}

const SILOS: Silo[] = [
  { icon: FileSpreadsheet, title: "Disconnected spreadsheets", issue: "Every department keeps its own version.", tag: "stock_v3_FINAL.xlsx", x: 2, y: 6, dx: -60, dy: -40, r: -6, tone: "#F59E0B" },
  { icon: CalendarX2, title: "Manual attendance", issue: "Registers re-typed before payroll.", tag: "register_march.pdf", x: 0, y: 44, dx: -90, dy: 10, r: 4, tone: "#F43F5E" },
  { icon: FileWarning, title: "Delayed financial reports", issue: "Month-end numbers arrive weeks late.", tag: "closing: day 18", x: 4, y: 80, dx: -50, dy: 50, r: -3, tone: "#F59E0B" },
  { icon: ClipboardList, title: "Repetitive approvals", issue: "Vouchers chased by phone and paper.", tag: "awaiting signature", x: 38, y: 0, dx: 0, dy: -70, r: 5, tone: "#A78BFA" },
  { icon: UserX, title: "Untracked sales leads", issue: "Enquiries lost in personal inboxes.", tag: "no owner · 9 days", x: 75, y: 6, dx: 60, dy: -40, r: 6, tone: "#F43F5E" },
  { icon: PackageX, title: "Inventory inconsistencies", issue: "Branch stock never matches head office.", tag: "Δ 312 units", x: 78, y: 44, dx: 90, dy: 0, r: -5, tone: "#F59E0B" },
  { icon: UsersRound, title: "Fragmented customer data", issue: "Sales and accounts see different histories.", tag: "3 records · 1 client", x: 73, y: 80, dx: 50, dy: 50, r: 3, tone: "#A78BFA" },
];

/** viewBox 1000×600 anchor points (card edge nearest the hub) */
const ANCHORS: [number, number][] = [
  [235, 85],
  [215, 315],
  [255, 530],
  [500, 105],
  [765, 85],
  [790, 315],
  [745, 530],
];

export function ProblemSection() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(min-width: 1024px)").matches) return;
    let revert: (() => void) | undefined;
    let cancelled = false;
    loadGsap().then(({ gsap }) => {
      const stage = stageRef.current;
      if (cancelled || !stage) return;
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-silo]");
        const paths = gsap.utils.toArray<SVGPathElement>("[data-link]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: stage, start: "top 75%", end: "center 45%", scrub: 0.8 },
        });
        tl.from(cards, {
          x: (i) => SILOS[i].dx,
          y: (i) => SILOS[i].dy,
          rotate: (i) => SILOS[i].r,
          opacity: 0.55,
          ease: "power2.out",
          stagger: 0.04,
        }, 0)
          .fromTo(paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", stagger: 0.05 }, 0.25)
          .fromTo("[data-hub-glow]", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, ease: "power2.out" }, 0.5)
          .fromTo("[data-hub]", { scale: 0.86 }, { scale: 1, ease: "power2.out" }, 0.5)
          .fromTo("[data-resolve]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, ease: "power2.out" }, 0.75);
      }, stage);
      revert = () => ctx.revert();
    });
    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section aria-labelledby="problem-heading" className="on-dark env env-subtle relative overflow-hidden py-20 lg:py-28">
      <div className="bg-obsidian-grid grid-fade-mask pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-site relative">
        <SectionHeader
          dark
          id="problem-heading"
          eyebrow="The problem"
          title={
            <>
              Disconnected systems.
              <br />
              <span className="text-white">Disconnected decisions.</span>
            </>
          }
          description="When finance, inventory, HR and sales each run on their own tools, leaders make decisions on numbers that are late, partial or contradictory."
        />

        {/* Desktop convergence stage */}
        <div ref={stageRef} className="relative mx-auto mt-16 hidden aspect-[1000/600] max-w-5xl lg:block">
          <svg viewBox="0 0 1000 600" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="link-grad" x1="0" x2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
            {ANCHORS.map(([x, y], i) => {
              const cx = 500;
              const cy = 315;
              const mx = (x + cx) / 2;
              return (
                <g key={i}>
                  <path d={`M${x},${y} C${mx},${y} ${mx},${cy} ${cx},${cy}`} fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
                  <path data-link d={`M${x},${y} C${mx},${y} ${mx},${cy} ${cx},${cy}`} fill="none" stroke="url(#link-grad)" strokeWidth="1.5" pathLength={1} strokeDasharray="1" strokeDashoffset="0" />
                </g>
              );
            })}
          </svg>

          {SILOS.map((s) => (
            <div key={s.title} data-silo className="absolute w-[23%]" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <SiloCard silo={s} />
            </div>
          ))}

          {/* Central BridgeOne hub */}
          <div className="absolute left-1/2 top-[52.5%] -translate-x-1/2 -translate-y-1/2">
            <div data-hub-glow className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.35),transparent)]" aria-hidden="true" />
            <div data-hub className="relative flex h-28 w-28 flex-col items-center justify-center rounded-3xl border border-blue-500/40 bg-[var(--band-hub)] shadow-[0_0_0_8px_rgba(37,99,235,0.08),0_20px_60px_-10px_rgba(37,99,235,0.5)]">
              <Image src="/app-icon.png" alt="" width={96} height={96} className="h-11 w-11" />
              <span className="mt-1.5 text-[11px] font-medium text-white">BridgeOne</span>
            </div>
          </div>
        </div>

        {/* Mobile / tablet: static list converging into the platform */}
        <div className="mx-auto mt-12 max-w-xl lg:hidden">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SILOS.map((s) => (
              <li key={s.title} data-reveal="">
                <SiloCard silo={s} />
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="h-10 w-px bg-gradient-to-b from-slate-700 to-blue-500" />
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/40 bg-[var(--band-hub)]">
              <Image src="/app-icon.png" alt="" width={64} height={64} className="h-8 w-8" />
            </span>
          </div>
        </div>

        <div data-resolve className="mt-12 text-center lg:mt-6">
          <p className="t-card text-white sm:text-2xl">
            Everything connected. <span className="text-blue-400">Everything under control.</span>
          </p>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-slate-400">
            BridgeOne brings operations, finance, people and customers into connected systems with one source of truth.
          </p>
        </div>
      </div>
    </section>
  );
}

const SILO_ICON: Record<string, Icon3DName> = {
  "Disconnected spreadsheets": "integrations/spreadsheet",
  "Manual attendance": "erp/attendance",
  "Delayed financial reports": "erp/reporting",
  "Repetitive approvals": "erp/approvals",
  "Untracked sales leads": "crm/leads",
  "Inventory inconsistencies": "erp/inventory",
  "Fragmented customer data": "crm/customers",
};

function SiloCard({ silo }: { silo: Silo }) {
  return (
    <div className="rounded-lg border border-white/10 bg-[var(--band-card)]/90 p-3.5 backdrop-blur-sm">
      <div className="flex items-start gap-3">
        <Icon3D name={SILO_ICON[silo.title] ?? "erp/overview"} size={34} className="-my-0.5 opacity-90 grayscale-[35%]" />
        <div className="min-w-0">
          <h3 className="text-[13.5px] font-medium leading-snug text-white">{silo.title}</h3>
          <p className="mt-0.5 text-[12px] leading-snug text-slate-400">{silo.issue}</p>
          <span className="mt-2 inline-block max-w-full truncate rounded-md border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
            {silo.tag}
          </span>
        </div>
      </div>
    </div>
  );
}
