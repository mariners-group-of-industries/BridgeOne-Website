"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  ChevronDown,
  Factory,
  Menu,
  Ship,
  Store,
  Truck,
  X,
} from "@/components/ui/glyphs";
import { FUNCTION_NAV, PRIMARY_NAV, PRODUCT_NAV, RESOURCE_NAV, SERVICE_NAV } from "@/data/siteNav";
import { INDUSTRIES } from "@/data/solutionsData";
import { ProductMark } from "./ProductMark";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { DemoButton } from "./DemoModal";
import { cn } from "@/lib/utils";

type MenuKey = "products" | "solutions" | "services" | "resources";

const INDUSTRY_ICONS = { Factory, Store, Truck, Building2, Ship, Briefcase } as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const baseId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  const closeAll = useCallback((returnFocus = false) => {
    setOpenMenu((current) => {
      if (returnFocus && current) {
        document.getElementById(`${baseId}-trigger-${current}`)?.focus();
      }
      return null;
    });
  }, [baseId]);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll(true);
    };
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) closeAll();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [openMenu, closeAll]);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const hoverOpenedAt = useRef(0);
  const hoverOpen = (key: MenuKey) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMenu((m) => {
      if (m !== key) hoverOpenedAt.current = Date.now();
      return key;
    });
  };
  const hoverClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  };

  const isActive = (key: MenuKey) => pathname.startsWith(`/${key}`) || (key === "resources" && ["/portfolio", "/technologies"].some((p) => pathname.startsWith(p)));
  const solid = scrolled || openMenu !== null;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 h-[68px] pt-2.5"
    >
      <div className="container-site">
      <div
        className={cn(
          "flex h-[54px] items-center justify-between gap-4 rounded-full border pl-5 pr-2 transition-[background-color,border-color,box-shadow] duration-300 ease-[var(--ease-out-expo)] sm:gap-6",
          solid
            ? "border-[var(--line-soft)] bg-[var(--surface-nav)] shadow-[var(--shadow-float)] backdrop-blur-md"
            : "border-[var(--line-soft)] bg-[var(--surface-nav-idle)]"
        )}
      >
        <Link href="/" aria-label="BridgeOne home" className="flex shrink-0 items-center rounded-lg">
          <Image src="/brand/logo-color.png" alt="BridgeOne" width={720} height={148} priority className="only-light h-6 w-auto sm:h-7" />
          <Image src="/brand/logo-white.png" alt="BridgeOne" width={720} height={148} priority className="only-dark h-6 w-auto sm:h-7" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5" onMouseLeave={hoverClose}>
            {PRIMARY_NAV.map((item) =>
              "menu" in item && item.menu ? (
                <li key={item.label} onMouseEnter={() => hoverOpen(item.menu)}>
                  <button
                    id={`${baseId}-trigger-${item.menu}`}
                    type="button"
                    aria-expanded={openMenu === item.menu}
                    aria-controls={`${baseId}-panel-${item.menu}`}
                    onClick={() =>
                      setOpenMenu((m) => {
                        // A click right after hover-open keeps the panel open instead of toggling it shut.
                        if (m === item.menu && Date.now() - hoverOpenedAt.current < 400) return m;
                        return m === item.menu ? null : item.menu;
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        setOpenMenu(item.menu);
                        requestAnimationFrame(() =>
                          document.querySelector<HTMLElement>(`#${CSS.escape(`${baseId}-panel-${item.menu}`)} a`)?.focus()
                        );
                      }
                    }}
                    className={cn(
                      "relative flex h-10 items-center gap-1 rounded-full px-2.5 text-[14.5px] font-medium transition-colors xl:px-3.5",
                      openMenu === item.menu || isActive(item.menu) ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn("h-3.5 w-3.5 transition-transform duration-200", openMenu === item.menu && "rotate-180")}
                      aria-hidden="true"
                    />
                    {isActive(item.menu) ? <ActiveBar /> : null}
                  </button>
                </li>
              ) : (
                <li key={item.label} onMouseEnter={hoverClose}>
                  <Link
                    href={item.href!}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      "relative flex h-10 items-center rounded-full px-2.5 text-[14.5px] font-medium transition-colors xl:px-3.5",
                      pathname === item.href ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
                    )}
                  >
                    {item.label}
                    {pathname === item.href ? <ActiveBar /> : null}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link href="/products" className="btn btn-sm hidden rounded-full text-slate-700 xl:inline-flex hover:bg-[var(--hover-soft)] hover:text-slate-900">
            Explore Products
          </Link>
          <DemoButton size="sm" source="Header" className="rounded-full px-4">
            Book a Demo
          </DemoButton>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
        <ThemeToggle />
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-soft)] bg-[var(--hover-soft)] text-slate-800 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls={`${baseId}-mobile`}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
        </div>
      </div>
      </div>

      {/* Desktop mega menu panels */}
      <div className="hidden lg:block" onMouseEnter={() => openMenu && hoverOpen(openMenu)} onMouseLeave={hoverClose}>
        {(["products", "solutions", "services", "resources"] as MenuKey[]).map((key) => (
          <div
            key={key}
            id={`${baseId}-panel-${key}`}
            hidden={openMenu !== key}
            className="absolute inset-x-0 top-full"
          >
            <div className="container-site pt-2.5">
              <div className="anim-rise overflow-hidden rounded-lg border border-[var(--line-soft)] bg-[var(--surface-panel)] shadow-[var(--shadow-panel)]" style={{ animationDuration: "320ms" }}>
                {key === "products" ? <ProductsPanel /> : null}
                {key === "solutions" ? <SolutionsPanel /> : null}
                {key === "services" ? <ServicesPanel /> : null}
                {key === "resources" ? <ResourcesPanel /> : null}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile navigation drawer */}
      <div
        id={`${baseId}-mobile`}
        data-lenis-prevent
        hidden={!mobileOpen}
        className="fixed inset-x-0 bottom-0 top-[68px] z-50 overflow-y-auto border-t border-[var(--line-soft)] bg-[var(--surface-drawer)] lg:hidden"
      >
        <MobileNav />
      </div>
    </header>
  );
}

