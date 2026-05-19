import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const servicesLinks = {
    hvac: [
      { name: "AC Repair", href: "/services/ac-repair" },
      { name: "AC Installation", href: "/services/ac-installation" },
      { name: "AC Maintenance", href: "/services/ac-maintenance" },
      { name: "Furnace Repair", href: "/services/furnace-repair" },
      { name: "Heat Pump Services", href: "/services/heat-pump-services" },
      { name: "Ductless Mini Splits", href: "/services/ductless-mini-splits" },
    ],
    plumbing: [
      { name: "Plumbing Repair", href: "/services/plumbing-repair" },
      { name: "Drain Cleaning", href: "/services/drain-cleaning" },
      { name: "Water Heater Services", href: "/services/water-heater-services" },
      { name: "Leak Detection", href: "/services/leak-detection" },
      { name: "Fixture Installation", href: "/services/fixture-installation" },
    ],
  };

  const companyLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Financing Plans", href: "/financing" },
    { name: "Maintenance Club", href: "/membership" },
    { name: "Customer Reviews", href: "/reviews" },
    { name: "Book Service", href: "/contact" },
  ];

  const serviceAreas = [
    "Mesquite, NV",
    "Bunkerville, NV",
    "Beaver Dam, AZ",
    "Littlefield, AZ",
    "Scenic, AZ",
    "St. George, UT",
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-24 md:pb-12 border-t-4 border-secondary">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand & Details */}
          <div className="space-y-5">
            <div>
              <span className="text-2xl font-black text-white tracking-tight flex items-center gap-1.5">
                GUILLEN
                <span className="bg-secondary text-slate-900 text-xs font-black px-1.5 py-0.5 rounded">HVAC</span>
              </span>
              <p className="text-[11px] font-bold text-slate-500 tracking-wider uppercase mt-1">
                Heating, Cooling & Refrigeration LLC
              </p>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Family-owned and operated HVAC & Plumbing experts. Dedicated to delivering premium workmanship, honest pricing, and fast-response service to the Virgin Valley and surrounding areas.
            </p>
            <div className="flex items-center gap-2 bg-slate-800/60 p-3 rounded-lg border border-slate-700/50 w-fit">
              <ShieldCheck className="w-5 h-5 text-secondary shrink-0" />
              <div className="text-xs">
                <p className="font-bold text-white">Licensed, Bonded & Insured</p>
                <p className="text-slate-400 text-[10px]">Residential & Commercial Specialists</p>
              </div>
            </div>
          </div>

          {/* Column 2: HVAC & Plumbing Links */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
                HVAC
              </h4>
              <ul className="space-y-2 text-xs">
                {servicesLinks.hvac.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-secondary transition-colors block py-0.5">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
                Plumbing
              </h4>
              <ul className="space-y-2 text-xs">
                {servicesLinks.plumbing.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-secondary transition-colors block py-0.5">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Company & Areas */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
                Company
              </h4>
              <ul className="space-y-2 text-xs">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-secondary transition-colors block py-0.5">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
                Service Areas
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-400">
                {serviceAreas.map((area) => (
                  <li key={area} className="flex items-center gap-1.5 py-0.5">
                    <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Contact details */}
          <div className="space-y-5">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Get In Touch
            </h4>
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Office Address</p>
                  <p className="text-slate-400 mt-0.5">272 W Mesquite Blvd<br />Mesquite, NV 89027</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Call 24/7 Hotline</p>
                  <a href="tel:7023463000" className="text-white hover:text-secondary font-bold text-sm block mt-0.5">
                    (702) 346-3000
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Office Hours</p>
                  <p className="text-slate-400 mt-0.5">
                    Mon - Fri: 8:00 AM - 5:00 PM<br />
                    Sat - Sun: Emergency Dispatch Only
                  </p>
                </div>
              </li>
            </ul>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/GuillenHvac2015/"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-secondary hover:text-white transition-colors"
                aria-label="Visit Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} Guillen Heating, Cooling & Refrigeration LLC. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/contact" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
