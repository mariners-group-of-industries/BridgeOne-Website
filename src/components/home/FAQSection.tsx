import { Plus } from "@/components/ui/glyphs";
import { SectionHeader } from "@/components/ui/primitives";
import { COMPANY_INFO } from "@/data/companyData";
import { cn } from "@/lib/utils";

export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    q: "What is BridgeOne ERP?",
    a: "BridgeOne ERP is a centralised enterprise management platform that unifies accounting and general ledger, multi-warehouse inventory and procurement, human resources and payroll, and role-based access control for multi-branch organisations.",
  },
  {
    q: "What is BridgeOne CRM?",
    a: "BridgeOne CRM organises inbound enquiries, lead assignment, sales pipeline stages, follow-up reminders, interaction history and quotation workflows in one workspace for sales teams.",
  },
  {
    q: "Can BridgeOne products work together?",
    a: "BridgeOne ERP and CRM are designed for connected operations. How they exchange information — and how they connect with your existing systems — is scoped and configured during implementation, so we confirm it for your specific setup during the demo.",
  },
  {
    q: "Can BridgeOne develop custom software?",
    a: "Yes. Alongside our own products, we build custom software, websites, mobile apps, POS and inventory solutions, and cloud deployments tailored to specific business workflows.",
  },
  {
    q: "Which industries does BridgeOne support?",
    a: "Our platforms are designed for multi-branch enterprises and trading groups, wholesale, retail and distribution networks, manufacturing and agro-processing operations, logistics and maritime service companies, and B2B sales teams.",
  },
  {
    q: "Can I request a product demonstration?",
    a: "Yes. BridgeOne ERP and CRM are live platforms protected by authenticated access, so we walk you through the real workspace in a scheduled one-to-one demo. Use any “Book a Demo” button on this site.",
  },
  {
    q: "How can I contact BridgeOne?",
    a: `Call or WhatsApp ${COMPANY_INFO.phone}, call ${COMPANY_INFO.phones[1].label} or ${COMPANY_INFO.phones[2].label}, email ${COMPANY_INFO.email}, or visit us at ${COMPANY_INFO.address}. Office hours: ${COMPANY_INFO.hours}.`,
  },
];

export function FAQList({ items, dark = false }: { items: FaqItem[]; dark?: boolean }) {
  return (
    <div className={cn("divide-y rounded-3xl border", dark ? "divide-white/10 border-white/10" : "divide-slate-200 border-slate-200 bg-white")}>
      {items.map((f, i) => (
        <details key={f.q} className="group" open={i === 0}>
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 [&::-webkit-details-marker]:hidden">
            <span className="text-[15.5px] font-medium text-slate-900">{f.q}</span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-transform duration-300 group-open:rotate-45">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <div className="px-5 pb-5 text-[15px] leading-relaxed text-slate-600 sm:px-6">{f.a}</div>
        </details>
      ))}
    </div>
  );
}

export function FAQJsonLd({ items }: { items: FaqItem[] }) {
  const json = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />;
}

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="env env-subtle section-y">
      <div className="container-site grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeader align="left" id="faq-heading" eyebrow="FAQ" title="Questions, answered." description="Can't find what you need? Our team replies during office hours." />
          <a href={`mailto:${COMPANY_INFO.email}`} className="mt-6 inline-flex min-h-6 items-center text-[15px] font-medium text-blue-700 hover:text-blue-800">
            {COMPANY_INFO.email}
          </a>
        </div>
        <div className="lg:col-span-8">
          <FAQList items={HOME_FAQS} />
        </div>
      </div>
      <FAQJsonLd items={HOME_FAQS} />
    </section>
  );
}
