import Link from "next/link";
import { serviceVerticals } from "@/lib/services";

export default function SiteFooter() {
  const tech = serviceVerticals.find((vertical) => vertical.key === "tech");
  const marketing = serviceVerticals.find((vertical) => vertical.key === "creative-marketing");
  const solutions = serviceVerticals.find((vertical) => vertical.key === "solutions");

  return (
    <footer className="bg-brand-dark text-gray-300 py-16 border-t border-brand-purple">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-12 mb-12">
          <div className="col-span-1 lg:col-span-2 lg:pr-8">
            <img
              src="https://thepitchpoint.com/wp-content/uploads/2024/07/header-logo-new.png"
              alt="The Pitch Point"
              className="h-8 w-auto mb-6"
            />
            <p className="text-brand-yellow text-sm font-medium mb-4">
              Tech. Creative. Branding. Consulting. Solutions.
            </p>
            <p className="text-xs text-gray-400 font-light mb-6 leading-relaxed max-w-md">
              The Pitch Point helps businesses build, market, automate, communicate, and present themselves with clarity.
            </p>
            <Link href="/services" className="text-xs font-bold text-brand-yellow hover:text-white">
              Explore all services
            </Link>
          </div>

          <FooterList title="Tech Services" items={tech?.services.slice(0, 6)} />
          <FooterList title="Creative & Branding" items={[...(marketing?.services.slice(0, 4) || []), ...serviceVerticals.find((vertical) => vertical.key === "branding").services]} />
          <FooterList title="Solutions" items={solutions?.services} />

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-light">
              <li><a href="mailto:info@thepitchpoint.com" className="hover:text-brand-yellow">info@thepitchpoint.com</a></li>
              <li><a href="tel:+917977791619" className="hover:text-brand-yellow">+91 79777 91619</a></li>
              <li><Link href="/about" className="hover:text-brand-yellow">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-brand-yellow">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-purple/50 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 font-light">
          <p>&copy; 2026 The Pitch Point. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/services" className="hover:text-white">Services</Link>
            <Link href="/contact" className="hover:text-white">Get in Touch</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items = [] }) {
  return (
    <div>
      <h4 className="text-white font-semibold mb-4 text-sm">{title}</h4>
      <ul className="space-y-2 text-xs text-gray-400 font-light">
        {items.map((service) => (
          <li key={service.slug}>
            <Link href={`/services/${service.slug}`} className="hover:text-brand-yellow">
              {service.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
