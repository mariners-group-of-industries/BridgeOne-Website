import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "@/components/ui/glyphs";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  crumbs?: Crumb[];
  badge?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  highlights?: string[];
  media?: React.ReactNode;
}

export function PageHero({ crumbs, badge, title, description, actions, media }: PageHeroProps) {
  const centered = !media;

  const copy = (
    <div className={cn("space-y-5", centered && "mx-auto max-w-3xl text-center")}>
      {crumbs && crumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className={cn(
            "flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500",
            centered && "justify-center"
          )}
        >
          {crumbs.map((c, idx) => (
            <React.Fragment key={c.label}>
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
              {c.href ? (
                <Link href={c.href} className="transition-colors hover:text-blue-700">
                  {c.label}
                </Link>
              ) : (
                <span className="text-slate-900">{c.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      )}
      {badge && (
        <div className={cn(centered && "flex justify-center")}>
          <span className="section-pill">{badge}</span>
        </div>
      )}
      <h1 className="display-page text-slate-900">{title}</h1>
      {description && (
        <p className={cn("text-base leading-relaxed text-slate-600 sm:text-lg", centered && "mx-auto max-w-2xl")}>
          {description}
        </p>
      )}
      {actions && (
        <div className={cn("flex flex-wrap items-center gap-3 pt-2 sm:gap-4", centered && "justify-center")}>
          {actions}
        </div>
      )}
    </div>
  );

  return (
    <section className="relative -mt-[78px] border-b border-slate-200 bg-gradient-to-b from-[#EFEBFD] via-[#F8F7FC] to-white pt-[78px] lg:-mt-[82px] lg:pt-[82px]">
      <div className="container-enterprise py-12 sm:py-16 lg:py-20">
        {media ? (
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">{copy}</div>
            <div className="lg:col-span-5">{media}</div>
          </div>
        ) : (
          copy
        )}
      </div>
    </section>
  );
}

interface ShowcaseFrameProps {
  src: string;
  alt: string;
  url: string;
  status?: React.ReactNode;
  footer?: { left: React.ReactNode; right: React.ReactNode };
  aspect?: string;
}

export function ShowcaseFrame({ src, alt, url, status, footer, aspect = "aspect-[16/10]" }: ShowcaseFrameProps) {
  return (
    <div className="mx-auto w-full max-w-[560px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[var(--shadow-window)] lg:mr-0">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-300" aria-hidden="true" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-300" aria-hidden="true" />
          <span className="truncate font-medium text-slate-500">{url}</span>
        </div>
        {status ? (
          <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
            {status}
          </span>
        ) : null}
      </div>
      <div className={cn("relative overflow-hidden bg-slate-100", aspect)}>
        <Image
          src={src}
          alt={alt}
          fill
          preload
          quality={80}
          sizes="(max-width: 1024px) 100vw, 560px"
          className="object-cover"
        />
      </div>
      {footer ? (
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
          <span className="font-medium text-slate-800">{footer.left}</span>
          <span className="font-semibold text-blue-700">{footer.right}</span>
        </div>
      ) : null}
    </div>
  );
}
