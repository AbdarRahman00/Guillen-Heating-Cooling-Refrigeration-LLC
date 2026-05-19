import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyCallButton from "@/components/StickyCallButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Guillen Heating, Cooling & Refrigeration LLC | HVAC & Plumbing Mesquite NV",
    template: "%s | Guillen Heating, Cooling & Refrigeration LLC"
  },
  description: "Guillen Heating, Cooling & Refrigeration LLC offers premium HVAC, commercial refrigeration, and professional plumbing services in Mesquite, NV, Bunkerville, NV, Beaver Dam, AZ, Littlefield, AZ, Scenic, AZ, and St. George, UT. Emergency service available! Call (702) 346-3000.",
  metadataBase: new URL("https://www.guillenhc.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Guillen Heating, Cooling & Refrigeration LLC | HVAC & Plumbing",
    description: "Reliable HVAC & plumbing experts serving Mesquite, NV and surrounding areas. Licensed & insured, fast emergency response, family-owned.",
    url: "https://www.guillenhc.com",
    siteName: "Guillen Heating, Cooling & Refrigeration LLC",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guillen Heating, Cooling & Refrigeration LLC | HVAC & Plumbing",
    description: "Reliable HVAC & plumbing experts serving Mesquite, NV and surrounding areas. Licensed & insured, fast emergency response.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

// Global LocalBusiness Schema
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  "name": "Guillen Heating, Cooling & Refrigeration LLC",
  "image": "https://www.guillenhc.com/images/logo.png", // Fallback
  "@id": "https://www.guillenhc.com/#hvac-business",
  "url": "https://www.guillenhc.com",
  "telephone": "+17023463000",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "272 W Mesquite Blvd",
    "addressLocality": "Mesquite",
    "addressRegion": "NV",
    "postalCode": "89027",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 36.8048,
    "longitude": -114.0722
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59",
      "description": "Emergency services only"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/GuillenHvac2015/"
  ],
  "areaServed": [
    "Mesquite, NV",
    "Bunkerville, NV",
    "Beaver Dam, AZ",
    "Littlefield, AZ",
    "Scenic, AZ",
    "St. George, UT"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "124"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-800">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        
        {/* Sticky Header Navbar */}
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-grow pt-[72px] md:pt-[80px]">
          {children}
        </main>
        
        {/* Structured visual footer */}
        <Footer />
        
        {/* Mobile Pinned Call Button */}
        <StickyCallButton />
      </body>
    </html>
  );
}
