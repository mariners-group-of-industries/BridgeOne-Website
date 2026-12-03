"use client";

import { CalendarCheck, MessageCircle, Phone } from "@/components/ui/glyphs";
import { COMPANY_INFO } from "@/data/companyData";
import { useDemoModal } from "@/components/site/DemoModal";

export function MobileBottomBar() {
  const { open } = useDemoModal();
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line-soft)] bg-[var(--surface-float)] px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md lg:hidden"
    >
      <div className="grid grid-cols-[1fr_1fr_1.4fr] gap-2">
        <a href={COMPANY_INFO.phoneHref} className="btn btn-secondary btn-sm min-h-[44px] text-[13px]">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <a href={COMPANY_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm min-h-[44px] text-[13px]">
          <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          WhatsApp
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <button type="button" onClick={() => open(undefined, "Mobile quick bar")} className="btn btn-primary btn-sm min-h-[44px] text-[13px]">
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          Book a Demo
        </button>
      </div>
    </nav>
  );
}
