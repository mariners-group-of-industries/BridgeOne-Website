"use client";

import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/productsData";

export function CaseStudyGallery() {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {PRODUCTS.map((product) => {
        const shot = product.screenshots[0];
        return (
          <article
            key={product.slug}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div>
              <div className="relative aspect-[1440/1000] w-full bg-slate-100">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  loading="eager"
                  quality={80}
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover object-top"
                />
              </div>
              <div className="space-y-3 p-6">
                <span
                  className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  style={{
                    backgroundColor: `${product.accentHex}14`,
                    color: product.accentHex,
                  }}
                >
                  {product.category}
                </span>
                <h2 className="text-2xl font-semibold text-slate-900">{product.name}</h2>
                <p className="text-sm leading-relaxed text-slate-600">{product.overview}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 border-t border-slate-100 p-6 pt-4">
              <Link href={`/products/${product.slug}`} className="btn btn-primary min-h-[2.5rem] text-xs">
                {product.primaryCtaLabel}
              </Link>
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary min-h-[2.5rem] text-xs"
              >
                Visit {product.domainLabel}
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
