import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";

const websiteTypes = [
  {
    title: "Corporate & Business Websites",
    icon: "ph-buildings",
    text: "Professional brand-forward websites that explain credibility, communicate your value proposition, and generate leads around the clock.",
    points: ["Multi-page layouts with CMS", "Contact and lead capture forms", "On-page SEO and analytics"]
  },
  {
    title: "E-Commerce Stores",
    icon: "ph-shopping-bag-open",
    text: "Conversion-optimized online stores with inventory, checkout, payment integrations, and marketing-ready product flows.",
    points: ["Custom storefronts and product pages", "Payment gateway integrations", "Order and inventory management"]
  },
  {
    title: "Landing Pages & Sales Funnels",
    icon: "ph-rocket-launch",
    text: "High-converting standalone pages engineered to capture leads, drive sign-ups, or sell a product with a focused journey.",
    points: ["Conversion-optimized copy and layout", "CRM and email integrations", "Fast load, mobile-first design"]
  },
  {
    title: "EdTech & Learning Portals",
    icon: "ph-graduation-cap",
    text: "Feature-rich platforms for online courses, certifications, student management, and live or recorded learning experiences.",
    points: ["Course and LMS integration", "Student progress dashboards", "Subscription and payment flows"]
  },
  {
    title: "Blogs, News & Media Sites",
    icon: "ph-newspaper",
    text: "Content-first platforms built for editorial speed, SEO discoverability, and audience monetization through subscriptions or ads.",
    points: ["Modern CMS architecture", "Categories and author pages", "Ad and subscription monetization"]
  },
  {
    title: "Custom Web Portals & Dashboards",
    icon: "ph-code",
    text: "Bespoke internal tools, client portals, admin dashboards, and data visualization interfaces tailored to your exact business logic.",
    points: ["Role-based access control", "Real-time data and APIs", "White-label ready"]
  }
];

const processSteps = [
  {
    title: "Discovery Call",
    icon: "ph-phone-call",
    text: "We understand your goals, audience, competitors, and required features."
  },
  {
    title: "Proposal & Scope",
    icon: "ph-clipboard-text",
    text: "Clear deliverables, timeline, tech stack, milestones, and fixed project pricing."
  },
  {
    title: "UI & Design",
    icon: "ph-palette",
    text: "Wireframes, layouts, responsive screens, and brand-aligned visual direction."
  },
  {
    title: "Development",
    icon: "ph-code",
    text: "Clean frontend and backend build with integrations, CMS, and custom logic."
  },
  {
    title: "QA & Testing",
    icon: "ph-bug",
    text: "Performance checks, browser testing, mobile QA, forms, and analytics checks."
  },
  {
    title: "Launch & Support",
    icon: "ph-rocket",
    text: "Deployment, handover, post-launch fixes, and optional maintenance support."
  }
];

const features = [
  {
    title: "Mobile-First Design",
    icon: "ph-device-mobile",
    text: "Every screen is built for mobile first, then expanded for tablet and desktop."
  },
  {
    title: "On-Page SEO Setup",
    icon: "ph-magnifying-glass",
    text: "Page titles, meta structure, clean headings, URLs, schema basics, and indexing readiness."
  },
  {
    title: "Speed Optimization",
    icon: "ph-gauge",
    text: "Image sizing, lazy loading, caching, and frontend cleanup to keep pages fast."
  },
  {
    title: "SSL & Security",
    icon: "ph-shield-check",
    text: "SSL, secure forms, access hygiene, backups, and baseline protection."
  },
  {
    title: "Analytics Integration",
    icon: "ph-chart-line-up",
    text: "GA4, pixels, conversion tracking, and event visibility for smarter decisions."
  },
  {
    title: "CMS & Easy Editing",
    icon: "ph-pencil-simple-line",
    text: "Editable content areas so your team can update pages without developer dependency."
  },
  {
    title: "Version Control & Code Handover",
    icon: "ph-git-branch",
    text: "Clean repositories, documented handover, and ownership of code and assets."
  },
  {
    title: "30-Day Post-Launch Support",
    icon: "ph-lifebuoy",
    text: "Bug fixes and launch support after go-live so the transition stays smooth."
  }
];

