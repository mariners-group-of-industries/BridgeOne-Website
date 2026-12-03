import type { ReactNode } from "react";
import { Check } from "@/components/ui/glyphs";
import { Breadcrumbs } from "@/components/ui/primitives";
import { COMPANY_INFO } from "@/data/companyData";
import { cn } from "@/lib/utils";

/** Inner page hero: grid canvas, breadcrumbs, H1, lead, actions and optional visual. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  description,
  actions,
  visual,
  align = "left",
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <section className="env env-hero env-grid relative -mt-[68px] overflow-hidden pt-[68px]">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="env-orb left-1/2 top-[-18rem] h-[36rem] w-[min(60rem,140vw)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(37,99,235,0.3),transparent)]" />
        <div className="env-orb right-[-12rem] top-[-10rem] h-[28rem] w-[28rem] bg-[radial-gradient(closest-side,rgba(79,70,229,0.28),transparent)] [animation-delay:-7s]" />
        <div className="env-hero-vignette absolute inset-0" />
      </div>
      <div className="container-site relative pb-14 pt-8 sm:pb-20 lg:pt-12">
        <Breadcrumbs items={crumbs} siteUrl={COMPANY_INFO.siteUrl} />
        <div className={cn("mt-10 grid grid-cols-1 items-center gap-12", visual ? "lg:grid-cols-12" : "", align === "center" && !visual && "text-center")}>
          <div className={cn(visual ? "lg:col-span-6" : "mx-auto max-w-3xl", align === "center" && !visual && "flex flex-col items-center")}>
            {eyebrow && typeof eyebrow !== "string" ? <div className="anim-rise mb-5">{eyebrow}</div> : null}
            <h1 className="t-hero text-slate-900">{title}</h1>
            {description ? (
              <p className="t-lead anim-rise mt-5 max-w-2xl text-slate-600" style={{ "--d": "80ms" } as React.CSSProperties}>
                {description}
              </p>
            ) : null}
            {actions ? (
              <div className={cn("anim-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap", align === "center" && !visual && "sm:justify-center")} style={{ "--d": "160ms" } as React.CSSProperties}>
                {actions}
              </div>
            ) : null}
          </div>
          {visual ? (
            <div className="anim-scale lg:col-span-6" style={{ "--d": "200ms" } as React.CSSProperties}>
              {visual}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function Section({
  children,
  tone = "white",
  className,
  id,
  labelledBy,
}: {
  children: ReactNode;
  tone?: "white" | "subtle" | "dark";
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "section-y relative",
        tone === "white" && "env env-base",
        tone === "subtle" && "env env-subtle",
        tone === "dark" && "on-dark env env-erp overflow-hidden",
        className
      )}
    >
      {tone === "dark" ? <div className="bg-obsidian-grid grid-fade-mask pointer-events-none absolute inset-0" aria-hidden="true" /> : null}
      <div className="container-site relative">{children}</div>
    </section>
  );
}

/** Problem → solution pairs, presented as a numbered editorial list (not a 3-col card grid). */
export function ProblemList({ items, accent = "#2563EB" }: { items: { title: string; description: string }[]; accent?: string }) {
  return (
    <ol className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((p, i) => (
        <li key={p.title} data-reveal="" className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 py-6 sm:grid-cols-[80px_1fr_1.4fr] sm:items-baseline">
          <span className="font-mono text-[13px]" style={{ color: accent }}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-[17px] font-semibold text-slate-900">{p.title}</h3>
          <p className="col-start-2 text-[15px] leading-relaxed text-slate-600 sm:col-start-3">{p.description}</p>
        </li>
      ))}
    </ol>
  );
}

/** Capability directory: two-column grid with check markers. */
export function CapabilityGrid({ items, accent = "#2563EB", dark = false }: { items: { title: string; description: string }[]; accent?: string; dark?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {items.map((c) => (
        <article key={c.title} data-reveal="" className={cn("flex gap-4 rounded-2xl border p-5 sm:p-6", dark ? "border-white/10 bg-white/[0.03]" : "border-slate-200 bg-white")}>
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `${accent}14`, color: accent }}>
            <Check className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className={cn("text-[16.5px] font-semibold", dark ? "text-white" : "text-slate-900")}>{c.title}</h3>
            <p className={cn("mt-1.5 text-[14.5px] leading-relaxed", dark ? "text-slate-400" : "text-slate-600")}>{c.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Methodology timeline used on services and about pages. */
export function ProcessTimeline({ steps }: { steps: { step: string; title: string; description: string; deliverable: string }[] }) {
  return (
    <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((s) => (
        <li key={s.step} data-reveal="" className="flex flex-col bg-white p-6">
          <span className="font-mono text-[12px] text-blue-700">{s.step}</span>
          <h3 className="mt-3 text-[17px] font-semibold text-slate-900">{s.title}</h3>
          <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">{s.description}</p>
          <p className="mt-auto pt-4 text-[12.5px] text-slate-500">
            <span className="font-semibold text-slate-700">Output:</span> {s.deliverable}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function TwoColHeader({ title, description, id }: { eyebrow?: string; title: ReactNode; description?: ReactNode; id?: string }) {
  return (
    <div data-reveal="" className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <h2 id={id} className="t-section text-slate-900">
          {title}
        </h2>
      </div>
      {description ? <p className="t-lead text-slate-600 lg:col-span-6 lg:col-start-7 lg:self-end">{description}</p> : null}
    </div>
  );
}
