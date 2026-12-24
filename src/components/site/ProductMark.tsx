import Image from "next/image";
import type { ProductSlug } from "@/data/productsData";
import { cn } from "@/lib/utils";

const MARKS: Record<ProductSlug, { src: string; bg: string; pad: string; label: string }> = {
  erp: { src: "/app-icon.png", bg: "bg-blue-50 ring-blue-100", pad: "p-1.5", label: "ERP" },
  crm: { src: "/app-icon.png", bg: "bg-teal-50 ring-teal-100", pad: "p-1.5", label: "CRM" },
  hrm: { src: "/app-icon.png", bg: "bg-indigo-50 ring-indigo-500/20", pad: "p-1.5", label: "HRM" },
  "biniyog-club": { src: "/logos/biniyog-club.png", bg: "bg-white ring-slate-200", pad: "p-1", label: "" },
  "marine-shadi": { src: "/logos/marine-shadi.png", bg: "bg-[#E11D48] ring-rose-200", pad: "p-1", label: "" },
};

/** Product mark: BridgeOne icon with product tag for ERP/CRM/HRM, official logos for portfolio products. */
export function ProductMark({ slug, size = 40, className }: { slug: ProductSlug; size?: number; className?: string }) {
  const m = MARKS[slug];
  return (
    <span
      className={cn("relative inline-flex shrink-0 items-center justify-center overflow-visible rounded-xl ring-1", m.bg, m.pad, className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image src={m.src} alt="" width={size * 2} height={size * 2} className="h-full w-full object-contain" />
      {m.label ? (
        <span
          className={cn(
            "absolute -bottom-1.5 -right-1.5 rounded-md px-1 py-px font-mono text-[8px] font-semibold leading-tight text-white",
            slug === "erp" ? "bg-blue-600" : slug === "hrm" ? "bg-[#4F46E5]" : "bg-teal-600"
          )}
        >
          {m.label}
        </span>
      ) : null}
    </span>
  );
}
