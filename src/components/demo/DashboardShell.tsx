"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Bell, CalendarDays, ChevronDown, Search, type LucideIcon } from "@/components/ui/glyphs";
import { cn } from "@/lib/utils";

export interface ShellModule {
  id: string;
  label: string;
  icon: LucideIcon;
}

/**
 * Generic enterprise application shell (sidebar + top bar + content) used by
 * ERP, CRM and HRM demos. Uses container queries so it adapts to wherever it is placed.
 */
export function DashboardShell({
  product,
  accent,
  modules,
  active,
  onSelect,
  title,
  subtitle,
  children,
  className,
  compact = false,
}: {
  product: "ERP" | "CRM" | "HRM";
  accent: string;
  modules: ShellModule[];
  active: string;
  onSelect?: (id: string) => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("@container flex h-full min-h-0 bg-[var(--surface-app)] text-slate-900", className)}>
      {/* Sidebar */}
      <aside className="hidden w-[52px] shrink-0 flex-col border-r border-slate-200/80 bg-white @2xl:flex @4xl:w-[184px]">
        <div className="flex h-12 items-center gap-2 border-b border-slate-200/80 px-3.5">
          <Image src="/app-icon.png" alt="" width={48} height={48} className="h-6 w-6" />
          <span className="hidden text-[13px] font-semibold tracking-tight @4xl:inline">
            BridgeOne <span style={{ color: accent }}>{product}</span>
          </span>
        </div>
        <nav className="relative flex-1 space-y-0.5 p-2" aria-label={`${product} demo modules`}>
          {/* Sliding active indicator — the shell persists while content swaps */}
          {modules.some((m) => m.id === active) ? (
            <span
              className="pointer-events-none absolute left-2 right-2 top-2 h-8 rounded-md bg-slate-100 transition-transform duration-500 ease-[var(--ease-out-expo)]"
              style={{ transform: `translateY(${modules.findIndex((m) => m.id === active) * 34}px)` }}
              aria-hidden="true"
            >
              <span className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-sm" style={{ backgroundColor: accent, boxShadow: `0 0 10px ${accent}` }} />
            </span>
          ) : null}
          {modules.map((m) => {
            const isActive = m.id === active;
            const Icon = m.icon;
            const content = (
              <>
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" style={isActive ? { color: accent } : undefined} />
                <span className="hidden truncate @4xl:inline">{m.label}</span>
              </>
            );
            const cls = cn(
              "relative flex h-8 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-[12px] font-medium transition-colors duration-300",
              isActive ? "text-slate-900" : "text-slate-500 hover:text-slate-800"
            );
            return onSelect ? (
              <button key={m.id} type="button" className={cls} onClick={() => onSelect(m.id)} aria-pressed={isActive} title={m.label}>
                {content}
              </button>
            ) : (
              <div key={m.id} className={cls} title={m.label}>
                {content}
              </div>
            );
          })}
        </nav>
        <div className="hidden border-t border-slate-200/80 p-3 @4xl:block">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-[10px] font-medium text-white">AK</span>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[11px] font-medium">Demo Admin</p>
              <p className="truncate text-[10px] text-slate-500">Head office</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4">
          <div className="min-w-0">
            <p key={title} className="anim-rise truncate text-[13px] font-semibold tracking-tight" style={{ animationDuration: "500ms" }}>
              {title}
            </p>
            {subtitle && !compact ? <p className="hidden truncate text-[10px] text-slate-500 @lg:block">{subtitle}</p> : null}
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden h-7 w-44 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 text-[11px] text-slate-400 @3xl:flex">
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              Search records…
              <kbd className="ml-auto rounded border border-slate-200 bg-white px-1 font-mono text-[9px]">⌘K</kbd>
            </div>
            <div className="hidden h-7 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 text-[11px] text-slate-600 @xl:flex">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              This month
              <ChevronDown className="h-3 w-3" aria-hidden="true" />
            </div>
            <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500">
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-rose-500" />
            </span>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden p-3 @3xl:p-4">{children}</div>
      </div>
    </div>
  );
}
