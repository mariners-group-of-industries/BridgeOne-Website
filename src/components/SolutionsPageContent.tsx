import Link from "next/link";
import { Building2, Cloud, ExternalLink, Globe, Layers, Smartphone, TrendingUp } from "@/components/ui/glyphs";
import { PageHero } from "@/components/ui/page-hero";
import { CAPABILITIES, METHODOLOGY_STEPS } from "@/data/companyData";
import { PRODUCTS } from "@/data/productsData";
import { DemoRequestButton } from "@/components/DemoRequestButton";

const CAPABILITY_ICONS = [Building2, TrendingUp, Globe, Smartphone, Cloud, Layers];

export function SolutionsPageContent() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        title="Software Solutions Built for Real Operations."
        description="BridgeOne addresses operational fragmentation across accounting, sales pipelines, investment management, and community platforms through purpose-engineered software."
        actions={
          <>
            <DemoRequestButton suite="BridgeOne ERP" className="btn btn-primary">
              Request a Demo
            </DemoRequestButton>
            <Link href="/products" className="btn btn-secondary">
              Explore All Products
            </Link>
          </>
        }
      />

      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-24">
        <div className="container-enterprise space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="section-heading text-slate-900">Operational Challenges &amp; Engineering Capabilities</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((item, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              return (
                <div key={item.code} className="card card-hover flex h-full flex-col justify-between p-6">
                  <div className="space-y-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold text-slate-900">{item.category}</h3>
                    <p className="text-sm text-slate-500">
                      <span className="font-semibold text-slate-700">Challenge: </span>
                      {item.problem}
                    </p>
                    <p className="text-sm text-slate-700">
                      <span className="font-semibold text-slate-900">Solution: </span>
                      {item.capability}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
                    >
                      <span>Explore</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
        <div className="container-enterprise space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="section-heading text-slate-900">Production Platforms Across Four Sectors</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRODUCTS.map((product) => (
              <div key={product.slug} className="card p-7">
                <span
                  className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  style={{
                    backgroundColor: `${product.accentHex}14`,
                    color: product.accentHex,
                  }}
                >
                  {product.category}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-slate-900">{product.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.overview}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href={`/products/${product.slug}`} className="btn btn-primary min-h-[2.5rem] text-xs">
                    <span>{product.primaryCtaLabel}</span>
                  </Link>
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary min-h-[2.5rem] text-xs"
                  >
                    <span>Visit {product.domainLabel}</span>
                    <ExternalLink className="h-3 w-3 text-slate-500" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="container-enterprise space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="section-heading text-slate-900">Structured Five-Step Rollout</h2>
          </div>

          <ol className="grid grid-cols-1 gap-4 md:grid-cols-5">
            {METHODOLOGY_STEPS.map((step) => (
              <li key={step.step} className="card p-5">
                <span className="text-xs font-semibold text-blue-700">Step {step.step}</span>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
