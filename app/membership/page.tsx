import React from "react";
import { ShieldCheck, Phone, CheckCircle2, Flame, Wrench, Sparkles, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export const metadata = {
  title: "Maintenance Membership Club | Guillen HVAC & Plumbing",
  description: "Join the Guillen Maintenance Membership Club in Mesquite NV. Scheduled seasonal tune-ups, priority service, and discounts on repairs.",
  alternates: {
    canonical: "https://www.guillenhc.com/membership",
  }
};

export default function MembershipPage() {
  const clubBenefits = [
    { title: "2 Visual/Mechanical Audits Annually", desc: "Scheduled Spring AC tune-ups and Fall heating safety checks automatically." },
    { title: "15% Direct Repair Discounts", desc: "Save 15% on any electrical, mechanical, or plumbing diagnostic repairs needed." },
    { title: "VIP Priority Scheduling Status", desc: "Jump to the front of the queue, particularly during extreme Nevada summer weeks." },
    { title: "Manufacturer Warranty Compliant", desc: "Ensure your required annual system cleanings are documented to keep warranties active." },
    { title: "Zero After-Hours Diagnostic Surcharges", desc: "Emergency service after-hours at standard daytime diagnostics fees." },
    { title: "Lower Monthly Electricity Bills", desc: "Restored motor and coil efficiency reduces your monthly utility costs." }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 text-left">
        <div className="container-custom space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-secondary uppercase tracking-widest border border-white/10">
            <Sparkles className="w-3.5 h-3.5 fill-secondary text-secondary" />
            <span>Guillen Maintenance Club</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            Maintenance Membership Plans
          </h1>
          <p className="text-slate-200 text-sm md:text-lg max-w-2xl leading-relaxed">
            Prevent unexpected breakdowns, lower your energy bills, and keep active equipment warranties valid with seasonal tune-ups.
          </p>
        </div>
      </section>

      {/* 2. Value Introduction */}
      <section className="py-16 md:py-24">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Copy Left */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
              Why Join the Guillen Maintenance Club?
            </h2>
            <p className="text-slate-650 text-sm md:text-base leading-relaxed">
              In Mesquite, Nevada, and the surrounding high desert regions, our heating and cooling systems run under massive stress. The extreme summer temperatures and sand-blown winds quickly accumulate thick coatings on condenser coils, causing capacitors to blow and compressors to seize.
            </p>
            <p className="text-slate-650 text-sm md:text-base leading-relaxed">
              By joining our annual Maintenance Club, you delegate the worry to our professionals. We will automatically schedule your Spring air conditioner cleaning and Fall heating safety audit, fine-tuning your systems for peak desert performance.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {clubBenefits.map((b, idx) => (
                <div key={idx} className="flex gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-xs md:text-sm">{b.title}</h4>
                    <p className="text-xs text-slate-550 leading-normal mt-0.5">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Card Right */}
          <div className="lg:col-span-5">
            <Card className="border-2 border-primary/20 shadow-xl overflow-hidden text-left relative">
              <div className="absolute top-0 right-0 bg-secondary text-slate-900 text-[10px] font-black uppercase tracking-wider py-1.5 px-4 rounded-bl-lg">
                Most Popular
              </div>
              <CardHeader className="bg-slate-50 p-6 md:p-8 border-b border-slate-100">
                <Badge variant="default" className="w-fit mb-2">Comfort Protection Plan</Badge>
                <CardTitle className="text-2xl font-black text-slate-900">
                  Annual Comfort Club
                </CardTitle>
                <p className="text-slate-500 text-xs mt-1">Complete peace of mind for one low monthly rate.</p>
                <div className="flex items-baseline gap-1 pt-4 text-primary">
                  <span className="text-4xl font-black tracking-tight">$19</span>
                  <span className="text-sm font-bold text-slate-400">/ month</span>
                </div>
              </CardHeader>
              <CardContent className="p-6 md:p-8 space-y-4">
                <ul className="space-y-3 text-xs md:text-sm text-slate-600 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>Includes Spring AC Cleaning</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>Includes Fall Heating Tune-Up</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>15% Off All Mechanical Repairs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>Priority Standby Emergency Dispatch</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>Zero After-Hours Diagnostic Fees</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="p-6 md:p-8 bg-slate-50 border-t border-slate-100">
                <Button href="/contact" variant="primary" className="w-full text-center py-3 shadow">
                  Sign Up Online Now
                </Button>
              </CardFooter>
            </Card>
          </div>

        </div>
      </section>

      {/* 3. Maintenance Process */}
      <section className="bg-slate-50 py-16 border-y border-slate-200/50">
        <div className="container-custom text-left">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Our 25-Point Precision Tune-Up Process
            </h2>
            <p className="text-slate-605 text-xs md:text-sm mt-2">
              Every scheduled seasonal maintenance tune-up is rigorous. Here are some of the items our certified crews audit on every visit:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-slate-200/60 p-6 space-y-2.5">
              <h4 className="font-bold text-primary text-sm md:text-base flex items-center gap-2">
                <Flame className="w-5 h-5 text-secondary shrink-0" /> Electrical & Capacitor Checks
              </h4>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                We measure amp draws, check contactors, test starting capacitors, and tighten all loose electrical connections to prevent dangerous shorts.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200/60 p-6 space-y-2.5">
              <h4 className="font-bold text-primary text-sm md:text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-secondary shrink-0" /> Safety Limit Audits
              </h4>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                We test gas high-limit controls, inspect pilot flame sensors, safety valves, carbon monoxide emissions, and thermal protection systems.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200/60 p-6 space-y-2.5">
              <h4 className="font-bold text-primary text-sm md:text-base flex items-center gap-2">
                <Wrench className="w-5 h-5 text-secondary shrink-0" /> Coil & Airflow Cleaning
              </h4>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                We wash condenser coils to clear sand, check refrigerant pressure, lubricate fan motors, check belt tension, and inspect filter frames.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bottom Dispatch Call Banner */}
      <section className="bg-primary text-white py-16 text-center border-t-4 border-secondary">
        <div className="container-custom space-y-6 max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">
            Have Questions About Our Comfort Membership plans?
          </h2>
          <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Speak with a local representative now to review the terms, select plan tonnages, and enroll your household.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="secondary" size="md">
              Contact Representative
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
