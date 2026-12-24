import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "@/components/ui/glyphs";
import { COMPANY_INFO } from "@/data/companyData";
import { PRODUCT_NAV, SERVICE_NAV } from "@/data/siteNav";
import { INDUSTRIES } from "@/data/solutionsData";
import { CurrentYear } from "./CurrentYear";

const COMPANY_LINKS = [
  { label: "About BridgeOne", href: "/about" },
  { label: "Platform Portfolio", href: "/portfolio" },
  { label: "Technology Stack", href: "/technologies" },
  { label: "Contact", href: "/contact" },
  { label: "Book a Demo", href: "/book-demo" },
];

export function SiteFooter() {
  return (
    <footer className="on-dark relative overflow-hidden bg-obsidian text-slate-300" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden="true" />

      <div className="container-site relative pt-10 lg:pt-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src="/brand/logo-color.png" alt="BridgeOne" width={720} height={148} className="only-light h-8 w-auto" />
            <Image src="/brand/logo-white.png" alt="BridgeOne" width={720} height={148} className="only-dark h-8 w-auto" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-slate-400">{COMPANY_INFO.supportingDescription}</p>
            <ul className="mt-6 space-y-1 text-[14px] lg:space-y-2.5">
              {COMPANY_INFO.phones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className="inline-flex min-h-6 items-center gap-2.5 hover:text-white">
                    <Phone className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    <span className="tabular">{phone.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${COMPANY_INFO.email}`} className="inline-flex min-h-6 items-center gap-2.5 hover:text-white">
                  <Mail className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <a href={COMPANY_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center gap-2.5 hover:text-white">
                  <MessageCircle className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  WhatsApp
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                <a href={COMPANY_INFO.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {COMPANY_INFO.address}
                  <span className="sr-only">(opens map in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <FooterCol title="Products">
              {PRODUCT_NAV.map((p) => (
                <FooterLink key={p.href} href={p.href}>
                  {p.label}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Solutions">
              {INDUSTRIES.slice(0, 5).map((i) => (
                <FooterLink key={i.slug} href={`/solutions/${i.slug}`}>
                  {i.shortName}
                </FooterLink>
              ))}
              <FooterLink href="/solutions">All solutions</FooterLink>
            </FooterCol>
            <FooterCol title="Services">
              {SERVICE_NAV.slice(0, 6).map((s) => (
                <FooterLink key={s.href} href={s.href}>
                  {s.label}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Company">
              {COMPANY_LINKS.map((l) => (
                <FooterLink key={l.href} href={l.href}>
                  {l.label}
                </FooterLink>
              ))}
            </FooterCol>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="t-eyebrow text-slate-500">Live platforms</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {PRODUCT_NAV.map((p) => (
              <li key={p.slug}>
                <a
                  href={p.platformUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 font-mono text-[12px] text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  {p.platformUrl.replace("https://", "").replace("www.", "")}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oversized wordmark, reference-style sign-off */}
      <div className="container-site relative mt-12 select-none" aria-hidden="true">
        <Image
          src="/brand/logo-color.png"
          alt=""
          width={720}
          height={148}
          className="only-light h-auto w-full opacity-[0.06]"
          sizes="(max-width: 1280px) 100vw, 1280px"
        />
        <Image
          src="/brand/logo-white.png"
          alt=""
          width={720}
          height={148}
          className="only-dark h-auto w-full opacity-[0.07]"
          sizes="(max-width: 1280px) 100vw, 1280px"
        />
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-[13px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {COMPANY_INFO.brand}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white lg:min-h-6">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-white lg:min-h-6">
                Terms &amp; Conditions
              </Link>
            </li>
            <li className="text-slate-500">{COMPANY_INFO.hours}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[13px] font-medium text-white">{title}</h3>
      <ul className="mt-4 space-y-1">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="inline-flex min-h-11 items-center text-[14px] lg:min-h-8 text-slate-400 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
