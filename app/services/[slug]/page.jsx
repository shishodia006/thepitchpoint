import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import WebDesignDevelopmentPage from "@/components/WebDesignDevelopmentPage";
import { allServices, getRelatedServices, getServiceBySlug, serviceVerticals } from "@/lib/services";

export function generateStaticParams() {
  return allServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | The Pitch Point"
    };
  }

  return {
    title: `${service.title} | The Pitch Point`,
    description: service.summary
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  if (service.slug === "web-design-development") {
    return <WebDesignDevelopmentPage service={service} />;
  }

  const related = getRelatedServices(service);
  const vertical = serviceVerticals.find((item) => item.key === service.verticalKey);

  return (
    <main className="bg-gray-50 text-gray-800">
      <SiteNav />

      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden bg-brand-dark">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(38,20,65,0.98), rgba(38,20,65,0.78)), url('${service.heroImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center flex-wrap gap-2 text-xs text-gray-300 mb-8">
            <Link href="/" className="hover:text-brand-yellow">Home</Link>
            <i className="ph-light ph-caret-right" />
            <Link href="/services" className="hover:text-brand-yellow">Services</Link>
            <i className="ph-light ph-caret-right" />
            <Link href={`/services#${service.verticalKey}`} className="hover:text-brand-yellow">
              {service.verticalTitle}
            </Link>
            <i className="ph-light ph-caret-right" />
            <span className="text-brand-yellow font-semibold">{service.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
            <div>
              <p className="inline-flex items-center px-4 py-1.5 rounded-full bg-brand-purple/50 border border-brand-light/50 text-brand-yellow text-xs font-semibold tracking-wide uppercase mb-6 backdrop-blur-md">
                <i className={`ph-light ${service.icon} mr-2 text-base`} /> {service.verticalTitle}
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
                {service.title}
              </h1>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light max-w-3xl">
                {service.summary}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-10">
                <Link
                  href="/contact"
                  className="bg-brand-yellow hover:bg-brand-yellowHover text-brand-dark font-bold py-3.5 px-8 rounded-full transition-colors text-center shadow-lg inline-flex items-center justify-center"
                >
                  Get a Proposal <i className="ph-light ph-arrow-right ml-2" />
                </Link>
                <Link
                  href="/services"
                  className="bg-transparent hover:bg-white/10 text-white font-bold py-3.5 px-8 rounded-full transition-colors text-center border border-white/30 inline-flex items-center justify-center"
                >
                  View All Services
                </Link>
              </div>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl p-6 md:p-8 backdrop-blur-md">
              <p className="text-brand-yellow font-bold tracking-wider uppercase text-xs mb-5">
                Best for
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.idealFor.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-gray-100 bg-white/5 rounded-xl px-4 py-3">
                    <i className="ph-fill ph-check-circle text-brand-yellow" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14">
            <div className="lg:sticky lg:top-28 h-fit">
              <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm">
                <p className="text-brand-purple font-bold tracking-wider uppercase text-xs mb-3">
                  Service vertical
                </p>
                <div className="flex items-start gap-4 mb-6">
                  <span className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple flex-shrink-0">
                    <i className={`ph-light ${vertical.icon} text-2xl`} />
                  </span>
                  <div>
                    <h2 className="text-2xl font-extrabold text-gray-950">{vertical.title}</h2>
                    <p className="text-gray-500 text-sm mt-1 font-light">{vertical.description}</p>
                  </div>
                </div>
                <Link
                  href={`/services#${vertical.key}`}
                  className="inline-flex items-center text-sm font-bold text-brand-purple hover:text-brand-yellow"
                >
                  See all {vertical.title} services <i className="ph-light ph-arrow-right ml-2" />
                </Link>
              </div>
            </div>

            <div className="space-y-8">
              <ServicePanel
                eyebrow="Business outcomes"
                title="What this service helps you achieve"
                icon="ph-target"
                items={service.outcomes}
              />
              <ServicePanel
                eyebrow="Deliverables"
                title="What you get"
                icon="ph-package"
                items={service.deliverables}
              />
              <ServicePanel
                eyebrow="Process"
                title="How we execute"
                icon="ph-steps"
                items={service.process}
                numbered
              />
            </div>
          </div>
        </div>
      </section>

      {service.slug === "3d-modeling-texturing" && <ThreeDArtistShowcase service={service} />}
      {service.slug === "cloud-hosting" && <CloudHostingShowcase />}

      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10">
            <div>
              <p className="text-brand-purple font-bold tracking-wider uppercase text-xs mb-2">
                Related services
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950 tracking-tight">
                Often paired with {service.title}
              </h2>
            </div>
            <Link href="/services" className="text-sm font-bold text-brand-purple hover:text-brand-yellow">
              Explore full catalog
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {(related.length ? related : allServices.filter((item) => item.slug !== service.slug).slice(0, 4)).map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:border-brand-purple/30 hover:bg-white hover:shadow-lg transition-all"
              >
                <span className="w-11 h-11 rounded-xl bg-white group-hover:bg-brand-purple group-hover:text-white text-brand-purple flex items-center justify-center transition-colors mb-5">
                  <i className={`ph-light ${item.icon} text-xl`} />
                </span>
                <h3 className="text-base font-bold text-gray-950 mb-2 leading-snug">{item.title}</h3>
                <p className="text-sm text-gray-500 font-light leading-relaxed line-clamp-3">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-yellow font-bold tracking-wider uppercase text-xs mb-4">
            Ready to start?
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Let's Plan Your {service.title} Project
          </h2>
          <p className="text-gray-300 text-lg mb-10 font-light">
            Share your goals and we will recommend the right scope, timeline, and next steps.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-brand-yellow hover:bg-brand-yellowHover text-brand-dark font-bold py-4 px-8 rounded-full transition-colors shadow-xl"
          >
            Book a Free Consultation <i className="ph-light ph-calendar-plus ml-2" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function ThreeDArtistShowcase({ service }) {
  const assetTypes = [
    {
      title: "Characters",
      icon: "ph-user-focus",
      text: "Stylized or realistic character models with sculpted detail, clean topology, and texture-ready UVs."
    },
    {
      title: "Props & Weapons",
      icon: "ph-sword",
      text: "Hero props, hard-surface assets, weapons, accessories, and environment objects for game or film scenes."
    },
    {
      title: "Environments",
      icon: "ph-mountains",
      text: "Modular scene pieces, terrain elements, interiors, and AR/VR-ready spatial assets."
    },
    {
      title: "PBR Textures",
      icon: "ph-sparkle",
      text: "Albedo, normal, roughness, metallic, AO, and emissive maps built for modern real-time pipelines."
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-center">
          <div>
            <p className="text-brand-yellow font-bold tracking-wider uppercase text-xs mb-3">
              3D artist pipeline
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight mb-6">
              Game-Ready Assets with Film-Level Detail
            </h2>
            <p className="text-gray-300 font-light text-lg leading-relaxed mb-8">
              From blocking to sculpting, retopology, UVs, baking, and PBR texture painting, this service is built for
              teams that need assets that look sharp and perform well inside real engines.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {["Low-poly ready", "PBR workflow", "AR/VR optimized", "Engine exports"].map((item) => (
                <div key={item} className="border border-white/10 bg-white/5 rounded-xl px-4 py-3 text-sm font-semibold">
                  <i className="ph-fill ph-check-circle text-brand-yellow mr-2" />
                  {item}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {service.tools?.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 text-brand-yellow text-xs font-bold"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {assetTypes.map((asset) => (
              <div key={asset.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[210px]">
                <span className="w-12 h-12 rounded-xl bg-brand-yellow text-brand-dark flex items-center justify-center mb-5">
                  <i className={`ph-light ${asset.icon} text-2xl`} />
                </span>
                <h3 className="text-xl font-bold mb-3">{asset.title}</h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed">{asset.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-5 gap-3">
          {["Reference", "Sculpt", "Retopo", "Texture", "Export"].map((step, index) => (
            <div key={step} className="bg-white/5 border border-white/10 rounded-xl p-4">
              <span className="text-brand-yellow text-xs font-bold">0{index + 1}</span>
              <p className="text-white font-bold mt-2">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CloudHostingShowcase() {
  const features = [
    {
      title: "Fast Deployments",
      icon: "ph-rocket-launch",
      text: "Clean deployment setup for Next.js, web apps, APIs, landing pages, and business portals."
    },
    {
      title: "Security First",
      icon: "ph-shield-check",
      text: "SSL, DNS, access control, backup planning, and environment configuration handled carefully."
    },
    {
      title: "Scale Planning",
      icon: "ph-arrows-out",
      text: "Hosting architecture that can grow with traffic spikes, product launches, and marketing campaigns."
    },
    {
      title: "Monitoring",
      icon: "ph-pulse",
      text: "Uptime checks, basic health monitoring, and rollback-friendly deployment practices."
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-brand-purple font-bold tracking-wider uppercase text-xs mb-3">
            Hosting architecture
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-950 tracking-tight mb-5">
            Stable Infrastructure for Real Business Traffic
          </h2>
          <p className="text-gray-500 font-light text-lg leading-relaxed">
            We choose hosting based on the product: static sites, Next.js apps, dashboards, APIs, or campaign pages.
            The goal is simple: fast load times, secure delivery, and fewer deployment headaches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => (
            <div key={feature.title} className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <span className="w-12 h-12 rounded-xl bg-brand-purple/10 text-brand-purple flex items-center justify-center mb-5">
                <i className={`ph-light ${feature.icon} text-2xl`} />
              </span>
              <h3 className="text-lg font-bold text-gray-950 mb-3">{feature.title}</h3>
              <p className="text-sm text-gray-500 font-light leading-relaxed">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicePanel({ eyebrow, title, icon, items, numbered = false }) {
  return (
    <section className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm">
      <div className="flex items-start gap-4 mb-6">
        <span className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple flex-shrink-0">
          <i className={`ph-light ${icon} text-2xl`} />
        </span>
        <div>
          <p className="text-brand-purple font-bold tracking-wider uppercase text-xs mb-1">{eyebrow}</p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-950 tracking-tight">{title}</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item, index) => (
          <div key={item} className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex gap-3">
            <span className="w-8 h-8 rounded-lg bg-brand-dark text-brand-yellow flex items-center justify-center text-xs font-bold flex-shrink-0">
              {numbered ? index + 1 : <i className="ph-fill ph-check-circle text-base" />}
            </span>
            <p className="text-sm text-gray-700 leading-relaxed font-medium">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
