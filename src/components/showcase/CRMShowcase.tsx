"use client";

import { Pause, Play, RotateCcw } from "@/components/ui/glyphs";
import { useEffect, useRef, useState } from "react";
import { AppWindow, DemoDataTag, SectionHeader } from "@/components/ui/primitives";
import { CRM_STEPS, CRMPipelineDemo } from "@/components/demo/CRMPipeline";
import Link from "next/link";
import { DemoButton } from "@/components/site/DemoModal";
import { loadGsap, useAutoStep, useInView, useMediaQuery } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function CRMShowcase({ headingId = "crm-heading", eyebrow = "BridgeOne CRM" }: { headingId?: string; eyebrow?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const [paused, setPaused] = useState(false);
  // The journey is scroll-driven on every screen size (scrubs forward and backward);
  // phones pin a compact layout. Reduced motion: auto-playing showcase with manual controls.
  const scrollMode = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const desktop = useMediaQuery("(min-width: 1024px)");
  const [step, setStep] = useAutoStep(CRM_STEPS.length, 2600, inView && !paused && !scrollMode);
  const trackRef = useRef<HTMLDivElement>(null);
  const manualRef = useRef(false);
  const current = CRM_STEPS[step];

  useEffect(() => {
    if (!scrollMode || !trackRef.current) return;
    let kill: (() => void) | undefined;
    let cancelled = false;
    loadGsap().then(({ ScrollTrigger }) => {
      if (cancelled || !trackRef.current) return;
      const st = ScrollTrigger.create({
        trigger: trackRef.current,
        start: desktop ? "top 12%" : "top top+=76",
        end: desktop ? "bottom 88%" : "bottom bottom",
        onUpdate: (self) => {
          if (manualRef.current) return;
          setStep(Math.min(CRM_STEPS.length - 1, Math.floor(self.progress * CRM_STEPS.length)));
        },
        onLeave: () => (manualRef.current = false),
        onLeaveBack: () => (manualRef.current = false),
      });
      kill = () => st.kill();
    });
    return () => {
      cancelled = true;
      kill?.();
    };
  }, [scrollMode, desktop, setStep]);

  return (
    <section aria-labelledby={headingId} className="env env-crm section-y relative overflow-x-clip">
      <div className="pointer-events-none absolute right-[-12rem] top-24 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(closest-side,rgba(13,148,136,0.08),transparent)]" aria-hidden="true" />
      <div className="container-site relative">
        <SectionHeader
          id={headingId}
          eyebrow={eyebrow}
          title={
            <>
              Turn every opportunity
              <br />
              <span className="text-teal-700">into a stronger relationship.</span>
            </>
          }
          description="Follow one enquiry from first contact to closed deal — and see how ownership, follow-ups and reporting stay visible at every stage."
        />

        <div ref={trackRef} className={cn("mt-14", scrollMode && "h-[340vh] lg:h-[230vh]")}>
        <div ref={ref} className={cn("grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10", scrollMode && "sticky top-[76px] gap-5 lg:top-[12vh]")}>
          {/* Phones (scroll mode): the current step only, with a progress strip */}
          {scrollMode ? (
            <div className="lg:hidden">
              <div className="flex items-center justify-between">
                <p className="t-eyebrow text-slate-500">Customer journey</p>
                <span className="font-mono text-[11px] text-slate-500">
                  {step + 1} / {CRM_STEPS.length}
                </span>
              </div>
              <div key={step} className="anim-rise mt-3 flex items-start gap-3" style={{ animationDuration: "420ms" }}>
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-white">
                  <current.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-medium text-slate-900">{current.title}</span>
                  <span className="mt-0.5 block text-[13.5px] leading-relaxed text-slate-600">{current.body}</span>
                </span>
              </div>
              <div className="mt-3 flex gap-1" aria-hidden="true">
                {CRM_STEPS.map((s, i) => (
                  <span key={s.id} className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i <= step ? "bg-teal-600" : "bg-slate-200")} />
                ))}
              </div>
            </div>
          ) : null}

          {/* Journey steps */}
          <div className={cn("lg:col-span-4", scrollMode && "max-lg:hidden")}>
            <div className="flex items-center justify-between">
              <p className="t-eyebrow text-slate-500">Customer journey</p>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Play journey animation" : "Pause journey animation"}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep(0);
                    setPaused(false);
                    manualRef.current = false;
                  }}
                  aria-label="Restart journey"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <ol className="mt-4 space-y-1" aria-label="CRM journey steps">
              {CRM_STEPS.map((s, i) => {
                const Icon = s.icon;
                const isActive = i === step;
                const done = i < step;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      aria-current={isActive ? "step" : undefined}
                      onClick={() => {
                        setStep(i);
                        setPaused(true);
                        manualRef.current = true;
                      }}
                      className={cn(
                        "group relative flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-300",
                        isActive ? "bg-teal-50/70" : "hover:bg-slate-50"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300",
                          isActive ? "border-teal-600 bg-teal-600 text-white" : done ? "border-teal-200 bg-white text-teal-600" : "border-slate-200 bg-white text-slate-400"
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className={cn("block text-[14.5px] font-medium", isActive ? "text-slate-900" : "text-slate-600")}>{s.title}</span>
                        <span className={cn("grid transition-[grid-template-rows] duration-300", isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                          <span className="overflow-hidden text-[13.5px] leading-relaxed text-slate-600">{s.body}</span>
                        </span>
                      </span>
                      {isActive && !paused && inView ? (
                        <span className="absolute bottom-0 left-3 right-3 h-0.5 overflow-hidden rounded-full bg-teal-100" aria-hidden="true">
                          <span key={step} className="anim-grow-x block h-full bg-teal-600" style={{ animationDuration: "2600ms", animationTimingFunction: "linear" }} />
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Demo */}
          <div className="lg:col-span-8">
            <div className="relative">
              <AppWindow url="crm.brg1.io / pipeline" label={`Illustrative BridgeOne CRM pipeline. Current step: ${current.title}.`}>
                <div className={cn("h-[380px] sm:h-[440px]", scrollMode && "max-lg:h-[min(380px,48svh)]")}>
                  <CRMPipelineDemo step={step} />
                </div>
              </AppWindow>
              {/* contextual notification */}
              <div key={step} className="anim-toast absolute -bottom-5 right-4 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-[var(--shadow-modal)] sm:right-8" aria-hidden="true">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-600 text-white">
                  <current.icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-[13px] font-medium text-slate-800">{current.toast}</span>
              </div>
            </div>
            <div className={cn("mt-10 flex flex-wrap items-center justify-between gap-3", scrollMode && "max-lg:hidden")}>
              <DemoDataTag />
              <p className="sr-only" aria-live="polite">
                Step {step + 1} of {CRM_STEPS.length}: {current.title}
              </p>
              <div className="flex gap-2">
                <DemoButton interest="BridgeOne CRM" source="CRM showcase" size="sm">
                  Book a CRM demo
                </DemoButton>
                <Link href="/products/crm" className="btn btn-secondary btn-sm">
                  Explore BridgeOne CRM
                </Link>
              </div>
            </div>
          </div>
        </div>
        </div>
        {/* Phones (scroll mode): actions after the pinned journey */}
        {scrollMode ? (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 lg:hidden">
            <DemoDataTag />
            <div className="flex gap-2">
              <DemoButton interest="BridgeOne CRM" source="CRM showcase" size="sm">
                Book a CRM demo
              </DemoButton>
              <Link href="/products/crm" className="btn btn-secondary btn-sm">
                Explore BridgeOne CRM
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
