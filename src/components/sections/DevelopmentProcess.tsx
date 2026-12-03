"use client";

import { useState } from "react";
import { COMPANY_INFO, METHODOLOGY_STEPS } from "@/data/companyData";

export function DevelopmentProcess() {
  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <section id="methodology" aria-labelledby="methodology-heading" className="bg-white py-16 text-[#0A0A0F] sm:py-24">
      <div className="container-enterprise">
        <div className="mb-12 max-w-2xl space-y-3">
          <h2 id="methodology-heading" className="section-heading text-[#0A0A0F]">
            A process built for results
          </h2>
          <p className="text-base leading-relaxed text-slate-600">
            Clear milestones, constant communication, and disciplined engineering from discovery through long-term
            evolution.
          </p>
        </div>

        {/* Seamless AIFusionX bordered 5-column step grid with violet active bottom accent */}
        <ol className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {METHODOLOGY_STEPS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <li key={item.step} className="flex">
                <button
                  type="button"
                  aria-current={isSelected ? "step" : undefined}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full flex-col justify-between p-6 text-left transition-colors cursor-pointer ${isSelected
                    ? "border-b-[3px] border-b-violet-600 bg-slate-50/90"
                    : "bg-white hover:bg-slate-50/60"
                    }`}
                >
                  <div>
                    <div className="border-b border-slate-100 pb-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                      Step {item.step}
                    </div>
                    <h3 className="mt-5 text-xl font-medium tracking-tight text-[#0A0A0F]">{item.title}</h3>
                    <p className="mt-8 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </div>
                  <div className="mt-5 text-xs font-medium text-violet-700">{item.deliverable}</div>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 text-center text-sm text-slate-700">
          <span>Prefer to talk first? </span>
          <a href={COMPANY_INFO.phoneHref} className="font-semibold text-violet-700 underline underline-offset-4 hover:text-violet-900">
            {COMPANY_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
