"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { serviceVerticals } from "@/lib/services";

const activeLink = "text-brand-yellow font-bold";
const inactiveLink = "text-gray-200 hover:text-brand-yellow font-medium";

export default function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState("tech");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      id="navbar"
      className={`absolute top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled ? "bg-brand-dark shadow-lg border-transparent" : "border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 lg:h-24">
          <Link href="/" className="flex-shrink-0" aria-label="The Pitch Point home">
            <img
              className="h-7 md:h-8 w-auto"
              src="https://thepitchpoint.com/wp-content/uploads/2024/07/header-logo-new.png"
              alt="The Pitch Point"
            />
          </Link>

          <div className="hidden lg:flex items-center space-x-8 text-sm">
            <Link href="/" className={`${isActive("/") ? activeLink : inactiveLink} transition-colors`}>
              Home
            </Link>
            <Link href="/about" className={`${isActive("/about") ? activeLink : inactiveLink} transition-colors`}>
              About Us
            </Link>

            <div className="relative group">
              <Link
                href="/services"
                className={`${pathname.startsWith("/services") ? activeLink : inactiveLink} transition-colors inline-flex items-center py-8`}
              >
                Services <i className="ph-light ph-caret-down ml-1" />
              </Link>

              <div className="absolute left-1/2 top-full hidden -translate-x-1/2 pt-3 group-hover:block">
                <div className="w-[min(92vw,1100px)] max-h-[calc(100vh-7rem)] overflow-y-auto bg-white rounded-2xl shadow-2xl ring-1 ring-black/5">
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                    {serviceVerticals.map((vertical) => (
                      <div key={vertical.key} className="p-5">
                        <div className="flex items-start gap-3 mb-4">
                          <span className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple flex-shrink-0">
                            <i className={`ph-light ${vertical.icon} text-lg`} />
                          </span>
                          <span>
                            <span className="block text-xs font-bold text-brand-purple uppercase tracking-wider">
                              {vertical.title}
                            </span>
                            <span className="block text-[11px] text-gray-400 mt-0.5">
                              {vertical.eyebrow}
                            </span>
                          </span>
                        </div>
                        <div className="space-y-1">
                          {vertical.services.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              className="block px-2 py-2 text-sm text-gray-700 hover:bg-brand-purple hover:text-white rounded-lg transition-colors leading-snug"
                            >
                              {service.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-4 px-5 py-4 bg-gray-50 border-t border-gray-100">
                    <p className="text-xs text-gray-500">
                      Tech, marketing, branding, consulting, and Anantyaa partnership solutions.
                    </p>
                    <Link href="/services" className="text-xs font-bold text-brand-purple hover:text-brand-yellow">
                      View all services
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link href="/services#consulting" className={`${inactiveLink} transition-colors`}>
              Consulting
            </Link>
            <Link href="/contact" className={`${isActive("/contact") ? activeLink : inactiveLink} transition-colors`}>
              Contact Us
            </Link>
          </div>

          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="bg-brand-yellow hover:bg-brand-yellowHover text-brand-dark font-bold py-2.5 px-6 rounded-full transition-colors text-sm flex items-center shadow-lg"
            >
              Let's Talk <i className="ph-light ph-arrow-right ml-2 text-lg" />
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden text-gray-200 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((value) => !value)}
          >
            <i className={`ph-light ${mobileOpen ? "ph-x" : "ph-list"} text-3xl`} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-brand-dark border-t border-white/10 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <Link href="/" onClick={() => setMobileOpen(false)} className="text-gray-200 hover:text-white block px-3 py-3 rounded-lg text-base font-medium">
              Home
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className="text-gray-200 hover:text-white block px-3 py-3 rounded-lg text-base font-medium">
              About Us
            </Link>
            <Link href="/services" onClick={() => setMobileOpen(false)} className="text-brand-yellow block px-3 py-3 rounded-lg text-base font-bold">
              All Services
            </Link>

            <div className="pt-2 space-y-2">
              {serviceVerticals.map((vertical) => (
                <div key={vertical.key} className="border border-white/10 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenGroup((current) => (current === vertical.key ? "" : vertical.key))}
                    className="w-full flex items-center justify-between gap-3 px-3 py-3 text-left text-gray-100"
                  >
                    <span className="flex items-center gap-3">
                      <i className={`ph-light ${vertical.icon} text-brand-yellow text-lg`} />
                      <span>
                        <span className="block text-sm font-bold">{vertical.title}</span>
                        <span className="block text-xs text-gray-400">{vertical.eyebrow}</span>
                      </span>
                    </span>
                    <i className={`ph-light ph-caret-down transition-transform ${openGroup === vertical.key ? "rotate-180" : ""}`} />
                  </button>

                  {openGroup === vertical.key && (
                    <div className="px-3 pb-3 space-y-1">
                      {vertical.services.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="block text-gray-300 hover:text-white hover:bg-white/5 rounded-lg px-3 py-2 text-sm"
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <Link href="/contact" onClick={() => setMobileOpen(false)} className="mt-4 block text-center bg-brand-yellow text-brand-dark font-bold py-3 rounded-full">
              Let's Talk
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
