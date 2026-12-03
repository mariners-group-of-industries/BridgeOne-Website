import Link from "next/link";
import { PRODUCT_NAV } from "@/data/siteNav";
import { ProductMark } from "@/components/site/ProductMark";

/**
 * Credibility strip. No client logos are shown because none are verified in the
 * project; instead it presents BridgeOne's own platforms that are live in production.
 */
export function PlatformProof() {
  return (
    <section aria-labelledby="proof-heading" className="border-y border-[var(--line-soft)] py-10 lg:py-12">
      <div className="container-site flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
        <h2 id="proof-heading" className="max-w-xs text-center text-[15px] font-medium leading-snug text-slate-900 lg:text-left">
          Built for businesses that think beyond today.
          <span className="mt-1 block text-[13px] font-normal text-slate-500">Four BridgeOne platforms, live in production.</span>
        </h2>
        <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 lg:w-auto lg:gap-8">
          {PRODUCT_NAV.map((p) => (
            <li key={p.slug}>
              <Link href={p.href} className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-slate-50">
                <ProductMark slug={p.slug} size={36} />
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-[14px] font-medium text-slate-800 group-hover:text-slate-950">{p.label}</span>
                  <span className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    {p.platformUrl.replace("https://", "").replace("www.", "")}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
