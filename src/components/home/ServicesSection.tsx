"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Check, Cloud, Database, GitBranch, Mail, MonitorSmartphone, Server, ShoppingCart, Smartphone, Zap } from "@/components/ui/glyphs";
import { SectionHeader } from "@/components/ui/primitives";
import { useInView } from "@/lib/motion";
import { cn } from "@/lib/utils";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function ServicesSection() {
  return (
    <section aria-labelledby="svc-heading" className="env env-services env-grid section-y">
      <div className="container-site">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            align="left"
            id="svc-heading"
            eyebrow="Technology services"
            title={
              <>
                Beyond software.
                <br />
                <span className="text-blue-600">We build digital possibilities.</span>
              </>
            }
            description="The engineering team behind BridgeOne's own platforms builds custom software, web and mobile products for clients."
          />
          <Link href="/services" className="btn btn-secondary group shrink-0">
            All services
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <ServiceCard className="lg:col-span-7" href="/services/website-development" title="Website development" body="Corporate platforms, portals and landing pages engineered for speed, accessibility and technical SEO." visual={<WebVisual />} />
          <ServiceCard className="lg:col-span-5" href="/services/mobile-app-development" title="Mobile app development" body="Cross-platform apps for customers and field teams, synchronised with your web systems." visual={<MobileVisual />} />
          <ServiceCard className="lg:col-span-4" href="/services/custom-software-development" title="Custom software" body="Purpose-built systems modelled on your own business rules." visual={<ArchitectureVisual />} />
          <ServiceCard className="lg:col-span-4" href="/services/erp-crm-software" title="Business automation" body="Approvals, notifications and reporting that run without manual chasing." visual={<AutomationVisual />} />
          <ServiceCard className="lg:col-span-4" href="/services/pos-inventory-solutions" title="POS, inventory & commerce" body="Counter billing, catalogues and multi-outlet stock in one flow." visual={<CommerceVisual />} />
          <ServiceCard
            className="md:col-span-2 lg:col-span-12"
            href="/services/cloud-hosting-deployment"
            title="Cloud, hosting & system integration"
            body="Managed VPS deployment, CI/CD pipelines, backups and integration of the systems you already run — the infrastructure our own platforms run on."
            visual={<CloudVisual />}
            horizontal
          />
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ title, body, href, visual, className, horizontal = false }: { title: string; body: string; href: string; visual: ReactNode; className?: string; horizontal?: boolean }) {
  const [ref, inView] = useInView<HTMLElement>({ once: true });
  return (
    <article
      ref={ref}
      data-inview={inView}
      data-reveal=""
      className={cn("card card-interactive group relative flex overflow-hidden rounded-3xl", horizontal ? "flex-col lg:flex-row" : "flex-col", className)}
    >
      <div className={cn("relative overflow-hidden bg-slate-50 bg-tech-grid-subtle", horizontal ? "h-[200px] lg:order-2 lg:h-auto lg:w-1/2" : "h-[210px]")} aria-hidden="true">
        {visual}
      </div>
      <div className={cn("flex flex-col p-6", horizontal && "lg:w-1/2 lg:justify-center lg:p-10")}>
        <h3 className="t-card text-slate-900">
          <Link href={href} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{body}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-blue-700">
          Learn more
        </span>
      </div>
    </article>
  );
}

/* Website: browser assembling + responsive previews */
export function WebVisual() {
  return (
    <div className="absolute inset-0 flex items-end justify-center gap-3 px-6 pb-0 pt-6">
      <div className="anim-rise w-[62%] rounded-t-xl border border-b-0 border-slate-200 bg-white shadow-[var(--shadow-window)]" style={d(0)}>
        <div className="flex gap-1 border-b border-slate-100 px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        </div>
        <div className="space-y-2 p-3">
          <div className="anim-grow-x h-2 w-1/3 rounded bg-slate-900" style={d(200)} />
          <div className="anim-grow-x h-4 w-4/5 rounded bg-blue-600" style={d(320)} />
          <div className="anim-grow-x h-1.5 w-3/5 rounded bg-slate-200" style={d(440)} />
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="anim-rise h-10 rounded-md border border-slate-200 bg-slate-50" style={d(560 + i * 90)} />
            ))}
          </div>
        </div>
      </div>
      <div className="anim-rise mb-0 w-[20%] rounded-t-lg border border-b-0 border-slate-200 bg-white p-1.5 shadow-sm" style={d(700)}>
        <div className="h-1.5 w-1/2 rounded bg-slate-900" />
        <div className="mt-1.5 h-3 rounded bg-blue-600" />
        <div className="mt-1.5 h-8 rounded bg-slate-100" />
      </div>
      <div className="anim-rise w-[11%] rounded-t-lg border border-b-0 border-slate-200 bg-white p-1 shadow-sm" style={d(820)}>
        <div className="mx-auto mb-1 h-0.5 w-3 rounded bg-slate-300" />
        <div className="h-2 rounded bg-blue-600" />
        <div className="mt-1 h-6 rounded bg-slate-100" />
      </div>
      <MonitorSmartphone className="absolute right-4 top-4 h-4 w-4 text-slate-400" />
    </div>
  );
}

