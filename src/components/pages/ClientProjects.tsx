import Link from "next/link";
import { ArrowUpRight, Globe, Smartphone } from "@/components/ui/glyphs";
import { APP_PROJECTS, WEB_PROJECTS } from "@/data/clientProjects";
import { Icon3D } from "@/components/ui/Icon3D";
import { cn } from "@/lib/utils";

/** Grid of delivered website projects + mobile apps (verified names and domains only). */
export function ClientProjects({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-12">
      <div>
        <div className="flex items-center gap-3">
          <Icon3D name="services/web" size={36} />
          <h3 className="t-card text-slate-900">Website projects</h3>
          <span className="rounded-sm border border-slate-200 px-1.5 py-0.5 font-mono text-[11px] text-slate-500">{WEB_PROJECTS.length}</span>
        </div>
        <ul className={cn("mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2", compact ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {WEB_PROJECTS.map((p, i) => (
            <li key={p.domain} data-reveal="card" style={{ animationDelay: `${i * 60}ms` }}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-interactive group flex min-h-[64px] items-center gap-3 rounded-lg px-4 py-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-blue-700">
                  <Globe className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold text-slate-900">{p.domain}</span>
                  <span className="block text-[12.5px] text-slate-500">Live website</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-900" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="flex items-center gap-3">
          <Icon3D name="services/mobile" size={36} />
          <h3 className="t-card text-slate-900">Mobile apps</h3>
          <span className="rounded-sm border border-slate-200 px-1.5 py-0.5 font-mono text-[11px] text-slate-500">{APP_PROJECTS.length}</span>
        </div>
        <ul className={cn("mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2", compact ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {APP_PROJECTS.map((a) => {
            const inner = (
              <>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-blue-700">
                  <Smartphone className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold text-slate-900">{a.name}</span>
                  <span className="block text-[12.5px] text-slate-500">Mobile app</span>
                </span>
              </>
            );
            return (
              <li key={a.name} data-reveal="card">
                {a.href ? (
                  <Link href={a.href} className="card card-interactive flex min-h-[64px] items-center gap-3 rounded-lg px-4 py-3">
                    {inner}
                  </Link>
                ) : (
                  <div className="card flex min-h-[64px] items-center gap-3 rounded-lg px-4 py-3">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
