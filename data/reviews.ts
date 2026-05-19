export interface Review {
  id: string;
  authorName: string;
  rating: number;
  relativeTime: string;
  text: string;
  initials: string;
  source: "Google" | "Facebook";
  isFeatured: boolean;
}

export const reviewsData: Review[] = [
  {
    id: "r1",
    authorName: "John M.",
    rating: 5,
    relativeTime: "1 week ago",
    text: "Our AC stopped working on a Saturday afternoon when it was 114 degrees outside. Guillen HVAC answered immediately and sent out a technician within 2 hours. He diagnosed a blown capacitor, replaced it from his truck inventory, and had our home cool again in no time. Unbelievable response time and incredibly fair pricing!",
    initials: "JM",
    source: "Google",
    isFeatured: true
  },
  {
    id: "r2",
    authorName: "Sarah K.",
    rating: 5,
    relativeTime: "2 weeks ago",
    text: "We used Guillen to install a new heat pump system and ductless mini split for our master bedroom addition. They did a fantastic job sizing the unit. The crew was professional, did incredibly clean work, and walked us through the financing options making the whole experience stress-free. Our monthly power bills have already dropped!",
    initials: "SK",
    source: "Google",
    isFeatured: true
  },
  {
    id: "r3",
    authorName: "Robert T.",
    rating: 5,
    relativeTime: "1 month ago",
    text: "Excellent plumbing service! I had a clogged main sewer line backing up into the showers. Their plumber arrived on time, ran a camera line to show me the exact tree root problem, and cleaned it out in under an hour. I highly recommend Guillen for both plumbing and heating services in Mesquite.",
    initials: "RT",
    source: "Google",
    isFeatured: true
  },
  {
    id: "r4",
    authorName: "Linda P.",
    rating: 5,
    relativeTime: "3 weeks ago",
    text: "Guillen has been servicing our commercial coolers and ice machines for our restaurant. They are extremely reliable and fast, which is critical for food safety in our business. Honest pricing and outstanding technical expertise. True professionals!",
    initials: "LP",
    source: "Facebook",
    isFeatured: true
  },
  {
    id: "r5",
    authorName: "David G.",
    rating: 5,
    relativeTime: "2 months ago",
    text: "Outstanding preventative maintenance! I joined their Maintenance Club program, and they did our pre-summer checkup. The technician was so thorough, cleaning the coils and checking all safety limits. It is great peace of mind knowing my unit is ready for the intense Mesquite summer heat.",
    initials: "DG",
    source: "Google",
    isFeatured: true
  },
  {
    id: "r6",
    authorName: "Emily B.",
    rating: 5,
    relativeTime: "3 months ago",
    text: "Called them to install a low-flow WaterSense toilet and replace a leaking kitchen faucet. The plumber was polite, wore shoe covers inside my house, and the installation was quick and leak-free. Excellent craftsmanship!",
    initials: "EB",
    source: "Google",
    isFeatured: false
  }
];
