import Image from "next/image";
import Link from "next/link";
import { Building2, Database, Layers, Workflow } from "@/components/ui/glyphs";
import { PRODUCTS } from "@/data/productsData";
import { Reveal } from "@/components/motion/Reveal";

const CAPABILITY_CARDS = [
  {
    icon: Building2,
    title: "Enterprise ERP & Accounting",
    description:
      "Centralize finance, HR, payroll, inventory, procurement, and role-based governance in unified workflows.",
    href: "/products/erp",
  },
  {
    icon: Workflow,
    title: "CRM & Pipeline Automation",
    description:
      "Track leads, organize follow-ups, assign sales teams, and strengthen customer relationship visibility.",
    href: "/products/crm",
  },
  {
    icon: Layers,
    title: "Custom Software & Portals",
    description:
      "Purpose-engineered web applications and automated ecosystems built around real organizational rules.",
    href: "/services",
  },
  {
    icon: Database,
    title: "Structured Data Architecture",
    description:
      "Relational PostgreSQL schemas, secure session portals, and maintainable full-stack foundations.",
    href: "/technologies",
  },
];

export function CompanyIntroduction() {
  return (
    <section aria-labelledby="company-intro-heading" className="bg-white pb-16 pt-10 text-[#0A0A0F] sm:pb-24">
      <div className="container-enterprise">
        {/* Clean BridgeOne real platform bar (zero fake client logos) */}
        <div className="mb-16 border-b border-slate-100 pb-10 text-center">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Four Live Software Platforms Engineered by BridgeOne
          </p>
          <div className="mx-auto grid max-w-4xl grid-cols-2 items-center gap-6 sm:grid-cols-4">
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group flex items-center justify-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-violet-700"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md p-0.5 ${
                    product.logoSurface === "dark" ? "bg-[#E11D48]" : "bg-slate-100"
                  }`}
                >
                  <Image
                    src={product.slug === "erp" || product.slug === "crm" ? "/app-icon.png" : product.logoSrc}
                    alt=""
                    width={28}
                    height={28}
                    loading="eager"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span>{product.name}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mb-12 max-w-2xl space-y-3">
          <Reveal>
            <h2 id="company-intro-heading" className="section-heading text-[#0A0A0F]">
              End-to-end software &amp;{" "}
              <span className="bg-gradient-to-r from-violet-700 to-blue-600 bg-clip-text text-transparent">
                automation expertise
              </span>
            </h2>
          </Reveal>
          <Reveal delayMs={120}>
            <p className="text-base leading-relaxed text-slate-600">
              From enterprise resource planning to specialized domain platforms, we build systems that move real
              businesses forward.
            </p>
          </Reveal>
        </div>

        {/* AIHub-inspired Bento Spotlight Banner + 4-Card Capability Grid */}
        <div className="mb-6 grid grid-cols-1 gap-5 rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#F8F7FE] via-white to-[#EEF2FF] p-6 shadow-xs sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-2 lg:col-span-7">
            <h3 className="text-2xl font-medium tracking-tight text-[#0A0A0F] sm:text-3xl">
              One Vision. Connected Technologies.{" "}
              <span className="bg-gradient-to-r from-violet-700 to-indigo-600 bg-clip-text text-transparent">
                Limitless Possibilities.
              </span>
            </h3>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              BridgeOne builds intelligent software platforms that connect businesses, automate operations, strengthen
              customer relationships and create meaningful digital experiences.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
            {[
              "Role-Based Governance",
              "Multi-Department ERP",
              "Sales Pipelines",
              "Digital Investment Tracking",
              "Privacy-First Architecture",
            ].map((trait) => (
              <span
                key={trait}
                className="rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        {/* AIFusionX 4-card vertical grid with soft lavender-to-white top icon panels */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delayMs={idx * 55}>
                <Link
                  href={card.href}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3.5 transition-all hover:border-violet-200 hover:shadow-[var(--shadow-window)]"
                >
                  <div>
                    <div className="flex h-44 items-center justify-center rounded-2xl bg-gradient-to-b from-[#ECE7FE] via-[#F5F3FF] to-white">
                      <Icon className="h-14 w-14 text-[#1E1B4B] transition-transform duration-300 group-hover:scale-105" strokeWidth={1.3} aria-hidden="true" />
                    </div>
                    <div className="px-2.5 pb-4 pt-5">
                      <h3 className="text-lg font-semibold tracking-tight text-[#0A0A0F] group-hover:text-violet-700">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-2.5 pb-2 pt-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-800 transition-colors group-hover:bg-violet-600 group-hover:text-white">
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