const techStacks = [
  {
    title: "Frontend",
    tools: [
      ["React.js", "ph-atom"],
      ["Next.js", "ph-triangle"],
      ["Vue.js", "ph-brackets-curly"],
      ["Tailwind CSS", "ph-wind"],
      ["TypeScript", "ph-code"]
    ]
  },
  {
    title: "Backend",
    tools: [
      ["Node.js", "ph-hexagon"],
      ["Python / Django", "ph-code"],
      ["Laravel / PHP", "ph-file-code"],
      ["Express.js", "ph-terminal"],
      ["WordPress Headless", "ph-wordpress-logo"]
    ]
  },
  {
    title: "Database & Infrastructure",
    tools: [
      ["PostgreSQL", "ph-database"],
      ["MongoDB", "ph-database"],
      ["AWS", "ph-cloud"],
      ["Vercel / Netlify", "ph-cloud-arrow-up"],
      ["Docker", "ph-cube"]
    ]
  }
];

const industries = [
  ["E-Commerce", "ph-shopping-cart"],
  ["Education", "ph-graduation-cap"],
  ["Healthcare", "ph-heartbeat"],
  ["BFSI", "ph-bank"],
  ["Real Estate", "ph-house-line"],
  ["Professional Services", "ph-briefcase"]
];

const reasons = [
  {
    title: "Fixed Price, No Surprises",
    icon: "ph-currency-inr",
    text: "We scope thoroughly upfront so the price is clear and the delivery is controlled."
  },
  {
    title: "Full Visibility, Every Week",
    icon: "ph-eye",
    text: "Weekly progress updates, milestone reviews, and clean communication keep the build predictable."
  },
  {
    title: "You Own Everything",
    icon: "ph-key",
    text: "Source code, assets, designs, hosting access, and credentials belong to you."
  },
  {
    title: "Built to Grow With You",
    icon: "ph-arrows-out",
    text: "We structure architecture, content, and integrations so future updates are easier."
  }
];

const faqs = [
  {
    question: "How long does it take to build a website?",
    answer:
      "A corporate website typically takes 3-5 weeks. E-commerce stores take 5-8 weeks. Custom portals and dashboards can take 8-12 weeks or more depending on scope. We give you a precise timeline during discovery."
  },
  {
    question: "Do you work with a fixed price or hourly rate?",
    answer:
      "Most website builds are fixed-price with milestone payments. If the scope is exploratory or ongoing, we can also work on a sprint or retainer model."
  },
  {
    question: "Can you redesign my existing website instead of building from scratch?",
    answer:
      "Yes. We can audit the current site, reuse what is working, modernize the UX/UI, rebuild performance, and migrate content safely."
  },
  {
    question: "Will I be able to update the website myself after launch?",
    answer:
      "Yes. We can set up a CMS or editable content sections and hand over a simple walkthrough so your team can make routine updates."
  },
  {
    question: "Do you handle hosting and domain management?",
    answer:
      "Yes. We can configure hosting, DNS, SSL, email records, backups, deployment pipelines, and analytics."
  },
  {
    question: "What happens after the 30-day free support period?",
    answer:
      "You can manage the site independently, request one-off changes, or continue with us through a maintenance and growth retainer."
  }
];

const relatedServices = [
  ["SEO, AEO & GEO", "/services/seo-aeo-geo", "ph-magnifying-glass"],
  ["AI Chatbot & Automations", "/services/ai-chatbot-automations", "ph-robot"],
  ["Performance Marketing", "/services/performance-marketing", "ph-chart-line-up"],
  ["Brand Kit & Profile", "/services/brand-kit-the-brand-style", "ph-swatch-book"]
];

export default function WebDesignDevelopmentPage({ service }) {
  return (
    <main className="bg-white text-gray-800">
      <SiteNav />
      <WebHero service={service} />
      <WebsiteTypes />
      <ProcessSection />
      <FeatureSection />
      <TechStackSection />
      <IndustrySection />
      <PartnerSection />
      <FaqSection />
      <FinalCta />
      <SiteFooter />
    </main>
  );
}

