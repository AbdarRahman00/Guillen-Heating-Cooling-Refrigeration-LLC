import React from "react";
import { notFound } from "next/navigation";
import Link from "next/navigation"; // Wait, "next/navigation" doesn't export Link. We should use "next/link"!
import NextLink from "next/link";
import { Star, ShieldCheck, Flame, Wrench, Droplet, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { servicesData, ServiceData } from "@/data/services";
import FAQSection from "@/components/sections/FAQSection";
import ContactForm from "@/components/sections/ContactForm";
import { getBreadcrumbSchema } from "@/lib/schema";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Compile all 18 pages statically at build-time
export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug: slug,
  }));
}

// Generate unique metadata for each service (crucial for local SEO)
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} in Mesquite NV | Guillen HVAC & Plumbing`,
    description: `${service.shortDescription} serving Mesquite NV, Bunkerville NV, Beaver Dam AZ, Scenic AZ, and St. George UT. Professional workmanship, upfront pricing.`,
    alternates: {
      canonical: `https://www.guillenhc.com/services/${slug}`,
    },
    openGraph: {
      title: `${service.title} in Mesquite NV | Guillen HVAC`,
      description: service.shortDescription,
      url: `https://www.guillenhc.com/services/${slug}`,
      siteName: "Guillen Heating, Cooling & Refrigeration LLC",
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} in Mesquite NV | Guillen HVAC`,
      description: service.shortDescription,
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  // Generate breadcrumb list items and schema
  const breadcrumbItems = [
    { name: "Home", item: "https://www.guillenhc.com" },
    { name: "Services", item: "https://www.guillenhc.com/#services" },
    { name: service.title, item: `https://www.guillenhc.com/services/${slug}` },
  ];
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

  // Helper to map dynamic Lucide icon string to component
  const renderIcon = (name: string) => {
    switch (name) {
      case "Flame":
        return <Flame className="w-8 h-8 text-secondary" />;
      case "Droplet":
        return <Droplet className="w-8 h-8 text-blue-500" />;
      default:
        return <Wrench className="w-8 h-8 text-primary" />;
    }
  };

  return (
    <article className="bg-white min-h-screen">
      {/* Inject Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumb Visual Trail */}
      <div className="bg-slate-50 border-b border-slate-200/50 py-3">
        <nav className="container-custom flex items-center gap-2 text-xs font-semibold text-slate-500">
          <NextLink href="/" className="hover:text-primary">Home</NextLink>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-400">Services</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-800 font-bold">{service.title}</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24 overflow-hidden">
        {/* Blended Background Image */}
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80"
          alt="Guillen HVAC Service"
          className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-overlay -z-0"
        />
        <div className="absolute inset-0 bg-slate-900/10 -z-0" />
        <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-1 bg-white/10 backdrop-blur-md rounded-full px-3 py-1 text-xs font-bold text-secondary border border-white/10 uppercase tracking-widest">
              <Star className="w-3.5 h-3.5 fill-secondary" />
              <span>Licensed & Insured Tri-State HVAC/Plumbing</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {service.title}
            </h1>
            <p className="text-slate-200 text-base md:text-lg max-w-2xl leading-relaxed">
              {service.shortDescription}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="/contact" variant="secondary" size="md">
                Schedule Appointment
              </Button>
              <a
                href="tel:7023463000"
                className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white bg-white/10 hover:bg-white/20 text-white font-bold py-2.5 px-5 rounded-md text-sm transition-all"
              >
                Call (702) 346-3000
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 space-y-4 hidden lg:block">
            <h4 className="text-xs font-black uppercase text-secondary tracking-widest">Emergency Priority Dispatch</h4>
            <p className="text-xs text-slate-200 leading-normal">
              Beat the summer heat or winter cold immediately. Our local technicians are on standby to restore your home comfort.
            </p>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>True 24/7 Hotline Service</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Licensed, Bonded & Insured</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Satisfaction Guarantee</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Service Overview & Benefits */}
      <section className="py-16 md:py-24">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Main Copy Area */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                Service Overview
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                {service.longOverview}
              </p>
            </div>

            {/* Benefits Cards */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-900">
                Key Benefits of This Service
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.benefits.map((benefit, idx) => (
                  <Card key={idx} className="hover:border-primary/20 hover:shadow-md transition-all duration-300">
                    <CardHeader className="p-5 pb-2">
                      <CardTitle className="text-sm md:text-base font-extrabold flex items-center gap-2 text-primary">
                        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                        {benefit.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0">
                      <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                        {benefit.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-accent rounded-2xl p-6 md:p-8 space-y-4 border border-slate-200/50">
              <h3 className="text-lg md:text-xl font-bold text-slate-900">
                Why Choose Guillen for {service.title}?
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs md:text-sm text-slate-600 font-medium">
                {service.whyChooseUs.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Star className="w-4 h-4 fill-secondary text-secondary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sticky Form Side-panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 h-fit">
            <ContactForm />
          </div>

        </div>
      </section>

      {/* Process Steps */}
      <section className="bg-slate-50 py-16 md:py-24 border-y border-slate-200/50">
        <div className="container-custom text-left">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              Our Service Process
            </h2>
            <p className="text-slate-600 text-xs md:text-sm mt-2 leading-relaxed">
              We focus on absolute transparency and technical perfection. Here is what you can expect when you partner with Guillen:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step) => (
              <div key={step.step} className="bg-white rounded-xl border border-slate-200/60 p-6 relative shadow-sm">
                <div className="w-9 h-9 rounded-full bg-primary text-white font-extrabold text-sm flex items-center justify-center absolute -top-4 -left-1 shadow">
                  {step.step}
                </div>
                <div className="pt-2 space-y-2">
                  <h4 className="font-bold text-slate-900 text-sm md:text-base leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Localized SEO Copy Block */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="container-custom text-left max-w-4xl">
          <div className="bg-secondary/5 rounded-2xl border border-secondary/15 p-6 md:p-10 space-y-4">
            <h3 className="text-xl md:text-2xl font-bold text-primary flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-secondary shrink-0" />
              {service.localSeoTitle}
            </h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
              {service.localSeoContent}
            </p>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest pt-2">
              Serving: Mesquite NV, Bunkerville NV, Beaver Dam AZ, Littlefield AZ, Scenic AZ & St. George UT
            </div>
          </div>
        </div>
      </section>

      {/* Injected FAQs Accordion */}
      <FAQSection
        faqs={service.faqs}
        title={`${service.title} FAQs`}
        subtitle={`Have specific questions regarding our ${service.title.toLowerCase()}? Review these answers or contact our team directly.`}
      />

      {/* Related Services */}
      <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200/50">
        <div className="container-custom text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">
            Related HVAC & Plumbing Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.relatedSlugs.map((relatedSlug) => {
              const rel = servicesData[relatedSlug];
              if (!rel) return null;
              return (
                <div
                  key={relatedSlug}
                  className="bg-white rounded-xl shadow-sm border border-slate-200/60 p-6 hover:shadow-md hover:border-primary/20 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <h3 className="font-bold text-slate-900 text-sm md:text-base leading-tight">
                      {rel.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-500 line-clamp-3 leading-relaxed">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                    <NextLink
                      href={`/services/${relatedSlug}`}
                      className="text-xs font-bold text-primary hover:text-secondary inline-flex items-center gap-1.5 hover:translate-x-0.5 transition-all"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </NextLink>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </article>
  );
}
