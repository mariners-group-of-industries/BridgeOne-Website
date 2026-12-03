import Link from "next/link";

export default function NotFound() {
  return (
    <section className="env env-hero env-grid relative -mt-[68px] overflow-hidden pt-[68px]">
      <div className="container-site relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <p className="font-mono text-[13px] text-blue-700">404</p>
        <h1 className="t-hero mt-4 text-slate-900">Page not found</h1>
        <p className="t-lead mx-auto mt-4 max-w-xl text-slate-600">The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary h-12 px-6">
            Back to home
          </Link>
          <Link href="/products" className="btn btn-secondary group h-12 px-6">
            Explore products
          </Link>
        </div>
      </div>
    </section>
  );
}
