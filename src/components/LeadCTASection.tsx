import Link from "next/link";

export function LeadCTASection() {
  return (
    <section className="border-t border-slate-200 bg-cta-glow py-16 text-slate-900 sm:py-20">
      <div className="container-enterprise flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-3">
          <h2 className="section-heading text-slate-900">Let&apos;s Build What&apos;s Next.</h2>
          <p className="text-base text-slate-600">
            Schedule a live walkthrough of our software platforms or discuss custom system engineering.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">
            <span>Request a Demo</span>
          </Link>
          <Link href="/products" className="btn btn-secondary">
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
}
