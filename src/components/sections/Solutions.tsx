import Link from "next/link";
import { Sparkles } from "@/components/ui/glyphs";
import { CAPABILITIES } from "@/data/companyData";
import { Reveal } from "@/components/motion/Reveal";

const TAG_MAP: Record<string, [string, string]> = {
  "01": ["OPERATIONS", "FINANCE"],
  "02": ["SALES", "CRM"],
  "03": ["CUSTOM", "ARCHITECTURE"],
  "04": ["WEB", "NEXT.JS"],
  "05": ["MOBILE", "CROSS-PLATFORM"],
  "06": ["CLOUD", "DEVOPS"],
};

export function Solutions() {
  return (
    <section id="solutions" aria-labelledby="solutions-heading" className="bg-white py-6 text-[#0A0A0F]">
      <div className="mx-auto max-w-[92rem] overflow-hidden rounded-[2.5rem] bg-[#F3F1FA] py-16 sm:py-24">
        <div className="container-enterprise relative">
          {/* Soft ambient cobalt-violet gradient orbs matching modern AI SaaS cards */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 top-6 hidden lg:block">
            <div className="h-80 w-80 rounded-full bg-gradient-to-br from-blue-500/25 via-indigo-500/25 to-violet-500/30 blur-3xl" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute left-1/3 top-44 hidden lg:block">
            <div className="h-72 w-72 rounded-full bg-gradient-to-tr from-indigo-400/25 via-blue-400/20 to-sky-300/20 blur-3xl" />
          </div>

          <div className="relative z-10 mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <Reveal>
                <h2 id="solutions-heading" className="section-heading text-[#0A0A0F]">
                  See what&apos;s possible
                </h2>
              </Reveal>
              <Reveal delayMs={120}>
                <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                  Real operational domains engineered and supported across our software capabilities.
                </p>
              </Reveal>
            </div>
            <Link href="/solutions" className="btn btn-secondary self-start lg:self-auto">
              <span>Full Solutions Matrix</span>
            </Link>
          </div>

          {/* Glassmorphic capability cards over vibrant cobalt prism accents */}
          <div className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((item, idx) => {
              const tags = TAG_MAP[item.code] ?? ["SYSTEM", "SOFTWARE"];
              return (
                <Reveal key={item.code} delayMs={idx * 45}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-white/90 bg-white/88 p-6 shadow-sm backdrop-blur-md transition-all hover:bg-white hover:shadow-lg"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        {tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-slate-200/80 bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-slate-700"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-xl font-semibold tracking-tight text-[#0A0A0F] group-hover:text-violet-700">
                        {item.category}
                      </h3>

                      <div className="space-y-2.5 border-t border-slate-200/70 pt-4 text-xs">
                        <div className="grid grid-cols-12 gap-2">
                          <span className="col-span-4 font-semibold uppercase tracking-wider text-slate-400">
                            Challenge
                          </span>
                          <span className="col-span-8 leading-relaxed text-slate-600">{item.problem}</span>
                        </div>
                        <div className="grid grid-cols-12 gap-2">
                          <span className="col-span-4 font-semibold uppercase tracking-wider text-slate-400">
                            Outcome
                          </span>
                          <span className="col-span-8 flex items-start gap-1.5 font-medium leading-relaxed text-violet-700">
                            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{item.capability}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
