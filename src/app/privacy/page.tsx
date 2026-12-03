import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy and data governance practices of BridgeOne.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
        <LegalDocument
          title="Privacy Policy"
          summary="How BridgeOne collects, uses, and protects the information you share with us."
          updated="Effective date: January 1, 2026"
          sections={[
            {
              title: "Information We Collect",
              body: (
                <p>
                  When you interact with BridgeOne, request a software demo, or submit a project inquiry, we collect
                  contact details including your name, corporate email address, phone number, company affiliation, and
                  project requirements.
                </p>
              ),
            },
            {
              title: "How We Use Your Information",
              body: (
                <p>
                  We use the information collected solely to respond to your technical inquiries, schedule software
                  demonstrations, prepare customized architectural proposals, and fulfill our contractual obligations.
                  We do not sell or monetize personal or commercial data.
                </p>
              ),
            },
            {
              title: "Data Security & Encryption",
              body: (
                <p>
                  All communications, telemetry, and corporate databases hosted by BridgeOne adhere to TLS 1.3 256-bit
                  encryption standards, strict role-based access control (RBAC), and automated hourly disaster recovery
                  snapshots under strict enterprise security standards.
                </p>
              ),
            },
            {
              title: "Contact Governance",
              body: (
                <p>
                  For questions regarding data protection, please contact our compliance desk at{" "}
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