/* Mobile: phone with screens transitioning */
export function MobileVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-4">
      <div className="anim-float relative h-[170px] w-[88px] rounded-[18px] border-[3px] border-slate-900 bg-white p-1.5 shadow-[var(--shadow-window)]" style={d(0)}>
        <div className="mx-auto mb-1.5 h-1 w-6 rounded bg-slate-900" />
        <div className="relative h-[140px] overflow-hidden rounded-xl bg-slate-50">
          <div className="flex h-full w-[300%] transition-transform duration-700 group-hover:-translate-x-1/3">
            <div className="w-1/3 space-y-1.5 p-1.5">
              <div className="h-2 w-2/3 rounded bg-slate-900" />
              <div className="h-12 rounded-lg bg-blue-600" />
              <div className="h-5 rounded bg-white" />
              <div className="h-5 rounded bg-white" />
            </div>
            <div className="w-1/3 space-y-1.5 p-1.5">
              <div className="h-2 w-1/2 rounded bg-slate-900" />
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-1 rounded bg-white p-1">
                  <span className="h-3 w-3 rounded-full bg-teal-500" />
                  <span className="h-1 flex-1 rounded bg-slate-200" />
                </div>
              ))}
            </div>
            <div className="w-1/3 p-1.5" />
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {["Offline sync", "Push notifications", "Field orders"].map((t, i) => (
          <div key={t} className="anim-rise flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-medium text-slate-700 shadow-sm" style={d(300 + i * 120)}>
            <Smartphone className="h-3 w-3 text-blue-600" />
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Custom software: modular architecture */
export function ArchitectureVisual() {
  const nodes = [
    ["API", 50, 18],
    ["Auth", 18, 55],
    ["Billing", 50, 55],
    ["Reports", 82, 55],
    ["Database", 50, 88],
  ] as const;
  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {[
          [50, 18, 18, 55],
          [50, 18, 50, 55],
          [50, 18, 82, 55],
          [18, 55, 50, 88],
          [50, 55, 50, 88],
          [82, 55, 50, 88],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#93C5FD" strokeWidth="1" vectorEffect="non-scaling-stroke" className="flow-dash" />
        ))}
      </svg>
      {nodes.map(([l, x, y], i) => (
        <span
          key={l}
          className="anim-scale absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 font-mono text-[10px] font-semibold text-slate-700 shadow-sm"
          style={{ left: `${x}%`, top: `${y}%`, ...d(i * 100) }}
        >
          {l === "Database" ? <Database className="h-3 w-3 text-blue-600" /> : <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />}
          {l}
        </span>
      ))}
    </div>
  );
}

/* Automation: trigger → condition → actions */
export function AutomationVisual() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-6">
      <Node delay={0} icon={<Zap className="h-3 w-3 text-amber-500" />} label="Voucher submitted" tag="Trigger" />
      <Connector />
      <Node delay={200} icon={<GitBranch className="h-3 w-3 text-blue-600" />} label="Amount > BDT 1,00,000" tag="Condition" />
      <Connector />
      <div className="flex gap-2">
        <Node delay={400} icon={<Check className="h-3 w-3 text-emerald-600" />} label="Route to finance" tag="Action" small />
        <Node delay={500} icon={<Mail className="h-3 w-3 text-teal-600" />} label="Notify head" tag="Action" small />
      </div>
    </div>
  );
}

