import React from "react";
import Link from "next/link";
import { MapPin, Navigation, Calendar, Phone } from "lucide-react";
import Button from "@/components/ui/Button";

const serviceAreas = [
  { name: "Mesquite", state: "NV", zip: "89027", desc: "Our core headquarters. Complete 24/7 HVAC, plumbing, and commercial refrigeration dispatch." },
  { name: "Bunkerville", state: "NV", zip: "89007", desc: "Reliable residential heating repairs, AC replacements, and pipeline maintenance services." },
  { name: "Beaver Dam", state: "AZ", zip: "86432", desc: "Prompt cross-border service for homeowners seeking cooling tune-ups and leak detection." },
  { name: "Littlefield", state: "AZ", zip: "86432", desc: "Expert heat pump sizing, furnace safety audits, and rapid plumbing drain clearing." },
  { name: "Scenic", state: "AZ", zip: "86432", desc: "Same-day priority emergency cooling, ductless mini split additions, and gas lines." },
  { name: "St. George", state: "UT", zip: "84770", desc: "High-efficiency system upgrades, commercial installations, and professional plumbing." }
];

export default function ServiceAreas() {
  return (
    <section className="bg-slate-50 py-16 md:py-24 border-b border-slate-200/50">
      <div className="container-custom">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-secondary/10 text-secondary text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            <Navigation className="w-3.5 h-3.5" />
            <span>Our Service Locations</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            Proudly Serving the Tri-State Region
          </h2>
          <p className="text-slate-600 mt-3 text-sm md:text-base leading-relaxed">
            From our central base in Mesquite, NV, our fully loaded service vans are dispatched daily to deliver fast, premium services across Nevada, Arizona, and Utah.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {serviceAreas.map((area) => (
            <div
              key={`${area.name}-${area.state}`}
              className="bg-white rounded-xl shadow-sm border border-slate-200/60 p-6 hover:shadow-md hover:border-primary/20 transition-all duration-300 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -z-0 group-hover:bg-primary/10 transition-colors" />
              
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center text-secondary">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base md:text-lg leading-tight">
                      {area.name}, {area.state}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ZIP Code: {area.zip}</p>
                  </div>
                </div>
                
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  {area.desc}
                </p>
                
                <div className="flex gap-4 pt-1 text-[11px] font-bold text-primary">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-secondary" /> Call (702) 346-3000
                  </span>
                  <span>•</span>
                  <span>Same-Day Dispatch</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Local SEO Callout Card */}
        <div className="bg-primary text-white rounded-2xl shadow-xl overflow-hidden p-8 md:p-12 relative max-w-4xl mx-auto">
          <div className="absolute top-0 right-0 w-[45%] h-full bg-slate-900/10 skew-x-12 -z-0" />
          <div className="relative z-10 max-w-2xl text-left space-y-4">
            <h3 className="text-xl md:text-2xl font-bold leading-tight">
              Looking for a Trusted Local Technician Near You?
            </h3>
            <p className="text-sm text-slate-100/90 leading-relaxed">
              We live and work right here in the Virgin Valley community. Our local knowledge means we understand the exact seasonal heat demands of Mesquite, Bunkerville, and our border towns in Arizona and Utah. We promise immediate dispatch, honest upfront pricing, and absolute professionalism.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="/contact" variant="secondary" size="md">
                Schedule Service
              </Button>
              <a
                href="tel:7023463000"
                className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white bg-white/10 hover:bg-white/20 text-white font-bold py-2.5 px-5 rounded-md text-sm transition-all"
              >
                <Phone className="w-4 h-4" /> (702) 346-3000
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
