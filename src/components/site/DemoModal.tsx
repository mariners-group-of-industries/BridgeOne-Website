"use client";

import { createContext, useCallback, useContext, useId, useMemo, useState, type ReactNode } from "react";
import { CalendarCheck, X } from "@/components/ui/glyphs";
import { Modal } from "@/components/ui/modal";
import { LeadForm } from "./LeadForm";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface DemoCtx {
  open: (interest?: string, source?: string) => void;
}

const Ctx = createContext<DemoCtx | null>(null);

export function DemoModalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ open: boolean; interest?: string; source: string; key: number }>({
    open: false,
    source: "Demo dialog",
    key: 0,
  });
  const titleId = useId();

  const open = useCallback((interest?: string, source = "Demo dialog") => {
    track("demo_cta_click", { interest: interest ?? "unspecified", source });
    setState((s) => ({ open: true, interest, source, key: s.key + 1 }));
  }, []);
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <Modal open={state.open} onClose={close} labelledBy={titleId} className="max-w-2xl">
        <div className="overflow-hidden rounded-lg border border-[var(--line-soft)] bg-[var(--surface-panel)] shadow-[var(--shadow-panel)]">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50/70 px-6 py-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                <CalendarCheck className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h2 id={titleId} className="t-card text-slate-900">
                  Book a live demo
                </h2>
                <p className="mt-0.5 text-sm text-slate-600">
                  A guided walkthrough of the product with our engineering team. No commitment.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close demo request dialog"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:h-9 sm:w-9"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="p-6">
            {state.open ? (
              <LeadForm key={state.key} variant="demo" compact defaultInterest={state.interest} source={state.source} onDone={close} />
            ) : null}
          </div>
        </div>
      </Modal>
    </Ctx.Provider>
  );
}

export function useDemoModal() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useDemoModal must be used within DemoModalProvider");
  return ctx;
}

/** Button that opens the shared demo dialog. */
export function DemoButton({
  children = "Book a Demo",
  interest,
  source = "Demo button",
  variant = "primary",
  size,
  className,
}: {
  children?: ReactNode;
  interest?: string;
  source?: string;
  variant?: "primary" | "secondary" | "dark" | "ghost-dark";
  size?: "sm";
  className?: string;
}) {
  const { open } = useDemoModal();
  return (
    <button
      type="button"
      onClick={() => open(interest, source)}
      className={cn("btn", `btn-${variant}`, size === "sm" && "btn-sm", className)}
    >
      {children}
    </button>
  );
}
