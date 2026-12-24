export const COMPANY_INFO = {
  brand: "BridgeOne",
  primaryHeadline: "Engineering Digital Solutions. Empowering Real Businesses.",
  supportingHeadline: "One Vision. Connected Technologies. Limitless Possibilities.",
  supportingDescription:
    "BridgeOne builds intelligent software platforms that connect businesses, automate operations, strengthen customer relationships and create meaningful digital experiences.",
  email: "info@brg1.io",
  phone: "+880 1335 149008",
  phoneHref: "tel:+8801335149008",
  /** Every public phone line; the first is the primary number (also WhatsApp). */
  phones: [
    { label: "+880 1335 149008", href: "tel:+8801335149008" },
    { label: "+880 1335 149009", href: "tel:+8801335149009" },
    { label: "+880 1335 149024", href: "tel:+8801335149024" },
  ],
  whatsappHref:
    "https://wa.me/8801335149008?text=Hello%20BridgeOne%2C%20I%20would%20like%20to%20request%20a%20platform%20demonstration.",
  address: "MG SAM Center, 12 Mohakhali C/A (Bir Uttam AK Khandakar Road), Dhaka 1212, Bangladesh",
  mapUrl: "https://maps.app.goo.gl/Wpp7ncu9RyYxismL7",
  hours: "Saturday – Thursday: 9:00 AM – 6:00 PM (BST)",
  siteUrl: "https://brg1.io",
} as const;

export interface CapabilityItem {
  code: string;
  category: string;
  problem: string;
  capability: string;
  href: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    code: "01",
    category: "Enterprise Management",
    problem: "Fragmented accounting, inventory, procurement, and HR spreadsheets across branches.",
    capability:
      "Centralized ERP workflows unifying general ledger, payroll, asset tracking, and role-based department approvals.",
    href: "/products/erp",
  },
  {
    code: "02",
    category: "Customer Relationship Management",
    problem: "Untracked inbound inquiries and inconsistent sales follow-ups.",
    capability:
      "Structured lead distribution, pipeline stage tracking, interaction history, and team conversion monitoring.",
    href: "/products/crm",
  },
  {
    code: "03",
    category: "Business Automation",
    problem: "Manual voucher approvals, billing bottlenecks, and repetitive multi-step reporting.",
    capability:
      "Configurable workflow engines, POS & inventory automation, and real-time operational synchronization.",
    href: "/services/pos-inventory-solutions",
  },
  {
    code: "04",
    category: "Investment Technology",
    problem: "Opaque project administration and manual investor onboarding or deed tracking.",
    capability:
      "Digital KYC onboarding, project marketplace administration, payment verification, and investor reporting portals.",
    href: "/products/biniyog-club",
  },
  {
    code: "05",
    category: "Community & Matrimonial Platforms",
    problem: "Public exposure of personal data on unverified social listings.",
    capability:
      "Privacy-first digital biodata platforms with manual verification, advanced search filters, and family mediation.",
    href: "/products/marine-shadi",
  },
  {
    code: "06",
    category: "Custom Software & Web Engineering",
    problem: "Off-the-shelf software that forces teams into rigid operational compromises.",
    capability:
      "Bespoke web applications, mobile platforms, REST APIs, and cloud deployments built around real business rules.",
    href: "/services/custom-software-development",
  },
  {
    code: "07",
    category: "Data Analytics & Reporting",
    problem: "Delayed management insight trapped in disconnected operational databases.",
    capability:
      "Structured relational schemas, audit-ready financial statements, and live executive dashboards.",
    href: "/solutions",
  },
  {
    code: "08",
    category: "Cloud & Brand Systems",
    problem: "Slow legacy hosting and inconsistent digital product identities.",
    capability:
      "Managed VPS/cloud deployment, CI/CD delivery, corporate brand systems, and commercial media production.",
    href: "/services",
  },
];

export interface TechArea {
  area: string;
  summary: string;
  technologies: string[];
}

/**
 * Only technologies verified inside the existing BridgeOne codebase & product architecture.
 */
export const TECH_ARCHITECTURE: TechArea[] = [
  {
    area: "Frontend Engineering",
    summary: "App Router server rendering, strict TypeScript interfaces, and real-time WebGL product visualization.",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Three.js / R3F", "GSAP"],
  },
  {
    area: "Backend & API Development",
    summary: "Route handlers, transactional mail pipelines, form validation, and structured REST/JSON endpoints.",
    technologies: ["Node.js", "Next.js Route Handlers", "Nodemailer SMTP", "REST APIs"],
  },
  {
    area: "Database & Caching",
    summary: "Relational modeling, type-safe ORM queries, and low-latency in-memory caching used across BridgeOne suites.",
    technologies: ["PostgreSQL", "Prisma ORM", "Redis"],
  },
  {
    area: "Infrastructure & Optimization",
    summary: "Containerized builds, Turbopack compilation, AVIF/WebP media delivery, and strict security headers.",
    technologies: ["Docker", "Nginx", "Linux VPS", "Turbopack", "WebP / AVIF"],
  },
];

export interface MethodologyStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: "01",
    title: "Discover",
    description: "Understand business requirements, users and objectives.",
    deliverable: "Operational audit & requirement scope",
  },
  {
    step: "02",
    title: "Design",
    description: "Develop product architecture, UX and interface systems.",
    deliverable: "Information architecture & UI tokens",
  },
  {
    step: "03",
    title: "Engineer",
    description: "Build scalable, maintainable software.",
    deliverable: "Typed frontend, APIs & relational schema",
  },
  {
    step: "04",
    title: "Validate",
    description: "Test functionality, security, accessibility and performance.",
    deliverable: "End-to-end QA & accessibility checks",
  },
  {
    step: "05",
    title: "Evolve",
    description: "Improve products through ongoing feedback and iteration.",
    deliverable: "Continuous enhancements & support",
  },
];

export const DIFFERENTIATORS = [
  {
    title: "Business-First Technology",
    description:
      "Every module starts from real operational bottlenecks—accounting controls, lead follow-ups, investor compliance, or family privacy.",
  },
  {
    title: "Product-Focused Engineering",
    description:
      "We build and operate our own multi-domain software platforms, bringing product-owner rigor to every client engagement.",
  },
  {
    title: "User-Centered Design",
    description:
      "Clear typography, bilingual readiness, and responsive workflows built for daily operators on desktop and mobile.",
  },
  {
    title: "Scalable Architecture",
    description:
      "Modular TypeScript, React, and relational database foundations structured to expand cleanly as organizations grow.",
  },
  {
    title: "Continuous Improvement",
    description:
      "Live platforms are refined continuously from real operator feedback, performance profiling, and changing business rules.",
  },
  {
    title: "Long-Term Collaboration",
    description:
      "Direct communication with our Mohakhali engineering team from initial architecture discovery through ongoing operation.",
  },
];
