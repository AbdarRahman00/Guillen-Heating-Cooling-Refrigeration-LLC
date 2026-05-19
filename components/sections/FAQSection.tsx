"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { getFAQSchema } from "@/lib/schema";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQSectionProps {
  faqs: FAQItem[];
  title?: string;
  subtitle?: string;
}

export default function FAQSection({
  faqs,
  title = "Frequently Asked Questions",
  subtitle = "Have questions about our heating, cooling, or plumbing services? Find clear, direct answers from our expert technicians."
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Generate the FAQ Schema object
  const faqSchema = getFAQSchema(faqs);

  return (
    <section className="bg-white py-16 md:py-24 border-b border-slate-100">
      {/* Inject FAQ Schema in HTML head */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-secondary" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            {title}
          </h2>
          <p className="text-slate-600 mt-3 text-sm md:text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Accordions */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`border rounded-xl transition-all duration-300 ${
                  isOpen
                    ? "border-primary/20 bg-slate-50/50 shadow-md shadow-slate-100"
                    : "border-slate-200/80 bg-white hover:border-slate-300"
                }`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="flex items-center justify-between w-full p-5 text-left font-bold text-slate-800 hover:text-primary text-sm md:text-base gap-4 cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <div className="shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-primary font-bold" />
                    ) : (
                      <Plus className="w-4 h-4 text-slate-600 font-bold" />
                    )}
                  </div>
                </button>

                {/* Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-0 text-slate-600 text-xs md:text-sm leading-relaxed border-t border-slate-100 mt-1 pt-3">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
