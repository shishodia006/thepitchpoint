"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { serviceVerticals } from "@/lib/services";

const showcaseOrder = ["tech", "creative-marketing", "branding", "consulting"];

const showcaseDetails = {
  tech: {
    eyebrow: "Technology Services",
    title: "End-to-End Digital Infrastructure",
    intro: "High-performance websites, apps, automations, databases, and integrations built as one connected growth engine.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Team reviewing digital infrastructure on workstations",
    cta: "Explore Tech Services",
    href: "/services#tech",
    proofPoints: ["Launch-ready builds", "Integrated systems", "Scalable architecture"],
    services: [
      {
        title: "Web Development",
        icon: "ph-browser",
        summary: "High-performance websites built to convert and scale.",
        href: "/web-development"
      },
      {
        title: "Mobile & Web Apps",
        icon: "ph-device-mobile",
        summary: "Native and cross-platform apps that users trust.",
        href: "/mobile-app-development"
      },
      {
        title: "AI Chatbot & Automations",
        icon: "ph-robot",
        summary: "Intelligent bots that engage, qualify, and convert.",
        href: "/services/ai-chatbot-automations"
      },
      {
        title: "WhatsApp Flows & Automation",
        icon: "ph-whatsapp-logo",
        summary: "Conversation workflows that drive revenue at scale.",
        href: "/services/whatsapp-flows-automation"
      },
      {
        title: "CRM, ERP & Lead Mgmt",
        icon: "ph-kanban",
        summary: "Connected systems for sales and operations pipelines.",
        href: "/services/crm-erp-lead-management-system"
      },
      {
        title: "Cloud Services",
        icon: "ph-cloud",
        summary: "AWS, Azure, and GCP infrastructure, migration, and management.",
        href: "/services/cloud-hosting"
      },
      {
        title: "Database Setup & Management",
        icon: "ph-database",
        summary: "Robust, optimized databases engineered for clean data flow.",
        href: "/services#tech"
      },
      {
        title: "ZOHO & Odoo Development",
        icon: "ph-gear",
        summary: "Custom ERP deployments built around your exact process.",
        href: "/services#tech"
      },
      {
        title: "Integrations & Complex Services",
        icon: "ph-plugs-connected",
        summary: "API-first workflows, webhooks, data sync, and business logic.",
        href: "/services/integrations-complex-services"
      }
    ]
  },
  "creative-marketing": {
    eyebrow: "Creative & Marketing",
    title: "Campaigns That Convert & Content That Compels",
    intro: "Content, paid growth, funnels, and search visibility shaped around measurable business outcomes.",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Colorful social media icons on a dark surface",
    cta: "Build a Marketing Engine",
    href: "/services#creative-marketing",
    proofPoints: ["Better reach", "Cleaner tracking", "Conversion-led creative"],
    services: [
      {
        title: "Social Media Marketing",
        icon: "ph-share-network",
        summary: "Organic and paid social strategies that build community and engagement.",
        href: "/services/social-media-marketing"
      },
      {
        title: "LinkedIn Marketing",
        icon: "ph-linkedin-logo",
        summary: "B2B-focused content, profile optimization, and lead-generation support.",
        href: "/services/linkedin-marketing"
      },
      {
        title: "Performance Marketing",
        icon: "ph-chart-line-up",
        summary: "Data-driven campaigns on Google, Meta, and more.",
        href: "/services/performance-marketing"
      },
      {
        title: "Webinar & Funnel Creation",
        icon: "ph-presentation-chart",
        summary: "End-to-end webinar production and high-converting sales funnels.",
        href: "/services/webinar-funnel-creation"
      },
      {
        title: "SEO, AEO, GEO",
        icon: "ph-magnifying-glass",
        summary: "Search engine, answer engine, and generative engine visibility.",
        href: "/services/seo-aeo-geo"
      },
      {
        title: "Graphic & Creative Design",
        icon: "ph-paint-brush",
        summary: "Visual creatives for ads, social, print, and communication clarity.",
        href: "/services/graphic-creative-design"
      }
    ]
  },
  branding: {
    eyebrow: "Branding",
    title: "Brand Systems That Look Sharp Everywhere",
    intro: "Identity, decks, profiles, brandbooks, and communication assets built with a clear visual system.",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Brand design materials arranged on a desk",
    cta: "Shape the Brand",
    href: "/services#branding",
    proofPoints: ["Clear positioning", "Consistent visuals", "Investor-ready assets"],
    services: [
      {
        title: "Brand Kit",
        icon: "ph-swatch-book",
        summary: "Logo usage, colors, typography, and practical brand rules.",
        href: "/services/brand-kit-the-brand-style"
      },
      {
        title: "Brand Profile",
        icon: "ph-identification-card",
        summary: "Company story, strengths, offerings, and brand narrative in one polished profile.",
        href: "/services#branding"
      },
      {
        title: "Presentation & Decks",
        icon: "ph-presentation",
        summary: "Investor, sales, training, and corporate decks designed to land clearly.",
        href: "/services/presentation-pitch-decks"
      },
      {
        title: "Brochures & Brandbooks",
        icon: "ph-book-open-text",
        summary: "Print and digital collateral with a cohesive brand language.",
        href: "/services#branding"
      },
      {
        title: "Podcast & Director Profiles",
        icon: "ph-microphone-stage",
        summary: "Personal-brand assets, show identities, and profile-ready creative.",
        href: "/services#branding"
      },
      {
        title: "Brand Video Direction",
        icon: "ph-video-camera",
        summary: "Story, structure, and creative direction for memorable brand films.",
        href: "/services#branding"
      }
    ]
  },
  consulting: {
    eyebrow: "Consulting",
    title: "Strategic Guidance from People Who've Done It",
    intro: "Practical advisory for AI, technology, marketing, branding, transformation, and execution decisions.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Consultants planning strategy with sticky notes",
    cta: "Book a Strategy Call",
    href: "/contact",
    proofPoints: ["Roadmaps before rebuilds", "Clarity before spend", "Execution-ready advice"],
    services: [
      {
        title: "Gen AI & Tech Consulting",
        icon: "ph-sparkle",
        summary: "AI adoption, automation opportunities, stack decisions, and transformation roadmaps.",
        href: "/services/gen-ai-tech-consulting"
      },
      {
        title: "Marketing & Branding Consulting",
        icon: "ph-compass",
        summary: "Revenue-driven marketing strategy and brand positioning designed to outgrow noise.",
        href: "/services/marketing-branding-consulting"
      }
    ]
  }
};