function ActiveBar() {
  return <span className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-blue-600" aria-hidden="true" />;
}

function ProductsPanel() {
  return (
    <div className="grid grid-cols-12">
      <div className="col-span-8 grid grid-cols-2 gap-1 p-3">
        {PRODUCT_NAV.map((p, i) => (
          <div key={p.slug} className={"group relative rounded-2xl p-4 transition-colors hover:bg-slate-50"}>
            <div className="flex items-start gap-3.5">
              <ProductMark slug={p.slug} size={40} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Link href={p.href} className="text-[15px] font-medium text-slate-900 after:absolute after:inset-0 after:rounded-2xl">
                    {p.label}
                  </Link>
                  {i < 3 ? <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-blue-700">Flagship</span> : null}
                </div>
                <p className="mt-1 text-[13px] leading-snug text-slate-600">{p.description}</p>
                <a
                  href={p.platformUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 mt-2 inline-flex min-h-6 items-center gap-1 font-mono text-[11px] text-slate-500 hover:text-blue-700"
                >
                  {p.platformUrl.replace("https://", "").replace("www.", "")}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="col-span-4 flex flex-col justify-between border-l border-slate-200 bg-slate-50/70 p-6">
        <div>
          <p className="text-[15px] leading-relaxed text-slate-700">
            Five live platforms engineered and operated by BridgeOne — from enterprise operations to community products.
          </p>
        </div>
        <Link href="/products" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800">
          View all products
        </Link>
      </div>
    </div>
  );
}

function SolutionsPanel() {
  return (
    <div className="grid grid-cols-12">
      <div className="col-span-7 p-3">
        <p className="t-eyebrow px-4 pb-1 pt-3 text-slate-500">By industry</p>
        <div className="grid grid-cols-2 gap-1">
          {INDUSTRIES.map((ind) => {
            const Icon = INDUSTRY_ICONS[ind.icon];
            return (
              <Link key={ind.slug} href={`/solutions/${ind.slug}`} className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[14px] font-medium text-slate-800">{ind.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="col-span-5 border-l border-slate-200 bg-slate-50/70 p-3">
        <p className="t-eyebrow px-4 pb-1 pt-3 text-slate-500">By business function</p>
        {FUNCTION_NAV.map((f) => (
          <Link key={f.label} href={f.href} className="block rounded-xl px-4 py-2.5 transition-colors hover:bg-white">
            <span className="block text-[14px] font-medium text-slate-800">{f.label}</span>
            <span className="block text-[12.5px] text-slate-500">{f.description}</span>
          </Link>
        ))}
        <Link href="/solutions" className="mx-4 mb-3 mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800">
          All solutions
        </Link>
      </div>
    </div>
  );
}

function ServicesPanel() {
  return (
    <div className="grid grid-cols-12">
      <div className="col-span-8 grid grid-cols-2 gap-1 p-3">
        {SERVICE_NAV.map((s) => (
          <Link key={s.href} href={s.href} className="group flex items-center justify-between rounded-xl px-4 py-3 text-[14px] font-medium text-slate-800 transition-colors hover:bg-slate-50">
            {s.label}
          </Link>
        ))}
      </div>
      <div className="col-span-4 border-l border-slate-200 bg-slate-50/70 p-6">
        <p className="t-eyebrow text-slate-500">Engineering services</p>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
          The same team that builds BridgeOne ERP, CRM and HRM builds custom software, web and mobile products for clients.
        </p>
        <Link href="/services" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800">
          All services
        </Link>
      </div>
    </div>
  );
}

function ResourcesPanel() {
  return (
    <div className="grid grid-cols-3 gap-1 p-3">
      {RESOURCE_NAV.map((r) => (
        <Link key={r.href} href={r.href} className="rounded-xl p-4 transition-colors hover:bg-slate-50">
          <span className="block text-[15px] font-medium text-slate-900">{r.label}</span>
          <span className="mt-1 block text-[13px] text-slate-600">{r.description}</span>
        </Link>
      ))}
    </div>
  );
}

function MobileNav() {
  const [open, setOpen] = useState<string | null>("Products");
  const sections: { label: string; links: { label: string; href: string }[] }[] = [
    { label: "Products", links: [...PRODUCT_NAV.map((p) => ({ label: p.label, href: p.href })), { label: "All products", href: "/products" }] },
    { label: "Solutions", links: [...INDUSTRIES.map((i) => ({ label: i.name, href: `/solutions/${i.slug}` })), { label: "All solutions", href: "/solutions" }] },
    { label: "Services", links: [...SERVICE_NAV, { label: "All services", href: "/services" }] },
    { label: "Resources", links: RESOURCE_NAV },
  ];
  return (
    <nav aria-label="Mobile" className="container-site flex min-h-full flex-col py-4">
      <ul className="divide-y divide-slate-100">
        {sections.map((s) => (
          <li key={s.label}>
            <button
              type="button"
              aria-expanded={open === s.label}
              onClick={() => setOpen((o) => (o === s.label ? null : s.label))}
              className="flex min-h-[52px] w-full items-center justify-between text-left text-[17px] font-medium text-slate-900"
            >
              {s.label}
              <ChevronDown className={cn("h-4 w-4 text-slate-500 transition-transform", open === s.label && "rotate-180")} aria-hidden="true" />
            </button>
            {open === s.label ? (
              <ul className="pb-3">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] text-slate-700 hover:bg-slate-50">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
        <li>
          <Link href="/about" className="flex min-h-[52px] items-center text-[17px] font-medium text-slate-900">
            About
          </Link>
        </li>
        <li>
          <Link href="/contact" className="flex min-h-[52px] items-center text-[17px] font-medium text-slate-900">
            Contact
          </Link>
        </li>
      </ul>
      <div className="mt-auto grid gap-2 pt-6 pb-24">
        <DemoButton source="Mobile menu" className="w-full">
          Book a Demo
        </DemoButton>
        <Link href="/products" className="btn btn-secondary w-full">
          Explore Products
        </Link>
      </div>
    </nav>
  );
}
