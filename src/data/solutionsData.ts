/**
 * Industry solutions. Every capability referenced here maps to a verified
 * capability in productsData (ERP: accounting, HR & payroll, inventory &
 * procurement, multi-branch RBAC; CRM: leads, pipeline, follow-ups, quotations)
 * or to a BridgeOne service. KPI values are illustrative demo figures and are
 * labelled as such wherever they render.
 */
export type IndustrySlug =
  | "manufacturing"
  | "retail"
  | "distribution"
  | "corporate"
  | "logistics"
  | "professional-services";

export interface IndustryKpi {
  label: string;
  value: string;
  delta?: string;
  tone?: "up" | "down" | "neutral";
}

export interface IndustrySolution {
  slug: IndustrySlug;
  name: string;
  shortName: string;
  headline: string;
  summary: string;
  icon: "Factory" | "Store" | "Truck" | "Building2" | "Ship" | "Briefcase";
  challenges: { title: string; description: string }[];
  modules: { name: string; product: "ERP" | "CRM" | "HRM" | "Service"; description: string }[];
  kpis: IndustryKpi[];
  preview: "production" | "outlets" | "routes" | "consolidated" | "fleet" | "projects";
  ctaService: string;
}

export const INDUSTRIES: IndustrySolution[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing & Agro-Processing",
    shortName: "Manufacturing",
    headline: "Raw material to finished goods, accounted for at every step.",
    summary:
      "Connect procurement, multi-warehouse stock and cost-center accounting so production teams and finance work from the same records.",
    icon: "Factory",
    challenges: [
      {
        title: "Raw material visibility",
        description: "Stock across factory stores and warehouses is reconciled manually at month end.",
      },
      {
        title: "Purchase approvals",
        description: "Requisitions move through email and paper, delaying procurement.",
      },
      {
        title: "Cost attribution",
        description: "Expenses cannot be traced cleanly to production units or cost centers.",
      },
    ],
    modules: [
      { name: "Inventory & Procurement", product: "ERP", description: "Requisitions, goods receipts, vendor ledgers and reorder thresholds." },
      { name: "Accounting & Finance", product: "ERP", description: "Double-entry ledger with cost-center tracking." },
      { name: "HR & Payroll", product: "HRM", description: "Shift attendance integration and monthly salary sheets." },
    ],
    kpis: [
      { label: "Stores tracked", value: "6", tone: "neutral" },
      { label: "Open requisitions", value: "14", delta: "-3", tone: "down" },
      { label: "Below reorder level", value: "9 SKUs", tone: "neutral" },
    ],
    preview: "production",
    ctaService: "BridgeOne ERP",
  },
  {
    slug: "retail",
    name: "Retail & Wholesale",
    shortName: "Retail",
    headline: "Every outlet, every counter, one stock position.",
    summary:
      "Combine POS and inventory solutions with ERP accounting so outlet sales, stock movement and daily cash are visible centrally.",
    icon: "Store",
    challenges: [
      { title: "Outlet stock drift", description: "Branch inventory diverges from head-office records between audits." },
      { title: "Slow counter billing", description: "Manual billing creates queues and pricing inconsistencies." },
      { title: "Delayed daily reporting", description: "Owners wait for spreadsheets to see what each outlet sold." },
    ],
    modules: [
      { name: "POS & Inventory", product: "Service", description: "Counter billing with centralized multi-outlet inventory." },
      { name: "Inventory & Procurement", product: "ERP", description: "Inter-branch stock movement and reorder monitoring." },
      { name: "Accounting & Finance", product: "ERP", description: "Branch-level cost centers and consolidated reporting." },
    ],
    kpis: [
      { label: "Outlets online", value: "12", tone: "neutral" },
      { label: "Transfers pending", value: "5", tone: "neutral" },
      { label: "Low-stock alerts", value: "18", delta: "+4", tone: "up" },
    ],
    preview: "outlets",
    ctaService: "POS & Inventory Solutions",
  },
  {
    slug: "distribution",
    name: "Distribution & Trading",
    shortName: "Distribution",
    headline: "From enquiry to invoice without losing the thread.",
    summary:
      "Pair CRM lead and quotation workflows with ERP inventory and accounting for trading houses managing many accounts and warehouses.",
    icon: "Truck",
    challenges: [
      { title: "Untracked enquiries", description: "Customer requests arrive by phone and chat and are not followed up consistently." },
      { title: "Quotation turnaround", description: "Pricing and stock checks take days across disconnected tools." },
      { title: "Receivable visibility", description: "Sales and finance disagree on what each account owes." },
    ],
    modules: [
      { name: "Lead & Pipeline Management", product: "CRM", description: "Structured lead assignment and stage tracking." },
      { name: "Quotation Workflows", product: "CRM", description: "Consistent customer records and quotation documents." },
      { name: "Inventory & Accounting", product: "ERP", description: "Multi-warehouse stock and customer ledgers." },
    ],
    kpis: [
      { label: "Active accounts", value: "340", tone: "neutral" },
      { label: "Quotes this week", value: "27", delta: "+6", tone: "up" },
      { label: "Warehouses", value: "4", tone: "neutral" },
    ],
    preview: "routes",
    ctaService: "BridgeOne CRM",
  },
  {
    slug: "corporate",
    name: "Corporate & Multi-Branch Groups",
    shortName: "Corporate",
    headline: "Many companies. One governed view.",
    summary:
      "Multi-company and multi-branch structures with role-based access, approval hierarchies and consolidated financial reporting.",
    icon: "Building2",
    challenges: [
      { title: "Fragmented entities", description: "Each sister concern keeps its own books and formats." },
      { title: "Approval governance", description: "Vouchers and purchases bypass the intended approval chain." },
      { title: "Leadership reporting", description: "Group-level figures are assembled by hand every month." },
    ],
    modules: [
      { name: "Department & Multi-Company Control", product: "ERP", description: "Cost centers, branch visibility and RBAC." },
      { name: "Accounting & Finance", product: "ERP", description: "Voucher approvals, reconciliation and P&L reporting." },
      { name: "HR & Payroll", product: "HRM", description: "Group-wide employee records and salary processing." },
    ],
    kpis: [
      { label: "Entities", value: "8", tone: "neutral" },
      { label: "Vouchers awaiting approval", value: "23", tone: "neutral" },
      { label: "Branches", value: "15", tone: "neutral" },
    ],
    preview: "consolidated",
    ctaService: "BridgeOne ERP",
  },
  {
    slug: "logistics",
    name: "Logistics & Maritime Services",
    shortName: "Logistics",
    headline: "Operations that move, records that keep up.",
    summary:
      "Service corporations in logistics and maritime operations use ERP finance and HR alongside custom software for operational workflows.",
    icon: "Ship",
    challenges: [
      { title: "Crew and staff records", description: "Employee documents and payroll live across multiple files." },
      { title: "Job-level costing", description: "Expenses are hard to attribute to individual jobs or vessels." },
      { title: "Field-to-office gaps", description: "Operational updates reach the office late." },
    ],
    modules: [
      { name: "HR & Payroll", product: "HRM", description: "Employee records, leave and salary processing." },
      { name: "Accounting & Finance", product: "ERP", description: "Cost-center tracking per job, unit or branch." },
      { name: "Custom Software & Mobile", product: "Service", description: "Purpose-built operational tools and mobile apps." },
    ],
    kpis: [
      { label: "Cost centers", value: "21", tone: "neutral" },
      { label: "Staff records", value: "410", tone: "neutral" },
      { label: "Payroll status", value: "Processed", tone: "neutral" },
    ],
    preview: "fleet",
    ctaService: "Custom Software Development",
  },
  {
    slug: "professional-services",
    name: "Professional & B2B Services",
    shortName: "Services",
    headline: "Every high-value enquiry owned and followed up.",
    summary:
      "Service firms handling high-value inquiries use CRM pipelines, interaction history and follow-up reminders to keep commitments visible.",
    icon: "Briefcase",
    challenges: [
      { title: "Lost follow-ups", description: "Promised call-backs depend on individual memory." },
      { title: "No pipeline view", description: "Managers learn deal status only in weekly meetings." },
      { title: "Scattered client history", description: "Proposals and notes live in personal inboxes." },
    ],
    modules: [
      { name: "Lead Management", product: "CRM", description: "Centralized intake with assignment across the team." },
      { name: "Follow-Ups & Activity", product: "CRM", description: "Interaction notes, call logs and reminders." },
      { name: "Conversion Visibility", product: "CRM", description: "Team activity and stage conversion for managers." },
    ],
    kpis: [
      { label: "Open opportunities", value: "48", tone: "neutral" },
      { label: "Follow-ups due today", value: "11", tone: "neutral" },
      { label: "Proposals sent", value: "9", delta: "+2", tone: "up" },
    ],
    preview: "projects",
    ctaService: "BridgeOne CRM",
  },
];

export function getIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug);
}
