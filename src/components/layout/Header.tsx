"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "@/components/ui/glyphs";
import { DemoRequestModal } from "@/components/DemoRequestModal";
import { MegaMenu } from "./MegaMenu";
import { MobileNavigation } from "./MobileNavigation";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products", hasMega: true },
  { href: "/solutions", label: "Solutions" },
  { href: "/services", label: "Services" },
  { href: "/technologies", label: "Technologies" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [megaHovered, setMegaHovered] = useState(false);
  const [megaPinned, setMegaPinned] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  const navRef = useRef<HTMLDivElement>(null);
  const megaOpen = megaHovered || megaPinned;

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMegaHovered(false);
    setMegaPinned(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaHovered(false);
        setMegaPinned(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!megaOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMegaHovered(false);
        setMegaPinned(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [megaOpen]);

  return (
    <>
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[65] bg-slate-900/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Floating pill navigation bar styled cleanly over page content */}
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 lg:pt-4 pointer-events-none">
        <div
          ref={navRef}
          className={`pointer-events-auto relative mx-auto max-w-[82rem] rounded-full border bg-white/95 text-slate-900 backdrop-blur-md transition-shadow duration-200 ${scrolled
            ? "border-slate-200 shadow-[0_12px_36px_-10px_rgba(15,23,42,0.16)]"
            : "border-slate-200/80 shadow-[var(--shadow-pill)]"
            }`}
        >
          <div className="flex h-[62px] items-center justify-between gap-4 pl-5 pr-2 sm:h-[66px] sm:pl-6">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-2 focus-visible:outline-violet-600"
              aria-label="BridgeOne home"
            >
              <Image
                src="/brand/logo-color.png"
                alt="BridgeOne"
                width={175}
                height={36}
                preload
                className="h-7 w-auto object-contain sm:h-8"
              />
            </Link>

            <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);

                if (item.hasMega) {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setMegaHovered(true)}
                      onMouseLeave={() => setMegaHovered(false)}
                    >
                      <button
                        type="button"
                        aria-expanded={megaOpen}
                        aria-haspopup="true"
                        onClick={() => setMegaPinned((prev) => !prev)}
                        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                          active || megaOpen
                            ? "bg-violet-50 text-violet-700"
                            : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-950"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>

                      {megaOpen && (
                        <MegaMenu
                          pathname={pathname}
                          onClose={() => {
                            setMegaHovered(false);
                            setMegaPinned(false);
                          }}
                        />
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${active
                      ? "bg-violet-50 text-violet-700"
                      : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-950"
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="inline-flex h-[48px] items-center gap-2.5 rounded-full bg-[#0A0A0F] px-5 text-sm font-medium text-white transition-all hover:bg-violet-950 cursor-pointer"
              >
                <span>Request a Demo</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 lg:hidden">
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="inline-flex h-10 items-center rounded-full bg-[#0A0A0F] px-3.5 text-xs font-medium text-white cursor-pointer"
              >
                Demo
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                className="flex h-10 w-10 items-center justify-center rounded-full text-slate-800 transition-colors hover:bg-slate-100 cursor-pointer"
              >
                {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
              </button>
            </div>
          </div>

          <MobileNavigation
            isOpen={mobileOpen}
            pathname={pathname}
            productsExpanded={mobileProductsOpen}
            onToggleProducts={() => setMobileProductsOpen((prev) => !prev)}
            onClose={() => setMobileOpen(false)}
            onOpenDemo={() => setDemoOpen(true)}
          />
        </div>
      </header>

      {demoOpen ? <DemoRequestModal isOpen onClose={() => setDemoOpen(false)} /> : null}
    </>
  );
}
