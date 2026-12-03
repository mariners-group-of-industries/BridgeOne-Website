"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy } from "@/components/ui/glyphs";

interface CopyButtonProps {
  text: string;
  className?: string;
  title?: string;
  tone?: "dark" | "light";
}

export function CopyButton({ text, className = "", title = "Copy to clipboard", tone = "dark" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard unavailable
    }
  };

  const toneClasses =
    tone === "light"
      ? copied
        ? "border-emerald-300 bg-emerald-50 text-emerald-800"
        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900"
      : copied
        ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
        : "border-slate-700 bg-slate-800/80 text-slate-300 hover:border-slate-500 hover:text-white";

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? "Copied" : title}
      aria-label={copied ? "Copied to clipboard" : title}
      className={`inline-flex min-h-[30px] items-center justify-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${toneClasses} ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}
