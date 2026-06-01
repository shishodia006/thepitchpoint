import Link from "next/link";
import { serviceVerticals } from "@/lib/services";

export default function ServiceShowcase() {
  return (
    <section id="services" className="py-20 lg:py-24 bg-brand-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <p className="text-brand-yellow font-bold tracking-wider uppercase text-xs mb-3">
              What We Do
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-5">
              Five Service Verticals. One Growth Partner.
            </h2>
            <p className="text-gray-300 font-light text-lg leading-relaxed">
              Tech, creative marketing, branding, consulting, and Anantyaa partnership solutions - each service has
              its own dedicated page with scope, deliverables, and outcomes.
            </p>
          </div>
          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-brand-yellow hover:bg-brand-yellowHover text-brand-dark font-bold py-3.5 px-6 rounded-full transition-colors shadow-lg"
          >
            View All Services <i className="ph-light ph-arrow-right ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
          {serviceVerticals.map((vertical) => (
            <div key={vertical.key} className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col">
              <div className="flex items-start gap-3 mb-5">
                <span className="w-11 h-11 rounded-xl bg-brand-yellow/15 flex items-center justify-center text-brand-yellow flex-shrink-0">
                  <i className={`ph-light ${vertical.icon} text-xl`} />
                </span>
                <div>
                  <h3 className="text-lg font-bold leading-tight">{vertical.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">{vertical.eyebrow}</p>
                </div>
              </div>

              <div className="space-y-2 flex-grow">
                {vertical.services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 hover:bg-white/10 transition-colors"
                  >
                    <span className="text-sm text-gray-200 group-hover:text-white leading-snug">{service.title}</span>
                    <i className="ph-light ph-arrow-up-right text-gray-500 group-hover:text-brand-yellow mt-0.5 flex-shrink-0" />
                  </Link>
                ))}
              </div>

              <Link
                href={`/services#${vertical.key}`}
                className="mt-5 pt-4 border-t border-white/10 text-xs font-bold text-brand-yellow hover:text-white"
              >
                Explore {vertical.title}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
