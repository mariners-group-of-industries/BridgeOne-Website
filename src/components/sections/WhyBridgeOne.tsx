import { Code2, Compass, Layers, Lock, ShieldCheck, Workflow } from "@/components/ui/glyphs";
import { DIFFERENTIATORS } from "@/data/companyData";
import { Reveal } from "@/components/motion/Reveal";

const DIFF_ICONS = [Layers, ShieldCheck, Workflow, Code2, Lock, Compass];

export function WhyBridgeOne() {
  return (
    <section aria-labelledby="why-bridgeone-heading" className="bg-white py-16 text-[#0A0A0F] sm:py-24">
      <div className="container-enterprise">
        <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
          <Reveal>
            <h2 id="why-bridgeone-heading" className="section-heading text-[#0A0A0F]">
              Built for long-term operational value
            </h2>
          </Reveal>
          <Reveal delayMs={120}>
            <p className="text-base leading-relaxed text-slate-600">
              We focus on software that stays clear, maintainable, and aligned with the businesses that rely on it.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIATORS.map((item, idx) => {
            const Icon = DIFF_ICONS[idx % DIFF_ICONS.length];
            return (
              <Reveal key={item.title} delayMs={idx * 45}>
                <div className="h-full rounded-2xl border border-slate-100 bg-[#F8F7FC] p-7 transition-colors hover:border-violet-200">
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-700 shadow-xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-[#0A0A0F]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
