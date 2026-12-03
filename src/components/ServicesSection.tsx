import Link from "next/link";
import { Building2, Cloud, Code2, Globe, Palette, ShoppingCart, Smartphone, Video } from "@/components/ui/glyphs";
import { CORE_SERVICES } from "@/data/servicesData";

const SERVICE_ICONS = [Building2, Code2, Globe, Smartphone, Cloud, ShoppingCart, Palette, Video];

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-14 sm:py-20">
      <div className="container-enterprise">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <h2 className="section-heading text-slate-900">Engineering &amp; Creative Services</h2>
          </div>
          <Link href="/services" className="btn btn-secondary self-start md:self-auto">
            All Services
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {CORE_SERVICES.map((srv, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            return (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="group card card-hover flex flex-col justify-between p-6"
              >
                <div>
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-700">{srv.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{srv.shortDesc}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-blue-700">
                  <span>Explore</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
