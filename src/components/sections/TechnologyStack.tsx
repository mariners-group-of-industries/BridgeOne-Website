import Link from "next/link";
import { Box, Database, Layout, Server } from "@/components/ui/glyphs";
import { TECH_ARCHITECTURE } from "@/data/companyData";
import { Reveal } from "@/components/motion/Reveal";

const STACK_ICONS = [Layout, Server, Database, Box];

export function TechnologyStack() {
  return (
    <section
      id="technologies"
      aria-labelledby="tech-heading"
      className="border-t border-slate-100 bg-white py-16 text-[#0A0A0F] sm:py-24"
    >
      <div className="container-enterprise">
        {/* Clean 'Our Stack' pill header bar matching ref-09 */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8F7FC] px-6 py-4">
          <span className="text-sm font-semibold text-[#0A0A0F]">Our Stack</span>
          <div className="flex flex-wrap items-center gap-2">
            {["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Redis", "Docker", "Three.js"].map(
              (tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-5 lg:col-span-5">
            <Reveal>
              <h2 id="tech-heading" className="section-heading text-[#0A0A0F]">
                Built with Intelligence. Engineered for Scale.
              </h2>
            </Reveal>
            <Reveal delayMs={120}>
              <p className="text-base leading-relaxed text-slate-600">
                Our production stack pairs server-rendered React and TypeScript interfaces with relational PostgreSQL
                storage, Redis caching, and containerized Linux deployment.
              </p>
            </Reveal>

            <Link href="/technologies" className="btn btn-secondary">
              <span>Explore Engineering Stack</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {TECH_ARCHITECTURE.map((layer, idx) => {
              const Icon = STACK_ICONS[idx % STACK_ICONS.length];
              return (
                <Reveal key={layer.area} delayMs={idx * 55}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8F7FC]/60 p-6">
                    <div>
                      <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-semibold text-[#0A0A0F]">{layer.area}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{layer.summary}</p>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-4">
                      {layer.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-700"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
