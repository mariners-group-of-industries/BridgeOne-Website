"use client";

import type { CSSProperties } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Boxes,
  Building2,
  CheckCircle2,
  Clock3,
  FileText,
  Landmark,
  LayoutDashboard,
  ShieldCheck,
  TriangleAlert,
  Users,
  Wallet,
  BarChart3,
  Truck,
  Monitor,
  ClipboardCheck,
  FileSpreadsheet,
} from "@/components/ui/glyphs";
import { AreaChart, Avatar, BarChart, CountUp, KpiCard, Ring, Status } from "./charts";
import type { ShellModule } from "./DashboardShell";
import { cn } from "@/lib/utils";

/** All figures and names below are fictional demo data. */
export const ERP_ACCENT = "#2563EB";

export const ERP_MODULES: (ShellModule & { title: string; subtitle: string })[] = [
  { id: "overview", label: "Executive Overview", icon: LayoutDashboard, title: "Executive overview", subtitle: "All branches · consolidated" },
  { id: "finance", label: "Finance & Accounting", icon: Landmark, title: "Finance & accounting", subtitle: "General ledger · vouchers · receivables" },
  { id: "inventory", label: "Inventory", icon: Boxes, title: "Inventory management", subtitle: "Warehouses · stock levels · movements" },
  { id: "hr", label: "HRM & Attendance", icon: Users, title: "HRM, attendance & payroll", subtitle: "Today · all departments" },
  { id: "workspace", label: "Workspace Analytics", icon: BarChart3, title: "Workspace analytics", subtitle: "Team activity · this week" },
  { id: "sales", label: "Sales & Distribution", icon: Truck, title: "Sales & distribution", subtitle: "Orders · dispatch · territories" },
  { id: "assets", label: "Asset Management", icon: Monitor, title: "Asset management", subtitle: "Register · assignment · maintenance" },
  { id: "procurement", label: "Procurement & Reports", icon: ClipboardCheck, title: "Procurement & reporting", subtitle: "Requisitions · purchase orders · reports" },
  { id: "access", label: "Branches & Access", icon: ShieldCheck, title: "Branches & access control", subtitle: "Cost centers · roles · approvals" },
];

export type ErpModuleId = (typeof ERP_MODULES)[number]["id"];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Panel({ title, action, children, className, delay = 0 }: { title: string; action?: React.ReactNode; children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div className={cn("anim-rise flex min-w-0 flex-col rounded-xl border border-slate-200/90 bg-white p-3", className)} style={d(delay)}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="truncate text-[11px] font-semibold text-slate-700">{title}</p>
        {action}
      </div>
      {children}
    </div>
  );
}

