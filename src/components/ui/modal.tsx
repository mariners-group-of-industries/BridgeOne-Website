"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** id of the element that labels the dialog (usually its heading) */
  labelledBy?: string;
  /** fallback accessible name when there is no visible heading */
  label?: string;
  /** vertical placement of the panel */
  placement?: "center" | "top";
  className?: string;
  children: React.ReactNode;
}

/**
 * Accessible modal built on the native <dialog> element: focus is trapped,
 * Escape closes it, the page behind becomes inert, and focus returns to the
 * trigger on close. Clicking the backdrop also closes the dialog.
 */
export function Modal({
  open,
  onClose,
  labelledBy,
  label,
  placement = "center",
  className,
  children,
}: ModalProps) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }

    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      data-lenis-prevent
      ref={dialogRef}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={cn(
        "fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-transparent p-4 text-left",
        "backdrop:bg-slate-950/70 backdrop:backdrop-blur-sm",
        "open:flex open:justify-center",
        placement === "center" ? "open:items-center" : "open:items-start sm:pt-24 pt-16"
      )}
    >
      {open ? (
        <div className={cn("relative w-full animate-in fade-in zoom-in-95 duration-200", className)}>
          {children}
        </div>
      ) : null}
    </dialog>
  );
}
