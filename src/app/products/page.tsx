import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS } from "@/data/productsData";
import { PageHero, Section } from "@/components/pages/PageBlocks";
import { EcosystemBento } from "@/components/home/EcosystemBento";
import { FinalCTA } from "@/components/home/FinalCTA";
import { DemoButton } from "@/components/site/DemoModal";
import { ProductMark } from "@/components/site/ProductMark";

export const metadata: Metadata = {
  title: "Products — BridgeOne ERP, CRM, HRM, Biniyog Club & Marine Shadi",
  description:
    "Explore the BridgeOne product ecosystem: BridgeOne ERP for enterprise operations, BridgeOne CRM for sales pipelines, BridgeOne HRM for attendance and payroll, Biniyog Club for structured co-investment, and Marine Shadi for privacy-first matrimony.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        align="center"
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        eyebrow="Product ecosystem"
        title={
          <>
            Software that runs
            <br />
            <span className="text-blue-600">real organisations.</span>
          </>
        }
        description="Five live platforms engineered and operated by BridgeOne — three flagship enterprise products and two specialised platforms."
        actions={
          <>
            <DemoButton source="Products hero" className="h-12 px-6">
              Book a demo
            </DemoButton>
            <Link href="/contact" className="btn btn-secondary h-12 px-6">
              Talk to our team
            </Link>
          </>
        }
      />

      <EcosystemBento />

      <Section tone="subtle" labelledBy="compare-heading">
        <h2 id="compare-heading" className="t-section text-slate-900">
          At a glance
        </h2>
        <div className="mt-8 overflow-x-auto rounded-3xl border border-slate-200 bg-white">
          <table className="w-full min-w-[720px] text-left text-[14.5px]">
            <caption className="sr-only">Comparison of BridgeOne products</caption>
            <thead className="border-b border-slate-200 bg-slate-50 text-[12.5px] uppercase tracking-wider text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Product</th>
                <th scope="col" className="px-5 py-3 font-medium">Category</th>
                <th scope="col" className="px-5 py-3 font-medium">Built for</th>
                <th scope="col" className="px-5 py-3 font-medium">Platform</th>
                <th scope="col" className="px-5 py-3"><span className="sr-only">Details</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PRODUCTS.map((p) => (
                <tr key={p.slug}>
                  <th scope="row" className="px-5 py-4">
                    <span className="flex items-center gap-3 font-medium text-slate-900">
                      <ProductMark slug={p.slug} size={30} />
                      {p.name}
                    </span>
                  </th>
                  <td className="px-5 py-4 text-slate-600">{p.category}</td>
                  <td className="px-5 py-4 text-slate-600">{p.targetUsers[0]}</td>
                  <td className="px-5 py-4 font-mono text-[12.5px] text-slate-500">{p.domainLabel}</td>
                  <td className="px-5 py-4 text-right">
                    <Link href={`/products/${p.slug}`} className="inline-flex min-h-6 items-center gap-1 font-medium text-blue-700 hover:text-blue-800">
                      Details
                      <span className="sr-only">about {p.name}</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
