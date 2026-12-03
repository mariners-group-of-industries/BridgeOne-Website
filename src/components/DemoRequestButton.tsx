"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { DemoRequestModal } from "./DemoRequestModal";

interface DemoRequestButtonProps {
  suite?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/** Button that opens the demo request dialog cleanly on click. */
export function DemoRequestButton({
  suite = "BridgeOne ERP",
  className,
  style,
  children,
}: DemoRequestButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} style={style}>
        {children}
      </button>
      {open ? <DemoRequestModal isOpen onClose={() => setOpen(false)} defaultSuite={suite} /> : null}
    </>
  );
}
