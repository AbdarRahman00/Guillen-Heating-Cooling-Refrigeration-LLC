import React from "react";
import { Star, ShieldCheck, MapPin, Heart, Sparkles, Phone, Award } from "lucide-react";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "About Us | Guillen Heating, Cooling & Refrigeration LLC",
  description: "Learn about the family roots, local mission, and licensing details of Guillen Heating, Cooling & Refrigeration LLC serving Mesquite NV and the Virgin Valley.",
  alternates: {
    canonical: "https://www.guillenhc.com/about",
  }
};

export default function AboutPage() {
  const certifications = [
    { title: "EPA Certified", desc: "Environmentally friendly, compliant handling of eco-safe refrigerants." },
    { title: "Licensed, Bonded & Insured", desc: "Operating legally and safely across NV, AZ, and UT." },
    { title: "NATE-Trained Techs", desc: "Expert technicians who master gas and electrical safety parameters." }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 text-left">
        <div className="container-custom space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-secondary uppercase tracking-widest border border-white/10">
            <Heart className="w-3.5 h-3.5 fill-secondary text-secondary" />
            <span>Family-Owned & Local</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            About Our Company
          </h1>
          <p className="text-slate-200 text-sm md:text-lg max-w-2xl leading-relaxed">
            Discover our history, our dedicated local mission, and why families across the Virgin Valley rely on Guillen HVAC & Plumbing.
          </p>
        </div>
      </section>

      {/* 2. Core Story */}
      <section className="py-16 md:py-24">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          {/* Text Left */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
              Honest Workmanship is Our Core Foundation
            </h2>
            
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Guillen Heating, Cooling & Refrigeration LLC was founded right here in Mesquite, Nevada with a simple commitment: to treat our clients like family. Over the years, we have seen how many homeowners have struggled with dishonest contractors, high diagnostic fees, and high-pressure sales pitches.
            </p>
            
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              We took a different path. From our very first service call, we focused on delivering transparent diagnostic reports, presenting clear pricing options, and completing repairs cleanly. By putting our neighbors first, we have built a proud reputation, maintaining an outstanding 4.9 Star average.
            </p>

            <div className="border-l-4 border-secondary pl-5 italic text-slate-700 text-sm md:text-base font-semibold leading-relaxed bg-slate-50 py-4 pr-4 rounded-r-lg">
              "We don't focus on simple quick profits. We focus on building lifelong relationships with families across the Virgin Valley. When we recommend a solution, it is because it is the safest and most efficient path for your household."
              <span className="block text-xs font-bold text-slate-500 uppercase tracking-widest mt-2 not-italic">
                — The Guillen Family
              </span>
            </div>
          </div>

          {/* Value Highlights Right */}
          <div className="lg:col-span-5 space-y-6 bg-slate-50 rounded-2xl p-8 border border-slate-200/50 shadow-inner">
            <h3 className="text-lg md:text-xl font-bold text-slate-900 border-b border-slate-200 pb-3">
              Our Professional Mission
            </h3>
            
            <ul className="space-y-4 text-xs md:text-sm text-slate-600">
              <li className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Absolute Transparency</strong>
                  No hidden fees, travel charges, or surprise items. Flat-rate pricing always.
                </div>
              </li>
              
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Virgin Valley Dedication</strong>
                  Serving Mesquite, Bunkerville, Beaver Dam, Littlefield, Scenic & St. George.
                </div>
              </li>

              <li className="flex gap-3">
                <Star className="w-5 h-5 text-secondary shrink-0 mt-0.5 fill-secondary" />
                <div>
                  <strong className="text-slate-900 block">Craftsmanship Guarantee</strong>
                  Every heating, cooling, or plumbing repair is completed to code and fully guaranteed.
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Certifications and Standards */}
      <section className="bg-slate-50 py-16 border-y border-slate-200/50">
        <div className="container-custom text-left">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Fully Certified HVAC & Plumbing Professionals
            </h2>
            <p className="text-slate-600 text-xs md:text-sm mt-2">
              We stay updated with the latest heating and plumbing regulations, holding comprehensive licenses across Nevada and Arizona:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((c, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200/60 p-6 space-y-3 shadow-sm">
                <div className="w-10 h-10 rounded bg-primary/5 flex items-center justify-center text-primary">
                  <Award className="w-5 h-5 text-secondary" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm md:text-base">{c.title}</h4>
                <p className="text-xs md:text-sm text-slate-500 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Final CTA Banner */}
      <section className="bg-primary text-white py-16 text-center border-t-4 border-secondary">
        <div className="container-custom space-y-6 max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">
            Partner with Mesquite's Trusted HVAC & Plumbing Crew
          </h2>
          <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Experience the family-owned difference today. Call our 24/7 hotline to discuss your needs or schedule an appointment online.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="secondary" size="md">
              Book Service Online
            </Button>
            <a
              href="tel:7023463000"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white bg-white/10 hover:bg-white/20 text-white font-bold py-2.5 px-6 rounded-md text-sm transition-all"
            >
              <Phone className="w-4 h-4" /> (702) 346-3000
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
