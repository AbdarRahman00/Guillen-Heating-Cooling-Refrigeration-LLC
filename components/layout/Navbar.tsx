"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, ShieldCheck, Flame, Wrench, Droplet, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";

// Services organized for Navbar mega-menu
const navbarServices = {
  hvac: {
    title: "HVAC Services",
    items: [
      { name: "AC Repair", href: "/services/ac-repair" },
      { name: "AC Installation", href: "/services/ac-installation" },
      { name: "AC Maintenance", href: "/services/ac-maintenance" },
      { name: "Furnace Repair", href: "/services/furnace-repair" },
      { name: "Furnace Installation", href: "/services/furnace-installation" },
      { name: "Heating Maintenance", href: "/services/heating-maintenance" },
      { name: "Heat Pump Services", href: "/services/heat-pump-services" },
      { name: "Ductless Mini Splits", href: "/services/ductless-mini-splits" },
    ],
  },
  plumbing: {
    title: "Plumbing Services",
    items: [
      { name: "Plumbing Repair", href: "/services/plumbing-repair" },
      { name: "Drain Cleaning", href: "/services/drain-cleaning" },
      { name: "Water Heater Services", href: "/services/water-heater-services" },
      { name: "Leak Detection", href: "/services/leak-detection" },
      { name: "Fixture Installation", href: "/services/fixture-installation" },
    ],
  },
  additional: {
    title: "Additional Services",
    items: [
      { name: "Gas Line Services", href: "/services/gas-line-services" },
      { name: "Indoor Air Quality", href: "/services/indoor-air-quality" },
      { name: "Commercial HVAC", href: "/services/commercial-hvac" },
      { name: "Refrigeration Services", href: "/services/refrigeration-services" },
      { name: "Emergency HVAC Services", href: "/services/emergency-hvac-services" },
    ],
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setServicesDropdownOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Financing", href: "/financing" },
    { name: "Membership", href: "/membership" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-white shadow-md border-b border-slate-100 py-3"
          : "bg-white/95 backdrop-blur-sm border-b border-slate-200/50 py-4"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-black text-primary tracking-tight leading-none flex items-center gap-1">
                GUILLEN
                <span className="text-secondary text-xs font-bold px-1.5 py-0.5 bg-secondary/10 rounded">HVAC</span>
              </span>
              <span className="text-[10px] md:text-[11px] font-bold text-slate-500 tracking-wider mt-1 uppercase leading-none">
                Heating, Cooling & Plumbing
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link
              href="/"
              className={cn(
                "text-sm font-semibold transition-colors hover:text-secondary",
                pathname === "/" ? "text-primary border-b-2 border-primary pb-1" : "text-slate-600"
              )}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={cn(
                "text-sm font-semibold transition-colors hover:text-secondary",
                pathname === "/about" ? "text-primary border-b-2 border-primary pb-1" : "text-slate-600"
              )}
            >
              About
            </Link>

            {/* Desktop Services Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                className={cn(
                  "flex items-center gap-1 text-sm font-semibold transition-colors hover:text-secondary py-1 cursor-pointer",
                  pathname.startsWith("/services") ? "text-primary" : "text-slate-600"
                )}
              >
                Services
                <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", servicesDropdownOpen && "rotate-180")} />
              </button>

              <AnimatePresence>
                {servicesDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-3 w-[780px] bg-white rounded-xl shadow-2xl border border-slate-100 p-6 grid grid-cols-3 gap-6"
                  >
                    {/* Columns representing Categories */}
                    <div>
                      <div className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-wider border-b border-slate-100 pb-2 mb-3">
                        <Flame className="w-4 h-4 text-secondary" />
                        {navbarServices.hvac.title}
                      </div>
                      <ul className="space-y-1.5">
                        {navbarServices.hvac.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block text-[13px] text-slate-600 hover:text-secondary hover:translate-x-1 transition-all py-0.5"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-wider border-b border-slate-100 pb-2 mb-3">
                        <Droplet className="w-4 h-4 text-blue-500" />
                        {navbarServices.plumbing.title}
                      </div>
                      <ul className="space-y-1.5">
                        {navbarServices.plumbing.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block text-[13px] text-slate-600 hover:text-secondary hover:translate-x-1 transition-all py-0.5"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-wider border-b border-slate-100 pb-2 mb-3">
                        <Wrench className="w-4 h-4 text-emerald-500" />
                        {navbarServices.additional.title}
                      </div>
                      <ul className="space-y-1.5">
                        {navbarServices.additional.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block text-[13px] text-slate-600 hover:text-secondary hover:translate-x-1 transition-all py-0.5"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/financing"
              className={cn(
                "text-sm font-semibold transition-colors hover:text-secondary",
                pathname === "/financing" ? "text-primary border-b-2 border-primary pb-1" : "text-slate-600"
              )}
            >
              Financing
            </Link>

            <Link
              href="/membership"
              className={cn(
                "text-sm font-semibold transition-colors hover:text-secondary",
                pathname === "/membership" ? "text-primary border-b-2 border-primary pb-1" : "text-slate-600"
              )}
            >
              Membership
            </Link>

            <Link
              href="/reviews"
              className={cn(
                "text-sm font-semibold transition-colors hover:text-secondary",
                pathname === "/reviews" ? "text-primary border-b-2 border-primary pb-1" : "text-slate-600"
              )}
            >
              Reviews
            </Link>

            <Link
              href="/contact"
              className={cn(
                "text-sm font-semibold transition-colors hover:text-secondary",
                pathname === "/contact" ? "text-primary border-b-2 border-primary pb-1" : "text-slate-600"
              )}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right Phone CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:7023463000"
              className="flex items-center gap-2 group hover:text-secondary text-primary font-bold text-sm"
            >
              <div className="w-9 h-9 rounded-full bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                <Phone className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-500 font-bold tracking-wider leading-none uppercase">Call 24/7 Emergency</span>
                <span className="text-base tracking-tight">(702) 346-3000</span>
              </div>
            </a>
            <Button href="/contact" variant="secondary" size="sm">
              Schedule Service
            </Button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-primary hover:bg-slate-50 rounded"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-slate-200 mt-3 overflow-hidden shadow-inner"
          >
            <div className="px-4 py-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <Link
                href="/"
                className={cn(
                  "block text-base font-bold py-2 border-b border-slate-50",
                  pathname === "/" ? "text-primary font-black" : "text-slate-700"
                )}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={cn(
                  "block text-base font-bold py-2 border-b border-slate-50",
                  pathname === "/about" ? "text-primary font-black" : "text-slate-700"
                )}
              >
                About
              </Link>

              {/* Mobile Services Accordion */}
              <div className="border-b border-slate-50">
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex items-center justify-between w-full text-left text-base font-bold py-2 text-slate-700"
                >
                  <span>Services</span>
                  <ChevronDown className={cn("w-5 h-5 transition-transform duration-200", mobileServicesOpen && "rotate-180")} />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-3 py-2 space-y-4 border-l border-slate-100 bg-slate-50/50 rounded-r-md p-2.5 my-1"
                    >
                      <div>
                        <div className="text-xs font-black uppercase text-primary tracking-wide mb-1.5 flex items-center gap-1">
                          <Flame className="w-3.5 h-3.5 text-secondary" />
                          Heating & Cooling
                        </div>
                        <div className="grid grid-cols-1 gap-1.5">
                          {navbarServices.hvac.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="text-sm text-slate-600 hover:text-secondary py-1"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-black uppercase text-primary tracking-wide mb-1.5 flex items-center gap-1">
                          <Droplet className="w-3.5 h-3.5 text-blue-500" />
                          Plumbing
                        </div>
                        <div className="grid grid-cols-1 gap-1.5">
                          {navbarServices.plumbing.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="text-sm text-slate-600 hover:text-secondary py-1"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-black uppercase text-primary tracking-wide mb-1.5 flex items-center gap-1">
                          <Wrench className="w-3.5 h-3.5 text-emerald-500" />
                          Additional Services
                        </div>
                        <div className="grid grid-cols-1 gap-1.5">
                          {navbarServices.additional.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="text-sm text-slate-600 hover:text-secondary py-1"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/financing"
                className={cn(
                  "block text-base font-bold py-2 border-b border-slate-50",
                  pathname === "/financing" ? "text-primary font-black" : "text-slate-700"
                )}
              >
                Financing
              </Link>
              <Link
                href="/membership"
                className={cn(
                  "block text-base font-bold py-2 border-b border-slate-50",
                  pathname === "/membership" ? "text-primary font-black" : "text-slate-700"
                )}
              >
                Membership
              </Link>
              <Link
                href="/reviews"
                className={cn(
                  "block text-base font-bold py-2 border-b border-slate-50",
                  pathname === "/reviews" ? "text-primary font-black" : "text-slate-700"
                )}
              >
                Reviews
              </Link>
              <Link
                href="/contact"
                className={cn(
                  "block text-base font-bold py-2 border-b border-slate-50",
                  pathname === "/contact" ? "text-primary font-black" : "text-slate-700"
                )}
              >
                Contact
              </Link>

              {/* Mobile Phone & Dispatch CTAs */}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="tel:7023463000"
                  className="flex items-center justify-center gap-2 w-full bg-secondary text-white font-bold py-3 px-4 rounded-md shadow hover:bg-secondary-dark transition-colors"
                >
                  <Phone className="w-5 h-5 animate-pulse" />
                  <span>Call (702) 346-3000</span>
                </a>
                <Button href="/contact" variant="outline" className="w-full text-center py-3">
                  Schedule Service Online
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
