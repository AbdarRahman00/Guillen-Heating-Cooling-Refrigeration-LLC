import React from "react";
import { Percent, Phone, CheckCircle2, Calendar, ShieldCheck, Flame, Wrench } from "lucide-react";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Financing Plans | Guillen Heating, Cooling & Refrigeration LLC",
  description: "Flexible financing options for new air conditioners and plumbing installations in Mesquite NV. Low APR and fast approval. Apply online now.",
  alternates: {
    canonical: "https://www.guillenhc.com/financing",
  }
};

export default function FinancingPage() {
  const steps = [
    { step: 1, title: "Choose Your System", desc: "Consult our technicians to size and select your optimal high-efficiency HVAC or plumbing system replacement." },
    { step: 2, title: "Simple Application", desc: "Fill out a quick, secure online financing form in minutes. Our agents can help you walk through the fields." },
    { step: 3, title: "Instant Approval", desc: "Obtain a decision in minutes from our trusted lending partners, detailing exact credit limits and APRs." },
    { step: 4, title: "Precision Setup", desc: "We complete the high-efficiency system installation immediately, and you pay in convenient monthly installments." }
  ];

  const perks = [
    "Competitive low APR options to minimize interest expenses",
    "Flexible plans matching your household income and budget schedules",
    "Zero prepayment penalties—pay off your system balance early with no fees",
    "Quick, secure paperless processing with robust electronic security protection",
    "Funding covers 100% of equipment, local permits, and labor installation costs"
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 text-left">
        <div className="container-custom space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-secondary uppercase tracking-widest border border-white/10">
            <Percent className="w-3.5 h-3.5 text-secondary" />
            <span>Smart Payment Solutions</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            HVAC & Plumbing Financing
          </h1>
          <p className="text-slate-200 text-sm md:text-lg max-w-2xl leading-relaxed">
            Upgrade to a premium, high-efficiency cooling or heating system today with affordable monthly payments.
          </p>
        </div>
      </section>

      {/* 2. Main Value Proposition */}
      <section className="py-16 md:py-24">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Copy Left */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
              Flexible Monthly Payment Options Tailored to Your Budget
            </h2>
            <p className="text-slate-650 text-sm md:text-base leading-relaxed">
              Replacing an aging air conditioner or addressing an unexpected plumbing emergency shouldn't trigger financial strain. At Guillen Heating, Cooling & Refrigeration LLC, we partner with premier, licensed home-improvement lenders to offer a variety of payment flexibilities.
            </p>
            <p className="text-slate-650 text-sm md:text-base leading-relaxed">
              By upgrading to a modern variable-speed SEER2 cooling system, your home's electricity consumption can drop by up to 40%. In many cases, the monthly utility savings alone will offset your financing payments, making the upgrade pay for itself!
            </p>

            <div className="space-y-3 pt-2">
              <h3 className="font-bold text-slate-900 text-base md:text-lg">
                Key Benefits of Our Financing Programs:
              </h3>
              <ul className="space-y-2 text-xs md:text-sm text-slate-600 font-medium">
                {perks.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Apply Side-card */}
          <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-8 border border-slate-200/50 shadow-inner space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-slate-900">Consult Our Finance Experts</h3>
              <p className="text-xs text-slate-500">Find the optimal payment program for your next system replacement.</p>
            </div>
            
            <div className="bg-white p-5 rounded-xl border border-slate-200/80 space-y-3">
              <p className="text-xs text-slate-650 leading-relaxed">
                Whether you need a new Trane air conditioner, a complete furnace replacement, or PEX home repiping, our finance coordinators are ready to help you analyze approvals in minutes.
              </p>
              <div className="h-px bg-slate-100" />
              <div className="flex justify-between text-xs">
                <span>Application Fee:</span>
                <strong className="text-emerald-600 font-black">$0 (Free)</strong>
              </div>
              <div className="flex justify-between text-xs">
                <span>Decision Window:</span>
                <strong className="text-slate-900">Under 15 Minutes</strong>
              </div>
            </div>

            <Button href="/contact" variant="primary" className="w-full text-center py-3.5 shadow">
              Apply Online Now
            </Button>
            <a
              href="tel:7023463000"
              className="w-full inline-flex items-center justify-center gap-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold py-3 px-4 rounded-lg text-xs md:text-sm transition-colors cursor-pointer"
            >
              <Phone className="w-4 h-4 text-slate-500" /> Speak with Finance Coordinator
            </a>
          </div>

        </div>
      </section>

      {/* 3. Steps Block */}
      <section className="bg-slate-50 py-16 border-y border-slate-200/50">
        <div className="container-custom text-left">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              How the Financing Process Works
            </h2>
            <p className="text-slate-600 text-xs md:text-sm mt-2">
              Getting approved and scheduling your new heating or cooling installation is simple:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div key={s.step} className="bg-white rounded-xl border border-slate-200/60 p-6 relative shadow-sm">
                <div className="w-9 h-9 rounded-full bg-primary text-white font-extrabold text-sm flex items-center justify-center absolute -top-4 -left-1 shadow">
                  {s.step}
                </div>
                <div className="pt-2 space-y-2">
                  <h4 className="font-bold text-slate-900 text-sm md:text-base leading-snug">
                    {s.title}
                  </h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bottom Dispatch Call Banner */}
      <section className="bg-primary text-white py-16 text-center border-t-4 border-secondary">
        <div className="container-custom space-y-6 max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">
            Ready to Explore Your Monthly Payment Plans?
          </h2>
          <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Contact us today to arrange a free, in-home system consultation and sizing audit. We are ready to help you save!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="secondary" size="md">
              Book Home Consultation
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
