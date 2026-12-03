import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions of service for BridgeOne software development and cloud operations.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
        <LegalDocument
          title="Terms & Conditions"
          summary="The terms that govern our website, quotations, and the licensing of BridgeOne software solutions."
          updated="Last updated: January 1, 2026"
          sections={[
            {
              title: "Agreement to Terms",
              body: (
                <p>
                  By accessing this website, requesting a quotation, or licensing proprietary BridgeOne software
                  solutions (including BridgeOne ERP, CRM, POS, and custom platforms), you agree to be bound by these
                  Terms and Conditions.
                </p>
              ),
            },
            {
              title: "Intellectual Property Rights",
              body: (
                <p>
                  All proprietary software frameworks, source code architecture, brand marks, and design systems
                  provided under the BridgeOne marque remain the intellectual property of BridgeOne Technology, unless
                  explicitly transferred under a bespoke work-for-hire contract.
                </p>
              ),
            },
            {
              title: "Service Level Agreements (SLA)",
              body: (
                <p>
                  Enterprise deployments are backed by our 99.9% uptime availability guarantee for managed cloud
                  infrastructure and dedicated engineer hotline response times as detailed in individual Service Level
                  Agreements.
                </p>
              ),
            },
            {
              title: "Inquiries & Legal Notices",
              body: (
                <p>
                  Formal notices regarding service contracts should be addressed to{" "}
                  <a href="mailto:info@brg1.io" className="font-semibold text-blue-700 underline underline-offset-2">
                    info@brg1.io
                  </a>
                  .
                </p>
              ),
            },
          ]}
        />
    </>
  );
}
