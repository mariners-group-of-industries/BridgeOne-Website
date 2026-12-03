"use client";

import Link from "next/link";
import { ChevronDown } from "@/components/ui/glyphs";
import { PRODUCTS } from "@/data/productsData";

interface MobileNavigationProps {
  isOpen: boolean;
  pathname: string;
  productsExpanded: boolean;
  onToggleProducts: () => void;
  onClose: () => void;
  onOpenDemo: () => void;
  darkSurface?: boolean;
}

const MOBILE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Solutions" },
  { href: "/services", label: "Services" },
  { href: "/technologies", label: "Technologies" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function MobileNavigation({
  isOpen,
  pathname,
  productsExpanded,
  onToggleProducts,
  onClose,
  onOpenDemo,
}: MobileNavigationProps) {
  if (!isOpen) return null;

  return (
    <nav
      id="mobile-navigation"
      aria-label="Mobile navigation"
      className="relative z-[70] mx-2 mt-2 rounded-3xl border border-slate-200 bg-white px-4 py-5 text-slate-900 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 lg:hidden"
    >
      <div className="space-y-1">
        <Link
          href="/"
          onClick={onClose}
          aria-current={pathname === "/" ? "page" : undefined}
          className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium ${pathname === "/" ? "bg-blue-50 text-blue-700" : "hover:bg-slate-100"
            }`}
        >
          <span>Home</span>
        </Link>

        <div>
          <button
            type="button"
            onClick={onToggleProducts}
            aria-expanded={productsExpanded}
            className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium cursor-pointer ${pathname.startsWith("/products") ? "bg-blue-50 text-blue-700" : "hover:bg-slate-100"
              }`}
          >
            <span>Products</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${productsExpanded ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>

          {productsExpanded && (
            <div className="mt-1 space-y-1 pl-3">
              {PRODUCTS.map((product) => {
                const href = `/products/${product.slug}`;
                return (
                  <Link
                    key={product.slug}
                    href={href}
                    onClick={onClose}
                    className="flex min-h-[42px] items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-800 hover:bg-slate-100"
                  >
                    <span>{product.name}</span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: product.accentHex }}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
              <Link
                href="/products"
                onClick={onClose}
                className="flex min-h-[42px] items-center rounded-lg px-3 py-2 text-xs font-semibold text-blue-700"
              >
                View All Platforms
              </Link>
            </div>
          )}
        </div>

        {MOBILE_LINKS.slice(1).map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium ${active ? "bg-blue-50 text-blue-700" : "hover:bg-slate-100"
                }`}
            >
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenDemo();
          }}
          className="btn btn-primary w-full"
        >
          Request a Demo
        </button>
      </div>
    </nav>
  );
}
