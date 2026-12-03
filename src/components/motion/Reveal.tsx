"use client";

import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function Reveal({ children, delayMs = 0, className = "" }: RevealProps) {
  return (
    <div
      data-reveal=""
      style={{ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties}
      className={className}
    >
      {children}
    </div>
  );
}
