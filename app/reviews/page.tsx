import React from "react";
import { Star, ShieldCheck, Phone, CheckCircle2, MessageSquare } from "lucide-react";
import { reviewsData } from "@/data/reviews";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Customer Reviews | Guillen Heating, Cooling & Refrigeration LLC",
  description: "Read honest feedback and Google/Facebook reviews from homeowners and businesses who trust Guillen HVAC & Plumbing services.",
  alternates: {
    canonical: "https://www.guillenhc.com/reviews",
  }
};

export default function ReviewsPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* 1. Header Banner */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 text-left">
        <div className="container-custom space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-secondary uppercase tracking-widest border border-white/10">
            <Star className="w-3.5 h-3.5 fill-secondary text-secondary" />
            <span>Social Proof & Trust</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            Customer Reviews
          </h1>
          <p className="text-slate-200 text-sm md:text-lg max-w-2xl leading-relaxed">
            See why homeowners and commercial businesses in the Virgin Valley award Guillen Heating, Cooling & Plumbing 4.9 Stars.
          </p>
        </div>
      </section>

      {/* 2. Rating Breakdown Bar */}
      <section className="py-12 bg-slate-50 border-b border-slate-200/50">
        <div className="container-custom grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left">
          
          <div className="md:col-span-5 space-y-3">
            <h2 className="text-2xl font-bold text-slate-900 leading-tight">
              Our Aggregated Rating Score
            </h2>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
              We collect reviews across Google, Facebook, and local platforms. Every review is a testament to our customer care and technical precision.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-black text-slate-800">4.9/5 Stars</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
            </div>
            <span className="text-[11px] text-slate-400 font-extrabold uppercase tracking-wider block">Based on 124+ Verified Submissions</span>
          </div>

          <div className="md:col-span-7 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-left">
              <h3 className="font-bold text-slate-900 text-base md:text-lg leading-tight">Were You Happy with Our Service?</h3>
              <p className="text-xs text-slate-500">Your feedback helps your local neighbors find honest contractors. Leave us a quick review!</p>
            </div>
            <a
              href="https://www.facebook.com/GuillenHvac2015/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-secondary text-white font-bold py-2.5 px-5 rounded-lg shadow hover:bg-secondary-dark transition-colors text-xs md:text-sm shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" /> Write a Google Review
            </a>
          </div>

        </div>
      </section>

      {/* 3. Comprehensive Grid of Reviews */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {reviewsData.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-xl border border-slate-200/60 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Star Rating row */}
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                    ))}
                  </div>

                  <p className="text-xs md:text-sm text-slate-650 italic leading-relaxed">
                    "{review.text}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary text-white font-extrabold text-xs flex items-center justify-center shadow">
                    {review.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs md:text-sm">{review.authorName}</h4>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      <span>{review.relativeTime}</span>
                      <span>•</span>
                      <span className="font-semibold text-slate-500">{review.source} Verified</span>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bottom Booking CTA */}
      <section className="bg-primary text-white py-16 text-center border-t-4 border-secondary">
        <div className="container-custom space-y-6 max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">
            Need Premium HVAC or Plumbing Support?
          </h2>
          <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Book an appointment online in minutes, or contact our standby live local Tri-State dispatchers immediately.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="secondary" size="md">
              Book Appointment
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
