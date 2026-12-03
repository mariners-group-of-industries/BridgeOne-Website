import type { Metadata } from "next";
import { PageHero, Section } from "@/components/pages/PageBlocks";
import { ContactInfo } from "@/components/pages/ContactInfo";
import { LeadForm } from "@/components/site/LeadForm";
import { FAQList, FAQJsonLd } from "@/components/home/FAQSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact BridgeOne at MG SAM Center, Mohakhali, Dhaka — request a demo of BridgeOne ERP or CRM, or discuss a custom software, website or mobile app project.",
  alternates: { canonical: "/contact" },
};

const CONTACT_FAQS = [
  {
    q: "How do I schedule a demo for BridgeOne ERP or BridgeOne CRM?",
    a: "Submit the form on this page with your preferred platform and contact details, and our team will coordinate a guided 1-on-1 demonstration.",
  },
  {
    q: "Can we meet in person at your Mohakhali office?",
    a: "Yes. We welcome scheduled visits at MG SAM Center, 12 Mohakhali C/A, Dhaka 1212 during working hours (Saturday to Thursday, 9:00 AM – 6:00 PM BST).",
  },
  {
    q: "Do you build custom platforms beyond your own products?",
    a: "Yes. BridgeOne also delivers bespoke web portals, business automation tools, mobile apps and custom software tailored to specific company workflows.",
  },
  {
    q: "What should we include in our initial inquiry?",
    a: "Sharing your industry, key operational workflows, estimated team or user count, and preferred timeline helps us prepare a focused discussion.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build
            <br />
            <span className="text-blue-600">what&apos;s next.</span>
          </>
        }
        description="Request a live platform walkthrough, discuss a custom software project, or plan an ERP or CRM rollout with our Dhaka team."
      />

      <Section tone="subtle" labelledBy="contact-form-heading">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="t-section text-slate-900">Corporate office</h2>
            </div>
            <ContactInfo />
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 id="contact-form-heading" className="t-card text-slate-900">
              Send us a message
            </h2>
            <p className="mt-1.5 text-[14.5px] text-slate-600">We typically respond within one business day.</p>
            <div className="mt-6">
              <LeadForm variant="contact" source="Contact page" />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="contact-faq-heading">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="contact-faq-heading" className="t-section text-slate-900">
              Before you reach out
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FAQList items={CONTACT_FAQS} />
          </div>
        </div>
        <FAQJsonLd items={CONTACT_FAQS} />
      </Section>
    </>
  );
}
