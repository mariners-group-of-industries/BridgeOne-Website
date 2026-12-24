export type ProductSlug = "erp" | "crm" | "hrm" | "biniyog-club" | "marine-shadi";

export interface ProductScreenshot {
  src: string;
  alt: string;
  label: string;
  kind: "desktop" | "mobile";
  width: number;
  height: number;
}

export interface ProductDefinition {
  slug: ProductSlug;
  index: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  positioning: string;
  overview: string;
  liveUrl: string;
  domainLabel: string;
  logoSrc: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  logoSurface: "light" | "dark";
  accentHex: string;
  secondaryHex: string;
  surfaceTint: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  secondaryCtaType: "demo" | "external";
  authNote?: string;
  highlights: string[];
  problemsSolved: { title: string; description: string }[];
  verifiedCapabilities: { title: string; description: string }[];
  targetUsers: string[];
  benefits: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  screenshots: ProductScreenshot[];
  heroTextureSrc: string;
}

export const PRODUCTS: ProductDefinition[] = [
  {
    slug: "erp",
    index: "01",
    name: "BridgeOne ERP",
    shortName: "ERP",
    category: "Enterprise Resource Planning",
    tagline: "Centralized Enterprise Operations & Financial Control",
    positioning:
      "A centralized enterprise management platform designed to simplify business operations, connect departments and improve organizational efficiency.",
    overview:
      "BridgeOne ERP unifies financial accounting, multi-warehouse inventory, procurement workflows, human resources, and payroll into a single role-controlled enterprise platform built for multi-branch organizations.",
    liveUrl: "https://erp.brg1.io",
    domainLabel: "erp.brg1.io",
    logoSrc: "/brand/logo-color.png",
    logoAlt: "BridgeOne ERP logo",
    logoWidth: 175,
    logoHeight: 36,
    logoSurface: "light",
    accentHex: "#2563EB",
    secondaryHex: "#38BDF8",
    surfaceTint: "#EFF6FF",
    primaryCtaLabel: "Explore BridgeOne ERP",
    secondaryCtaLabel: "Request a Demo",
    secondaryCtaType: "demo",
    authNote:
      "Public access at erp.brg1.io is protected behind role-based account authentication. Captured screens below reflect the live sign-in portal; internal workspace screenshots are available during a guided live demo.",
    highlights: [
      "Accounting and general ledger workflows",
      "Human resource and payroll management",
      "Multi-branch inventory and procurement",
      "Role-based access control and reporting",
    ],
    problemsSolved: [
      {
        title: "Disconnected Departmental Spreadsheets",
        description:
          "Eliminates manual handoffs between finance, procurement, HR, and warehouse teams operating in separate files.",
      },
      {
        title: "Slow Month-End Financial Closing",
        description:
          "Standardizes voucher approvals, double-entry journal postings, and ledger reconciliation across branches.",
      },
      {
        title: "Unverified Stock & Approval Bottlenecks",
        description:
          "Tracks purchase requisitions, goods receipts, and inter-branch stock movement under hierarchical permissions.",
      },
    ],
    verifiedCapabilities: [
      {
        title: "Accounting & Finance",
        description:
          "Double-entry general ledger structure, voucher approval flows, bank reconciliation, and profit & loss reporting.",
      },
      {
        title: "Human Resource & Payroll",
        description:
          "Employee records, attendance integration, leave management, and automated monthly salary sheet processing.",
      },
      {
        title: "Inventory & Procurement",
        description:
          "Multi-warehouse stock visibility, purchase requisitions, vendor ledgers, and reorder threshold monitoring.",
      },
      {
        title: "Workspace Analytics",
        description:
          "Team activity, task throughput, approval turnaround and workload balance across departments.",
      },
      {
        title: "Sales & Distribution",
        description:
          "Sales orders, territory performance, dispatch tracking and collections connected to inventory and finance.",
      },
      {
        title: "Asset Management",
        description:
          "Central asset register with assignments, locations, depreciation and maintenance schedules.",
      },
      {
        title: "Department & Multi-Company Control",
        description:
          "Cost-center tracking, branch-level visibility, and role-based access control (RBAC) for leadership and staff.",
      },
    ],
    targetUsers: [
      "Trading conglomerates and multi-branch enterprises",
      "Wholesale, retail, and distribution networks",
      "Manufacturing and agro-processing operations",
      "Maritime, logistics, and service corporations",
    ],
    benefits: [
      {
        title: "Single Operational Source of Truth",
        description:
          "Finance, inventory, and HR teams operate from synchronized records with traceable approval history.",
      },
      {
        title: "Configurable Approval Hierarchies",
        description:
          "Permissions and voucher workflows align with your existing corporate governance and department structure.",
      },
      {
        title: "Flexible Deployment Options",
        description:
          "Built for managed cloud servers or dedicated private infrastructure depending on organizational policy.",
      },
    ],
    faqs: [
      {
        question: "Why does erp.brg1.io show a sign-in screen publicly?",
        answer:
          "BridgeOne ERP is a live production enterprise platform protected by authenticated phone-and-password access. To protect client operational data, workspace modules are shown live during a scheduled 1-on-1 demonstration.",
      },
      {
        question: "Can BridgeOne ERP be configured for multiple branches or companies?",
        answer:
          "Yes. The platform supports multi-branch and multi-company structures with branch-level cost centers and consolidated reporting.",
      },
      {
        question: "Does it support role-based access control?",
        answer:
          "Yes. Administrators define granular permissions by department, role, and approval stage.",
      },
    ],
    screenshots: [
      {
        src: "/images/products/bridgeone-erp/desktop-hero.webp",
        alt: "BridgeOne ERP live authenticated sign-in portal on desktop",
        label: "Live Authentication Portal (Desktop)",
        kind: "desktop",
        width: 2880,
        height: 2000,
      },
      {
        src: "/images/products/bridgeone-erp/mobile-hero.webp",
        alt: "BridgeOne ERP responsive sign-in interface on mobile",
        label: "Responsive Mobile Sign-In",
        kind: "mobile",
        width: 780,
        height: 1688,
      },
    ],
    heroTextureSrc: "/images/products/bridgeone-erp/desktop-hero.webp",
  },
  {
    slug: "crm",
    index: "02",
    name: "BridgeOne CRM",
    shortName: "CRM",
    category: "Customer Relationship Management",
    tagline: "Structured Sales Pipelines & Customer Relationship Tracking",
    positioning:
      "An intelligent CRM platform designed to streamline lead management, customer interactions, sales activities and business growth.",
    overview:
      "BridgeOne CRM organizes inbound inquiries, sales pipeline stages, team follow-ups, and branded quotation workflows into a focused workspace for commercial and sales teams.",
    liveUrl: "https://crm.brg1.io",
    domainLabel: "crm.brg1.io",
    logoSrc: "/brand/logo-color.png",
    logoAlt: "BridgeOne CRM logo",
    logoWidth: 175,
    logoHeight: 36,
    logoSurface: "light",
    accentHex: "#0D9488",
    secondaryHex: "#2563EB",
    surfaceTint: "#F0FDFA",
    primaryCtaLabel: "Explore BridgeOne CRM",
    secondaryCtaLabel: "Request a Demo",
    secondaryCtaType: "demo",
    authNote:
      "Public access at crm.brg1.io is gated behind authenticated session sign-in. Captured screens show the live dark-mode portal interface; internal pipeline views are presented in live scheduled demos.",
    highlights: [
      "Lead management and assignment",
      "Visual sales pipeline tracking",
      "Follow-up and activity logs",
      "Customer and quotation workflows",
    ],
    problemsSolved: [
      {
        title: "Missed & Untracked Inbound Leads",
        description:
          "Captures inquiries from web and messaging channels into one queue so prospects are assigned promptly.",
      },
      {
        title: "Opaque Sales Pipeline Visibility",
        description:
          "Replaces scattered spreadsheets and chat threads with structured deal stages and follow-up reminders.",
      },
      {
        title: "Slow Quotation Turnaround",
        description:
          "Standardizes customer records and quotation generation so sales teams respond with consistent documentation.",
      },
    ],
    verifiedCapabilities: [
      {
        title: "Lead Management & Distribution",
        description:
          "Centralized lead intake with structured assignment across sales representatives and territories.",
      },
      {
        title: "Sales Pipeline Tracking",
        description:
          "Stage-by-stage deal progression tracking from initial inquiry through proposal and closure.",
      },
      {
        title: "Customer Communication & Follow-Ups",
        description:
          "Chronological interaction notes, call logs, and scheduled follow-up reminders tied to each account.",
      },
      {
        title: "Sales Activity & Conversion Visibility",
        description:
          "Team activity tracking and conversion visibility for sales managers without manual status meetings.",
      },
    ],
    targetUsers: [
      "B2B sales and corporate account teams",
      "Real estate, industrial supply, and trading firms",
      "Service organizations managing high-value inquiries",
      "Growing commercial teams standardizing follow-up discipline",
    ],
    benefits: [
      {
        title: "Accountable Sales Execution",
        description:
          "Every lead has an owner, a stage, and a documented interaction trail.",
      },
      {
        title: "Consistent Client Documentation",
        description:
          "Keeps prospect history, proposals, and follow-up commitments accessible across authorized team members.",
      },
      {
        title: "Focused Low-Friction Interface",
        description:
          "Designed for daily sales speed across desktop and mobile browsers.",
      },
    ],
    faqs: [
      {
        question: "Why is crm.brg1.io behind a sign-in screen?",
        answer:
          "crm.brg1.io serves live organizational sales data over authenticated sessions. Internal pipeline boards and lead views are demonstrated privately on request.",
      },
      {
        question: "Can BridgeOne CRM be tailored to our sales stages?",
        answer:
          "Yes. Deal stages, lead sources, and user roles can be configured to match your commercial workflow.",
      },
      {
        question: "How do we view the full CRM workspace?",
        answer:
          "Use the Request a Demo action on this page to schedule a live walkthrough with our engineering team.",
      },
    ],
    screenshots: [
      {
        src: "/images/products/bridgeone-crm/desktop-hero.webp",
        alt: "BridgeOne CRM live dark-mode authenticated sign-in interface on desktop",
        label: "Live CRM Portal (Desktop)",
        kind: "desktop",
        width: 2880,
        height: 2000,
      },
      {
        src: "/images/products/bridgeone-crm/mobile-hero.webp",
        alt: "BridgeOne CRM responsive sign-in screen on mobile",
        label: "Responsive Mobile Portal",
        kind: "mobile",
        width: 780,
        height: 1688,
      },
    ],
    heroTextureSrc: "/images/products/bridgeone-crm/desktop-hero.webp",
  },
  {
    slug: "hrm",
    index: "03",
    name: "BridgeOne HRM",
    shortName: "HRM",
    category: "Human Resource Management",
    tagline: "Attendance, Leave & Payroll from One Employee Record",
    positioning:
      "A human resource platform that takes biometric attendance, shifts, leave and overtime through to an approved salary sheet and a published payslip.",
    overview:
      "BridgeOne HRM manages employee records, device attendance, shift calendars, leave, overtime and multi-stage payroll approval across offices, and gives every employee a self-service workspace.",
    liveUrl: "https://erp.brg1.io",
    domainLabel: "erp.brg1.io",
    logoSrc: "/brand/logo-color.png",
    logoAlt: "BridgeOne HRM logo",
    logoWidth: 175,
    logoHeight: 36,
    logoSurface: "light",
    accentHex: "#4F46E5",
    secondaryHex: "#2563EB",
    surfaceTint: "#EEF2FF",
    primaryCtaLabel: "Explore BridgeOne HRM",
    secondaryCtaLabel: "Request a Demo",
    secondaryCtaType: "demo",
    authNote:
      "BridgeOne HRM runs inside the BridgeOne platform at erp.brg1.io, behind role-based sign-in. The full workspace is shown in a scheduled live demo.",
    highlights: [
      "Biometric attendance and shift calendars",
      "Leave, movement and overtime approval",
      "Payroll with multi-stage approval",
      "Employee self-service and payslips",
    ],
    problemsSolved: [
      {
        title: "Attendance Re-Typed Before Every Payroll",
        description:
          "Punches arrive from the attendance device and feed the salary sheet directly, with late and absence deductions worked out by your own rules.",
      },
      {
        title: "Leave Approved in Chat, Forgotten at Month End",
        description:
          "Applications, balances and decisions are kept on the employee record, so approved leave and official visits are already counted when salaries are calculated.",
      },
      {
        title: "Salary Sheets Nobody Can Trace",
        description:
          "Each payroll batch keeps its calculation, its approval stages and the name of everyone who submitted, approved or rejected it.",
      },
    ],
    verifiedCapabilities: [
      {
        title: "Employee Records",
        description:
          "Personal, job, academic and salary details with documents, employment history and reporting managers.",
      },
      {
        title: "Biometric Attendance",
        description:
          "ZKTeco device integration with daily in and out times, late tracking and WhatsApp attendance notifications.",
      },
      {
        title: "Shift Calendars & Rosters",
        description:
          "Work calendars, general and rotating shifts, weekly off days and holidays assigned by office or employee.",
      },
      {
        title: "Leave & Movement",
        description:
          "Applications with attachments, balances by leave type, and official visits recorded separately from absence.",
      },
      {
        title: "Overtime",
        description:
          "Overtime calculated from attendance or entered manually, then approved before it is paid.",
      },
      {
        title: "Payroll & Payslips",
        description:
          "Monthly salary batches by office with allowances, provident fund and attendance deductions, multi-stage approval and published payslips.",
      },
      {
        title: "Bonus & Increment",
        description:
          "Bonus runs based on service length and gross salary, and increments with an effective date and approval.",
      },
      {
        title: "Employee Self-Service",
        description:
          "Each employee sees their own attendance, calendar, leave balance and payslips, and can request a correction.",
      },
      {
        title: "Policies & Notices",
        description:
          "HR rules in one place, with notices, company policies and a code of conduct that employees acknowledge.",
      },
      {
        title: "HR Analytics & Reports",
        description:
          "Office and department dashboards, plus 30+ reports including job cards, salary sheets, PF statements and salary certificates.",
      },
    ],
    targetUsers: [
      "HR and payroll teams in multi-office companies",
      "Factories and plants running shifts",
      "Corporate groups with several business units",
      "Companies with field and sales staff",
    ],
    benefits: [
      {
        title: "Payroll Built on Real Attendance",
        description:
          "The salary sheet is calculated from the same attendance, leave and overtime records that HR approves during the month.",
      },
      {
        title: "Policies You Set Yourself",
        description:
          "Leave types, late rules, allowances, bonus and provident fund are configured by HR to match company policy.",
      },
      {
        title: "Employees Answer Their Own Questions",
        description:
          "Balances, payslips and attendance history are available to each employee without a request to the HR desk.",
      },
    ],
    faqs: [
      {
        question: "How does BridgeOne HRM relate to BridgeOne ERP?",
        answer:
          "BridgeOne HRM is the people and payroll product on the BridgeOne platform. It uses the same sign-in, offices and roles as BridgeOne ERP, and posts payroll to the ERP's accounts.",
      },
      {
        question: "Which attendance devices does it work with?",
        answer:
          "It integrates with ZKTeco biometric devices. Tell us your device model when you book a demo and we will confirm compatibility.",
      },
      {
        question: "Can payroll go through more than one approver?",
        answer:
          "Yes. A salary batch moves through the approval stages you set up, and payslips can be published only after the final approval.",
      },
      {
        question: "How are salaries paid out?",
        answer:
          "Each employee can be set to bank, cash or mobile financial services such as bKash and Nagad. The system prepares the salary advice; your team makes the payment.",
      },
    ],
    screenshots: [
      {
        src: "/images/products/bridgeone-erp/desktop-hero.webp",
        alt: "BridgeOne platform sign-in portal used by BridgeOne HRM",
        label: "Platform Sign-In (Desktop)",
        kind: "desktop",
        width: 2880,
        height: 2000,
      },
    ],
    heroTextureSrc: "/images/products/bridgeone-erp/desktop-hero.webp",
  },
  {
    slug: "biniyog-club",
    index: "04",
    name: "Biniyog Club",
    shortName: "Biniyog Club",
    category: "Digital Investment Management Platform",
    tagline: "Structured Co-Investment & Transparent Capital Administration",
    positioning:
      "A digital investment ecosystem connecting investors with real business opportunities while simplifying investment administration and reporting.",
    overview:
      "Biniyog Club enables verified investors to discover vetted commercial projects and business group opportunities in Bangladesh, backed by KYC onboarding, segregated capital administration, numbered legal deeds, and structured investor reporting.",
    liveUrl: "https://www.biniyogclub.com",
    domainLabel: "biniyogclub.com",
    logoSrc: "/logos/biniyog-club.png",
    logoAlt: "Biniyog Club official logo",
    logoWidth: 160,
    logoHeight: 112,
    logoSurface: "light",
    accentHex: "#008652",
    secondaryHex: "#10B981",
    surfaceTint: "#ECFDF5",
    primaryCtaLabel: "Explore Biniyog Club",
    secondaryCtaLabel: "View Platform",
    secondaryCtaType: "external",
    highlights: [
      "Digital investor onboarding & NID/Passport KYC",
      "Vetted project listings across six business segments",
      "Segregated project funds & numbered legal deeds",
      "Bank & mobile payment verification and investor reporting",
    ],
    problemsSolved: [
      {
        title: "Fragmented Offline Co-Investment Administration",
        description:
          "Replaces informal paperwork and manual spreadsheets with structured digital onboarding, KYC verification, and documented project listings.",
      },
      {
        title: "Lack of Visibility into Capital Deployment",
        description:
          "Provides clear project terms, funding progress, target amounts, and disbursement schedules in one investor portal.",
      },
      {
        title: "Manual Payment & Deed Recordkeeping",
        description:
          "Streamlines BEFTN/NPSB/RTGS bank transfer and bKash/Nagad proof submission with receipt and deed tracking.",
      },
    ],
    verifiedCapabilities: [
      {
        title: "Digital Investor Onboarding & KYC",
        description:
          "Registration and identity verification for Bangladeshi citizens and NRBs via National ID (NID) or Passport.",
      },
      {
        title: "Investment Project Marketplace & Group Tiers",
        description:
          "Filterable commercial opportunities across Transportation, Food & Hospitality, Printing & Packaging, Furniture & Decor, and corporate holding groups.",
      },
      {
        title: "Transparent Lifecycle & Legal Deeds",
        description:
          "Four-stage lifecycle (Sourcing, Due Diligence, Approval & Listing, Monitoring & Reporting) with segregated project accounts and numbered deeds.",
      },
      {
        title: "Investor Dashboard & Payment Verification",
        description:
          "Dedicated dashboard tracking wallet balance, scheduled disbursements, transaction logs, and uploaded payment proofs (without guaranteeing investment returns).",
      },
    ],
    targetUsers: [
      "Verified individual and NRB co-investors (18+ with NID or Passport)",
      "Commercial business groups raising structured project capital",
      "Operations teams administering multi-project disbursements and deeds",
    ],
    benefits: [
      {
        title: "Accessible Entry Thresholds",
        description:
          "Supports project participation starting from BDT 5,000 alongside clear term lengths and minimum entry disclosures.",
      },
      {
        title: "Documented Governance",
        description:
          "Every confirmed participation is linked to segregated project accounting, payment verification, and numbered legal agreements.",
      },
      {
        title: "Bilingual Web Accessibility",
        description:
          "Supports English and Bangla language switching with a comprehensive investor knowledge base.",
      },
    ],
    faqs: [
      {
        question: "Who is eligible to register on Biniyog Club?",
        answer:
          "Bangladeshi citizens aged 18 or above with a valid National ID (NID) or Passport, as well as Non-Resident Bangladeshis (NRBs) with a valid Bangladeshi passport, can register and complete KYC verification.",
      },
      {
        question: "Does Biniyog Club guarantee investment returns?",
        answer:
          "No. Commercial project listings display estimated return ranges and terms based on project structure, and all investments carry business risk outlined in the project disclosures and legal deeds.",
      },
      {
        question: "What payment channels are supported?",
        answer:
          "The platform documents bank transfers (BEFTN, NPSB, RTGS) into designated project accounts as well as bKash and Nagad with payment proof verification.",
      },
    ],
    screenshots: [
      {
        src: "/images/products/biniyog-club/desktop-hero.webp",
        alt: "Biniyog Club public homepage showing investment platform positioning and live projects",
        label: "Platform Homepage",
        kind: "desktop",
        width: 2880,
        height: 2000,
      },
      {
        src: "/images/products/biniyog-club/desktop-page-1.webp",
        alt: "Biniyog Club live investment projects marketplace with search and filters",
        label: "Live Project Marketplace",
        kind: "desktop",
        width: 2880,
        height: 2000,
      },
      {
        src: "/images/products/biniyog-club/desktop-dashboard-preview.webp",
        alt: "Biniyog Club investor dashboard preview and segregated capital disclosures",
        label: "Investor Dashboard Preview",
        kind: "desktop",
        width: 2880,
        height: 2000,
      },
      {
        src: "/images/products/biniyog-club/mobile-hero.webp",
        alt: "Biniyog Club responsive mobile homepage",
        label: "Mobile View",
        kind: "mobile",
        width: 780,
        height: 1688,
      },
    ],
    heroTextureSrc: "/images/products/biniyog-club/desktop-page-1.webp",
  },
  {
    slug: "marine-shadi",
    index: "05",
    name: "Marine Shadi",
    shortName: "Marine Shadi",
    category: "Islamic Matrimonial Platform",
    tagline: "Privacy-First Islamic Matrimony for Individuals & Families",
    positioning:
      "A privacy-focused matrimonial platform designed to help individuals and families discover compatible life partners through an organized, respectful and Islamic approach.",
    overview:
      "Marine Shadi serves practicing Muslims and maritime families seeking righteous life partners under Islamic principles, combining structured digital biodata search with manual profile verification and guardian-protected contact privacy.",
    liveUrl: "https://www.marineshadi.com",
    domainLabel: "marineshadi.com",
    logoSrc: "/logos/marine-shadi.png",
    logoAlt: "Marine Shadi official logo",
    logoWidth: 320,
    logoHeight: 100,
    logoSurface: "dark",
    accentHex: "#E11D48",
    secondaryHex: "#FB7185",
    surfaceTint: "#FFF1F2",
    primaryCtaLabel: "Explore Marine Shadi",
    secondaryCtaLabel: "Visit Platform",
    secondaryCtaType: "external",
    highlights: [
      "Structured digital biodata profiles",
      "Multi-criteria search by ID, age, district & education",
      "Manual team profile verification workflow",
      "Guardian-protected contact privacy via helpline",
    ],
    problemsSolved: [
      {
        title: "Public Exposure of Sensitive Family Details",
        description:
          "Keeps full legal names and direct guardian phone numbers private rather than publishing personal contact information openly online.",
      },
      {
        title: "Unverified Profiles & Informal Matchmaking",
        description:
          "Combines structured biodata fields with manual verification and clear religious/family preference filters.",
      },
      {
        title: "Disconnected Search Across Geography & Communities",
        description:
          "Allows individuals and expatriate or maritime families to search across all Bangladesh districts, education levels, and practice preferences.",
      },
    ],
    verifiedCapabilities: [
      {
        title: "Digital Biodata Profiles",
        description:
          "Organized candidate biodata publishing covering marital status, age, height, location, education, profession, and religious practice.",
      },
      {
        title: "Advanced Biodata Filtering",
        description:
          "Search by Biodata ID, age range, height range, division/district/thana, education, profession, and marine & maritime background filters.",
      },
      {
        title: "Manual Profile Verification",
        description:
          "Every published biodata undergoes manual verification by the Marine Shadi team prior to connection workflows.",
      },
      {
        title: "Family-Oriented Privacy & Helpline Mediation",
        description:
          "Protects candidate dignity by routing verified family contact details through official helpline and WhatsApp coordination, with Bangla/English language support.",
      },
    ],
    targetUsers: [
      "Practicing Muslim individuals seeking Shariah-aligned marriage",
      "Parents and guardians coordinating family introductions",
      "Mariners, maritime officers, and expatriate Bangladeshi families",
    ],
    benefits: [
      {
        title: "Dignified Privacy Controls",
        description:
          "Personal names and guardian phone numbers are never exposed publicly on open listing pages.",
      },
      {
        title: "Organized Four-Step Workflow",
        description:
          "Guides families clearly from creating a biodata and filtering matches to initiating respectful contact and marriage.",
      },
      {
        title: "Bilingual Accessibility",
        description:
          "Built with instant Bangla and English support so families across generations can navigate comfortably.",
      },
    ],
    faqs: [
      {
        question: "How does Marine Shadi protect candidate privacy?",
        answer:
          "Full legal names and direct mobile numbers are not published openly on the website. Genuine marriage inquiries coordinate verified family details through the official Marine Shadi helpline.",
      },
      {
        question: "Are profiles verified before appearing on the platform?",
        answer:
          "Yes. Marine Shadi states that every profile is manually reviewed and verified by its team.",
      },
      {
        question: "Is Marine Shadi only for maritime professionals?",
        answer:
          "While it began serving mariners and includes a dedicated marine/maritime filter, it is open to the broader practicing Muslim community and their families.",
      },
    ],
    screenshots: [
      {
        src: "/images/products/marine-shadi/desktop-hero.webp",
        alt: "Marine Shadi homepage with Islamic matrimonial positioning and biodata search bar",
        label: "Platform Homepage & Search",
        kind: "desktop",
        width: 2880,
        height: 2000,
      },
      {
        src: "/images/products/marine-shadi/desktop-section.webp",
        alt: "Marine Shadi four-step Islamic matchmaking workflow",
        label: "Four-Step Matchmaking Flow",
        kind: "desktop",
        width: 2880,
        height: 2000,
      },
      {
        src: "/images/products/marine-shadi/desktop-about.webp",
        alt: "Marine Shadi mission and Islamic values overview page",
        label: "Mission & Values Overview",
        kind: "desktop",
        width: 2880,
        height: 2000,
      },
      {
        src: "/images/products/marine-shadi/mobile-hero.webp",
        alt: "Marine Shadi responsive mobile homepage and biodata filter",
        label: "Mobile Search Experience",
        kind: "mobile",
        width: 780,
        height: 1688,
      },
    ],
    heroTextureSrc: "/images/products/marine-shadi/desktop-hero.webp",
  },
];

export function getProductBySlug(slug: string): ProductDefinition | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