export default function ServiceShowcase() {
  const verticals = useMemo(
    () => serviceVerticals.filter((vertical) => showcaseOrder.includes(vertical.key)),
    []
  );
  const [activeKey, setActiveKey] = useState(showcaseOrder[0]);
  const activeVertical = verticals.find((vertical) => vertical.key === activeKey) || verticals[0];
  const activeDetail = showcaseDetails[activeVertical.key];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-brand-dark py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]" />
      <div className="absolute inset-x-0 top-0 h-px bg-white/10" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-extrabold uppercase text-brand-yellow">What We Do</p>
          <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Four Verticals. One Partner.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Everything your business needs to build, market, brand, and scale, delivered with expertise and accountability.
          </p>
        </div>

        <div
          className="mx-auto mt-8 flex w-full max-w-3xl flex-wrap items-center justify-center gap-2 sm:gap-3"
          role="tablist"
          aria-label="Service verticals"
        >
          {verticals.map((vertical) => {
            const isActive = vertical.key === activeKey;

            return (
              <button
                key={vertical.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`service-panel-${vertical.key}`}
                onClick={() => setActiveKey(vertical.key)}
                className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all sm:px-5 ${
                  isActive
                    ? "border-brand-yellow bg-brand-yellow text-brand-dark shadow-[0_14px_35px_rgba(241,196,15,0.22)]"
                    : "border-white/15 bg-white/5 text-gray-300 hover:border-white/30 hover:bg-white/10 hover:text-white"
                }`}
              >
                <i className={`ph-light ${vertical.icon} text-sm`} />
                <span>{vertical.title}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`service-panel-${activeVertical.key}`}
          role="tabpanel"
          aria-live="polite"
          className="mt-8 rounded-lg border border-white/10 bg-white/[0.045] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:p-5 lg:mt-10 lg:p-7"
        >
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[0.92fr_1.28fr] lg:items-center">
            <div className="overflow-hidden rounded-md bg-black/25">
              <img
                src={activeDetail.image}
                alt={activeDetail.imageAlt}
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>

            <div>
              <div className="mb-5">
                <p className="mb-2 text-xs font-extrabold uppercase text-brand-yellow">{activeDetail.eyebrow}</p>
                <h3 className="text-2xl font-extrabold leading-tight text-white md:text-3xl">
                  {activeDetail.title}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-300">
                  {activeDetail.intro}
                </p>
              </div>

              <div
                className={`grid grid-cols-1 gap-3 ${
                  activeDetail.services.length > 6 ? "sm:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2"
                }`}
              >
                {activeDetail.services.map((service) => (
                  <CapabilityCard key={service.title} service={service} />
                ))}
              </div>

              
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

function CapabilityCard({ service }) {
  return (
    <Link
      href={service.href}
      className="group flex min-h-[118px] flex-col rounded-md border border-white/10 bg-white/[0.055] p-4 transition-all hover:-translate-y-0.5 hover:border-brand-yellow/45 hover:bg-white/[0.08]"
    >
      <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand-yellow/15 text-brand-yellow transition-colors group-hover:bg-brand-yellow group-hover:text-brand-dark">
        <i className={`ph-light ${service.icon} text-lg`} />
      </span>
      <span className="text-sm font-extrabold leading-snug text-white">{service.title}</span>
      <span className="mt-1 text-xs leading-relaxed text-gray-400 group-hover:text-gray-300">
        {service.summary}
      </span>
    </Link>
  );
}
