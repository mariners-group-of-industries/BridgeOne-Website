import { Icon3D } from "@/components/ui/Icon3D";
import type { Icon3DName } from "@/components/ui/icon3d-manifest";
import Image from "next/image";
import { Banknote, Braces, Fingerprint, MessageSquareText, Sheet, Workflow, type LucideIcon } from "@/components/ui/glyphs";
import { SectionHeader } from "@/components/ui/primitives";

interface Node {
  icon: LucideIcon;
  title: string;
  body: string;
  x: number;
  y: number;
}

/** Integration categories (no third-party logos: specific systems are confirmed per project). */
const NODES: Node[] = [
  { icon: Fingerprint, title: "Attendance devices", body: "Check-in data synced into HR & payroll.", x: 14, y: 22 },
  { icon: Banknote, title: "Payment channels", body: "Bank transfer and mobile payment verification.", x: 86, y: 22 },
  { icon: MessageSquareText, title: "SMS & messaging", body: "Notifications and WhatsApp coordination.", x: 6, y: 62 },
  { icon: Braces, title: "Business APIs", body: "REST APIs to exchange data with partners.", x: 94, y: 62 },
  { icon: Sheet, title: "Reporting & exports", body: "Structured exports for analysis and audit.", x: 26, y: 92 },
  { icon: Workflow, title: "Existing software", body: "Bridges to the systems you already run.", x: 74, y: 92 },
];

export function IntegrationsSection() {
  return (
    <section aria-labelledby="int-heading" className="on-dark env env-services relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {[22, 34, 46, 58].map((r) => (
          <div key={r} className="absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" style={{ width: `${r * 2}rem`, height: `${r * 2}rem` }} />
        ))}
      </div>
      <div className="container-site relative">
        <SectionHeader
          dark
          id="int-heading"
          eyebrow="Integrations & technology"
          title={
            <>
              Designed to work
              <br />
              <span className="text-sky-400">with your business.</span>
            </>
          }
          description="BridgeOne platforms connect to the devices, channels and software your teams already depend on. Each integration is scoped and confirmed during discovery."
        />

        {/* Desktop network */}
        <div className="relative mx-auto mt-16 hidden aspect-[1000/520] max-w-5xl md:block">
          <svg viewBox="0 0 1000 520" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {NODES.map((n, i) => {
              const x = n.x * 10;
              const y = n.y * 5.2;
              const path = `M500,270 C${(500 + x) / 2},270 ${(500 + x) / 2},${y} ${x},${y}`;
              return (
                <g key={n.title}>
                  <path id={`int-path-${i}`} d={path} fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
                  <path d={path} fill="none" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.25" className="flow-dash" />
                  <circle r="3" fill="#7DD3FC" className="motion-reduce:hidden">
                    <animateMotion dur={`${3 + (i % 3)}s`} repeatCount="indefinite" begin={`${i * 0.4}s`}>
                      <mpath href={`#int-path-${i}`} />
                    </animateMotion>
                  </circle>
                </g>
              );
            })}
          </svg>

          <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2">
            <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.35),transparent)]" aria-hidden="true" />
            <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-3xl border border-blue-500/40 bg-[var(--band-hub)] shadow-[0_0_0_10px_rgba(37,99,235,0.07)]">
              <Image src="/app-icon.png" alt="" width={96} height={96} className="h-11 w-11" />
              <span className="mt-1.5 text-[11px] font-medium text-white">BridgeOne</span>
            </div>
          </div>

          {NODES.map((n) => (
            <div key={n.title} className="absolute w-[200px] -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
              <NodeCard node={n} />
            </div>
          ))}
        </div>

        {/* Mobile list */}
        <ul className="mx-auto mt-12 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
          {NODES.map((n) => (
            <li key={n.title}>
              <NodeCard node={n} />
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-[12.5px] text-slate-500">
          Integration categories only — no third-party partnership is implied. Specific devices, gateways and systems are confirmed for each project.
        </p>
      </div>
    </section>
  );
}

const NODE_ICON: Record<string, Icon3DName> = {
  "Attendance devices": "integrations/identity",
  "Payment channels": "integrations/payments",
  "SMS & messaging": "integrations/messaging",
  "Business APIs": "services/api",
  "Reporting & exports": "integrations/spreadsheet",
  "Existing software": "integrations/workflow",
};

function NodeCard({ node }: { node: Node }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-[var(--band-card)]/95 p-3 backdrop-blur">
      <Icon3D name={NODE_ICON[node.title] ?? "services/api"} size={34} className="-my-0.5" />
      <div className="min-w-0">
        <h3 className="text-[13.5px] font-medium text-white">{node.title}</h3>
        <p className="text-[12px] leading-snug text-slate-400">{node.body}</p>
      </div>
    </div>
  );
}
