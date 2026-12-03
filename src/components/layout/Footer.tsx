import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "@/components/ui/glyphs";
import { COMPANY_INFO } from "@/data/companyData";
import { PRODUCTS } from "@/data/productsData";
import { CopyButton } from "@/components/CopyButton";

const COMPANY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Solutions" },
  { href: "/services", label: "Services" },
  { href: "/technologies", label: "Technologies" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "YouTube", href: "https://www.youtube.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
];

export function Footer() {
  return (
    <footer className="bg-white pt-4 text-slate-300">
      <div className="rounded-t-[2.5rem] bg-[#050507] pt-16 pb-20 lg:pb-12">
        <div className="container-enterprise">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand */}
            <div className="space-y-5 lg:col-span-4">
              <Link href="/" className="inline-block" aria-label="BridgeOne home">
                <Image
                  src="/brand/logo-white.png"
                  alt="BridgeOne"
                  width={175}
                  height={36}
                  loading="eager"
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                {COMPANY_INFO.supportingDescription}
              </p>
              <ul className="flex flex-wrap items-center gap-2 pt-1">
                {SOCIALS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/60 hover:bg-white/10 hover:text-white"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <nav aria-label="Footer products" className="space-y-4 lg:col-span-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Products</h2>
              <ul className="space-y-2.5 text-sm">
                {PRODUCTS.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-white"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: product.accentHex }}
                        aria-hidden="true"
                      />
                      <span>{product.name}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/products" className="text-slate-400 transition-colors hover:text-white">
                    All Platforms Overview
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Company */}
            <nav aria-label="Footer company links" className="space-y-4 lg:col-span-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Company</h2>
              <ul className="space-y-2.5 text-sm">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-slate-200 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="space-y-4 lg:col-span-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Contact</h2>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <a
                    href={COMPANY_INFO.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-relaxed transition-colors hover:text-white"
                  >
                    {COMPANY_INFO.address}
                  </a>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                    <a href={COMPANY_INFO.phoneHref} className="text-sm font-medium text-white hover:text-violet-300">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                  <CopyButton text="+8801335149008" title="Copy phone number" />
                </li>
                <li className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm font-medium text-white hover:text-violet-300">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                  <CopyButton text={COMPANY_INFO.email} title="Copy email address" />
                </li>
                <li className="text-xs text-slate-400">{COMPANY_INFO.hours}</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-slate-400 sm:flex-row">
            <p>&copy; 2026 {COMPANY_INFO.brand}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/privacy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="transition-colors hover:text-white">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
