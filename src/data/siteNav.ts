import type { ProductSlug } from "./productsData";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface ProductNavItem extends NavLink {
  slug: ProductSlug;
  platformUrl: string;
}

export const PRODUCT_NAV: ProductNavItem[] = [
  {
    slug: "erp",
    label: "BridgeOne ERP",
    href: "/products/erp",
    platformUrl: "https://erp.brg1.io",
    description: "Finance, inventory, procurement, HR & payroll in one role-controlled platform.",
  },
  {
    slug: "crm",
    label: "BridgeOne CRM",
    href: "/products/crm",
    platformUrl: "https://crm.brg1.io",
    description: "Lead distribution, pipeline stages, follow-ups and quotation workflows.",
  },
  {
    slug: "hrm",
    label: "BridgeOne HRM",
    href: "/products/hrm",
    platformUrl: "https://erp.brg1.io",
    description: "Biometric attendance, leave, payroll approval and employee self-service.",
  },
  {
    slug: "biniyog-club",
    label: "Biniyog Club",
    href: "/products/biniyog-club",
    platformUrl: "https://www.biniyogclub.com",
    description: "Digital co-investment platform with KYC onboarding and investor reporting.",
  },
  {
    slug: "marine-shadi",
    label: "Marine Shadi",
    href: "/products/marine-shadi",
    platformUrl: "https://www.marineshadi.com",
    description: "Privacy-first Islamic matrimonial platform with manual verification.",
  },
];

/** Function-based solutions map to verified ERP / CRM capability areas. */
export const FUNCTION_NAV: NavLink[] = [
  { label: "Finance & Accounting", href: "/products/erp#finance", description: "Ledger, vouchers, reconciliation" },
  { label: "Inventory & Supply Chain", href: "/products/erp#inventory", description: "Warehouses, requisitions, reorder" },
  { label: "Sales & Distribution", href: "/products/erp#sales", description: "Orders, dispatch, collections" },
  { label: "Asset Management", href: "/products/erp#assets", description: "Register, depreciation, maintenance" },
  { label: "Human Resources", href: "/products/hrm", description: "Employees, attendance, payroll" },
  { label: "Sales & Marketing", href: "/products/crm", description: "Leads, pipeline, follow-ups" },
];

export const SERVICE_NAV: NavLink[] = [
  { label: "ERP & CRM Software", href: "/services/erp-crm-software" },
  { label: "Custom Software", href: "/services/custom-software-development" },
  { label: "Website Development", href: "/services/website-development" },
  { label: "Mobile Apps", href: "/services/mobile-app-development" },
  { label: "POS & Inventory", href: "/services/pos-inventory-solutions" },
  { label: "Cloud & Deployment", href: "/services/cloud-hosting-deployment" },
  { label: "Brand & Graphics", href: "/services/graphics-design-branding" },
  { label: "Video Production", href: "/services/video-editing-production" },
];

export const RESOURCE_NAV: NavLink[] = [
  { label: "Platform Portfolio", href: "/portfolio", description: "Our five live platforms in production" },
  { label: "Technology Stack", href: "/technologies", description: "How we engineer and deploy" },
  { label: "Frequently Asked Questions", href: "/#faq", description: "Products, demos and engagement" },
];

export const PRIMARY_NAV = [
  { label: "Products", menu: "products" as const },
  { label: "Solutions", menu: "solutions" as const },
  { label: "Services", menu: "services" as const },
  { label: "Resources", menu: "resources" as const },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
