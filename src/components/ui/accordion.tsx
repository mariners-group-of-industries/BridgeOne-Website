"use client";

import * as React from "react";
import { ChevronDown } from "@/components/ui/glyphs";
import { cn } from "@/lib/utils";

interface AccordionContextType {
  openItem: string | null;
  toggleItem: (value: string) => void;
  baseId: string;
}

const AccordionContext = React.createContext<AccordionContextType | undefined>(undefined);

interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: string;
}

export function Accordion({ defaultValue = "", className, children, ...props }: AccordionProps) {
  const [openItem, setOpenItem] = React.useState<string | null>(defaultValue || null);
  const baseId = React.useId();

  const toggleItem = React.useCallback((val: string) => {
    setOpenItem((prev) => (prev === val ? null : val));
  }, []);

  return (
    <AccordionContext.Provider value={{ openItem, toggleItem, baseId }}>
      <div className={cn("space-y-3", className)} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

const AccordionItemContext = React.createContext<{ value: string } | undefined>(undefined);

export function AccordionItem({ value, className, children, ...props }: AccordionItemProps) {
  const accCtx = React.useContext(AccordionContext);
  const isOpen = accCtx?.openItem === value;

  return (
    <AccordionItemContext.Provider value={{ value }}>
      <div
        data-state={isOpen ? "open" : "closed"}
        className={cn(
          "overflow-hidden rounded-xl border bg-white transition-colors duration-200",
          isOpen ? "border-blue-600/40" : "border-slate-200 hover:border-slate-300",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

function useAccordionIds() {
  const accCtx = React.useContext(AccordionContext);
  const itemCtx = React.useContext(AccordionItemContext);
  if (!accCtx || !itemCtx) {
    throw new Error("Accordion parts must be used within <Accordion> and <AccordionItem>");
  }
  const safeValue = itemCtx.value.replace(/[^a-zA-Z0-9_-]/g, "");
  return {
    accCtx,
    itemCtx,
    isOpen: accCtx.openItem === itemCtx.value,
    contentId: `${accCtx.baseId}-content-${safeValue}`,
    triggerId: `${accCtx.baseId}-trigger-${safeValue}`,
  };
}

export function AccordionTrigger({ className, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { accCtx, itemCtx, isOpen, contentId, triggerId } = useAccordionIds();

  return (
    <h3 className="m-0">
      <button
        type="button"
        id={triggerId}
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => accCtx.toggleItem(itemCtx.value)}
        className={cn(
          "flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-semibold text-slate-900 transition-colors hover:text-blue-700 sm:text-base cursor-pointer",
          isOpen && "text-blue-700",
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <span
          aria-hidden="true"
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
            isOpen ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-slate-50 text-slate-600"
          )}
        >
          <ChevronDown
            className={cn("h-4 w-4 transition-transform duration-200", isOpen && "rotate-180")}
          />
        </span>
      </button>
    </h3>
  );
}

export function AccordionContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { isOpen, contentId, triggerId } = useAccordionIds();

  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows] duration-300 ease-out",
        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      )}
    >
      <div id={contentId} role="region" aria-labelledby={triggerId} inert={!isOpen} className="overflow-hidden">
        <div
          className={cn(
            "border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
