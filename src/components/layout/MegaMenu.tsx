"use client";

import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/productsData";

interface MegaMenuProps {
  pathname: string;
  onClose: () => void;
  darkSurface?: boolean;
}

export function MegaMenu({ pathname, onClose }: MegaMenuProps) {
  return (
    <div
      role="region"
      aria-label="BridgeOne products menu"
      className="absolute left-1/2 top-full z-[60] w-[min(92vw,760px)] -translate-x-1/2 pt-3 animate-in fade-in slide-in-from-top-2 duration-150"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-[var(--shadow-menu)]">
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="text-xs font-semibold text-slate-900">BridgeOne Platforms</span>
          <Link
            href="/products"
            onClick={onClose}
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-violet-700"
          >
            <span>All Products</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PRODUCTS.map((product) => {
            const href = `/products/${product.slug}`;
            const active = pathname === href;
            const logoFile =
              product.slug === "erp" || product.slug === "crm"
                ? "/app-icon.png"
                : product.logoSrc;

            return (
              <Link
                key={product.slug}
                href={href}
                onClick={onClose}
                className={`group flex items-start gap-4 rounded-xl border p-3.5 transition-colors ${active
                  ? "border-blue-600/40 bg-blue-50/70"
                  : "border-slate-200/80 bg-slate-50/60 hover:border-blue-200 hover:bg-blue-50/40"
                  }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border p-1.5 ${product.slug === "marine-shadi"
                    ? "border-rose-500/30 bg-[#E11D48]"
                    : "border-slate-200 bg-white"
                    }`}
                >
                  <Image
                    src={logoFile}
                    alt=""
                    width={40}
                    height={40}
                    className="h-full w-full object-contain"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold tracking-tight text-slate-900 group-hover:text-blue-700">
                      {product.name}
                    </span>
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: product.accentHex }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{product.tagline}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