function WebHero({ service }) {
  const stats = [
    ["200+", "Website Launches"],
    ["4x", "Avg. Conversion Lift"],
    ["<2s", "Load Time Target"],
    ["100%", "Custom Built"]
  ];
  const heroImage = service?.heroImage || "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1600&q=80";

  return (
    <section className="relative overflow-hidden bg-brand-dark pb-24 pt-32 text-white lg:pb-36 lg:pt-52">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(38,20,65,0.98), rgba(38,20,65,0.9) 46%, rgba(38,20,65,0.72)), url('https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-400">
          <Link href="/" className="hover:text-brand-yellow">Home</Link>
          <i className="ph-light ph-caret-right" />
          <Link href="/services" className="hover:text-brand-yellow">Services</Link>
          <i className="ph-light ph-caret-right" />
          <span className="text-brand-yellow font-semibold">Web Development</span>
        </div>

        <div className="flex flex-col items-center gap-16 lg:flex-row">
          <div className="w-full lg:w-3/5">
            <p className="mb-5 inline-flex items-center rounded-full border border-brand-light/50 bg-brand-purple/50 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-yellow backdrop-blur-md">
              <i className="ph-light ph-browser mr-2 text-base" />
              Tech Services / Web Development
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              Websites That <span className="text-brand-yellow">Work as Hard</span> as You Do
            </h1>
            <p className="mt-6 max-w-3xl text-lg font-light leading-relaxed text-gray-300 md:text-xl">
              We build high-performance websites, from corporate portals to complex e-commerce platforms, designed to convert visitors, rank on search engines, and scale with your business. No templates, no shortcuts.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-yellow px-8 py-3.5 text-sm font-extrabold text-brand-dark shadow-lg transition-colors hover:bg-brand-yellowHover"
              >
                Start Your Project
                <i className="ph-light ph-arrow-right ml-2 text-base" />
              </Link>
              <a
                href="#website-types"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 bg-transparent px-8 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                See What We Build
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
              {stats.map(([number, label]) => (
                <div key={label}>
                  <p className="text-3xl font-extrabold text-white">{number}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-brand-yellow">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden w-full lg:block lg:w-2/5">
            <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 rounded-lg bg-white/10 px-3 py-1 text-xs text-gray-400">
                  https://yourclient.com
                </div>
              </div>
              <div className="overflow-hidden rounded-xl">
                <img
                  src={heroImage}
                  alt="Website preview"
                  className="h-56 w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  ["98", "Performance"],
                  ["100", "SEO Score"],
                  ["97", "Accessibility"]
                ].map(([number, label]) => (
                  <div key={label} className="rounded-xl border border-green-500/30 bg-green-500/20 p-3 text-center">
                    <p className="text-xl font-extrabold text-green-400">{number}</p>
                    <p className="mt-1 text-[10px] text-gray-400">{label}</p>
                  </div>
                ))}
              </div>
              <p className="text-center text-xs text-gray-500">Typical Lighthouse scores on our builds</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WebsiteTypes() {
  return (
    <section id="website-types" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What We Build"
          title="Every Website Type. One Standard of Quality."
          text="From a simple business site to a complex multi-vendor marketplace, we build it right the first time."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {websiteTypes.map((type, index) => (
            <div
              key={type.title}
              className={`group rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                index === websiteTypes.length - 1
                  ? "border-brand-purple bg-brand-dark text-white shadow-xl"
                  : "border-gray-100 bg-gray-50 text-gray-800 hover:border-brand-purple/30"
              }`}
            >
              <span
                className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-colors ${
                  index === websiteTypes.length - 1 ? "bg-brand-yellow/15 text-brand-yellow" : "bg-brand-purple/10 text-brand-purple group-hover:bg-brand-purple/20"
                }`}
              >
                <i className={`ph-light ${type.icon} text-3xl`} />
              </span>
              <h3 className={`text-xl font-extrabold ${index === websiteTypes.length - 1 ? "text-white" : "text-gray-950"}`}>
                {type.title}
              </h3>
              <p className={`mt-3 text-sm font-light leading-relaxed ${index === websiteTypes.length - 1 ? "text-gray-300" : "text-gray-500"}`}>
                {type.text}
              </p>
              <ul className="mt-5 space-y-2">
                {type.points.map((point) => (
                  <li key={point} className={`flex items-center gap-2 text-sm ${index === websiteTypes.length - 1 ? "text-gray-300" : "text-gray-600"}`}>
                    <i className="ph-light ph-check-circle text-base text-green-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="relative overflow-hidden bg-brand-dark py-20 text-white lg:py-24">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative z-10">
          <SectionHeader
            eyebrow="Our Process"
            title="From Brief to Live in 6 Steps"
            text="A transparent, milestone-driven process so you know exactly where your project stands at every stage."
            light
          />

          <div className="relative mt-14">
            <div className="absolute left-10 right-10 top-8 hidden h-px bg-gradient-to-r from-transparent via-brand-yellow/45 to-transparent lg:block" />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
              {processSteps.map((step, index) => (
                <div key={step.title} className="relative text-left lg:text-center">
                  <div className="mx-0 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 lg:block lg:border-0 lg:bg-transparent lg:p-0">
                    <span className={`relative z-10 inline-flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl border text-xl shadow-lg ${
                      index === 0
                        ? "border-brand-yellow bg-brand-yellow text-brand-dark"
                        : "border-white/10 bg-white/10 text-gray-200"
                    }`}>
                      <i className={`ph-light ${step.icon}`} />
                    </span>
                    <div className="lg:mt-5">
                      <p className="text-[10px] font-extrabold uppercase tracking-wide text-brand-yellow">0{index + 1}</p>
                      <h3 className="mt-1 text-sm font-extrabold text-white">{step.title}</h3>
                      <p className="mt-2 text-xs font-light leading-relaxed text-gray-400">{step.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80"
              alt="Website wireframe planning"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl"
            />
            <div className="absolute left-5 top-5 rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-lg">
              <p className="flex items-center gap-2 text-xs font-extrabold text-gray-950">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                Every project includes
              </p>
              <p className="mt-1 text-xs text-gray-500">SEO, speed, QA, launch support</p>
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-extrabold uppercase text-brand-purple">What's Included</p>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-950 md:text-5xl">
              Everything You Need. Nothing You Don't.
            </h2>
            <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-gray-500">
              Every website we build comes with a comprehensive feature set as standard, no upselling required.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {features.map((feature, index) => (
                <div key={feature.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4 transition-colors hover:border-brand-purple/20 hover:bg-white">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-purple/10 text-brand-purple">
                    <i className={`ph-light ${feature.icon} text-lg`} />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wide text-gray-400">0{index + 1}</p>
                    <h3 className="mt-1 text-sm font-extrabold text-gray-950">{feature.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-500">{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TechStackSection() {
  return (
    <section className="bg-gray-50 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technology Stack"
          title="We Build with the Best Tools"
          text="We recommend the right stack for your project, not the one we are most comfortable with. Here's our standard toolkit."
        />

        <div className="mt-10 space-y-7">
          {techStacks.map((group) => (
            <div key={group.title}>
              <p className="mb-3 text-xs font-extrabold uppercase tracking-wide text-gray-400">{group.title}</p>
              <div className="flex flex-wrap gap-3">
                {group.tools.map(([tool, icon]) => (
                  <span key={tool} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs font-bold text-gray-700 shadow-sm transition-colors hover:border-brand-purple/25">
                    <i className={`ph-light ${icon} text-brand-purple`} />
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustrySection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industries We've Built For"
          title="We Know Your Industry's Needs"
          text="Deep experience means we don't ask basic questions. We solve industry-specific challenges from day one."
        />

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {industries.map(([industry, icon]) => (
            <div key={industry} className="rounded-2xl border border-gray-100 bg-gray-50 p-6 text-center transition-all hover:-translate-y-1 hover:border-brand-purple/25 hover:bg-white hover:shadow-lg">
              <i className={`ph-light ${icon} text-2xl text-brand-purple`} />
              <p className="mt-4 text-sm font-extrabold text-gray-950">{industry}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnerSection() {
  return (
    <section className="bg-brand-dark py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase text-brand-yellow">Why The Pitch Point</p>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
              We're Builders, Not Order-Takers
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-gray-300 md:text-base">
              We've seen what happens when developers just write what's in the brief without thinking about your business. We work differently, every decision we make is driven by what will make your website perform better, not what's easiest to build.
            </p>

            <div className="mt-8 space-y-5">
              {reasons.map((reason) => (
                <div key={reason.title} className="flex gap-4">
                  <span className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-brand-yellow/15 text-brand-yellow">
                    <i className={`ph-light ${reason.icon} text-lg`} />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-white">{reason.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-400">{reason.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 gap-4">
              {[
                ["200+", "Websites Launched"],
                ["98%", "On-Time Delivery"],
                ["4x", "Avg. Lead Lift"],
                ["8+", "Years of Delivery"]
              ].map(([number, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
                  <p className="text-4xl font-extrabold text-brand-yellow">{number}</p>
                  <p className="mt-2 text-xs font-semibold text-gray-300">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-brand-yellow/30 bg-brand-yellow/10 p-6">
              <i className="ph-fill ph-quotes text-2xl text-brand-yellow" />
              <p className="mt-4 text-sm italic leading-relaxed text-gray-200">
                The Pitch Point delivered an e-commerce site at a scale we could actually grow into, without endless rework or confusing technical handoffs.
              </p>
              <p className="mt-4 text-xs font-bold text-brand-yellow">Founder, D2C Brand</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title="Common Questions"
          text="Everything you need to know before starting your web development project with us."
        />

        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0} className="group rounded-2xl border border-gray-200 bg-gray-50 p-6 transition-colors hover:border-brand-purple/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-gray-950">
                {faq.question}
                <i className="ph-light ph-caret-down flex-shrink-0 text-lg text-gray-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-gray-500">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-brand-dark py-20 text-white lg:py-24">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-extrabold uppercase text-brand-yellow">Ready to Start?</p>
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Let's Build a Website <span className="text-brand-yellow">That Grows Your Business</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-gray-300 md:text-base">
          Tell us about your project and we'll come back with a clear proposal, timeline, and honest recommendation.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-yellow px-7 py-3 text-sm font-extrabold text-brand-dark transition-colors hover:bg-brand-yellowHover sm:w-auto"
          >
            <i className="ph-fill ph-calendar-plus mr-2 text-base" />
            Get a Free Proposal
          </Link>
          <a
            href="tel:+917977791619"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/15 bg-white/10 px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15 sm:w-auto"
          >
            <i className="ph-light ph-phone mr-2 text-base" />
            Call Us: +91 79777 91619
          </a>
        </div>

        <p className="mt-5 text-xs text-gray-500">No commitment required. Free discovery call. Fixed pricing after scope.</p>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-wide text-gray-400">Often Paired With</p>
          <div className="flex flex-wrap justify-center gap-3">
            {relatedServices.map(([title, href, icon]) => (
              <Link
                key={title}
                href={href}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-gray-300 transition-colors hover:border-brand-yellow/40 hover:text-brand-yellow"
              >
                <i className={`ph-light ${icon}`} />
                {title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, text, light = false }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className={`mb-3 text-xs font-extrabold uppercase ${light ? "text-brand-yellow" : "text-brand-purple"}`}>
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-extrabold leading-tight tracking-tight md:text-4xl ${light ? "text-white" : "text-gray-950"}`}>
        {title}
      </h2>
      <p className={`mx-auto mt-4 max-w-2xl text-sm leading-relaxed ${light ? "text-gray-300" : "text-gray-500"}`}>
        {text}
      </p>
    </div>
  );
}
