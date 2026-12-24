import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { DemoModalProvider } from "@/components/site/DemoModal";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { COMPANY_INFO } from "@/data/companyData";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#070D1A" },
  ],
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const THEME_SCRIPT = `try{if(localStorage.getItem("bridgeone-theme")==="dark")document.documentElement.classList.add("theme-dark")}catch(e){}`;

const TITLE = "BridgeOne — Connected ERP, CRM & Enterprise Software";
const DESCRIPTION =
  "BridgeOne builds connected business software — BridgeOne ERP, BridgeOne CRM, BridgeOne HRM, Biniyog Club and Marine Shadi — plus custom software, web and mobile engineering for growing organizations.";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.siteUrl),
  title: { default: TITLE, template: "%s | BridgeOne" },
  description: DESCRIPTION,
  applicationName: "BridgeOne",
  keywords: [
    "BridgeOne",
    "BridgeOne ERP",
    "BridgeOne CRM",
    "BridgeOne HRM",
    "HRM and payroll software Bangladesh",
    "ERP software Bangladesh",
    "CRM software Bangladesh",
    "Biniyog Club",
    "Marine Shadi",
    "custom software development Dhaka",
  ],
  authors: [{ name: "BridgeOne" }],
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: "BridgeOne",
    type: "website",
    locale: "en_US",
    url: COMPANY_INFO.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY_INFO.brand,
  url: COMPANY_INFO.siteUrl,
  logo: `${COMPANY_INFO.siteUrl}/brand/logo-color.png`,
  email: COMPANY_INFO.email,
  telephone: COMPANY_INFO.phones.map((p) => p.href.replace("tel:", "")),
  address: {
    "@type": "PostalAddress",
    streetAddress: "MG SAM Center, 12 Mohakhali C/A",
    addressLocality: "Dhaka",
    postalCode: "1212",
    addressCountry: "BD",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: COMPANY_INFO.phones.map((p) => p.href.replace("tel:", "")),
    contactType: "sales",
    areaServed: "BD",
    availableLanguage: ["English", "Bengali"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${inter.variable} ${geistMono.variable} antialiased`}>
      <body className="flex min-h-screen flex-col pb-[68px] lg:pb-0">
        {/* Apply the saved theme before first paint (light is the default). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <SmoothScroll />
        <DemoModalProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <MobileBottomBar />
        </DemoModalProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }} />
      </body>
    </html>
  );
}
