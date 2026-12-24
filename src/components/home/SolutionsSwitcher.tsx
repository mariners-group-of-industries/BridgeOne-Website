"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Briefcase, Building2, Check, Factory, Ship, Store, Truck } from "@/components/ui/glyphs";
import { INDUSTRIES } from "@/data/solutionsData";
import { AppWindow, DemoDataTag, SectionHeader } from "@/components/ui/primitives";
import { IndustryPreview } from "@/components/demo/IndustryPreview";
import { DemoButton } from "@/components/site/DemoModal";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const ICONS = { Factory, Store, Truck, Building2, Ship, Briefcase } as const;

export function SolutionsSwitcher() {
  const [idx, setIdx] = useState(0);
  const uid = useId();
  const ind = INDUSTRIES[idx];

  const select = (i: number) => {
    setIdx(i);
    track("industry_select", { industry: INDUSTRIES[i].slug });
  };

  return (
    <section aria-labelledby="sol-heading" className="env env-eco section-y">
      <div className="container-site">
        <SectionHeader
          id="sol-heading"
          eyebrow="Business solutions"
          title={
            <>
              Built around the way
              <br />
              <span className="text-blue-600">your business works.</span>
            </>
          }
          description="BridgeOne ERP, CRM and custom engineering combined for the operating realities of each industry."
        />

        <div
          role="tablist"
          aria-label="Industries"
          className="scrollbar-none mx-auto mt-8 flex max-w-full gap-1 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1 shadow-[var(--shadow-card-rest)] lg:w-fit"
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            const next = (idx + (e.key === "ArrowRight" ? 1 : -1) + INDUSTRIES.length) % INDUSTRIES.length;
            select(next);
            document.getElementById(`${uid}-tab-${next}`)?.focus();
          }}
        >
          {INDUSTRIES.map((i, n) => {
            const Icon = ICONS[i.icon];
            return (
              <button
                key={i.slug}
                id={`${uid}-tab-${n}`}
                role="tab"
                type="button"
                tabIndex={idx === n ? 0 : -1}
                aria-selected={idx === n}
                aria-controls={`${uid}-panel`}
                onClick={() => select(n)}
                className={cn(
                  "flex min-h-[40px] shrink-0 items-center gap-2 rounded-xl px-3.5 text-[13.5px] font-medium transition-colors duration-200",
                  idx === n ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {i.shortName}
              </button>
            );
          })}
        </div>

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${idx}`} className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div key={ind.slug} className="anim-rise lg:col-span-5">
            <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-[28px]">{ind.headline}</h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">{ind.summary}</p>

            <div className="mt-6 space-y-2.5">
              {ind.modules.map((m) => (
                <div key={m.name} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
                  <span
                    className={cn(
                      "mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold",
                      m.product === "ERP" ? "bg-blue-50 text-blue-700" : m.product === "CRM" ? "bg-teal-50 text-teal-700" : m.product === "HRM" ? "bg-indigo-50 text-indigo-700" : "bg-slate-100 text-slate-700"
                    )}
                  >
                    {m.product === "Service" ? "SVC" : m.product}
                  </span>
                  <div>
                    <p className="text-[14.5px] font-medium text-slate-900">{m.name}</p>
                    <p className="text-[13.5px] text-slate-600">{m.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <DemoButton interest={ind.ctaService} source={`Solutions · ${ind.shortName}`}>
                Book a demo for {ind.shortName.toLowerCase()}
              </DemoButton>
              <Link href={`/solutions/${ind.slug}`} className="btn btn-secondary group">
                Explore solution
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AppWindow url={`erp.brg1.io / ${ind.slug}`} label={`Illustrative dashboard preview for ${ind.name}`}>
              <div key={ind.slug} className="h-[320px] sm:h-[340px]">
                <IndustryPreview industry={ind} />
              </div>
            </AppWindow>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <DemoDataTag />
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-slate-500">
                {ind.challenges.map((c) => (
                  <li key={c.title} className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    Solves: {c.title.toLowerCase()}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
