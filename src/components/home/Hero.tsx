import Link from "next/link";

import { DemoButton } from "@/components/site/DemoModal";
import { HeroStage } from "./HeroStage";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="env env-hero env-grid relative -mt-[68px] overflow-hidden pt-[68px]">
      {/* 1. Atmospheric lighting: midnight base, dashboard glow, indigo key light, grid, vignette */}
      <div className="anim-fade pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div data-hero-glow className="env-orb left-1/2 top-[38%] h-[46rem] w-[min(78rem,140vw)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(37,99,235,0.38),rgba(37,99,235,0.08)_55%,transparent)]" />
        <div className="env-orb right-[-14rem] top-[-12rem] h-[36rem] w-[36rem] bg-[radial-gradient(closest-side,rgba(79,70,229,0.35),transparent)] [animation-delay:-6s]" />
        <div className="env-hero-vignette absolute inset-0" />
      </div>

      <div className="container-site relative pt-12 sm:pt-16 lg:pt-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <h1 id="hero-heading" className="t-hero !font-light text-slate-900">
            <span className="hero-line" style={{ "--d": "60ms" } as React.CSSProperties}>One platform.</span>
            <span className="hero-line text-blue-600" style={{ "--d": "160ms" } as React.CSSProperties}>Limitless business possibilities.</span>
          </h1>

          <p className="t-lead anim-rise mt-5 max-w-2xl text-slate-600" style={{ "--d": "80ms" } as React.CSSProperties}>
            ERP, CRM and custom software that connects your entire business.
          </p>

          <div className="anim-rise mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center" style={{ "--d": "160ms" } as React.CSSProperties}>
            <Link href="/products" className="btn btn-primary group h-12 px-6">
              Explore our products
            </Link>
            <DemoButton variant="secondary" source="Hero" className="btn-orbit h-12 px-6">
              Book a demo
            </DemoButton>
          </div>
        </div>

        <HeroStage />
      </div>
    </section>
  );
}
