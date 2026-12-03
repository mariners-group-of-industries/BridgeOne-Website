"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const DOMAINS = [
  { id: "erp", name: "BridgeOne ERP", duration: "4 – 8 Weeks", focus: "Accounting, HR, payroll, inventory, procurement" },
  { id: "crm", name: "BridgeOne CRM", duration: "2 – 4 Weeks", focus: "Lead tracking, pipelines, follow-ups, team conversion" },
  { id: "web", name: "Custom Web Portal", duration: "2 – 5 Weeks", focus: "Next.js App Router, PostgreSQL, role-based access" },
  { id: "mobile", name: "Mobile App", duration: "5 – 8 Weeks", focus: "Cross-platform mobile workflows & API integration" },
];

export function ServiceEstimator() {
  const [selectedId, setSelectedId] = useState("erp");
  const current = DOMAINS.find((d) => d.id === selectedId) ?? DOMAINS[0];

  return (
    <section id="estimator" className="cv-auto border-t border-slate-200 bg-[#F8FAFC] py-14 sm:py-20">
      <div className="container-enterprise">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="mb-6 space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Preview Typical Implementation Scope
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {DOMAINS.map((d) => {
              const active = d.id === selectedId;
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(d.id)}
                  className={`rounded-lg border px-4 py-3 text-left text-xs font-semibold transition-colors cursor-pointer ${active ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300"
                    }`}
                >
                  {d.name}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-6 text-slate-900 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Typical Timeline: {current.duration}
              </div>
              <div className="mt-1 text-lg font-semibold text-slate-900">{current.name}</div>
              <p className="mt-1 text-sm text-slate-600">{current.focus}</p>
            </div>
            <Button asChild>
              <Link href={`/contact?service=${encodeURIComponent(current.name)}`}>Request Scope</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
