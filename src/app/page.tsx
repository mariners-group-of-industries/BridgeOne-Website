import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { PlatformProof } from "@/components/home/PlatformProof";
import { ProblemSection } from "@/components/home/ProblemSection";
import { EcosystemBento } from "@/components/home/EcosystemBento";
import { ERPShowcase } from "@/components/showcase/ERPShowcase";
import { CRMShowcase } from "@/components/showcase/CRMShowcase";
import { WorkflowSection } from "@/components/home/WorkflowSection";
import { SolutionsSwitcher } from "@/components/home/SolutionsSwitcher";
import { ServicesSection } from "@/components/home/ServicesSection";
import { PortfolioSection } from "@/components/home/PortfolioSection";
import { IntegrationsSection } from "@/components/home/IntegrationsSection";
import { WhySection } from "@/components/home/WhySection";
import { FAQSection } from "@/components/home/FAQSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <PlatformProof />
      <ProblemSection />
      <EcosystemBento />
      <ERPShowcase />
      <CRMShowcase />
      <WorkflowSection />
      <SolutionsSwitcher />
      <ServicesSection />
      <PortfolioSection />
      <IntegrationsSection />
      <WhySection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
