"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { DemoRequestModal } from "@/components/DemoRequestModal";
import { HeroFallback } from "./HeroFallback";

const HeroScene = dynamic(() => import("./HeroScene").then((m) => m.HeroScene), {
  ssr: false,
  loading: () => <HeroFallback />,
});

export function HeroSection() {
  const [demoOpen, setDemoOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-stagger]", {
        y: 16,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="hero-heading"
      className="relative -mt-[78px] overflow-hidden bg-white pt-[78px] lg:-mt-[82px] lg:pt-[82px]"
    >
      {/* Full-bleed rounded hero frame inspired by AIFusionX & AI Hub */}
      <div className="relative flex min-h-[560px] items-center overflow-hidden rounded-b-[2rem] bg-[#EFEBFD] pb-16 pt-16 sm:min-h-[620px] sm:pb-20 sm:pt-24 lg:min-h-[680px]">
        {/* Full-section 3D animated glossy prism & lavender-violet gradient */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <HeroScene />
        </div>

        {/* Left text contrast veil so typography reads razor-sharp over the 3D field */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#F9F8FE]/90 via-[#F6F4FE]/55 to-transparent"
        />

        {/* Bottom halftone dot fade texture */}
        <div
          aria-hidden="true"
          className="halftone-dots pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-24 opacity-80"
        />

        {/* Curved bottom-left white step cutout transition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-[3] hidden h-10 w-[18%] rounded-tr-[2rem] bg-white lg:block"
        />

        <div className="relative z-10 mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-14">
          <div className="max-w-5xl space-y-7">
            <h1
              id="hero-heading"
              data-hero-stagger
              className="text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-[#0A0A0F] sm:text-5xl lg:text-[4rem] xl:text-[4.35rem]"
            >
              Engineering Digital Solutions.{" "}
              <span className="block bg-gradient-to-r from-violet-700 via-indigo-600 to-blue-600 bg-clip-text text-transparent">
                Empowering Real Businesses.
              </span>
            </h1>

            <div data-hero-stagger className="flex flex-wrap items-center gap-3.5 pt-2">
              <a href="#featured-products" className="btn btn-primary h-12 px-6 text-sm sm:text-base">
                <span>Explore Our Products</span>
              </a>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="btn btn-secondary h-12 px-6 text-sm sm:text-base"
              >
                Request a Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {demoOpen ? <DemoRequestModal isOpen onClose={() => setDemoOpen(false)} /> : null}
    </section>
  );
}
