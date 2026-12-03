"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { CheckCircle2, ExternalLink } from "@/components/ui/glyphs";
import { PRODUCTS, type ProductSlug } from "@/data/productsData";

const EcosystemGradientCanvas = dynamic(
  () => import("@/components/three/EcosystemGradientCanvas").then((m) => m.EcosystemGradientCanvas),
  { ssr: false }
);

export function ProductEcosystem() {
  const [selectedSlug, setSelectedSlug] = useState<ProductSlug>("erp");
  const selected = PRODUCTS.find((p) => p.slug === selectedSlug) ?? PRODUCTS[0];

  return (
    <section id="ecosystem" aria-labelledby="ecosystem-heading" className="bg-white py-6 text-white">
      {/* Contrasting dark obsidian rounded stage matching AIFusionX & modern AI SaaS rhythm */}
      <div className="mx-auto max-w-[92rem] overflow-hidden rounded-[2.5rem] bg-[#050507] py-16 sm:py-24">
        <div className="container-enterprise">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <h2 id="ecosystem-heading" className="section-heading text-white">
                Built for your sector
              </h2>
              <p className="text-base text-slate-400">
                Four specialized software platforms tailored to real organizational and domain needs.
              </p>
            </div>
            <Link href="/products" className="btn btn-ghost-dark self-start lg:self-auto">
              <span>Explore All Platforms</span>
            </Link>
          </div>

          {/* Standard crisp SaaS product selector cards (unblurred framed preview + clear typography) */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product) => {
              const active = product.slug === selectedSlug;
              const shot = product.screenshots[0];
              return (
                <button
                  key={product.slug}
                  type="button"
                  onClick={() => setSelectedSlug(product.slug)}
                  aria-pressed={active}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${active
                    ? "border-violet-500 bg-[#12121D] ring-2 ring-violet-500/25 shadow-lg"
                    : "border-white/10 bg-[#0D0D14] hover:border-white/25 hover:bg-[#11111B]"
                    }`}
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-slate-100">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        loading="eager"
                        quality={75}
                        sizes="(max-width: 1024px) 50vw, 300px"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: product.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{product.category}</span>
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold text-white">{product.name}</h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {product.tagline}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-medium">
                    <span className={active ? "text-violet-300" : "text-slate-400 group-hover:text-white"}>
                      {active ? "Active Platform" : "Inspect Details"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive 3D Gradient Sculpture & Platform Details Card */}
          <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-[#0D0D14] p-6 sm:p-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07070C] lg:col-span-5">
              <EcosystemGradientCanvas accentHex={selected.accentHex} />
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-300">
                  {selected.category}
                </span>
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white"
                >
                  <span>{selected.domainLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <h3 className="text-2xl font-semibold text-white sm:text-3xl">{selected.name}</h3>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{selected.overview}</p>

              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {selected.verifiedCapabilities.map((cap) => (
                  <li
                    key={cap.title}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-slate-200"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: selected.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{cap.title}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href={`/products/${selected.slug}`} className="btn bg-white text-[#0A0A0F] hover:bg-slate-100">
                  <span>{selected.primaryCtaLabel}</span>
                </Link>
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-dark"
                >
                  <span>Open Live Platform</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs text-slate-500">
            * Every platform is engineered and operated for real organizational workflows with role-based governance.
          </p>
        </div>
      </div>
    </section>
  );
}