/* -------------------------------- Overview -------------------------------- */
export function ErpOverview({ base = 0 }: { base?: number }) {
  return (
    <div className="grid h-full grid-cols-2 gap-2.5 @xl:grid-cols-4 @xl:grid-rows-[auto_1fr_auto]">
      <KpiCard label="Revenue (MTD)" value={<CountUp to={4.82} decimals={2} prefix="BDT " suffix=" Cr" delay={base} />} delta="12.4%" delay={base} />
      <KpiCard label="Gross margin" value={<CountUp to={31.6} decimals={1} suffix="%" delay={base + 80} />} delta="1.8 pt" delay={base + 80} />
      <KpiCard label="Receivables" value={<CountUp to={1.24} decimals={2} prefix="BDT " suffix=" Cr" delay={base + 160} />} delta="4.1%" tone="down" delay={base + 160} className="hidden @xl:block" />
      <KpiCard label="Present today" value={<CountUp to={386} suffix=" / 412" delay={base + 240} />} delay={base + 240} className="hidden @xl:block" />

      <Panel
        title="Revenue vs. last year"
        className="col-span-2 min-h-[130px] @xl:col-span-3"
        delay={base + 200}
        action={
          <span className="flex items-center gap-3 text-[10px] text-slate-500">
            <span className="flex items-center gap-1">
              <span className="h-0.5 w-3 rounded bg-blue-600" />
              FY26
            </span>
            <span className="flex items-center gap-1">
              <span className="h-0.5 w-3 rounded border-t border-dashed border-slate-400" />
              FY25
            </span>
          </span>
        }
      >
        <div className="min-h-0 flex-1">
          <AreaChart values={[32, 36, 34, 41, 39, 45, 48, 46, 53, 57, 55, 62]} compare={[28, 31, 30, 33, 35, 34, 38, 40, 39, 43, 45, 47]} delay={base + 400} height={110} />
        </div>
      </Panel>

      <Panel title="By branch" className="hidden min-h-[130px] @xl:flex" delay={base + 280}>
        <div className="flex flex-1 flex-col justify-between gap-1.5">
          {[
            ["Dhaka HQ", 92],
            ["Chattogram", 71],
            ["Gazipur", 58],
            ["Bogura", 39],
          ].map(([name, v], i) => (
            <div key={name as string}>
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>{name}</span>
                <span className="tabular">{v}%</span>
              </div>
              <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="anim-grow-x h-full rounded-full bg-blue-600" style={{ width: `${v}%`, ...d(base + 500 + i * 80) }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Awaiting your approval" className="col-span-2 hidden @xl:col-span-4 @xl:flex" delay={base + 360} action={<Status tone="amber">4 pending</Status>}>
        <div className="grid grid-cols-1 gap-1.5 @xl:grid-cols-2">
          {[
            ["PV-1182", "Vendor payment · Greenfield Agro", "BDT 3,40,000"],
            ["PR-0457", "Purchase requisition · Packaging", "BDT 1,12,500"],
          ].map(([id, label, amt], i) => (
            <div key={id} className="anim-rise flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5" style={d(base + 600 + i * 90)}>
              <div className="flex min-w-0 items-center gap-2">
                <FileText className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                <span className="font-mono text-[10px] text-slate-500">{id}</span>
                <span className="truncate text-[11px] text-slate-700">{label}</span>
              </div>
              <span className="tabular shrink-0 text-[11px] font-semibold">{amt}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* -------------------------------- Finance -------------------------------- */
export function ErpFinance() {
  const invoices = [
    ["INV-2041", "Harbor Foods Ltd.", "BDT 8,25,000", "Paid", "green"],
    ["INV-2042", "Lakeside Retail", "BDT 2,14,600", "Partially paid", "amber"],
    ["INV-2043", "Crescent Textiles", "BDT 5,90,000", "Sent", "blue"],
    ["INV-2044", "Summit Builders", "BDT 1,48,200", "Overdue", "red"],
  ] as const;
  return (
    <div className="grid h-full content-start grid-cols-2 gap-2.5 @xl:grid-cols-3">
      <KpiCard label="Cash & bank" value={<CountUp to={2.67} decimals={2} prefix="BDT " suffix=" Cr" />} delta="6.2%" icon={<Wallet className="h-3.5 w-3.5" />} />
      <KpiCard label="Payables due (7d)" value={<CountUp to={38.4} decimals={1} prefix="BDT " suffix=" L" delay={80} />} tone="neutral" delta="12 bills" delay={80} />
      <KpiCard label="Vouchers pending" value={<CountUp to={23} delay={160} />} delay={160} className="hidden @xl:block" />

      <Panel title="Invoices" className="col-span-2" delay={200} action={<span className="rounded-md bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">+ New invoice</span>}>
        <div className="divide-y divide-slate-100">
          {invoices.map(([id, c, amt, st, tone], i) => (
            <div key={id} className="anim-rise grid grid-cols-[auto_1fr_auto] items-center gap-3 py-1.5 @xl:grid-cols-[auto_1fr_auto_auto]" style={d(300 + i * 90)}>
              <span className="font-mono text-[10px] text-slate-500">{id}</span>
              <span className="truncate text-[11px] font-medium text-slate-800">{c}</span>
              <span className="tabular hidden text-[11px] font-semibold @xl:block">{amt}</span>
              <Status tone={tone}>{st}</Status>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Expenses by category" className="hidden @xl:flex" delay={260}>
        <div className="h-[92px]">
          <BarChart values={[62, 44, 38, 27, 19, 12]} labels={["Pay", "COGS", "Rent", "Util", "Mkt", "Oth"]} highlight={0} delay={400} />
        </div>
      </Panel>

      <Panel title="Journal entry · JV-3310" className="col-span-2 @xl:col-span-3" delay={340} action={<Status tone="green">Balanced</Status>}>
        <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 gap-y-1 text-[11px]">
          <span className="text-slate-400">Account</span>
          <span className="text-right text-slate-400">Debit</span>
          <span className="text-right text-slate-400">Credit</span>
          {[
            ["Accounts receivable · Harbor Foods", "8,25,000", ""],
            ["Sales revenue", "", "7,17,391"],
            ["VAT payable", "", "1,07,609"],
          ].map(([a, dr, cr], i) => (
            <div key={a} className="anim-rise contents" style={d(500 + i * 80)}>
              <span className="truncate text-slate-700">{a}</span>
              <span className="tabular text-right font-medium">{dr}</span>
              <span className="tabular text-right font-medium">{cr}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* ------------------------------- Inventory ------------------------------- */
export function ErpInventory() {
  return (
    <div className="grid h-full content-start grid-cols-2 gap-2.5 @xl:grid-cols-3">
      <Panel title="Warehouse capacity" className="col-span-2" delay={0}>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 @xl:grid-cols-4">
          {[
            ["Central WH", 82, "#2563EB"],
            ["Chattogram", 64, "#0284C7"],
            ["Gazipur", 47, "#2563EB"],
            ["Bogura", 29, "#0284C7"],
          ].map(([n, v, c], i) => (
            <div key={n as string} className="flex items-center gap-2">
              <Ring value={v as number} size={40} stroke={5} color={c as string} delay={200 + i * 100}>
                <span className="tabular text-[9px] font-bold">{v}%</span>
              </Ring>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[11px] font-semibold">{n}</p>
                <p className="text-[10px] text-slate-500">utilized</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Stock alerts" className="hidden @xl:flex" delay={120} action={<Status tone="red">9 SKUs</Status>}>
        <div className="space-y-1.5">
          {[
            ["Corrugated carton 5-ply", "120 / 500"],
            ["PET resin (kg)", "340 / 800"],
            ["Label roll 80mm", "18 / 60"],
          ].map(([n, q], i) => (
            <div key={n} className="anim-rise flex items-center justify-between gap-2 text-[11px]" style={d(300 + i * 80)}>
              <span className="flex min-w-0 items-center gap-1.5">
                <TriangleAlert className="h-3 w-3 shrink-0 text-amber-500" aria-hidden="true" />
                <span className="truncate">{n}</span>
              </span>
              <span className="tabular shrink-0 font-mono text-[10px] text-slate-500">{q}</span>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Purchase orders" className="col-span-2" delay={200}>
        <div className="divide-y divide-slate-100">
          {[
            ["PO-7781", "Packaging materials", "Received", "green"],
            ["PO-7782", "Raw material · resin", "In transit", "blue"],
            ["PO-7783", "Spare parts", "Awaiting approval", "amber"],
          ].map(([id, n, st, tone], i) => (
            <div key={id} className="anim-rise grid grid-cols-[auto_1fr_auto] items-center gap-3 py-1.5" style={d(320 + i * 90)}>
              <span className="font-mono text-[10px] text-slate-500">{id}</span>
              <span className="truncate text-[11px] font-medium">{n}</span>
              <Status tone={tone as "green" | "blue" | "amber"}>{st}</Status>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Stock movement · today" className="hidden @xl:flex" delay={280}>
        <div className="space-y-2">
          {[
            [ArrowDownLeft, "GRN-552 · Central WH", "+2,400 units", "text-emerald-600"],
            [ArrowUpRight, "Transfer → Chattogram", "−600 units", "text-blue-600"],
            [ArrowUpRight, "Issue to production", "−1,150 units", "text-slate-600"],
          ].map(([Icon, l, q, c], i) => {
            const I = Icon as typeof ArrowDownLeft;
            return (
              <div key={l as string} className="anim-rise flex items-center gap-2 text-[11px]" style={d(420 + i * 90)}>
                <span className={cn("flex h-5 w-5 items-center justify-center rounded-md bg-slate-50", c as string)}>
                  <I className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 truncate">{l as string}</span>
                <span className="tabular font-mono text-[10px] text-slate-500">{q as string}</span>
              </div>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}

/* ---------------------------------- HR ---------------------------------- */
export function ErpHR() {
  const people = [
    ["NR", "Nusrat R.", "Finance", "08:52", "On time", "green", "#2563EB"],
    ["TA", "Tanvir A.", "Warehouse", "09:24", "Late", "amber", "#0284C7"],
    ["SM", "Sadia M.", "Sales", "08:47", "On time", "green", "#0D9488"],
    ["RH", "Rafiq H.", "Production", "—", "On leave", "slate", "#64748B"],
  ] as const;
  return (
    <div className="grid h-full content-start grid-cols-2 gap-2.5 @xl:grid-cols-3">
      <Panel title="Attendance today" delay={0}>
        <div className="flex items-center gap-3">
          <Ring value={94} size={64} stroke={7} delay={200}>
            <div className="text-center leading-none">
              <p className="tabular text-[13px] font-bold">
                <CountUp to={386} delay={200} />
              </p>
              <p className="text-[8px] text-slate-500">of 412</p>
            </div>
          </Ring>
          <div className="space-y-1 text-[10px]">
            <p className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              Present 372
            </p>
            <p className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Late 14
            </p>
            <p className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              Leave 12
            </p>
          </div>
        </div>
      </Panel>

      <Panel title="Check-ins by hour" className="@xl:col-span-2" delay={100}>
        <div className="h-[72px]">
          <BarChart values={[8, 46, 182, 121, 22, 7]} labels={["7am", "8am", "9am", "10am", "11am", "12pm"]} highlight={2} delay={250} />
        </div>
      </Panel>

      <Panel title="Employee check-in log" className="col-span-2" delay={200} action={<span className="text-[10px] text-slate-500">Synced from attendance device</span>}>
        <div className="divide-y divide-slate-100">
          {people.map(([ini, n, dept, t, st, tone, c], i) => (
            <div key={n} className="anim-rise grid grid-cols-[auto_1fr_auto_auto] items-center gap-3 py-1.5" style={d(300 + i * 80)}>
              <Avatar initials={ini} color={c} />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[11px] font-medium">{n}</p>
                <p className="truncate text-[10px] text-slate-500">{dept}</p>
              </div>
              <span className="tabular flex items-center gap-1 font-mono text-[10px] text-slate-500">
                <Clock3 className="h-3 w-3" aria-hidden="true" />
                {t}
              </span>
              <Status tone={tone}>{st}</Status>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Payroll · this month" className="hidden @xl:flex" delay={300}>
        <div className="space-y-2 text-[11px]">
          {[
            ["Attendance locked", true],
            ["Leave adjustments", true],
            ["Salary sheet generated", true],
            ["Finance approval", false],
          ].map(([l, done], i) => (
            <div key={l as string} className="anim-rise flex items-center gap-2" style={d(450 + i * 100)}>
              {done ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" /> : <span className="h-3.5 w-3.5 rounded-full border-2 border-dashed border-amber-400" />}
              <span className={done ? "text-slate-700" : "font-semibold text-slate-900"}>{l as string}</span>
            </div>
          ))}
          <p className="tabular pt-1 text-[10px] text-slate-500">Net payable · BDT 1.08 Cr</p>
        </div>
      </Panel>
    </div>
  );
}

/* -------------------------------- Access -------------------------------- */
export function ErpAccess() {
  const roles = ["Admin", "Finance", "Dept head", "Store"];
  const perms = [
    ["Post vouchers", [1, 1, 0, 0]],
    ["Approve purchases", [1, 1, 1, 0]],
    ["Receive goods", [1, 0, 0, 1]],
    ["View payroll", [1, 1, 0, 0]],
  ] as const;
  return (
    <div className="grid h-full content-start grid-cols-2 gap-2.5 @xl:grid-cols-3">
      <Panel title="Approval chain · PR-0457" className="col-span-2 @xl:col-span-3" delay={0}>
        <ol className="flex items-center gap-1.5 overflow-hidden">
          {[
            ["Requester", "Store officer", "done"],
            ["Dept head", "Production", "done"],
            ["Finance", "Accounts", "active"],
            ["Approved", "PO issued", "todo"],
          ].map(([s, who, state], i, arr) => (
            <li key={s} className="anim-rise flex min-w-0 flex-1 items-center gap-1.5" style={d(150 + i * 120)}>
              <div
                className={cn(
                  "min-w-0 flex-1 rounded-lg border px-2 py-1.5",
                  state === "done" && "border-emerald-200 bg-emerald-50",
                  state === "active" && "border-blue-300 bg-blue-50 ring-2 ring-blue-600/15",
                  state === "todo" && "border-dashed border-slate-300 bg-white"
                )}
              >
                <p className="truncate text-[11px] font-semibold">{s}</p>
                <p className="truncate text-[10px] text-slate-500">{who}</p>
              </div>
              {i < arr.length - 1 ? <span className="h-px w-3 shrink-0 bg-slate-300" aria-hidden="true" /> : null}
            </li>
          ))}
        </ol>
      </Panel>

      <Panel title="Role permissions" className="col-span-2" delay={150}>
        <div className="grid grid-cols-[1fr_repeat(4,minmax(0,44px))] gap-y-1.5 text-[10px]">
          <span />
          {roles.map((r) => (
            <span key={r} className="truncate text-center text-slate-500">
              {r}
            </span>
          ))}
          {perms.map(([p, row], i) => (
            <div key={p} className="anim-rise contents" style={d(300 + i * 80)}>
              <span className="truncate text-[11px] text-slate-700">{p}</span>
              {row.map((v, j) => (
                <span key={j} className="flex justify-center">
                  {v ? <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" /> : <span className="mt-1.5 h-0.5 w-2 rounded bg-slate-200" />}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Branches & cost centers" className="hidden @xl:flex" delay={250}>
        <div className="space-y-1.5">
          {[
            ["Dhaka HQ", "CC-100"],
            ["Chattogram", "CC-200"],
            ["Gazipur factory", "CC-310"],
            ["Bogura depot", "CC-420"],
          ].map(([b, cc], i) => (
            <div key={b} className="anim-rise flex items-center justify-between text-[11px]" style={d(350 + i * 80)}>
              <span className="flex items-center gap-1.5">
                <Building2 className="h-3 w-3 text-slate-400" aria-hidden="true" />
                {b}
              </span>
              <span className="font-mono text-[10px] text-slate-500">{cc}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* --------------------------- Workspace analytics --------------------------- */
export function ErpWorkspace() {
  return (
    <div className="grid h-full content-start grid-cols-2 gap-2.5 @xl:grid-cols-4">
      <KpiCard label="Active users" value={<CountUp to={214} />} delta="6.2%" delay={0} />
      <KpiCard label="Tasks closed" value={<CountUp to={1286} />} delta="9.8%" delay={80} />
      <KpiCard label="Avg. approval time" value={<CountUp to={3.4} decimals={1} suffix=" h" />} delta="18%" tone="up" delay={160} className="hidden @xl:block" />
      <KpiCard label="Overdue items" value={<CountUp to={17} />} delta="5" tone="down" delay={240} className="hidden @xl:block" />
      <Panel title="Activity by department" className="col-span-2" delay={200} action={<Status tone="blue">This week</Status>}>
        <BarChart values={[62, 78, 54, 88, 71, 46, 39]} highlight={3} labels={["Fin", "Ops", "HR", "Sales", "WH", "Proc", "Admin"]} delay={300} className="h-[120px]" />
      </Panel>
      <Panel title="Workload balance" className="col-span-2" delay={280}>
        <div className="space-y-2">
          {[
            ["Finance", 72, "#2563EB"],
            ["Warehouse", 88, "#F59E0B"],
            ["Sales", 64, "#0D9488"],
            ["Procurement", 41, "#0284C7"],
          ].map(([n, v, c], i) => (
            <div key={n as string} className="anim-rise" style={d(380 + i * 80)}>
              <div className="flex justify-between text-[10.5px]">
                <span className="font-medium">{n}</span>
                <span className="tabular font-mono text-slate-500">{v}%</span>
              </div>
              <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="anim-grow-x h-full rounded-full" style={{ width: `${v}%`, backgroundColor: c as string, ...d(460 + i * 80) }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* --------------------------- Sales & distribution --------------------------- */
export function ErpSales() {
  return (
    <div className="grid h-full content-start grid-cols-2 gap-2.5 @xl:grid-cols-3">
      <KpiCard label="Orders today" value={<CountUp to={148} />} delta="11%" delay={0} />
      <KpiCard label="Dispatched" value={<CountUp to={121} />} delta="8%" delay={80} />
      <KpiCard label="Collection (MTD)" value={<CountUp to={2.18} decimals={2} prefix="BDT " suffix=" Cr" />} delta="6.5%" delay={160} className="hidden @xl:block" />
      <Panel title="Sales by territory" className="col-span-2" delay={220}>
        <AreaChart values={[22, 28, 25, 34, 31, 40, 38, 47, 44, 52, 58, 61]} compare={[18, 21, 24, 23, 27, 29, 31, 30, 34, 37, 39, 42]} delay={300} height={110} />
      </Panel>
      <Panel title="Dispatch queue" className="col-span-2 @xl:col-span-1" delay={300}>
        <div className="space-y-1.5">
          {[
            ["SO-3311", "Dhaka North", "Loaded", "green"],
            ["SO-3312", "Chattogram", "Picking", "amber"],
            ["SO-3313", "Sylhet", "Invoiced", "blue"],
            ["SO-3314", "Khulna", "Picking", "amber"],
          ].map(([id, t, st, tone], i) => (
            <div key={id} className="anim-rise flex items-center justify-between gap-2 text-[11px]" style={d(400 + i * 80)}>
              <span className="flex min-w-0 items-center gap-1.5">
                <span className="font-mono text-[10px] text-slate-500">{id}</span>
                <span className="truncate">{t}</span>
              </span>
              <Status tone={tone as "green" | "amber" | "blue"}>{st}</Status>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* ----------------------------- Asset management ----------------------------- */
export function ErpAssets() {
  return (
    <div className="grid h-full content-start grid-cols-2 gap-2.5 @xl:grid-cols-3">
      <Panel title="Asset register" className="col-span-2" delay={0} action={<Status tone="slate">642 assets</Status>}>
        <div className="divide-y divide-slate-100">
          {[
            ["AST-0192", "Forklift · Toyota 8FG", "Central WH", "In service", "green"],
            ["AST-0311", "Laptop · ThinkPad T14", "Finance", "Assigned", "blue"],
            ["AST-0420", "Generator 250 kVA", "Gazipur plant", "Maintenance due", "amber"],
            ["AST-0518", "Delivery van", "Distribution", "In service", "green"],
          ].map(([id, n, loc, st, tone], i) => (
            <div key={id} className="anim-rise grid grid-cols-[auto_1fr_auto] items-center gap-3 py-1.5" style={d(120 + i * 90)}>
              <span className="font-mono text-[10px] text-slate-500">{id}</span>
              <span className="min-w-0">
                <span className="block truncate text-[11px] font-medium">{n}</span>
                <span className="block truncate text-[10px] text-slate-500">{loc}</span>
              </span>
              <Status tone={tone as "green" | "blue" | "amber"}>{st}</Status>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Book value" className="hidden @xl:flex" delay={160}>
        <p className="tabular text-[18px] font-bold">
          <CountUp to={8.6} decimals={1} prefix="BDT " suffix=" Cr" delay={300} />
        </p>
        <p className="text-[10px] text-slate-500">after depreciation · FY26</p>
        <div className="mt-3 flex items-center gap-3">
          <Ring value={78} size={46} stroke={6} color="#2563EB" delay={400}>
            <span className="tabular text-[9px] font-bold">78%</span>
          </Ring>
          <p className="text-[10.5px] leading-snug text-slate-600">Utilisation across branches</p>
        </div>
      </Panel>
      <Panel title="Maintenance schedule" className="col-span-2 @xl:col-span-3" delay={260}>
        <div className="grid grid-cols-2 gap-2 @xl:grid-cols-4">
          {[
            ["Generator service", "Due in 3 days", "amber"],
            ["Forklift inspection", "Completed", "green"],
            ["AC servicing · HQ", "Scheduled", "blue"],
            ["Vehicle fitness", "Due in 12 days", "slate"],
          ].map(([n, w, tone], i) => (
            <div key={n} className="anim-rise rounded-md border border-slate-200/80 p-2" style={d(380 + i * 80)}>
              <p className="truncate text-[10.5px] font-semibold">{n}</p>
              <div className="mt-1">
                <Status tone={tone as "amber" | "green" | "blue" | "slate"}>{w}</Status>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* ------------------------- Procurement & reporting ------------------------- */
export function ErpProcurement() {
  const steps = ["Requisition", "Approval", "Purchase order", "Goods receipt", "Vendor bill"];
  return (
    <div className="grid h-full content-start grid-cols-2 gap-2.5 @xl:grid-cols-3">
      <Panel title="Requisition PR-2207 · Packaging materials" className="col-span-2 @xl:col-span-3" delay={0} action={<Status tone="blue">Step 3 of 5</Status>}>
        <ol className="grid grid-cols-5 gap-1.5">
          {steps.map((st, i) => (
            <li key={st} className="anim-rise" style={d(120 + i * 90)}>
              <div className={cn("h-1.5 rounded-full", i < 3 ? "bg-blue-600" : "bg-slate-200")} />
              <p className={cn("mt-1 truncate text-[9.5px]", i < 3 ? "font-semibold" : "text-slate-500")}>{st}</p>
            </li>
          ))}
        </ol>
      </Panel>
      <Panel title="Open purchase orders" className="col-span-2" delay={180}>
        <div className="divide-y divide-slate-100">
          {[
            ["PO-7781", "Apex Packaging Co.", "BDT 3,40,000", "Received", "green"],
            ["PO-7782", "Delta Polymers", "BDT 6,12,500", "In transit", "blue"],
            ["PO-7783", "Northline Spares", "BDT 88,200", "Awaiting approval", "amber"],
          ].map(([id, v, amt, st, tone], i) => (
            <div key={id} className="anim-rise grid grid-cols-[auto_1fr_auto_auto] items-center gap-3 py-1.5" style={d(280 + i * 90)}>
              <span className="font-mono text-[10px] text-slate-500">{id}</span>
              <span className="truncate text-[11px] font-medium">{v}</span>
              <span className="tabular hidden font-mono text-[10px] text-slate-600 @xl:block">{amt}</span>
              <Status tone={tone as "green" | "blue" | "amber"}>{st}</Status>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Scheduled reports" className="col-span-2 @xl:col-span-1" delay={260}>
        <div className="space-y-1.5">
          {["Monthly P&L · all branches", "Stock valuation", "Vendor ageing", "Payroll summary"].map((r, i) => (
            <div key={r} className="anim-rise flex items-center gap-2 text-[11px]" style={d(360 + i * 80)}>
              <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate">{r}</span>
              <span className="font-mono text-[9.5px] text-slate-500">PDF · XLSX</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

export function ErpModuleView({ id }: { id: string }) {
  switch (id) {
    case "workspace":
      return <ErpWorkspace />;
    case "sales":
      return <ErpSales />;
    case "assets":
      return <ErpAssets />;
    case "procurement":
      return <ErpProcurement />;
    case "finance":
      return <ErpFinance />;
    case "inventory":
      return <ErpInventory />;
    case "hr":
      return <ErpHR />;
    case "access":
      return <ErpAccess />;
    default:
      return <ErpOverview />;
  }
}