function Node({ icon, label, tag, delay, small = false }: { icon: ReactNode; label: string; tag: string; delay: number; small?: boolean }) {
  return (
    <div className={cn("anim-rise flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 shadow-sm", small ? "text-[10px]" : "text-[11px]")} style={d(delay)}>
      {icon}
      <span className="font-medium text-slate-800">{label}</span>
      <span className="rounded bg-slate-100 px-1 font-mono text-[9px] text-slate-500">{tag}</span>
    </div>
  );
}

function Connector() {
  return <span className="h-3 w-px bg-gradient-to-b from-slate-300 to-blue-400" />;
}

/* Commerce: catalogue → cart → order */
export function CommerceVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-2 px-5">
      <div className="anim-rise grid w-[38%] grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-white p-2 shadow-sm" style={d(0)}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="rounded-md bg-slate-50 p-1">
            <div className="h-6 rounded bg-slate-200" />
            <div className="mt-1 h-1 w-2/3 rounded bg-slate-300" />
          </div>
        ))}
      </div>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-300" />
      <div className="anim-rise w-[26%] rounded-xl border border-slate-200 bg-white p-2 text-center shadow-sm" style={d(250)}>
        <ShoppingCart className="mx-auto h-4 w-4 text-blue-600" />
        <p className="tabular mt-1 text-[10px] font-semibold">3 items</p>
        <p className="tabular text-[9px] text-slate-500">BDT 4,850</p>
      </div>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-300" />
      <div className="anim-scale w-[24%] rounded-xl border border-emerald-200 bg-emerald-50 p-2 text-center" style={d(500)}>
        <Check className="mx-auto h-4 w-4 text-emerald-600" />
        <p className="mt-1 text-[10px] font-semibold text-emerald-800">Order paid</p>
        <p className="text-[9px] text-emerald-700">Stock updated</p>
      </div>
    </div>
  );
}

/* Cloud: pipeline */
export function CloudVisual() {
  const steps = [
    [GitBranch, "git push"],
    [Check, "Tests"],
    [Server, "Build"],
    [Cloud, "Deploy"],
  ] as const;
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-2 px-6">
      {steps.map(([Icon, l], i) => (
        <div key={l} className="flex items-center gap-2">
          <div className="anim-rise flex flex-col items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm" style={d(i * 150)}>
            <Icon className={cn("h-4 w-4", i === 3 ? "text-emerald-600" : "text-blue-600")} />
            <span className="font-mono text-[10px] text-slate-600">{l}</span>
          </div>
          {i < steps.length - 1 ? (
            <svg width="28" height="2" className="overflow-visible" aria-hidden="true">
              <line x1="0" y1="1" x2="28" y2="1" stroke="#93C5FD" strokeWidth="1.5" className="flow-dash" />
            </svg>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/* Brand: identity system swatches */
export function BrandVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-4 px-6">
      <div className="anim-scale flex h-24 w-24 items-center justify-center rounded-2xl bg-slate-900 text-3xl font-bold text-white" style={d(0)}>
        Aa
      </div>
      <div className="space-y-2">
        <div className="flex gap-1.5">
          {["#2563EB", "#0284C7", "#0F172A", "#E2E8F0"].map((c, i) => (
            <span key={c} className="anim-rise h-9 w-9 rounded-lg border border-slate-200" style={{ backgroundColor: c, ...d(200 + i * 90) }} />
          ))}
        </div>
        <div className="anim-grow-x h-2 w-40 rounded bg-slate-300" style={d(600)} />
        <div className="anim-grow-x h-2 w-28 rounded bg-slate-200" style={d(700)} />
      </div>
    </div>
  );
}

/* Video: editing timeline */
export function VideoVisual() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 px-8">
      {[
        ["#2563EB", [30, 22, 28]],
        ["#0284C7", [18, 40, 20]],
        ["#94A3B8", [60, 20]],
      ].map(([c, segs], r) => (
        <div key={r} className="flex gap-1">
          {(segs as number[]).map((w, i) => (
            <span key={i} className="anim-grow-x h-6 rounded-md" style={{ width: `${w}%`, backgroundColor: c as string, opacity: 0.85, ...d(r * 150 + i * 90) }} />
          ))}
        </div>
      ))}
      <div className="relative mt-1 h-px bg-slate-300">
        <span className="absolute -top-2 left-[42%] h-4 w-0.5 bg-rose-500" />
      </div>
    </div>
  );
}
