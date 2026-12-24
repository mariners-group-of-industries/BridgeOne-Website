import { Clock, Mail, MapPin, MessageCircle, Phone } from "@/components/ui/glyphs";
import { COMPANY_INFO } from "@/data/companyData";
import { CopyButton } from "@/components/CopyButton";

export function ContactInfo() {
  const rows: { icon: typeof Phone; label: string; value: string; href?: string; copy?: string; external?: boolean }[] = [
    ...COMPANY_INFO.phones.map((phone, i) => ({ icon: Phone, label: `Phone ${i + 1}`, value: phone.label, href: phone.href, copy: phone.href.replace("tel:", "") })),
    { icon: MessageCircle, label: "WhatsApp", value: "Chat with our team", href: COMPANY_INFO.whatsappHref, external: true },
    { icon: Mail, label: "Email", value: COMPANY_INFO.email, href: `mailto:${COMPANY_INFO.email}`, copy: COMPANY_INFO.email },
    { icon: MapPin, label: "Office", value: COMPANY_INFO.address, href: COMPANY_INFO.mapUrl, external: true },
    { icon: Clock, label: "Hours", value: COMPANY_INFO.hours },
  ];
  return (
    <ul className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white">
      {rows.map((r) => {
        const Icon = r.icon;
        return (
          <li key={r.label} className="flex items-start gap-4 p-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-medium uppercase tracking-wider text-slate-500">{r.label}</p>
              {r.href ? (
                <a href={r.href} className="mt-0.5 block text-[15px] font-medium text-slate-900 hover:text-blue-700" {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {r.value}
                  {r.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              ) : (
                <p className="mt-0.5 text-[15px] text-slate-800">{r.value}</p>
              )}
            </div>
            {r.copy ? <CopyButton text={r.copy} tone="light" title={`Copy ${r.label.toLowerCase()}`} className="min-h-9 shrink-0" /> : null}
          </li>
        );
      })}
    </ul>
  );
}
