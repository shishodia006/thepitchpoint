import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { serviceVerticals, allServices } from "@/lib/services";

export const metadata = {
  title: "Services | The Pitch Point",
  description:
    "Explore The Pitch Point services across tech, creative marketing, branding, consulting, and Anantyaa partnership solutions."
};

export default function ServicesPage() {
  return (
    <main className="bg-gray-50 text-gray-800">
      <SiteNav />

      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden bg-brand-dark">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(38,20,65,0.98), rgba(38,20,65,0.75)), url('https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1800&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <p className="inline-flex items-center px-4 py-1.5 rounded-full bg-brand-purple/50 border border-brand-light/50 text-brand-yellow text-xs font-semibold tracking-wide uppercase mb-6 backdrop-blur-md">
              <i className="ph-light ph-squares-four mr-2 text-base" /> Services
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6">
              Everything Your Business Needs to Build, Market, Brand, and Communicate
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light max-w-3xl">
              Choose from {allServices.length} focused services across five verticals. Every page below has a clear scope,
              deliverables, process, and business outcome.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8">
            {serviceVerticals.map((vertical) => (
              <section
                id={vertical.key}
                key={vertical.key}
                className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"
              >
                <div className="p-6 md:p-8 border-b border-gray-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple flex-shrink-0">
                      <i className={`ph-light ${vertical.icon} text-2xl`} />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-brand-purple uppercase tracking-wider mb-1">
                        {vertical.eyebrow}
                      </p>
                      <h2 className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight">
                        {vertical.title}
                      </h2>
                      <p className="text-gray-500 font-light mt-2 max-w-2xl">{vertical.description}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-brand-yellow bg-brand-dark rounded-full px-4 py-2 w-fit">
                    {vertical.services.length} services
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-0">
                  {vertical.services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group p-6 md:p-7 border-t md:border-t-0 md:border-r border-gray-100 hover:bg-gray-50 transition-colors min-h-[230px] flex flex-col"
                    >
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <span className="w-11 h-11 rounded-xl bg-gray-100 group-hover:bg-brand-purple group-hover:text-white text-brand-purple flex items-center justify-center transition-colors">
                          <i className={`ph-light ${service.icon} text-xl`} />
                        </span>
                        <i className="ph-light ph-arrow-up-right text-xl text-gray-300 group-hover:text-brand-yellow transition-colors" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-950 mb-3 leading-snug">{service.title}</h3>
                      <p className="text-sm text-gray-500 font-light leading-relaxed flex-grow">{service.summary}</p>
                      <span className="mt-6 text-sm font-bold text-brand-purple group-hover:text-brand-yellow">
                        View service
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-yellow font-bold tracking-wider uppercase text-xs mb-4">
            Need help choosing?
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Tell Us Your Goal. We Will Map the Right Services.
          </h2>
          <p className="text-gray-300 text-lg mb-10 font-light">
            Whether you need one service or a complete growth stack, we will help you choose the right sequence.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-brand-yellow hover:bg-brand-yellowHover text-brand-dark font-bold py-4 px-8 rounded-full transition-colors shadow-xl"
          >
            Start a Conversation <i className="ph-light ph-arrow-right ml-2" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
