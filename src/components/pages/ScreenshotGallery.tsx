"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductScreenshot } from "@/data/productsData";
import { AppWindow } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

/** Real captures of the product's public pages, with tab switching. */
export function ScreenshotGallery({ shots, domain, accent }: { shots: ProductScreenshot[]; domain: string; accent: string }) {
  const desktop = shots.filter((s) => s.kind === "desktop");
  const mobile = shots.find((s) => s.kind === "mobile");
  const [idx, setIdx] = useState(0);
  const active = desktop[idx];

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      <div className="lg:col-span-9">
        <AppWindow url={domain}>
          <div className="relative aspect-[1440/1000] bg-slate-100">
            <Image key={active.src} src={active.src} alt={active.alt} fill sizes="(max-width: 1024px) 100vw, 900px" className="anim-fade object-cover object-top" />
          </div>
        </AppWindow>
        {desktop.length > 1 ? (
          <div role="tablist" aria-label="Screenshots" className="mt-4 flex flex-wrap gap-2">
            {desktop.map((s, i) => (
              <button
                key={s.src}
                role="tab"
                type="button"
                aria-selected={i === idx}
                onClick={() => setIdx(i)}
                className={cn(
                  "min-h-[40px] rounded-xl border px-3.5 text-[13.5px] font-medium transition-colors",
                  i === idx ? "border-transparent text-white" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                )}
                style={i === idx ? { backgroundColor: accent } : undefined}
              >
                {s.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      {mobile ? (
        <figure className="mx-auto w-[220px] lg:col-span-3 lg:w-full">
          <div className="overflow-hidden rounded-[28px] border-[6px] border-slate-900 bg-slate-900 shadow-[var(--shadow-window)]">
            <div className="relative aspect-[780/1688]">
              <Image src={mobile.src} alt={mobile.alt} fill sizes="240px" className="object-cover object-top" />
            </div>
          </div>
          <figcaption className="mt-3 text-center text-[13px] text-slate-500">{mobile.label}</figcaption>
        </figure>
      ) : null}
    </div>
  );
}
