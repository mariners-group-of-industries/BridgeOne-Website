import { Icon3D } from "@/components/ui/Icon3D";
import type { Icon3DName } from "@/components/ui/icon3d-manifest";
import { ArrowUpRight, Boxes, Database, Handshake, Languages, Layers3, RefreshCw } from "@/components/ui/glyphs";
import { SectionHeader } from "@/components/ui/primitives";
import { PRODUCT_NAV } from "@/data/siteNav";
import { cn } from "@/lib/utils";

export function WhySection() {
  return (
    <section aria-labelledby="why-heading" className="env env-base section-y">
      <div className="container-site">
        <SectionHeader
          id="why-heading"
          eyebrow="Why BridgeOne"
          title={
            <>
              Technology that moves
              <br />
              <span className="text-blue-600">your business forward.</span>
            </>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* Product-focused engineering */}
          <Tile className="lg:col-span-7" icon={Boxes} title="Product-focused engineering" body="We build and operate our own platforms, so client work gets the rigour of a product owner — not a one-off project handover.">
            <ul className="mt-6 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-slate-50/60">
              {PRODUCT_NAV.map((p) => (
                <li key={p.slug} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <span className="flex items-center gap-2.5 text-[13.5px] font-medium text-slate-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    {p.label}
                  </span>
                  <a href={p.platformUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center gap-1 font-mono text-[11.5px] text-slate-500 hover:text-blue-700">
                    {p.platformUrl.replace("https://", "").replace("www.", "")}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Tile>

          {/* Modular */}
          <Tile className="lg:col-span-5" icon={Layers3} title="Modular architecture" body="Start with the modules you need and extend as the organisation grows.">
            <div className="mt-6 grid grid-cols-2 gap-2" aria-hidden="true">
              {[
                ["Accounting", true],
                ["Inventory", true],
                ["HR & payroll", true],
                ["CRM pipeline", false],
                ["Procurement", true],
                ["Custom module", false],
              ].map(([m, on]) => (
                <div key={m as string} className={cn("flex items-center justify-between rounded-xl border px-3 py-2 text-[12.5px]", on ? "border-blue-200 bg-blue-50/60 text-slate-800" : "border-dashed border-slate-300 text-slate-500")}>
                  {m as string}
                  <span className={cn("relative h-4 w-7 rounded-full transition-colors", on ? "bg-blue-600" : "bg-slate-200")}>
                    <span className={cn("absolute top-0.5 h-3 w-3 rounded-full bg-white shadow transition-all", on ? "left-3.5" : "left-0.5")} />
                  </span>
                </div>
              ))}
            </div>
          </Tile>

          <Tile className="lg:col-span-4" icon={Database} title="Centralised information" body="Departments work from synchronised records with traceable approval history — one source of truth.">
            <div className="mt-5 flex items-center justify-center gap-2" aria-hidden="true">
              {["Sales", "Stock", "HR"].map((l) => (
                <span key={l} className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-600">
                  {l}
                </span>
              ))}
              <span className="h-px w-6 bg-blue-300" />
              <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white">Ledger</span>
            </div>
          </Tile>

          <Tile className="lg:col-span-4" icon={Languages} title="User-friendly workflows" body="Clear interfaces for daily operators on desktop and mobile, with Bangla and English support where products need it.">
            <div className="mt-5 flex justify-center" aria-hidden="true">
              <span className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-[12px]">
                <span className="rounded-lg bg-white px-3 py-1 font-semibold text-slate-900 shadow-sm">English</span>
                <span className="px-3 py-1 text-slate-500">বাংলা</span>
              </span>
            </div>
          </Tile>

          <Tile className="md:col-span-2 lg:col-span-4" icon={Handshake} title="Long-term collaboration" body="Direct access to our Mohakhali engineering team, from discovery through rollout and ongoing improvement.">
            <ol className="mt-5 flex items-center justify-between text-[11px] text-slate-500" aria-hidden="true">
              {["Discover", "Design", "Engineer", "Validate", "Evolve"].map((s, i) => (
                <li key={s} className="flex flex-col items-center gap-1.5">
                  <span className={cn("flex h-6 w-6 items-center justify-center rounded-sm text-[10px] font-bold", i === 4 ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600")}>
                    {i === 4 ? <RefreshCw className="h-3 w-3" /> : i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </Tile>
        </div>
      </div>
    </section>
  );
}

const WHY_ICON: Record<string, Icon3DName> = {
  "Product-focused engineering": "services/software",
  "Modular architecture": "services/transformation",
  "Centralised information": "integrations/database",
  "User-friendly workflows": "general/language",
  "Long-term collaboration": "crm/relationships",
};

function Tile({
  className,
  icon,
  title,
  body,
  children,
}: {
  className?: string;
  icon: typeof Boxes;
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  void icon;
  return (
    <article data-reveal="card" className={cn("card rounded-3xl p-6 sm:p-7", className)}>
      <Icon3D name={WHY_ICON[title] ?? "services/software"} size={48} className="-ml-1" />
      <h3 className="t-card mt-4 text-slate-900">{title}</h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{body}</p>
      {children}
    </article>
  );
}
