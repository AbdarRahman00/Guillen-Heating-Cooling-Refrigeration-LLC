"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { reviewsData } from "@/data/reviews";

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const featuredReviews = reviewsData.filter(r => r.isFeatured);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % featuredReviews.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [featuredReviews.length]);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % featuredReviews.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + featuredReviews.length) % featuredReviews.length);
  };

  const activeReview = featuredReviews[index];

  return (
    <section className="bg-accent py-16 md:py-24 overflow-hidden border-y border-slate-200/50">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            <Star className="w-3.5 h-3.5 fill-secondary text-secondary" />
            <span>Customer Testimonials</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            Highly Rated by Your Neighbors
          </h2>
          <p className="text-slate-600 mt-3 text-sm md:text-base leading-relaxed">
            Don't just take our word for it—we maintain a 4.9 Star average backed by years of dedicated local HVAC and plumbing craftsmanship.
          </p>
        </div>

        {/* Carousel Outer Wrapper */}
        <div className="relative max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-12">
          {/* Quote Mark Icon */}
          <div className="absolute top-6 left-6 text-slate-100/80 -z-0">
            <Quote className="w-20 h-20 rotate-180" />
          </div>

          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center text-center space-y-6"
              >
                {/* 5-Star Row */}
                <div className="flex gap-1">
                  {[...Array(activeReview.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="text-slate-700 text-base md:text-lg font-medium leading-relaxed italic max-w-3xl">
                  "{activeReview.text}"
                </blockquote>

                {/* Reviewer Details */}
                <div className="flex items-center gap-3 pt-4">
                  <div className="w-12 h-12 rounded-full bg-primary text-white font-extrabold flex items-center justify-center shadow">
                    {activeReview.initials}
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-slate-900 text-sm md:text-base">{activeReview.authorName}</h4>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <span>{activeReview.relativeTime}</span>
                      <span>•</span>
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold">
                        {activeReview.source} Review
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md hover:bg-slate-50 border border-slate-200/50 flex items-center justify-center text-slate-600 active:scale-95 transition-all z-20 cursor-pointer hidden md:flex"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md hover:bg-slate-50 border border-slate-200/50 flex items-center justify-center text-slate-600 active:scale-95 transition-all z-20 cursor-pointer hidden md:flex"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Carousel Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {featuredReviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? "bg-secondary w-6" : "bg-slate-200 hover:bg-slate-300"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Aggregated trust ratings below */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mt-12 text-slate-500 text-xs font-bold uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <span className="text-lg font-black text-slate-800">4.9/5</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-secondary text-secondary" />
              ))}
            </div>
            <span>on Google Reviews</span>
          </div>
          <div className="h-4 w-px bg-slate-200 hidden md:block" />
          <div className="flex items-center gap-1.5">
            <span className="text-secondary font-black">100%</span>
            <span>Family-Owned & Trusted</span>
          </div>
        </div>
      </div>
    </section>
  );
}
