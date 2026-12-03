import type { ReactNode } from "react";
import Link from "next/link";
import { PageHero } from "@/components/pages/PageBlocks";

interface LegalSection {
  title: string;
  body: ReactNode;
}

interface LegalDocumentProps {
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
}

export function LegalDocument({ title, summary, updated, sections }: LegalDocumentProps) {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: title }]}
        title={title}
        description={
          <>
            {summary}
            <span className="mt-2 block text-[14px] text-slate-500">{updated}</span>
          </>
        }
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="card divide-y divide-slate-200 p-2 sm:p-4">
            {sections.map((section, idx) => (
              <section key={section.title} className="space-y-2 p-5 sm:p-6">
                <h2 className="flex items-center gap-3 text-lg font-semibold text-slate-900">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-xs font-semibold text-blue-700">
                    {idx + 1}
                  </span>
                  <span>{section.title}</span>
                </h2>
                <div className="pl-10 text-[15px] leading-relaxed text-slate-600">{section.body}</div>
              </section>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link href="/" className="btn btn-secondary">
              Return to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
