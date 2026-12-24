"use client";

import type { CSSProperties, ReactNode } from "react";
import { BarChart3, CalendarCheck, CheckCircle2, Clock3, FileText, Route, UsersRound, Wallet } from "@/components/ui/glyphs";
import { AreaChart, Avatar, BarChart, CountUp, KpiCard, Ring, Status } from "./charts";
import type { ShellModule } from "./DashboardShell";
import { cn } from "@/lib/utils";

/** All figures and names below are fictional demo data. */
export const HRM_ACCENT = "#4F46E5";

const MUTED = "var(--color-indigo-50)";
const TRACK = "var(--color-slate-100)";

export type HrmModuleId = "dashboard" | "attendance" | "leave" | "payroll" | "self-service";

export const HRM_MODULES: (ShellModule & { id: HrmModuleId; title: string; subtitle: string })[] = [
  { id: "dashboard", label: "HR Dashboard", icon: BarChart3, title: "HR dashboard", subtitle: "All offices · this month" },
  { id: "attendance", label: "Attendance", icon: CalendarCheck, title: "Daily attendance", subtitle: "Head office · today" },
  { id: "leave", label: "Leave & Movement", icon: Route, title: "Leave & movement", subtitle: "Applications · balances" },
  { id: "payroll", label: "Payroll", icon: Wallet, title: "Payroll", subtitle: "Head office · monthly salary" },
  { id: "self-service", label: "Self-Service", icon: UsersRound, title: "My workspace", subtitle: "Employee view" },
];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Panel({ title, action, children, className, delay = 0 }: { title: string; action?: ReactNode; children: ReactNode; className?: string; delay?: number }) {
  return (
    <div className={cn("anim-rise flex min-w-0 flex-col rounded-xl border border-slate-200/90 bg-white p-3", className)} style={d(delay)}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="truncate text-[11px] font-medium text-slate-700">{title}</p>
        {action}
      </div>
      {children}
    </div>
  );
}

function Meter({ label, value, detail }: { label: string; value: number; detail: string }) {
  return (
    <div>
      <div className="flex justify-between gap-2 text-[10.5px]">
        <span className="truncate text-slate-700">{label}</span>
        <span className="tabular shrink-0 text-slate-500">{detail}</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: HRM_ACCENT }} />
      </div>
    </div>
  );
}

export function HrmDashboard() {
  return (
    <div className="grid h-full content-start grid-cols-2 gap-2.5 @xl:grid-cols-4">
      <KpiCard label="Headcount" value={<CountUp to={412} />} />
      <KpiCard label="Attendance" value={<CountUp to={94} suffix="%" />} delay={60} />
      <KpiCard label="Overtime hours" value={<CountUp to={318} />} delay={120} />
      <KpiCard label="Pending approvals" value={<CountUp to={9} />} delay={180} />
      <Panel title="Headcount · 12 months" className="col-span-2" delay={240}>
        <div className="h-[96px]">
          <AreaChart values={[352, 358, 361, 368, 372, 379, 384, 390, 394, 401, 407, 412]} color={HRM_ACCENT} height={96} />
        </div>
      </Panel>
      <Panel title="Attendance by office" className="col-span-2" delay={300}>
        <div className="space-y-2.5">
          <Meter label="Head office" value={96} detail="96%" />
          <Meter label="Gazipur plant" value={93} detail="93%" />
          <Meter label="Chattogram branch" value={91} detail="91%" />
        </div>
      </Panel>
      <Panel title="Leave by type" className="col-span-2 hidden @xl:flex" delay={360}>
        <div className="h-[72px]">
          <BarChart values={[34, 21, 27, 6]} labels={["Casual", "Sick", "Earned", "Other"]} color={HRM_ACCENT} muted={MUTED} highlight={0} />
        </div>
      </Panel>
      <Panel title="Joiners and exits" className="col-span-2 hidden @xl:flex" delay={420}>
        <div className="flex gap-8">
          <p className="tabular text-xl font-semibold">8 <span className="text-[10.5px] font-normal text-slate-500">joined</span></p>
          <p className="tabular text-xl font-semibold">3 <span className="text-[10.5px] font-normal text-slate-500">left</span></p>
        </div>
      </Panel>
    </div>
  );
}

