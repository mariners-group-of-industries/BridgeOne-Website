"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, ExternalLink, Maximize2, X } from "@/components/ui/glyphs";
import { PRODUCTS, type ProductDefinition, type ProductScreenshot } from "@/data/productsData";
import { DemoRequestModal } from "@/components/DemoRequestModal";
import { Modal } from "@/components/ui/modal";

const PASTEL_SURFACES: Record<string, string> = {
  erp: "#E4D0FF",
  crm: "#BAE0FF",
  "biniyog-club": "#A7F3C0",
  "marine-shadi": "#FFD6E3",
};

export function ProductShowcase() {
  const [expandedShot, setExpandedShot] = useState<{
    product: ProductDefinition;
    shot: ProductScreenshot;
  } | null>(null);
  const [demoProduct, setDemoProduct] = useState<string | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const container = stackRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, idx) => {
        const nextCard = cards[idx + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: 0.94,
          y: -10,
          ease: "none",
          scrollTrigger: {
            trigger: nextCard,
            start: "top 82%",
            end: "top 18%",
            scrub: 0.6,
          },
        });
      });
    }, stackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="featured-products"
      aria-labelledby="featured-products-heading"
      className="bg-white py-16 text-[#0A0A0F] sm:py-24"
    >
      <div className="container-enterprise">
        <div className="mx-auto mb-14 max-w-2xl space-y-3 text-center">
          <h2 id="featured-products-heading" className="section-heading text-[#0A0A0F]">
            Four live platforms built for scale
          </h2>
          <p className="text-base leading-relaxed text-slate-600">
            Scroll through our four production software systems with verified capabilities and captured live interfaces.
          </p>
        </div>

        {/* Sticky scroll-stacking pastel product cards (matching AIFusionX ref-07 to ref-09) */}
        <div ref={stackRef} className="relative space-y-8 pb-6 lg:space-y-14">
          {PRODUCTS.map((product, index) => {
            const bgColor = PASTEL_SURFACES[product.slug] ?? "#E4D0FF";
            const desktopShot = product.screenshots.find((s) => s.kind === "desktop") ?? product.screenshots[0];
            const mobileShot = product.screenshots.find((s) => s.kind === "mobile");

            return (
              <article
                key={product.slug}
                data-stack-card
                aria-labelledby={`product-heading-${product.slug}`}
                style={{
                  backgroundColor: bgColor,
                  top: `${96 + index * 18}px`,
                }}
                className="origin-top rounded-[2rem] p-6 shadow-[0_-10px_38px_-14px_rgba(10,10,15,0.16)] will-change-transform sm:p-10 lg:sticky lg:p-12"
              >
                {/* Header strip inside pastel card */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-base font-semibold text-slate-900">{product.index}</span>
                    <span className="rounded-full bg-white/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-800">
                      {product.category}
                    </span>
                    <span className="rounded-full bg-white/60 px-3 py-1 text-[11px] font-medium text-slate-700">
                      {product.domainLabel}
                    </span>
                  </div>

                  <div
                    className={`inline-flex items-center rounded-xl px-3 py-1.5 shadow-xs ${product.logoSurface === "dark" ? "bg-[#E11D48]" : "bg-white"
                      }`}
                  >
                    <Image
                      src={product.logoSrc}
                      alt={product.logoAlt}
                      width={product.logoWidth}
                      height={product.logoHeight}
                      loading="eager"
                      className="h-6 w-auto object-contain"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  {/* Visual product frame */}
                  <div className="lg:col-span-6">
                    <div className="relative rounded-2xl border border-black/5 bg-white/75 p-3 shadow-md backdrop-blur-sm">
                      <div className="mb-2.5 flex items-center justify-between px-1.5 text-xs text-slate-600">
                        <a
                          href={product.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-slate-700 hover:text-slate-950"
                        >
                          {product.domainLabel}
                        </a>
                        <button
                          type="button"
                          onClick={() => setExpandedShot({ product, shot: desktopShot })}
                          className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-xs hover:bg-slate-50 cursor-pointer"
                        >
                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                          <span>Expand</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedShot({ product, shot: desktopShot })}
                        aria-label={`Expand ${product.name} desktop screenshot`}
                        className="relative block aspect-[1440/1000] w-full overflow-hidden rounded-xl bg-slate-100 text-left cursor-zoom-in"
                      >
                        <Image
                          src={desktopShot.src}
                          alt={desktopShot.alt}
                          fill
                          loading="eager"
                          quality={80}
                          sizes="(max-width: 1024px) 100vw, 600px"
                          className="object-cover object-top transition-transform duration-500 hover:scale-[1.015]"
                        />
                      </button>

                      {mobileShot && (
                        <button
                          type="button"
                          onClick={() => setExpandedShot({ product, shot: mobileShot })}
                          aria-label={`Expand ${product.name} mobile screenshot`}
                          className="mt-3 block w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-lg sm:absolute sm:-bottom-4 sm:right-4 sm:mt-0 sm:w-[128px] cursor-zoom-in"
                        >
                          <div className="relative aspect-[390/844] w-full overflow-hidden rounded-lg bg-slate-100">
                            <Image
                              src={mobileShot.src}
                              alt={mobileShot.alt}
                              fill
                              loading="eager"
                              quality={75}
                              sizes="130px"
                              className="object-cover object-top"
                            />
                          </div>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Narrative & Confirmed Highlights */}
                  <div className="space-y-6 lg:col-span-6">
                    <div>
                      <h3
                        id={`product-heading-${product.slug}`}
                        className="text-3xl font-semibold tracking-tight text-[#0A0A0F] sm:text-4xl"
                      >
                        {product.name}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-slate-800 sm:text-base">{product.tagline}</p>
                    </div>

                    <div className="space-y-4 border-l-2 border-slate-900/20 pl-4">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                          Overview
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-slate-800">{product.positioning}</p>
                      </div>

                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                          Confirmed Capabilities
                        </div>
                        <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {product.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs font-medium text-slate-900">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-800" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {product.authNote && (
                      <p className="rounded-xl bg-white/60 px-4 py-2.5 text-xs leading-relaxed text-slate-700">
                        {product.authNote}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link
                        href={`/products/${product.slug}`}
                        className="btn bg-white text-[#0A0A0F] shadow-sm hover:bg-slate-50"
                      >
                        <span>{product.primaryCtaLabel}</span>
                      </Link>

                      {product.secondaryCtaType === "demo" ? (
                        <button
                          type="button"
                          onClick={() => setDemoProduct(product.name)}
                          className="btn bg-[#0A0A0F] text-white hover:bg-slate-800"
                        >
                          {product.secondaryCtaLabel}
                        </button>
                      ) : (
                        <a
                          href={product.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn bg-[#0A0A0F] text-white hover:bg-slate-800"
                        >
                          <span>{product.secondaryCtaLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center sm:justify-start">
          <Link href="/products" className="btn btn-primary h-12 px-6">
            <span>View all platforms</span>
          </Link>
        </div>
      </div>

      {/* Accessible screenshot lightbox modal */}
      <Modal
        open={Boolean(expandedShot)}
        onClose={() => setExpandedShot(null)}
        label={expandedShot ? `${expandedShot.product.name} — ${expandedShot.shot.label}` : "Screenshot preview"}
        className="max-w-5xl"
      >
        {expandedShot && (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
              <div>
                <div className="text-sm font-semibold text-slate-900">{expandedShot.product.name}</div>
                <div className="text-xs text-slate-500">{expandedShot.shot.label}</div>
              </div>
              <button
                type="button"
                onClick={() => setExpandedShot(null)}
                aria-label="Close screenshot preview"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex max-h-[80vh] items-center justify-center bg-slate-100 p-4">
              <Image
                src={expandedShot.shot.src}
                alt={expandedShot.shot.alt}
                width={expandedShot.shot.width}
                height={expandedShot.shot.height}
                quality={85}
                className="max-h-[74vh] w-auto rounded-lg object-contain shadow-sm"
              />
            </div>
          </div>
        )}
      </Modal>

      {demoProduct ? (
        <DemoRequestModal isOpen onClose={() => setDemoProduct(null)} defaultSuite={demoProduct} />
      ) : null}
    </section>
  );
}
