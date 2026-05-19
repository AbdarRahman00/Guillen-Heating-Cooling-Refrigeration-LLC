import React from "react";
import { Phone, Mail, MapPin, Clock, Navigation, CheckCircle2, ShieldCheck } from "lucide-react";
import ContactForm from "@/components/sections/ContactForm";

export const metadata = {
  title: "Contact Us & Book Service | Guillen HVAC & Plumbing",
  description: "Schedule a heating, cooling, or plumbing repair in Mesquite NV. Emergency dispatch available 24/7. Call (702) 346-3000.",
  alternates: {
    canonical: "https://www.guillenhc.com/contact",
  }
};

export default function ContactPage() {
  const serviceAreas = [
    "Mesquite, NV",
    "Bunkerville, NV",
    "Beaver Dam, AZ",
    "Littlefield, AZ",
    "Scenic, AZ",
    "St. George, UT"
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 text-left">
        <div className="container-custom space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-secondary uppercase tracking-widest border border-white/10">
            <Navigation className="w-3.5 h-3.5" />
            <span>24/7 Priority Dispatch</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            Contact Our Team
          </h1>
          <p className="text-slate-200 text-sm md:text-lg max-w-2xl leading-relaxed">
            Need a repair or have a project to discuss? Fill out our scheduler form or call our Mesquite office directly.
          </p>
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <section className="py-16 md:py-24">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Left Column: Office Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 leading-tight">
                Get in Touch Immediately
              </h2>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                Whether it's a routine seasonal checkup or a late-night cooling emergency, our representatives are ready to guide you.
              </p>
            </div>

            {/* Visual Info Nodes */}
            <div className="space-y-6">
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Phone className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Call 24/7 Hotline</span>
                  <a href="tel:7023463000" className="text-slate-900 hover:text-secondary font-black text-lg md:text-xl block mt-0.5">
                    (702) 346-3000
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Office Location</span>
                  <p className="text-slate-700 text-sm font-semibold mt-0.5 leading-normal">
                    272 W Mesquite Blvd<br />Mesquite, NV 89027, USA
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Business Hours</span>
                  <p className="text-slate-700 text-xs md:text-sm font-semibold mt-0.5 leading-normal">
                    Monday - Friday: 8:00 AM - 5:00 PM<br />
                    Saturday - Sunday: Emergency Dispatch Only
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Email Inquiries</span>
                  <p className="text-slate-700 text-sm font-semibold mt-0.5">
                    service@guillenhc.com
                  </p>
                </div>
              </div>

            </div>

            {/* Service Areas tag list */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200/50 p-6 space-y-3">
              <h4 className="font-extrabold text-slate-900 text-sm md:text-base">Regional Coverage Areas</h4>
              <div className="flex flex-wrap gap-2 pt-1.5">
                {serviceAreas.map((area) => (
                  <span key={area} className="bg-white border border-slate-200/80 rounded-full px-3 py-1 text-xs text-slate-650 font-bold">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Lead Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>
      </section>

      {/* 3. Embedded Google Map Mockup */}
      <section className="py-12 bg-slate-50 border-t border-slate-200/50">
        <div className="container-custom">
          <div className="bg-white rounded-3xl border border-slate-200/60 p-4 shadow-lg overflow-hidden h-[380px] relative text-left">
            {/* Visual Mock map representation */}
            <div className="w-full h-full bg-slate-100 rounded-2xl flex flex-col items-center justify-center space-y-3 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#CBD5E1_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-60" />
              
              <div className="relative z-10 w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center animate-pulse">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow">
                  <MapPin className="w-4 h-4 text-secondary" />
                </div>
              </div>
              
              <div className="relative z-10 text-center space-y-1">
                <h4 className="font-extrabold text-slate-900 text-base md:text-lg">Guillen Heating, Cooling & Refrigeration LLC</h4>
                <p className="text-xs text-slate-500">272 W Mesquite Blvd, Mesquite, NV 89027</p>
                <div className="inline-flex items-center gap-1.5 bg-secondary text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow mt-2">
                  <ShieldCheck className="w-3 h-3" /> Core Dispatch Center
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
