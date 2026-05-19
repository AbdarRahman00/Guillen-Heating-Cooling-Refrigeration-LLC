export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const generalFaqs: FAQ[] = [
  {
    id: "fq1",
    question: "Do you offer emergency HVAC and plumbing services?",
    answer: "Yes! We provide true 24/7/365 emergency services for HVAC, plumbing, and commercial refrigeration issues in Mesquite, NV, and surrounding communities. If your system fails during extreme heat, or if you experience a major water leak, call us directly at (702) 346-3000."
  },
  {
    id: "fq2",
    question: "What service areas do you cover?",
    answer: "We proudly serve homeowners and commercial businesses in Mesquite, NV, Bunkerville, NV, Beaver Dam, AZ, Littlefield, AZ, Scenic, AZ, and St. George, UT."
  },
  {
    id: "fq3",
    question: "Do you offer financing for new installations?",
    answer: "Yes, we provide flexible financing options through trusted partners to help you break down high installation and system replacement costs into convenient monthly payments that fit your household budget."
  },
  {
    id: "fq4",
    question: "What is your Maintenance Membership Club?",
    answer: "Our maintenance program provides homeowners with regular seasonal HVAC tune-ups (spring AC checks and fall heating checks), priority scheduling, and direct discounts on repairs, extending your system's life and saving on utility bills."
  },
  {
    id: "fq5",
    question: "How can I tell if my home has a hidden water leak?",
    answer: "If your water bill spikes unexpectedly, you hear water running inside walls when faucets are off, see damp spots on drywall or ceilings, or notice a hot spot on your floor, you likely have a hidden leak. We utilize electronic non-invasive technology to pinpoint leaks without damage."
  }
];
