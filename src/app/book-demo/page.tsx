import { Icon3D } from "@/components/ui/Icon3D";
import type { Icon3DName } from "@/components/ui/icon3d-manifest";
import type { Metadata } from "next";
import { PageHero, Section } from "@/components/pages/PageBlocks";
import { ContactInfo } from "@/components/pages/ContactInfo";
import { LeadForm } from "@/components/site/LeadForm";

export const metadata: Metadata = {
  title: "Book a Demo",
  description: "Book a guided, 1-on-1 demonstration of BridgeOne ERP or BridgeOne CRM tailored to your organisation's workflows.",
  alternates: { canonical: "/book-demo" },
};

const EXPECT = [
  { icon: "crm/tasks" as Icon3DName, title: "Short discovery", body: "We confirm your industry, team size and the workflows you want to improve." },
  { icon: "services/video" as Icon3DName, title: "Guided walkthrough", body: "A live session of the relevant ERP or CRM modules, focused on your use cases." },
  { icon: "services/transformation" as Icon3DName, title: "Rollout outline", body: "A practical view of configuration, data migration, training and timeline." },
  { icon: "crm/follow-up" as Icon3DName, title: "Clear next steps", body: "A written follow-up with scope and options — no obligation." },
];

export default function BookDemoPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Book a demo" }]}
        eyebrow="Live demo"
        title={
          <>
            See BridgeOne
            <br />
            <span className="text-blue-600">run your workflows.</span>
          </>
        }
        description="Tell us a little about your organisation and we'll prepare a guided session around the modules that matter to you."
      />

      <Section tone="subtle" labelledBy="demo-form-heading">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 id="demo-form-heading" className="t-card text-slate-900">
              Request your demo
            </h2>
            <p className="mt-1.5 text-[14.5px] text-slate-600">Our team will contact you to confirm a convenient time.</p>
            <div className="mt-6">
              <LeadForm variant="demo" source="Book a demo page" />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="text-[17px] font-semibold text-slate-900">What to expect</h2>
              <ol className="mt-5 space-y-5">
                {EXPECT.map((e, i) => {

                  return (
                    <li key={e.title} className="flex gap-4">
                      <Icon3D name={e.icon} size={38} />
                      <div>
                        <p className="text-[15px] font-semibold text-slate-900">
                          <span className="mr-1.5 font-mono text-[12px] text-blue-700">0{i + 1}</span>
                          {e.title}
                        </p>
                        <p className="mt-0.5 text-[14px] leading-relaxed text-slate-600">{e.body}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
            <ContactInfo />
          </div>
        </div>
      </Section>
    </>
  );
}
