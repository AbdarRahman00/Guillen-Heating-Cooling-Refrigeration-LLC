"use client";

import React from "react";
import { Phone, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function StickyCallButton() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-[0_-8px_30px_rgb(0,0,0,0.08)] md:hidden">
      <div className="flex gap-3 max-w-md mx-auto">
        <a
          href="tel:7023463000"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-secondary text-white font-bold py-3.5 px-4 rounded-lg shadow-md hover:bg-secondary-dark transition-colors active:scale-95 text-base"
        >
          <Phone className="w-5 h-5 animate-bounce" />
          <span>Call Now</span>
        </a>
        <a
          href="/contact"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold py-3.5 px-4 rounded-lg shadow-md hover:bg-primary-light transition-colors active:scale-95 text-base"
        >
          <Calendar className="w-5 h-5" />
          <span>Schedule</span>
        </a>
      </div>
    </div>
  );
}
