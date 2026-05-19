"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  Flame,
  Droplet,
  Wrench,
  ShieldCheck,
  Star,
  Clock,
  Sparkles,
  Percent,
  CheckCircle2,
  Calendar,
  ChevronRight,
  TrendingUp,
  MapPin
} from "lucide-react";
import Button from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
import ServiceAreas from "@/components/sections/ServiceAreas";
import FAQSection from "@/components/sections/FAQSection";
import { generalFaqs } from "@/data/faqs";
import { servicesData } from "@/data/services";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"hvac" | "plumbing" | "additional">("hvac");

  // Filter primary services to display on the homepage grid
  const primaryServices = Object.values(servicesData).filter(
    (s) => s.category === activeTab
  );

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary-dark text-white pt-12 pb-20 md:py-28 overflow-hidden">
        {/* Blended Background Image */}
        <img
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1920&q=80"
          alt="Guillen HVAC Technician"
          className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-overlay -z-0"
        />
        {/* Soft Background grid overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,61,102,0.1),rgba(10,40,70,0.9))] -z-0" />
        
        <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          {/* Hero Left Content */}
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full text-xs md:text-sm font-bold text-secondary uppercase tracking-wider animate-bounce">
              <Star className="w-4 h-4 fill-secondary text-secondary" />
              <span>4.9 Star Rated HVAC & Plumbing Experts</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
              Reliable Heating, Cooling & Plumbing Services in <span className="text-secondary">Mesquite, NV</span>
            </h1>
            
            <p className="text-slate-200 text-sm md:text-lg max-w-2xl leading-relaxed font-medium">
              Fast repairs, expert installations, and trusted local service backed by years of dedicated experience. Dispatched 24/7 for emergency comfort restoration in Virgin Valley and surrounding areas.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="/contact" variant="secondary" size="lg" className="w-full sm:w-auto text-center shadow-lg shadow-secondary/20">
                <Calendar className="w-5 h-5 mr-2 shrink-0" /> Schedule Service
              </Button>
              <a
                href="tel:7023463000"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 px-7 rounded-lg text-base transition-all transform active:scale-95 shadow-md"
              >
                <Phone className="w-5 h-5 animate-pulse text-secondary" />
                <span>Call Now: (702) 346-3000</span>
              </a>
            </div>

            {/* Micro Trust Indicators Above the Fold */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/10 text-xs text-slate-300 font-bold uppercase tracking-wide">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-secondary shrink-0" />
                <span>Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-secondary shrink-0" />
                <span>24/7 Emergency Dispatch</span>
              </div>
              <div className="flex items-center gap-2">
                <Percent className="w-5 h-5 text-secondary shrink-0" />
                <span>Financing Available</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-secondary shrink-0 fill-secondary" />
                <span>Family-Owned & Local</span>
              </div>
            </div>
          </div>

          {/* Hero Right Quick Quote Block */}
          <div className="lg:col-span-4 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 md:p-8 space-y-6 text-left hidden lg:block">
            <div className="text-center space-y-1">
              <h3 className="text-xl font-bold text-white leading-tight">Need Help Fast?</h3>
              <p className="text-xs text-slate-300">We are ready to take your call 24 hours a day.</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/5 space-y-3.5">
              <p className="text-xs text-slate-200 leading-normal">
                Serving Mesquite, Bunkerville, Beaver Dam, Littlefield, Scenic, and St. George. Our technicians arrive in fully loaded trucks ready to resolve your issue.
              </p>
              <div className="h-px bg-white/10" />
              <div className="flex items-center justify-between text-xs">
                <span>Response Time:</span>
                <strong className="text-secondary">Under 2 Hours</strong>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span>Emergency Support:</span>
                <strong className="text-emerald-400">Active</strong>
              </div>
            </div>
            <a
              href="tel:7023463000"
              className="w-full inline-flex items-center justify-center gap-2 bg-secondary text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-secondary-dark transition-colors text-sm"
            >
              <Phone className="w-4 h-4 animate-bounce" /> Call (702) 346-3000
            </a>
          </div>
        </div>
      </section>

      {/* 2. Brand Trust Indicators Bar */}
      <section className="bg-slate-950 text-slate-300 py-6 border-b border-slate-900">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-around gap-6 text-center text-xs md:text-sm font-bold uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <span className="text-secondary font-black text-lg">4.9 STARS</span>
              <span>on Google</span>
            </div>
            <div className="h-4 w-px bg-slate-800 hidden md:block" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Licensed, Bonded & Insured</span>
            </div>
            <div className="h-4 w-px bg-slate-800 hidden md:block" />
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-orange-400" />
              <span>Same-Day Emergency Dispatch</span>
            </div>
            <div className="h-4 w-px bg-slate-800 hidden md:block" />
            <div className="flex items-center gap-2">
              <Percent className="w-5 h-5 text-blue-400" />
              <span>Financing Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Overview (Grid categorized by tabs) */}
      <section className="py-16 md:py-24" id="services">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              <Wrench className="w-3.5 h-3.5 text-secondary" />
              <span>Comprehensive Services</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Our HVAC & Plumbing Services
            </h2>
            <p className="text-slate-600 mt-3 text-sm md:text-base leading-relaxed">
              We offer a complete suite of heating, air conditioning, refrigeration, and professional plumbing solutions for both residential homes and commercial businesses.
            </p>
          </div>

          {/* Navigation Category Tabs */}
          <div className="flex justify-center gap-2 md:gap-4 mb-10 border-b border-slate-100 pb-4 max-w-md mx-auto">
            <button
              onClick={() => setActiveTab("hvac")}
              className={`flex-1 py-2 px-4 rounded-lg font-bold text-xs md:text-sm transition-all cursor-pointer ${
                activeTab === "hvac"
                  ? "bg-primary text-white shadow-md shadow-primary/10"
                  : "text-slate-600 hover:bg-slate-50 border border-transparent"
              }`}
            >
              HVAC Services
            </button>
            <button
              onClick={() => setActiveTab("plumbing")}
              className={`flex-1 py-2 px-4 rounded-lg font-bold text-xs md:text-sm transition-all cursor-pointer ${
                activeTab === "plumbing"
                  ? "bg-primary text-white shadow-md shadow-primary/10"
                  : "text-slate-600 hover:bg-slate-50 border border-transparent"
              }`}
            >
              Plumbing
            </button>
            <button
              onClick={() => setActiveTab("additional")}
              className={`flex-1 py-2 px-4 rounded-lg font-bold text-xs md:text-sm transition-all cursor-pointer ${
                activeTab === "additional"
                  ? "bg-primary text-white shadow-md shadow-primary/10"
                  : "text-slate-600 hover:bg-slate-50 border border-transparent"
              }`}
            >
              Additional
            </button>
          </div>

          {/* Services Grid with Framer Motion cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {primaryServices.map((service) => (
              <motion.div
                key={service.slug}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-xl border border-slate-200/60 p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-primary/20 transition-all text-left"
              >
                <div className="space-y-4">
                  {/* Icon Node */}
                  <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center">
                    {service.category === "hvac" ? (
                      <Flame className="w-6 h-6 text-secondary" />
                    ) : service.category === "plumbing" ? (
                      <Droplet className="w-6 h-6 text-blue-500" />
                    ) : (
                      <Wrench className="w-6 h-6 text-emerald-500" />
                    )}
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 text-base md:text-lg leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                      {service.category} Category
                    </p>
                  </div>

                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs font-bold text-primary hover:text-secondary inline-flex items-center gap-1 hover:translate-x-0.5 transition-all"
                  >
                    <span>View Service details</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-xs md:text-sm text-slate-500 font-medium">
              Don't see your specific need listed? We handle virtually all custom HVAC & plumbing request.
            </p>
            <Link href="/contact" className="text-sm font-bold text-primary hover:underline hover:text-primary-light inline-flex items-center gap-1 mt-2">
              Speak with a Dispatcher <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="bg-slate-50 py-16 md:py-24 border-y border-slate-200/50">
        <div className="container-custom text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Copy Left */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-secondary" />
                <span>Our Value Proposition</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                Family-Owned Experts Committed to Excellence
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Guillen Heating, Cooling & Refrigeration LLC was founded on a simple principle: provide honest, high-quality, and transparent HVAC and plumbing craftsmanship to our neighbors. We never rely on sales tricks or high-pressure upselling. Instead, our certified crews focus on diagnosing and fixing issues correctly.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                    <Star className="w-5 h-5 fill-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm md:text-base">Experienced Technicians</h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">EPA & safety-certified diagnostic specialists.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                    <Percent className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm md:text-base">Transparent Pricing</h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">Clear upfront pricing with no hidden surcharges.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm md:text-base">Same-Day Service</h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">Dispatched rapidly with high inventory trucks.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm md:text-base">Quality Workmanship</h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">Backed by solid parts and labor satisfaction warranties.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Display Stats Right */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200/60 p-8 text-center space-y-2 shadow-sm">
                <span className="text-4xl md:text-5xl font-black text-primary block">4.9</span>
                <div className="flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Average Google Rating</span>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/60 p-8 text-center justify-center flex flex-col shadow-sm">
                <span className="text-4xl md:text-5xl font-black text-secondary block">100%</span>
                <span className="text-xs font-bold text-slate-700 block mt-2">Family-Owned & Run</span>
                <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block mt-1">Virgin Valley Roots</span>
              </div>

              <div className="bg-primary text-white rounded-2xl p-8 text-center col-span-2 space-y-2 shadow-md">
                <span className="text-3xl font-extrabold block">Dispatched 24/7</span>
                <p className="text-xs text-slate-200 leading-normal max-w-sm mx-auto">
                  Heating, cooling, or plumbing emergency? Speak with a local live dispatcher now.
                </p>
                <a
                  href="tel:7023463000"
                  className="inline-flex items-center gap-2 bg-secondary text-white font-bold py-2 px-5 rounded-lg hover:bg-secondary-dark transition-colors text-sm mt-2"
                >
                  <Phone className="w-4 h-4" /> (702) 346-3000
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Maintenance Membership Club Promo Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom text-left">
          <div className="bg-primary text-white rounded-3xl shadow-2xl p-8 md:p-14 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[35%] h-full bg-slate-900/10 skew-x-12 -z-0 hidden md:block" />
            
            <div className="relative z-10 max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold text-secondary uppercase tracking-widest border border-white/10">
                <Sparkles className="w-4 h-4 text-secondary fill-secondary" />
                <span>Join Our Maintenance Club</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
                Protect Your Equipment & Lower Energy Bills
              </h2>
              
              <p className="text-slate-200 text-sm md:text-base leading-relaxed">
                Mesquite's high desert heat places immense strain on HVAC units. Clogged coils and dusty capacitors are the leading causes of complete breakdowns. Our Maintenance Club members enjoy hassle-free, scheduled spring and fall tune-ups, protecting equipment lifespan and keeping active warranties compliant.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm text-slate-100 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>2 Scheduled Precision Tune-Ups Annually</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>15% Discount on All Diagnostic Repairs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>VIP Priority Booking & Immediate Dispatch</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Keep Manufacturer Parts Warranties Active</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button href="/membership" variant="secondary" size="md" className="shadow-lg">
                  Explore Membership Plans
                </Button>
                <a
                  href="tel:7023463000"
                  className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white bg-white/10 hover:bg-white/20 text-white font-bold py-2.5 px-5 rounded-md text-sm transition-all"
                >
                  Ask a Representative
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Financing Banner Section */}
      <section className="bg-slate-55 border-y border-slate-200/50 py-16 md:py-24">
        <div className="container-custom">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-8 md:p-12 text-left max-w-4xl mx-auto shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -z-0" />
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              
              <div className="md:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded">
                  <Percent className="w-3.5 h-3.5" /> Flexible Financing Solutions
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">
                  Easy Monthly Payments for New System Upgrades
                </h3>
                <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                  A brand-new, energy-efficient air conditioner or furnace replacement shouldn't strain your family budget. We offer flexible financing plans with quick approval, low APR rates, and friendly terms, helping you upgrade today and save up to 40% on utility bills instantly.
                </p>
              </div>

              <div className="md:col-span-4 space-y-3">
                <Button href="/financing" variant="primary" size="md" className="w-full text-center shadow-md">
                  Apply for Financing
                </Button>
                <a
                  href="tel:7023463000"
                  className="w-full inline-flex items-center justify-center gap-2 border border-slate-200 hover:border-slate-350 bg-slate-50 text-slate-700 font-bold py-2.5 px-4 rounded-lg text-xs md:text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-slate-500" /> Speak to Finance Agent
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 7. Injected Testimonials Carousel */}
      <TestimonialSlider />

      {/* 8. Injected Service Locations Grid */}
      <ServiceAreas />

      {/* 9. Injected FAQ Accordion Section */}
      <FAQSection
        faqs={generalFaqs}
        title="Frequently Asked Questions"
        subtitle="Have general questions regarding our residential HVAC, commercial refrigeration, or plumbing services? Find transparent answers here."
      />

      {/* 10. High Converting Final CTA Banner */}
      <section className="relative text-white py-16 md:py-24 overflow-hidden border-t-4 border-secondary bg-slate-950">
        {/* Cozy Comfortable Home Background Image */}
        <img
          src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=80"
          alt="Cozy Comfortable Home"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        {/* Translucent Brand Color Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary-dark/85" />
        <div className="container-custom relative z-10 text-center space-y-6 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            Ready to Restore Comfort to Your Home or Office?
          </h2>
          <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Book an appointment online in minutes, or speak with our live local Virgin Valley dispatchers 24 hours a day. We look forward to serving you!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button href="/contact" variant="secondary" size="lg" className="w-full sm:w-auto shadow-lg shadow-secondary/10">
              Book Service Online
            </Button>
            <a
              href="tel:7023463000"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white/20 hover:border-white bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 px-8 rounded-lg text-base transition-all transform active:scale-95"
            >
              <Phone className="w-5 h-5 animate-pulse text-secondary" />
              <span>Call (702) 346-3000</span>
            </a>
          </div>
          <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider pt-4">
            Licensed & Insured in NV & AZ • 4.9 Stars Average Local Satisfaction
          </div>
        </div>
      </section>

    </div>
  );
}
