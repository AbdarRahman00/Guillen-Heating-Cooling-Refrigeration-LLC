"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { servicesData } from "@/data/services";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    location: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const locations = [
    "Mesquite, NV",
    "Bunkerville, NV",
    "Beaver Dam, AZ",
    "Littlefield, AZ",
    "Scenic, AZ",
    "St. George, UT",
    "Other/Surrounding Area"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else {
      const phoneClean = formData.phone.replace(/\D/g, "");
      if (phoneClean.length < 10) newErrors.phone = "Please enter a valid 10-digit phone number";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.service) newErrors.service = "Please select a service";
    if (!formData.location) newErrors.location = "Please select your service area";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        location: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-10">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            key="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="text-left border-b border-slate-100 pb-4 mb-4">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight">
                Schedule a Service Appointment
              </h3>
              <p className="text-slate-500 text-xs md:text-sm mt-1">
                Fill out the quick form below and a representative will call you back shortly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="flex flex-col">
                <label htmlFor="name" className="text-xs font-bold uppercase text-slate-500 mb-1.5 tracking-wider">
                  Full Name <span className="text-secondary font-black">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className={`w-full px-4 py-3 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-red-300 bg-red-55/10 focus:ring-red-200 focus:border-red-400"
                        : "border-slate-200 focus:ring-primary/20 focus:border-primary"
                    }`}
                  />
                  {errors.name && (
                    <span className="flex items-center gap-1 text-[11px] text-red-500 font-bold mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.name}
                    </span>
                  )}
                </div>
              </div>

              {/* Phone Number */}
              <div className="flex flex-col">
                <label htmlFor="phone" className="text-xs font-bold uppercase text-slate-500 mb-1.5 tracking-wider">
                  Phone Number <span className="text-secondary font-black">*</span>
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(702) 346-3000"
                    className={`w-full px-4 py-3 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? "border-red-300 bg-red-55/10 focus:ring-red-200 focus:border-red-400"
                        : "border-slate-200 focus:ring-primary/20 focus:border-primary"
                    }`}
                  />
                  {errors.phone && (
                    <span className="flex items-center gap-1 text-[11px] text-red-500 font-bold mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              {/* Email Address */}
              <div className="flex flex-col">
                <label htmlFor="email" className="text-xs font-bold uppercase text-slate-500 mb-1.5 tracking-wider">
                  Email Address <span className="text-secondary font-black">*</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className={`w-full px-4 py-3 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-red-300 bg-red-55/10 focus:ring-red-200 focus:border-red-400"
                        : "border-slate-200 focus:ring-primary/20 focus:border-primary"
                    }`}
                  />
                  {errors.email && (
                    <span className="flex items-center gap-1 text-[11px] text-red-500 font-bold mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Location Selector */}
              <div className="flex flex-col">
                <label htmlFor="location" className="text-xs font-bold uppercase text-slate-500 mb-1.5 tracking-wider">
                  Service Area <span className="text-secondary font-black">*</span>
                </label>
                <div className="relative">
                  <select
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg border text-sm bg-white transition-all focus:outline-none focus:ring-2 ${
                      errors.location
                        ? "border-red-300 bg-red-55/10 focus:ring-red-200 focus:border-red-400"
                        : "border-slate-200 focus:ring-primary/20 focus:border-primary"
                    }`}
                  >
                    <option value="">Select your city...</option>
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  {errors.location && (
                    <span className="flex items-center gap-1 text-[11px] text-red-500 font-bold mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.location}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Service Type Dropdown */}
            <div className="flex flex-col">
              <label htmlFor="service" className="text-xs font-bold uppercase text-slate-500 mb-1.5 tracking-wider">
                Select Service Required <span className="text-secondary font-black">*</span>
              </label>
              <div className="relative">
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border text-sm bg-white transition-all focus:outline-none focus:ring-2 ${
                    errors.service
                      ? "border-red-300 bg-red-55/10 focus:ring-red-200 focus:border-red-400"
                      : "border-slate-200 focus:ring-primary/20 focus:border-primary"
                  }`}
                >
                  <option value="">Choose a service category...</option>
                  <optgroup label="Heating & Cooling (HVAC)">
                    {Object.values(servicesData)
                      .filter((s) => s.category === "hvac")
                      .map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Plumbing Services">
                    {Object.values(servicesData)
                      .filter((s) => s.category === "plumbing")
                      .map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="Additional Services">
                    {Object.values(servicesData)
                      .filter((s) => s.category === "additional")
                      .map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                  </optgroup>
                </select>
                {errors.service && (
                  <span className="flex items-center gap-1 text-[11px] text-red-500 font-bold mt-1">
                    <AlertCircle className="w-3 h-3" /> {errors.service}
                  </span>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="flex flex-col">
              <label htmlFor="message" className="text-xs font-bold uppercase text-slate-500 mb-1.5 tracking-wider">
                How Can We Help You? (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                placeholder="Describe your issue or requested service in detail..."
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-secondary text-white font-bold py-3.5 px-6 rounded-lg shadow-md hover:bg-secondary-dark transition-all disabled:opacity-50 disabled:pointer-events-none text-base cursor-pointer transform active:scale-[0.98]"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Submitting request...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Book Service Appointment</span>
                </>
              )}
            </button>

            <p className="text-[10px] text-slate-400 text-center leading-normal mt-2">
              By booking, you agree to receive follow-up contact calls or text messages from Guillen LLC regarding your booking. We respect your absolute privacy and never share details.
            </p>
          </motion.form>
        ) : (
          <motion.div
            key="success-box"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center text-center py-10 space-y-5"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500 shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 leading-tight">
                Request Received!
              </h3>
              <p className="text-slate-600 text-sm mt-2 max-w-sm mx-auto leading-relaxed">
                Thank you for contacting Guillen Heating, Cooling & Refrigeration LLC. A customer care agent will review your details and call you back at your phone number shortly.
              </p>
            </div>
            <div className="w-full max-w-xs border border-dashed border-slate-200 p-4 rounded-lg bg-slate-50/50 text-xs text-slate-500 space-y-1.5 text-left">
              <p className="text-center font-bold text-slate-700 uppercase tracking-wider mb-2">Need Immediate Help?</p>
              <p className="flex justify-between"><span>Emergency:</span> <strong className="text-slate-900">Yes (24/7)</strong></p>
              <p className="flex justify-between"><span>Hotline:</span> <a href="tel:7023463000" className="text-secondary font-black">(702) 346-3000</a></p>
            </div>
            <button
              onClick={() => setIsSubmitted(false)}
              className="text-xs font-bold text-primary hover:underline hover:text-primary-light"
            >
              Book Another Service
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
