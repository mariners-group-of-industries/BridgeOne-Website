"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "@/components/ui/glyphs";
import { cn } from "@/lib/utils";

export const THEME_STORAGE_KEY = "bridgeone-theme";

function subscribe(onChange: () => void) {
  const obs = new MutationObserver(onChange);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
}
const getSnapshot = () => document.documentElement.classList.contains("theme-dark");
const getServerSnapshot = () => false;

/** Light / dark switch. Light is the default; the choice is remembered in localStorage. */
export function ThemeToggle({ className }: { className?: string }) {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("theme-dark", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    } catch {
      /* storage unavailable: theme still applies for this page view */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      title={dark ? "Light theme" : "Dark theme"}
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--line-soft)] text-slate-700 transition-colors hover:bg-[var(--hover-soft)] hover:text-slate-900 lg:h-9 lg:w-9",
        className,
      )}
    >
      {dark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
