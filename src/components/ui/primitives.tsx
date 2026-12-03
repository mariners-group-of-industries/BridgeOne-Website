import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2 } from "@/components/ui/glyphs";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Spinner — explicit async loading indicator (CLAUDE.md §3)          */
/* ------------------------------------------------------------------ */
export function Spinner({ className }: { className?: string }) {
  return <Loader2 className={cn("h-4 w-4 animate-spin", className)} aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/* Eyebrow pill                                                        */
/* ------------------------------------------------------------------ */
export function Pill({
  children,
  dark = false,
  dot,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  dot?: string;
  className?: string;
}) {
  return (
    <span className={cn("pill", dark && "pill-dark", className)}>
      {dot ? (
        <span className="relative flex h-2 w-2">
          <span className="pulse-dot h-2 w-2 rounded-full" style={{ color: dot, backgroundColor: dot }} />
        </span>
      ) : null}
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Section header                                                      */
/* ------------------------------------------------------------------ */
export function SectionHeader({
  title,
  description,
  align = "center",
  dark = false,
  id,
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  id?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl items-start",
        className
      )}
    >
      <Tag id={id} data-reveal-mask="" className={cn(Tag === "h1" ? "t-hero" : "t-section", dark ? "text-white" : "text-slate-900")}>
        {title}
      </Tag>
      {description ? (
        <p data-reveal="" className={cn("t-lead max-w-2xl", dark ? "text-slate-300" : "text-slate-600")}>{description}</p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Button-styled links                                                 */
/* ------------------------------------------------------------------ */
type BtnVariant = "primary" | "secondary" | "dark" | "ghost-dark";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size,
  external = false,
  arrow = false,
  className,
  style,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: BtnVariant;
  size?: "sm";
  external?: boolean;
  arrow?: boolean;
  className?: string;
  style?: CSSProperties;
  "data-track"?: string;
}) {
  const cls = cn("btn group", `btn-${variant}`, size === "sm" && "btn-sm", className);
  const icon = external ? (
    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
  ) : null;
  void arrow;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} style={style} {...rest}>
        <span>{children}</span>
        {icon}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} style={style} {...rest}>
      <span>{children}</span>
      {icon}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* App window frame used by every product demo                         */
/* ------------------------------------------------------------------ */
export function AppWindow({
  url,
  children,
  className,
  dark = false,
  label,
}: {
  url: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl border",
        dark ? "border-white/10 bg-[#0B1224]" : "border-[var(--line-soft)] bg-[var(--surface-window)] shadow-[var(--shadow-window)]",
        className
      )}
      role="img"
      aria-label={label}
    >
      <div
        className={cn(
          "flex items-center gap-3 border-b px-4 py-2.5",
          dark ? "border-white/10 bg-white/[0.03]" : "border-slate-200/80 bg-slate-50/80"
        )}
      >
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div
          className={cn(
            "mx-auto flex max-w-[60%] items-center gap-1.5 truncate rounded-lg border px-3 py-1 font-mono text-[11px]",
            dark ? "border-white/10 bg-white/5 text-slate-400" : "border-slate-200 bg-white text-slate-500"
          )}
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </div>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      <div aria-hidden={label ? "true" : undefined}>{children}</div>
    </div>
  );
}

/** Small "Illustrative demo data" label required on every simulated interface. */
export function DemoDataTag({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
        dark ? "border-white/10 bg-white/5 text-slate-400" : "border-slate-200 bg-white text-slate-500",
        className
      )}
    >
      <span className="h-1 w-1 rounded-full bg-amber-500" aria-hidden="true" />
      Illustrative demo data
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Breadcrumbs (with JSON-LD)                                          */
/* ------------------------------------------------------------------ */
export function Breadcrumbs({
  items,
  dark = false,
  siteUrl,
}: {
  items: { label: string; href?: string }[];
  dark?: boolean;
  siteUrl: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${siteUrl}${item.href}` } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn("flex flex-wrap items-center gap-1.5 text-[13px]", dark ? "text-slate-400" : "text-slate-500")}>
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {item.href ? (
              <Link
                href={item.href}
                className={cn("inline-flex min-h-6 items-center", dark ? "hover:text-white" : "hover:text-slate-900")}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-slate-200" : "text-slate-700"}>
                {item.label}
              </span>
            )}
            {i < items.length - 1 ? <span aria-hidden="true">/</span> : null}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Reveal wrapper (progressive enhancement)                            */
/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return (
    <Tag data-reveal="" className={className} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}