export function HrmAttendance() {
  const rows = [
    ["NR", "Nusrat R.", "Finance", "08:52", "18:04", "Present", "green"],
    ["TA", "Tanvir A.", "Warehouse", "09:24", "18:11", "Late", "amber"],
    ["SM", "Sadia M.", "Sales", "—", "—", "On movement", "blue"],
    ["RH", "Rafiq H.", "Production", "—", "—", "On leave", "slate"],
  ] as const;
  return (
    <div className="grid h-full content-start grid-cols-2 gap-2.5 @xl:grid-cols-3">
      <Panel title="Today" className="col-span-2 @xl:col-span-1">
        <div className="flex items-center gap-3">
          <Ring value={94} size={64} stroke={7} color={HRM_ACCENT} track={TRACK}>
            <span className="tabular text-[13px] font-semibold">94%</span>
          </Ring>
          <ul className="tabular space-y-1 text-[10.5px] text-slate-700">
            <li>372 on time</li>
            <li>14 late</li>
            <li>17 on leave or movement</li>
          </ul>
        </div>
      </Panel>
      <Panel title="Check-ins by hour" className="col-span-2 hidden @xl:flex" delay={80}>
        <div className="h-[72px]">
          <BarChart values={[8, 46, 182, 121, 22, 7]} labels={["7am", "8am", "9am", "10am", "11am", "12pm"]} color={HRM_ACCENT} muted={MUTED} highlight={2} />
        </div>
      </Panel>
      <Panel title="Attendance log" className="col-span-2 @xl:col-span-3" delay={160} action={<span className="text-[10px] text-slate-500">From biometric device</span>}>
        <div className="divide-y divide-slate-100">
          {rows.map(([ini, name, dept, tin, tout, status, tone], i) => (
            <div key={name} className="anim-rise grid grid-cols-[auto_1fr_auto_auto] items-center gap-3 py-1.5" style={d(220 + i * 70)}>
              <Avatar initials={ini} color={HRM_ACCENT} />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[11px] font-medium">{name}</p>
                <p className="truncate text-[10px] text-slate-500">{dept}</p>
              </div>
              <span className="tabular flex items-center gap-1 font-mono text-[10px] text-slate-500">
                <Clock3 className="h-3 w-3" aria-hidden="true" />
                {tin} / {tout}
              </span>
              <Status tone={tone}>{status}</Status>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

export function HrmLeave() {
  const rows = [
    ["RH", "Rafiq H.", "Casual leave · 2 days", "Approved", "green"],
    ["SM", "Sadia M.", "Movement · official visit", "Approved", "green"],
    ["IK", "Imran K.", "Sick leave · 1 day", "Pending", "amber"],
    ["FA", "Farhana A.", "Earned leave · 5 days", "Pending", "amber"],
  ] as const;
  return (
    <div className="grid h-full content-start grid-cols-1 gap-2.5 @xl:grid-cols-5">
      <Panel title="Applications" className="@xl:col-span-3">
        <div className="divide-y divide-slate-100">
          {rows.map(([ini, name, kind, status, tone], i) => (
            <div key={name} className="anim-rise grid grid-cols-[auto_1fr_auto] items-center gap-3 py-2" style={d(80 + i * 70)}>
              <Avatar initials={ini} color={HRM_ACCENT} />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[11px] font-medium">{name}</p>
                <p className="truncate text-[10px] text-slate-500">{kind}</p>
              </div>
              <Status tone={tone}>{status}</Status>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Leave balance · Farhana A." className="@xl:col-span-2" delay={160}>
        <div className="space-y-3">
          <Meter label="Casual" value={60} detail="6 of 10 left" />
          <Meter label="Sick" value={86} detail="12 of 14 left" />
          <Meter label="Earned" value={55} detail="11 of 20 left" />
        </div>
      </Panel>
    </div>
  );
}

export function HrmPayroll() {
  const rows = [
    ["Nusrat R.", "Bank", "62,000", "0", "62,000"],
    ["Tanvir A.", "MFS", "38,000", "633", "37,367"],
    ["Sadia M.", "Bank", "45,000", "0", "45,000"],
    ["Rafiq H.", "Cash", "31,000", "0", "31,000"],
  ];
  return (
    <div className="grid h-full content-start grid-cols-1 gap-2.5 @xl:grid-cols-3">
      <Panel title="Salary sheet" className="@xl:col-span-2" action={<Status tone="amber">Under processing</Status>}>
        <table className="tabular w-full text-right text-[10.5px]">
          <thead className="text-[10px] text-slate-500">
            <tr>
              <th className="py-1 text-left font-medium">Employee</th>
              <th className="py-1 text-left font-medium">Paid by</th>
              <th className="hidden py-1 font-medium @md:table-cell">Gross</th>
              <th className="hidden py-1 font-medium @md:table-cell">Deduction</th>
              <th className="py-1 font-medium">Net (BDT)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {rows.map(([name, mode, gross, ded, net]) => (
              <tr key={name}>
                <td className="py-2 text-left font-medium text-slate-900">{name}</td>
                <td className="py-2 text-left">{mode}</td>
                <td className="hidden py-2 @md:table-cell">{gross}</td>
                <td className="hidden py-2 @md:table-cell">{ded}</td>
                <td className="py-2 font-medium text-slate-900">{net}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <Panel title="Approval" delay={120}>
        <ol className="space-y-2.5 text-[11px]">
          {[
            ["Sheet calculated", true],
            ["HR approved", true],
            ["Finance approval", false],
            ["Payslips published", false],
          ].map(([label, done], i) => (
            <li key={String(label)} className="anim-rise flex items-center gap-2" style={d(180 + i * 80)}>
              {done ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" /> : <span className="h-3.5 w-3.5 rounded-full border-2 border-dashed border-slate-300" />}
              <span className={done ? "text-slate-700" : "text-slate-500"}>{label}</span>
            </li>
          ))}
        </ol>
      </Panel>
    </div>
  );
}

export function HrmSelfService() {
  return (
    <div className="grid h-full content-start grid-cols-2 gap-2.5">
      <Panel title="My attendance · this month">
        <div className="flex items-center gap-3">
          <Ring value={95} size={60} stroke={6} color={HRM_ACCENT} track={TRACK}>
            <span className="tabular text-[12px] font-semibold">21/22</span>
          </Ring>
          <p className="text-[10.5px] leading-relaxed text-slate-600">1 late day</p>
        </div>
      </Panel>
      <Panel title="Leave balance" delay={80}>
        <div className="space-y-2">
          <Meter label="Casual" value={60} detail="6 left" />
          <Meter label="Sick" value={86} detail="12 left" />
        </div>
      </Panel>
      <Panel title="My payslips" delay={160}>
        <ul className="space-y-2 text-[11px] text-slate-700">
          {["November", "October", "September"].map((m) => (
            <li key={m} className="flex items-center gap-2">
              <FileText className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              {m}
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title="Notices & policies" delay={240}>
        <ul className="space-y-2 text-[11px] text-slate-700">
          <li className="flex items-center justify-between gap-2"><span className="truncate">Leave policy</span><Status tone="amber">Acknowledge</Status></li>
          <li className="flex items-center justify-between gap-2"><span className="truncate">Code of conduct</span><Status tone="green">Read</Status></li>
        </ul>
      </Panel>
      <Panel title="Attendance correction" className="col-span-2" delay={320}>
        <div className="flex items-center justify-between gap-3 text-[11px]">
          <span className="min-w-0 truncate text-slate-700">Missing out-punch · 18:05 requested</span>
          <Status tone="blue">With HR</Status>
        </div>
      </Panel>
    </div>
  );
}

export function HrmModuleView({ id }: { id: HrmModuleId }) {
  switch (id) {
    case "attendance":
      return <HrmAttendance />;
    case "leave":
      return <HrmLeave />;
    case "payroll":
      return <HrmPayroll />;
    case "self-service":
      return <HrmSelfService />;
    default:
      return <HrmDashboard />;
  }
}
