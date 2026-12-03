import { CaseStudyGallery } from "@/components/CaseStudyGallery";
import { LeadCTASection } from "@/components/LeadCTASection";

export function PortfolioPageContent() {
  return (
    <>
      <section className="relative -mt-[78px] bg-gradient-to-b from-[#EFEBFD] via-[#F8F7FC] to-white pb-14 pt-[110px] sm:pb-20 lg:-mt-[82px] lg:pt-[124px]">
        <div className="container-enterprise space-y-10">
          <div className="max-w-2xl space-y-3">
            <h1 className="display-page text-slate-900">BridgeOne Platforms in Production</h1>
            <p className="text-base leading-relaxed text-slate-600">
              Inspect our four flagship software platforms across enterprise operations, customer relationships, digital
              investment management, and matrimonial privacy.
            </p>
          </div>
          <CaseStudyGallery />
        </div>
      </section>
      <LeadCTASection />
    </>
  );
}
