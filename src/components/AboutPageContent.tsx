import Image from "next/image";
import Link from "next/link";
import { Code2, Compass, Layers, Lock, ShieldCheck, Workflow } from "@/components/ui/glyphs";
import { PageHero } from "@/components/ui/page-hero";
import { COMPANY_INFO, DIFFERENTIATORS, METHODOLOGY_STEPS } from "@/data/companyData";
import { PRODUCTS } from "@/data/productsData";
import { DemoRequestButton } from "@/components/DemoRequestButton";

const DIFF_ICONS = [Layers, ShieldCheck, Workflow, Code2, Lock, Compass];

export function AboutPageContent() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        title={COMPANY_INFO.primaryHeadline}
        description={COMPANY_INFO.supportingDescription}
        actions={
          <>
            <DemoRequestButton suite="BridgeOne ERP" className="btn btn-primary">
              Request a Demo
            </DemoRequestButton>
            <Link href="/products" className="btn btn-secondary">
              Explore Platforms
            </Link>
          </>
        }
      />

      <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
        <div className="container-enterprise grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="section-heading text-slate-900">Technology Built Around Real Business Needs.</h2>
            <p className="text-base leading-relaxed text-slate-600">
              BridgeOne builds practical software systems from our Dhaka engineering hub. Rather than chasing generic
              templates, we focus on domain-specific architecture that resolves operational bottlenecks in accounting,
              sales coordination, structured investment administration, and family-oriented matrimonial privacy.
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              Operating four active software platforms across distinct industries gives our engineering team continuous
              feedback from real operators, informing every custom and enterprise system we deliver.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[var(--shadow-window)]">
              <div className="relative aspect-[4/3] w-full bg-slate-100">
                <Image
                  src="/images/about-team.jpg"
                  alt="BridgeOne engineering workspace"
                  fill
                  loading="eager"
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
              </div>
              <div className="border-t border-slate-200 bg-slate-50 p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Dhaka Engineering Hub
                </div>
                <p className="mt-1 text-sm text-slate-700">{COMPANY_INFO.address}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-24">
        <div className="container-enterprise space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="section-heading text-slate-900">Four Products in Production</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group card card-hover flex flex-col justify-between p-7"
              >
                <div>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                    style={{
                      backgroundColor: `${product.accentHex}14`,
                      color: product.accentHex,
                    }}
                  >
                    {product.category}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-slate-900 group-hover:text-blue-700">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.positioning}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-blue-700">
                  <span>Explore {product.shortName}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
        <div className="container-enterprise space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="section-heading text-slate-900">How We Work</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DIFFERENTIATORS.map((item, idx) => {
              const Icon = DIFF_ICONS[idx % DIFF_ICONS.length];
              return (
                <div key={item.title} className="card p-6">
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="container-enterprise space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="section-heading text-slate-900">Five-Stage Delivery Methodology</h2>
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
