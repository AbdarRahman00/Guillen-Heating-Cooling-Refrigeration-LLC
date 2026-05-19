export interface ServiceProcess {
  step: number;
  title: string;
  description: string;
}

export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  category: "hvac" | "plumbing" | "additional";
  iconName: string; // Lucide icon identifier
  shortDescription: string;
  longOverview: string;
  benefits: ServiceBenefit[];
  whyChooseUs: string[];
  process: ServiceProcess[];
  faqs: ServiceFAQ[];
  localSeoTitle: string;
  localSeoContent: string;
  relatedSlugs: string[];
}

export const servicesData: Record<string, ServiceData> = {
  // --- HVAC SERVICES ---
  "ac-repair": {
    slug: "ac-repair",
    title: "AC Repair Services",
    category: "hvac",
    iconName: "Wrench",
    shortDescription: "Fast, reliable air conditioning repair services in Mesquite, NV and surrounding areas. Beat the desert heat with same-day emergency repairs from licensed HVAC specialists.",
    longOverview: "In the high desert climate of Mesquite, Nevada, a functioning air conditioner isn't just a matter of convenience—it is an absolute necessity. When your cooling system fails or starts blowing warm air, you need a local HVAC partner who can respond instantly. At Guillen Heating, Cooling & Refrigeration LLC, we specialize in diagnostic troubleshooting, refrigerant charge adjustments, compressor swap-outs, fan motor replacements, and thorough system overhauls. Our highly-trained, EPA-certified technicians arrive in fully-equipped service trucks, ready to restore comfort to your home or office on the very first visit.",
    benefits: [
      { title: "24/7 Emergency Service", description: "Prompt response times when you experience system failures in extreme summer temperatures." },
      { title: "EPA-Certified Specialists", description: "Our expert technicians are trained in handling modern refrigerants and high-efficiency systems." },
      { title: "Honest Upfront Pricing", description: "No hidden charges, travel fees, or high-pressure sales pitches—just clear diagnostic reporting." },
      { title: "Guaranteed Workmanship", description: "All of our air conditioning repairs come backed by our robust satisfaction and labor warranty." }
    ],
    whyChooseUs: [
      "Local family-owned HVAC experts who know NV/AZ desert summer demands",
      "Trucks stocked with OEM replacement parts for faster, one-visit resolution",
      "Consistently rated 4.9 Stars on Google by your local neighbors",
      "Licensed, bonded, and fully insured for your peace of mind"
    ],
    process: [
      { step: 1, title: "Diagnostic Request", description: "Call us at (702) 346-3000 or submit our online scheduler to book your diagnostic appointment." },
      { step: 2, title: "Precision Troubleshooting", description: "A certified technician arrives, performs a full electrical, mechanical, and safety audit, and identifies the exact issue." },
      { step: 3, title: "Upfront Quote", description: "We present a written breakdown of the repair options and clear flat-rate pricing before doing any work." },
      { step: 4, title: "Flawless Repair & Test", description: "We repair the component, verify system airflow, check static pressure, and run a full cycle test." }
    ],
    faqs: [
      { question: "How fast can you arrive for an AC repair in Mesquite?", answer: "We offer same-day priority service for AC repairs in Mesquite, Bunkerville, Beaver Dam, and surrounding communities, particularly during extreme heat alerts." },
      { question: "What are the common signs my AC needs professional repair?", answer: "Unusual squealing or banging noises, blowing warm air, frequent cycling, weak airflow, or a sudden spike in your monthly utility bills are standard indicators that your unit requires expert diagnostics." },
      { question: "Do you repair all air conditioner makes and models?", answer: "Yes, our certified technicians are trained to service all major manufacturers, including Trane, Carrier, Lennox, Goodman, Rheem, York, Ruud, and more." }
    ],
    localSeoTitle: "Expert AC Repair in Mesquite, NV & Virgin Valley",
    localSeoContent: "Servicing the Virgin Valley requires a deep understanding of unique thermal conditions. From the sand-blown winds of Scenic, AZ, to the scorching sun of Mesquite, NV, residential AC units run harder and longer than in almost any other region. Our localized technicians ensure that your condenser coils are clean of desert dust, your electrical contactors are free of bugs, and your system is fine-tuned to withstand external temperatures exceeding 115°F.",
    relatedSlugs: ["ac-maintenance", "ac-installation", "ductless-mini-splits"]
  },
  "ac-installation": {
    slug: "ac-installation",
    title: "AC Installation & Replacement",
    category: "hvac",
    iconName: "TrendingUp",
    shortDescription: "Upgrade to a premium high-efficiency cooling system. Custom sizing, clean installation, and flexible financing for homeowners and commercial spaces.",
    longOverview: "If your air conditioner is more than 10 to 15 years old, constantly breaking down, or struggling to keep your home cool, it may be time for a system upgrade. Modern, high-efficiency SEER2 cooling systems use up to 40% less energy than older models, meaning a new system from Guillen Heating, Cooling & Refrigeration LLC will pay for itself over time. We conduct scientific load calculations (Manual J) to custom-size your system, ensuring perfect temperature balance, optimized humidity control, and maximum lifespan. We proudly install top-tier brands and handle all local permits and utility rebates.",
    benefits: [
      { title: "Lower Energy Bills", description: "High-efficiency SEER2 systems significantly lower monthly cooling expenditures." },
      { title: "Whisper-Quiet Operation", description: "Modern compressors and variable-speed fan motors run with minimal indoor decibels." },
      { title: "Enhanced Home Value", description: "Upgraded HVAC systems with full transferrable warranties boost property valuations." },
      { title: "10-Year Part Warranties", description: "Peace of mind with industry-leading long-term equipment manufacturer warranties." }
    ],
    whyChooseUs: [
      "Rigorous Manual J heat load calculations to prevent over-sizing or under-sizing",
      "Flexible financing options with low monthly payments to fit your household budget",
      "Certified installation crews that respect your property and leave it spotless",
      "Free comprehensive estimates on complete system replacements"
    ],
    process: [
      { step: 1, title: "Free System Consultation", description: "We visit your property to evaluate your current setup, discuss comfort priorities, and measure ductwork capacity." },
      { step: 2, title: "Custom Sizing & Load Analysis", description: "We run heat load calculations based on square footage, insulation, and window positioning to determine the perfect tonnage." },
      { step: 3, title: "Tailored System Proposal", description: "We present a selection of premium equipment options ranging from budget-friendly to ultra-high efficiency variable systems." },
      { step: 4, title: "Precision Installation Day", description: "We remove your old unit, install the new indoor/outdoor systems, seal all plenums, vacuum lines, charge refrigerant, and test performance." }
    ],
    faqs: [
      { question: "How long does a new air conditioning installation take?", answer: "Most standard residential AC installations are completed in a single day, typically taking between 4 to 8 hours depending on system location and complexity." },
      { question: "What is SEER2 and why does it matter for my new unit?", answer: "SEER2 (Seasonal Energy Efficiency Ratio 2) measures a cooling system's efficiency under strict testing. Higher SEER2 ratings mean more cooling output per unit of electricity, which directly reduces your monthly power bill." },
      { question: "Do you offer financing for new AC installations?", answer: "Absolutely! We provide flexible financing solutions with convenient monthly payments and competitive rates to help you afford a premium system when you need it." }
    ],
    localSeoTitle: "Professional Cooling Upgrades in Mesquite & St. George",
    localSeoContent: "An air conditioner in Mesquite, NV, or Beaver Dam, AZ, experiences twice the wear and tear of a unit in a moderate climate. Sizing the system perfectly is critical; an oversized unit will short-cycle, leading to high humidity and premature wear, while an undersized unit will run continuously and fail prematurely. Trust Guillen Heating, Cooling & Refrigeration LLC to size your new unit perfectly for maximum local performance.",
    relatedSlugs: ["ac-repair", "ac-maintenance", "ductless-mini-splits"]
  },
  "ac-maintenance": {
    slug: "ac-maintenance",
    title: "AC Preventative Maintenance",
    category: "hvac",
    iconName: "ShieldCheck",
    shortDescription: "Keep your cooling system running at peak performance. Prevent summer breakdowns, extend system life, and lower your energy costs with routine tune-ups.",
    longOverview: "Just like a car, your air conditioning system requires regular maintenance to perform efficiently and reliably. In Mesquite, Nevada, desert dust and high heat put immense strain on HVAC components. Our comprehensive 25-point air conditioning tune-up ensures that your system is thoroughly cleaned, safety-checked, and optimized for the hottest months of the year. Regular maintenance not only prevents costly mid-summer breakdowns, but it is also a mandatory requirement by major manufacturers to keep your 10-year parts warranty active.",
    benefits: [
      { title: "Prevent Costly Breakdowns", description: "Catch minor wear-and-tear items before they escalate into major, expensive failures." },
      { title: "Restore System Efficiency", description: "Dirty coils and clogged filters force your AC to run longer, raising power consumption." },
      { title: "Maximize Unit Lifespan", description: "Regular lubrication and electrical adjustments help your unit survive the desert heat years longer." },
      { title: "Warranty Compliance", description: "Keep your manufacturer parts warranty valid with documented annual maintenance." }
    ],
    whyChooseUs: [
      "Rigorous 25-point cooling check covering electrical, mechanical, and airflow systems",
      "Experienced HVAC specialists equipped with state-of-the-art diagnostic instruments",
      "Affordable single-visit pricing and cost-saving annual membership plans",
      "Priority scheduling and service discounts for active maintenance members"
    ],
    process: [
      { step: 1, title: "Convenient Scheduling", description: "Schedule a tune-up in spring before the intense desert heat arrives to guarantee peak summer reliability." },
      { step: 2, title: "Comprehensive 25-Point Audit", description: "We test starting capacitors, measure amp draws, check refrigerant charges, clean contactors, wash condenser coils, and inspect ducts." },
      { step: 3, title: "Clean & Fine-Tune", description: "We clear the condensate drain line, replace return filters, clean dust from internal blowers, and lubricate moving parts." },
      { step: 4, title: "Performance Assessment", description: "We provide a complete digital checklist of your system's vital signs and point out any parts showing signs of imminent failure." }
    ],
    faqs: [
      { question: "How often should I have my air conditioner serviced?", answer: "We highly recommend professional servicing at least once a year, preferably in the spring before the cooling season begins, to ensure flawless summer operation." },
      { question: "Does clean maintenance actually reduce my power bill?", answer: "Yes! Cleaning dirty condenser coils, straightening bent fins, and replacing clogged filters can restore up to 15% of your system's efficiency, directly lowering electricity bills." },
      { question: "Are air filters checked during a standard maintenance tune-up?", answer: "Yes, we inspect your air filters and will replace them during the tune-up if you have replacement filters on hand, or we can provide premium filters as an add-on." }
    ],
    localSeoTitle: "Seasonal AC Tune-Ups in Mesquite, NV & Bunkerville, NV",
    localSeoContent: "Mesquite's high concentration of airborne desert dust and sand poses a unique threat to air conditioners. Accumulations on the condenser coils form an insulating layer, trapping heat and forcing the compressor to draw high amps. This leads to blown capacitors, burnt wiring, and catastrophic compressor failure. Our preventative maintenance keeps your outdoor coil pristine and your system running cool and cheap.",
    relatedSlugs: ["ac-repair", "ac-installation", "ductless-mini-splits"]
  },
  "furnace-repair": {
    slug: "furnace-repair",
    title: "Furnace & Heating Repair",
    category: "hvac",
    iconName: "Flame",
    shortDescription: "Prompt, professional furnace and heating repairs. Keep your family warm and safe during chilly desert winter nights with certified heating experts.",
    longOverview: "While Mesquite, Nevada is famous for its blazing hot summers, desert winter nights can drop below freezing. When your furnace fails to turn on, blows cold air, or begins short-cycling, you need rapid, reliable heating repairs from local experts who understand gas and electric heating systems. At Guillen Heating, Cooling & Refrigeration LLC, our technicians are trained to diagnose and repair ignition failures, cracked heat exchangers, faulty thermostats, malfunctioning blower motors, and pilot light problems. We emphasize safety above all, checking for gas leaks and carbon monoxide hazards on every heating call.",
    benefits: [
      { title: "Safe Operation Focus", description: "Every repair includes carbon monoxide monitoring and gas line safety inspections." },
      { title: "Same-Day Service", description: "Fast, local dispatch to restore warmth to your household during freezing winter spells." },
      { title: "Affordable Repairs", description: "Fair, transparent pricing on all heating components, igniters, valves, and boards." },
      { title: "All Brands Serviced", description: "Expertise in gas furnaces, heat pumps, electric air handlers, and package units." }
    ],
    whyChooseUs: [
      "Rigorous safety checks on gas valves, pilot assemblies, and heat exchangers",
      "Fully licensed, bonded, and insured technicians specialized in gas and electric systems",
      "Locally owned company serving the Tri-State area with years of trusted service",
      "Upfront pricing with absolutely no hidden dispatch or diagnostic fee surcharges"
    ],
    process: [
      { step: 1, title: "Diagnostic Scheduling", description: "Contact us immediately when you notice weak heat, strange odors, or system cycling issues." },
      { step: 2, title: "Safety & Technical Inspection", description: "We run electrical checks, check the gas pressure, inspect the heat exchanger for cracks, and check the thermostat." },
      { step: 3, title: "Accurate Assessment", description: "We present a written repair plan and detailed pricing so you are fully informed before we proceed." },
      { step: 4, title: "Quality Repair & Safety Check", description: "We swap the faulty component, test the burner flame, monitor flue gases, and confirm safe, comfortable heat." }
    ],
    faqs: [
      { question: "Why is my furnace blowing cold air?", answer: "This can be caused by several issues: a dirty flame sensor, a malfunctioning igniter, an extinguished pilot light, a clogged air filter blocking airflow, or a misconfigured thermostat. Our technicians can diagnose it in minutes." },
      { question: "Is a cracked heat exchanger dangerous?", answer: "Yes, a cracked heat exchanger is extremely dangerous. It can allow toxic combustion gases, including deadly carbon monoxide, to leak into your home's air supply. If a crack is found, the system must be shut down and repaired or replaced immediately." },
      { question: "Do you repair both gas and electric heating systems?", answer: "Yes! We specialize in natural gas furnaces, propane (LP) units, electric air handlers, heat pumps, and dual-fuel hybrid heating systems." }
    ],
    localSeoTitle: "Safe, Local Furnace Repairs in Mesquite, NV & Scenic, AZ",
    localSeoContent: "Winter temperatures in the Virgin Valley and Beaver Dam areas can fluctuate drastically, placing unexpected demands on heating systems that lay dormant for nine months. Dust buildup inside the furnace chamber during the summer can trigger ignition failures or produce burning smells when first fired up. We provide specialized winterization and furnace repair services to keep your family warm and safe.",
    relatedSlugs: ["heating-maintenance", "furnace-installation", "heat-pump-services"]
  },
  "furnace-installation": {
    slug: "furnace-installation",
    title: "Furnace Installation & Replacement",
    category: "hvac",
    iconName: "Activity",
    shortDescription: "Upgrade to a modern, highly efficient heating system. Professional installation, energy-saving configurations, and custom heating systems.",
    longOverview: "An old, inefficient heating system can lead to massive energy bills and frequent repair costs. Upgrade your home's comfort and safety with a modern, high-efficiency gas furnace or electric air handler installed by the professionals at Guillen Heating, Cooling & Refrigeration LLC. Today's gas furnaces achieve annual fuel utilization efficiency (AFUE) ratings of up to 96%, meaning virtually all the gas paid for is converted directly into heat. We design and install custom, high-reliability heating systems engineered for maximum airflow and balanced heat distribution throughout your home.",
    benefits: [
      { title: "Maximum Fuel Efficiency", description: "Up to 96% AFUE gas furnaces drastically reduce heating fuel consumption." },
      { title: "Quiet & Consistent Comfort", description: "Variable-speed blowers eliminate cold drafts and warm up your home gradually and quietly." },
      { title: "Enhanced Home Safety", description: "Brand-new hermetically sealed combustion chambers prevent carbon monoxide risks." },
      { title: "Comprehensive Warranties", description: "Enjoy a lifetime heat exchanger warranty and 10-year parts warranty on new models." }
    ],
    whyChooseUs: [
      "Expert calculations to match your furnace sizing to your existing cooling coil and ducts",
      "Compliant, high-quality flue piping and gas line connections following local codes",
      "Flexible financing plans to break high installation costs into affordable monthly payments",
      "Free in-home consultations and transparent pricing on all replacement systems"
    ],
    process: [
      { step: 1, title: "In-Home Evaluation", description: "We examine your current furnace, check gas lines, inspect chimney or venting routes, and measure duct sizing." },
      { step: 2, title: "System Configuration", description: "We recommend a custom heater matching your home's layout, energy goals, and existing air conditioner specs." },
      { step: 3, title: "Detailed Estimate", description: "You receive a clear, all-inclusive proposal detailing the equipment, labor, permits, warranties, and financing options." },
      { step: 4, title: "Clean Installation", description: "Our certified crew removes the old furnace, mounts the new system, seals gas and vent lines, runs electrical tests, and calibrates your thermostat." }
    ],
    faqs: [
      { question: "What is an AFUE rating and what should I look for?", answer: "AFUE stands for Annual Fuel Utilization Efficiency. It represents the percentage of fuel converted to usable heat. A 90% AFUE furnace converts 90% of fuel to heat and loses 10% through the exhaust. High-efficiency furnaces are typically 90% to 96% AFUE." },
      { question: "How do I know if I need to replace my furnace?", answer: "If your furnace is over 15 years old, has a cracked heat exchanger, requires frequent repairs exceeding 50% of its replacement value, or is causing your heating bills to skyrocket, a replacement is recommended." },
      { question: "Do you install propane (LP) furnaces?", answer: "Yes! Many rural homes in our service areas rely on propane. We specialize in propane furnace installations, as well as natural gas and electric models." }
    ],
    localSeoTitle: "Premium Heating Replacements in Mesquite & Littlefield, AZ",
    localSeoContent: "Whether you are building a new home in Bunkerville, NV, or replacing an aging furnace in St. George, UT, our team ensures your new heating system integrates flawlessly with your air conditioning coil and duct network. An incorrectly matched blower can choke your AC's airflow, leading to high bills and frozen coils in summer. We ensure total HVAC synergy.",
    relatedSlugs: ["furnace-repair", "heating-maintenance", "heat-pump-services"]
  },
  "heating-maintenance": {
    slug: "heating-maintenance",
    title: "Heating System Maintenance",
    category: "hvac",
    iconName: "ClipboardCheck",
    shortDescription: "Schedule your annual furnace check-up to ensure safe operation, high heating efficiency, and a warm, worry-free winter season.",
    longOverview: "Heating systems that sit idle all spring and summer can collect heavy dust, spider webs, and debris inside burners and electrical components. When cold weather hits and the system turns on, this debris can lead to ignition delays, sensor failures, and severe safety hazards. At Guillen Heating, Cooling & Refrigeration LLC, we provide comprehensive, multi-point heating tune-ups to clean, inspect, and optimize your gas furnace, heat pump, or electric air handler, keeping your home safe and highly energy-efficient.",
    benefits: [
      { title: "Carbon Monoxide Safety", description: "We run exhaustive safety tests on heat exchangers to guarantee no toxic gas leaks exist." },
      { title: "Fewer Winter Repairs", description: "Catching minor electrical and mechanical issues in autumn prevents emergency winter failures." },
      { title: "Lower Heating Costs", description: "Clean burners and clear air filters allow the system to heat your home using less energy." },
      { title: "Valid Brand Warranties", description: "Keep your long-term parts warranties active by keeping up with mandatory annual service." }
    ],
    whyChooseUs: [
      "Rigorous furnace safety inspections including heat exchanger and gas valve checks",
      "Professional combustion analysis to verify optimal fuel burn ratios",
      "Budget-friendly seasonal rates and preventative annual maintenance membership clubs",
      "Friendly, highly trained technicians arriving on-time in fully equipped service vans"
    ],
    process: [
      { step: 1, title: "Autumn Booking", description: "Schedule your furnace tune-up in October or November before the cold night temperatures roll in." },
      { step: 2, title: "Combustion & Safety Audit", description: "We check the heat exchanger, test gas line integrity, clean the flame sensor, and inspect the burner compartment." },
      { step: 3, title: "Electrical & Airflow Tune-Up", description: "We measure blower motor amps, inspect limit switches, tighten connections, clean the blower, and replace filters." },
      { step: 4, title: "Diagnostic Summary", description: "We provide a digital checklist detailing the system's performance, safety status, and recommendations." }
    ],
    faqs: [
      { question: "Why is a fall heating tune-up so important?", answer: "A fall tune-up is crucial for safety. It ensures your heat exchanger isn't cracked (which leaks carbon monoxide), cleans out summer dust that causes ignition failures, and keeps your system working efficiently all winter." },
      { question: "What does combustion analysis mean?", answer: "Combustion analysis uses specialized tools to test the exhaust gases from your furnace. This helps us adjust the air-to-fuel ratio so your furnace burns gas as cleanly and efficiently as possible, saving you money and keeping you safe." },
      { question: "What should I do if my furnace smells like burning dust?", answer: "When you first turn on your furnace in winter, it is common to smell burning dust as the system heats up. This should dissipate within 30 minutes. If the smell persists, turns metallic, or is accompanied by smoke, shut the system off immediately and call us." }
    ],
    localSeoTitle: "Reliable Furnace Maintenance in Mesquite & Beaver Dam, AZ",
    localSeoContent: "A furnace that is neglected in the dry, dusty Nevada climate can suffer from clogged burners and carbon deposits. Our comprehensive heating maintenance program is specifically tailored to clean out high desert dust buildup, ensuring your ignition components and flame sensors are polished and ready to deliver reliable, safe heat when temperatures drop.",
    relatedSlugs: ["furnace-repair", "furnace-installation", "heat-pump-services"]
  },
  "heat-pump-services": {
    slug: "heat-pump-services",
    title: "Heat Pump Services",
    category: "hvac",
    iconName: "RefreshCw",
    shortDescription: "All-in-one heating and cooling solutions. Specialized heat pump repairs, professional installations, and comprehensive efficiency maintenance.",
    longOverview: "Heat pumps are exceptionally well-suited for the climate of Mesquite, Nevada, and the southwest. Unlike traditional furnaces, heat pumps do not generate heat; instead, they transfer heat from one place to another. In summer, they draw heat out of your home to keep it cool, and in winter, they reverse the process, pulling ambient heat from outdoor air to warm your home. At Guillen Heating, Cooling & Refrigeration LLC, we provide expert heat pump repairs, energy-saving replacements, and professional seasonal tuning for these highly efficient HVAC units.",
    benefits: [
      { title: "Year-Round Efficiency", description: "One single, advanced system handles all of your cooling and heating requirements." },
      { title: "Lowest Operating Cost", description: "Use up to 50% less electricity than baseboard heaters or traditional furnaces." },
      { title: "Eco-Friendly Heating", description: "Zero combustion, zero gas lines, and zero greenhouse gas emissions inside your home." },
      { title: "Consistent Air Temperature", description: "Provides steady, balanced, highly comfortable heating and cooling throughout the day." }
    ],
    whyChooseUs: [
      "Specialized training in reversing valve operations, defrost boards, and dual expansion valves",
      "Full understanding of heat pump configurations in desert climates to maximize efficiency",
      "Licensed and factory-trained specialists with years of heat pump expertise",
      "Free complete estimates on high-efficiency heat pump replacement systems"
    ],
    process: [
      { step: 1, title: "Diagnostic Call", description: "Submit an online request or call (702) 346-3000 to describe your heat pump's heating or cooling issue." },
      { step: 2, title: "Reversing & Electrical Audit", description: "We inspect the reversing valve, defrost cycles, compressor performance, and refrigerant levels." },
      { step: 3, title: "Repair Options & Quotes", description: "We provide upfront pricing and walk you through any required replacement parts, such as defrost boards or fan motors." },
      { step: 4, title: "Repair & Cycle Test", description: "We perform the repair and test both the heating and cooling cycles to verify perfect year-round operation." }
    ],
    faqs: [
      { question: "How does a heat pump work in winter if it is freezing outside?", answer: "Even in sub-freezing weather, outdoor air contains thermal energy. A heat pump's cold liquid refrigerant absorbs this ambient heat and compresses it into a high-temperature gas, transferring that heat into your indoor ductwork." },
      { question: "Why is my heat pump blowing lukewarm air instead of hot air?", answer: "Unlike a gas furnace which heats air to 120-130°F, a heat pump delivers air at a highly comfortable 90-100°F. While this may feel slightly cooler to the touch, it heats your home much more efficiently and evenly." },
      { question: "How long do typical heat pumps last?", answer: "With annual professional maintenance, a premium heat pump system operating in our region typically lasts between 12 to 15 years." }
    ],
    localSeoTitle: "Expert Heat Pump Repairs in Mesquite, NV & St. George, UT",
    localSeoContent: "Heat pumps are highly technical systems that require specialized training. Many traditional HVAC companies treat them like standard air conditioners, leading to misdiagnosed reversing valves or incorrect refrigerant charges. Our technicians are fully certified in heat pump dynamics, ensuring your system shifts between cooling and heating modes flawlessly.",
    relatedSlugs: ["ac-repair", "furnace-repair", "ductless-mini-splits"]
  },
  "ductless-mini-splits": {
    slug: "ductless-mini-splits",
    title: "Ductless Mini Split Services",
    category: "hvac",
    iconName: "Cpu",
    shortDescription: "Targeted comfort for home additions, garages, sunrooms, and offices. Professional ductless mini split installation, repairs, and maintenance.",
    longOverview: "Do you have a room that is always too hot or too cold? Are you converting a garage into a workshop, or adding a sunroom to your home? Ductless mini splits from Guillen Heating, Cooling & Refrigeration LLC offer the perfect zoning solution. These sleek, compact systems require no ductwork, delivering conditioned air directly into individual rooms. Mini splits are incredibly energy-efficient, offer whisper-quiet operation, and allow you to control the exact temperature of different zones independently, saving you money on unoccupied rooms.",
    benefits: [
      { title: "Zoned Room Comfort", description: "Control individual room temperatures independently for personalized comfort." },
      { title: "Zero Duct Loss", description: "Since there are no ducts, you eliminate up to 30% of energy loss associated with duct leaks." },
      { title: "Incredibly Quiet", description: "Indoor wall heads operate at decibel levels softer than a gentle whisper." },
      { title: "Easy, Quick Setup", description: "Installed in as little as one day with only a tiny three-inch hole through the exterior wall." }
    ],
    whyChooseUs: [
      "Authorized dealer for top-tier ductless brands (Mitsubishi, Daikin, Fujitsu)",
      "Flawless aesthetic mounting and clean exterior linehide conduit installations",
      "Expert diagnostic capabilities for complex variable-speed inverter compressors",
      "Helpful guidance on maximizing zoning configurations to reduce utility bills"
    ],
    process: [
      { step: 1, title: "Zoning Assessment", description: "We visit your home to inspect the space, determine proper unit sizing, and plan wall-mounting paths." },
      { step: 2, title: "System Selection", description: "Choose from single-zone units for single rooms or multi-zone systems feeding up to five indoor heads." },
      { step: 3, title: "Quick Installation", description: "We mount the indoor head, drill the wall conduit path, set up the outdoor compressor, connect lines, and charge refrigerant." },
      { step: 4, title: "Zoned Comfort Handover", description: "We test the system and show you how to use the wireless remote, smart app control, and zoning features." }
    ],
    faqs: [
      { question: "Can a ductless mini split heat and cool my garage in Mesquite?", answer: "Yes! Mini splits are the absolute best choice for desert garage conversions. They handle extreme Nevada heat and freezing winter nights efficiently without overloading your main HVAC system." },
      { question: "How many indoor units can connect to one outdoor unit?", answer: "With a multi-zone heat pump condenser, we can connect up to five indoor air handler units, all running independently at different temperatures." },
      { question: "Do ductless mini splits require clean air filters?", answer: "Yes, they feature internal mesh filters that must be cleaned or washed every 4 to 6 weeks to maintain strong airflow and optimal cooling performance." }
    ],
    localSeoTitle: "Ductless Mini Splits in Mesquite, NV & Bunkerville, NV",
    localSeoContent: "Zoning is particularly useful in Mesquite, where large sun-facing windows can make certain rooms unbearable while the rest of the house is perfectly cool. A ductless mini split provides targeted relief to those stubborn hot spots, allowing you to turn off your central system at night and only cool your occupied master bedroom, saving hundreds on monthly energy bills.",
    relatedSlugs: ["ac-installation", "heat-pump-services", "commercial-hvac"]
  },

  // --- PLUMBING SERVICES ---
  "plumbing-repair": {
    slug: "plumbing-repair",
    title: "Professional Plumbing Repair",
    category: "plumbing",
    iconName: "Droplet",
    shortDescription: "Prompt, honest plumbing repairs for homeowners and businesses. From leaky pipes and dripping faucets to clogged toilets and sewer lines.",
    longOverview: "Plumbing failures can range from a minor annoyance like a dripping kitchen faucet to a full-scale property emergency like a burst water pipe or overflowing sewage line. You need a trusted, fast-responding local plumbing team with the experience to resolve your plumbing problems correctly the first time. At Guillen Heating, Cooling & Refrigeration LLC, we provide residential and commercial plumbing repairs. Our licensed plumbers utilize state-of-the-art diagnostic equipment, high-quality replacement valves, and durable copper or PEX repiping materials to ensure long-term reliability.",
    benefits: [
      { title: "Emergency Dispatch", description: "Rapid, local plumbing support for active water leaks and sewage backup issues." },
      { title: "Licensed Plumbers Only", description: "All repairs are completed by fully licensed, background-checked plumbing professionals." },
      { title: "No Mess Left Behind", description: "We wear protective shoe covers, lay drop cloths, and clean up our work area entirely." },
      { title: "Upfront Diagnostic Price", description: "Clear pricing presented upfront before any plumbing repairs are initiated." }
    ],
    whyChooseUs: [
      "Broad expertise in old and new plumbing designs, copper, galvanized, PEX, and ABS",
      "Fully stocked plumbing vans equipped with valves, couplings, faucets, and disposals",
      "Strong local repute with consistently high ratings for honest work",
      "Comprehensive warranties on all replacement parts and plumbing labor"
    ],
    process: [
      { step: 1, title: "Service Booking", description: "Call (702) 346-3000 to speak with our dispatch team or submit a quick request online." },
      { step: 2, title: "Diagnostic Audit", description: "A licensed plumber arrives, locates the source of the plumbing issue, and inspects nearby lines." },
      { step: 3, title: "Written Quote", description: "We present a flat-rate price quote detailing the repair process and parts needed." },
      { step: 4, title: "Plumbing Resolution", description: "We perform the repair, test the pressure and flow, verify there are no leaks, and clean the workspace." }
    ],
    faqs: [
      { question: "What should I do if a water pipe bursts in my house?", answer: "Immediately locate and close your home's main water shut-off valve (usually found near the street, in the garage, or in a utility closet). Then call us immediately for emergency plumbing repair." },
      { question: "Why is my water bill suddenly increasing?", answer: "This is often a sign of a hidden water leak. It could be a running toilet, a leaking water heater, or a concealed pipe leak in a wall or beneath your slab. Contact us for leak detection." },
      { question: "Do you repair and replace garbage disposals?", answer: "Yes! We stock premium, heavy-duty garbage disposals and can replace your jammed or leaking unit in a single visit." }
    ],
    localSeoTitle: "Local Plumbing Repair in Mesquite, NV & Beaver Dam, AZ",
    localSeoContent: "Hard water is a major issue in the Virgin Valley, leading to mineral scale deposits inside shut-off valves, faucets, and pipes. Over time, these mineral buildups cause valves to seize up and pipes to corrode. Our professional plumbing repairs include testing your home's water pressure and examining valves to ensure they will perform when you need them most.",
    relatedSlugs: ["drain-cleaning", "water-heater-services", "leak-detection"]
  },
  "drain-cleaning": {
    slug: "drain-cleaning",
    title: "Professional Drain Cleaning",
    category: "plumbing",
    iconName: "Shuffle",
    shortDescription: "Clear clogged drains, slow sinks, and backing up sewer lines. High-speed drain snaking, hydro-jetting, and sewer camera inspections.",
    longOverview: "A clogged drain can disrupt your entire household. Slow-moving kitchen sinks, clogged bath drains, or backing-up sewer lines require immediate, professional intervention. At Guillen Heating, Cooling & Refrigeration LLC, we don't just use simple hand plungers or chemical drain cleaners that can corrode your pipes. We use high-grade motorized drain snakes, state-of-the-art hydro-jetters, and fiber-optic sewer cameras to diagnose, clear, and clean your drains, removing tree roots, grease, scale, and foreign objects completely.",
    benefits: [
      { title: "Thorough Clear Guaranteed", description: "We don't just punch a hole in clogs; we clear the line to restore optimal flow." },
      { title: "Sewer Camera Inspections", description: "See exactly what is causing blockages inside your sewer main using high-definition cameras." },
      { title: "Safe, Eco-Friendly Methods", description: "We clear clogs without using highly toxic, corrosive chemicals that eat away your pipes." },
      { title: "Hydro-Jetting Available", description: "Blast away years of grease, scale, and debris with high-pressure water streams." }
    ],
    whyChooseUs: [
      "Advanced drain equipment capable of clearing stubborn grease and thick tree roots",
      "Honest assessments—we show you the camera footage of your pipe's interior",
      "Prompt, reliable service with standard same-day scheduling for active backups",
      "Clean, respectful plumbers who keep your kitchen or bathroom pristine"
    ],
    process: [
      { step: 1, title: "Diagnostic Booking", description: "Schedule a drain cleaning when you notice gurgling sounds, standing water, or bad odors." },
      { step: 2, title: "Sewer Camera Inspection", description: "If needed, we run a fiber-optic camera down the drain to inspect for roots, bellies, or cracks." },
      { step: 3, title: "Targeted Drain Clearing", description: "We use motorized drain augers to clear obstructions, or hydro-jetters to scour pipe walls clean." },
      { step: 4, title: "Flow Testing", description: "We run heavy water loads through the line, confirming a flawless drain path before wrapping up." }
    ],
    faqs: [
      { question: "Why do my drains keep clogging?", answer: "Frequent clogs are usually caused by accumulated cooking grease, hair, soap scum, flushing improper items (like wet wipes), or tree roots infiltrating your sewer main line." },
      { question: "Is hydro-jetting safe for my old plumbing pipes?", answer: "Yes, hydro-jetting is highly safe for standard cast iron, PVC, and clay sewer lines. Our plumbers perform a camera check first to ensure the pipe is structurally sound before hydro-jetting." },
      { question: "Are flushable wipes actually safe for drains?", answer: "No! Despite labeling, flushable wipes do not break down in water and are the leading cause of severe sewer main line blockages and municipal system failures." }
    ],
    localSeoTitle: "Expert Drain & Sewer Cleaning in Mesquite, NV",
    localSeoContent: "In many older properties throughout Mesquite and Bunkerville, mature tree roots actively seek out water and invade clay or cast iron sewer pipes through joints. Once inside, they catch grease and paper, causing complete backups. Our sewer camera and drain cleaning crews can locate and cut away these root systems, restoring proper drain flow.",
    relatedSlugs: ["plumbing-repair", "leak-detection", "fixture-installation"]
  },
  "water-heater-services": {
    slug: "water-heater-services",
    title: "Water Heater Repair & Installation",
    category: "plumbing",
    iconName: "FlameKindling",
    shortDescription: "No hot water? We repair, maintain, and replace traditional gas/electric tank water heaters and high-efficiency tankless models.",
    longOverview: "From relaxing showers to running your washing machine and dishwasher, hot water is essential to daily life. When your water heater leaks, makes rumbling noises, or stops heating entirely, you need immediate professional help. Guillen Heating, Cooling & Refrigeration LLC provides comprehensive water heater services. We repair gas control valves, electric elements, and thermocouples on all major brands. If it is time for a replacement, we install highly insulated tank water heaters and energy-saving, endless-hot-water tankless systems.",
    benefits: [
      { title: "Endless Hot Water Options", description: "Upgrade to a premium tankless model for space savings and infinite hot water." },
      { title: "Lower Energy Consumption", description: "Modern water heaters feature superior thermal insulation and high burner efficiency." },
      { title: "Safe Code Installations", description: "All replacement water heaters include proper expansion tanks, safety pans, and relief valves." },
      { title: "Emergency Water Shut-off", description: "Same-day service to handle active, flooding tank leaks and protect your property." }
    ],
    whyChooseUs: [
      "Authorized installers of top-rated gas and electric water heaters",
      "Full understanding of local mineral conditions to configure protective anode rods",
      "Upfront pricing and flexible financing plans for system replacements",
      "Consistently fast response times to restore hot water quickly"
    ],
    process: [
      { step: 1, title: "Diagnostic Call", description: "Call (702) 346-3000 to speak with a dispatcher when you experience no hot water or active leaks." },
      { step: 2, title: "Detailed Diagnostic Check", description: "We inspect gas burners, heating elements, thermostat controls, T&P safety valves, and signs of tank corrosion." },
      { step: 3, title: "Repair or Replace Advice", description: "If the tank is structurally sound, we repair components. If the tank is leaking from the base, we present replacement options." },
      { step: 4, title: "Professional Installation", description: "We drain and extract the old unit, mount the new heater, run fresh water/gas/vent connections, test safety controls, and fire it up." }
    ],
    faqs: [
      { question: "Why is my water heater making a loud rumbling noise?", answer: "This is caused by sediment buildup at the bottom of the tank. Hard water minerals crystallize and form a thick layer. When the burner heats the water, air bubbles bubble through this sediment layer, making a loud popping or rumbling sound. Flushing the tank annually resolves this." },
      { question: "What are the benefits of a tankless water heater?", answer: "Tankless water heaters only heat water when you open a tap. They offer infinite hot water, take up minimal wall space, last twice as long as tank heaters (20+ years), and reduce water heating utility costs by up to 30%." },
      { question: "How long does a standard tank water heater last?", answer: "A typical tank water heater operating in our hard-water region lasts between 6 to 10 years, depending on maintenance, usage, and the presence of protective anode rods." }
    ],
    localSeoTitle: "Water Heater Repairs in Mesquite, NV & Scenic, AZ",
    localSeoContent: "Mesquite's high mineral content is notoriously tough on water heaters. Calcium and magnesium settle at the bottom of the tank, burying elements and causing gas burner hotspots that overheat and crack the steel tank lining. We install high-durability anode rods and recommend regular system flushes to protect your investment from local hard water damage.",
    relatedSlugs: ["plumbing-repair", "leak-detection", "fixture-installation"]
  },
  "leak-detection": {
    slug: "leak-detection",
    title: "Slab & Hidden Leak Detection",
    category: "plumbing",
    iconName: "Search",
    shortDescription: "Locate hidden water leaks in walls, ceilings, and under concrete slabs. Non-invasive acoustic technology to protect your property from damage.",
    longOverview: "A water leak that is visible is easy to locate; however, many leaks occur behind drywall, inside ceilings, or beneath concrete floor slabs. These hidden leaks can quietly cause thousands of dollars in structural damage, encourage toxic mold growth, and waste massive volumes of water. At Guillen Heating, Cooling & Refrigeration LLC, we utilize non-invasive acoustic listening devices, thermal imaging cameras, and precise moisture meters to locate hidden leaks without tear-down damage to your home, preparing a highly targeted repair plan.",
    benefits: [
      { title: "Non-Invasive Technology", description: "Locate hidden pipe leaks under concrete slab floors without tearing up your tiles." },
      { title: "Stop Costly Property Damage", description: "Catch hidden leaks early to prevent foundation movement, rotted framing, and mold." },
      { title: "Reduce High Water Bills", description: "Locate and seal the leak that is causing your water utility bills to skyrocket." },
      { title: "Accurate Diagnostic Reports", description: "We provide comprehensive written reports for homeowners, insurance claims, and property managers." }
    ],
    whyChooseUs: [
      "High-tech electronic acoustic listening gear and advanced thermal imaging cameras",
      "Highly trained plumbers specialized in pinpointing difficult slab leaks",
      "Honest, clear recommendations on the best repair paths (direct repair vs. pipe routing)",
      "Fully licensed, bonded, and insured plumbing contractors"
    ],
    process: [
      { step: 1, title: "Suspected Leak Consultation", description: "Schedule a detection if your water meter runs constantly, you hear water running, or discover hot floor spots." },
      { step: 2, title: "Electronic Location", description: "We isolate the hot or cold water lines, use acoustics to locate the high-frequency leak sound, and use thermal mapping." },
      { step: 3, title: "Pinpoint Diagnostics", description: "We mark the exact spot of the leak on your floor or wall, explaining the diagnostic results clearly." },
      { step: 4, title: "Targeted Repair Plan", description: "We present targeted repair options: a direct slab access repair or routing a clean PEX bypass line through walls." }
    ],
    faqs: [
      { question: "What is a slab leak and what causes it?", answer: "A slab leak is a water leak occurring in the copper pipes running beneath your concrete foundation. It is typically caused by soil shifting, concrete friction against copper, or chemical corrosion from minerals in the soil and water." },
      { question: "What are the common signs of a hidden slab leak?", answer: "Common signs include a water bill that spikes, a hot spot on your floor, hearing running water when faucets are off, low water pressure, or cracks in your baseboards or flooring." },
      { question: "Will my homeowner's insurance cover leak detection?", answer: "Many homeowner's insurance policies cover the cost of locating a hidden leak (leak detection) and repairing the damaged property, though the pipe repair itself may be out-of-pocket. We provide detailed reports for insurance documentation." }
    ],
    localSeoTitle: "Acoustic Leak Detection in Mesquite & St. George",
    localSeoContent: "Soil conditions in Southern Nevada and Southern Utah feature highly expansive clay, which swells when wet and shrinks when dry. This constant subterranean shifting stresses underground water pipes, leading to copper fatigue and slab leaks. Our non-invasive leak detection pinpoints these issues, saving you from destructive floor tear-outs.",
    relatedSlugs: ["plumbing-repair", "drain-cleaning", "fixture-installation"]
  },
  "fixture-installation": {
    slug: "fixture-installation",
    title: "Fixture Installation & Remodeling",
    category: "plumbing",
    iconName: "Layout",
    shortDescription: "Upgrade your bathroom and kitchen with premium plumbing fixtures. Professional installation of toilets, sinks, faucets, and showers.",
    longOverview: "Are your kitchen or bathroom fixtures outdated, constantly dripping, or showing signs of mineral damage? Upgrading your faucets, sinks, toilets, and showerheads is one of the easiest ways to refresh your home, improve water conservation, and add value. At Guillen Heating, Cooling & Refrigeration LLC, we provide professional fixture installation services. We install high-durability, beautiful faucets, heavy-duty garbage disposals, energy-saving low-flow toilets, and custom walk-in shower valves, ensuring perfect seals and code-compliant plumbing lines.",
    benefits: [
      { title: "Modern Design Upgrade", description: "Refresh outdated kitchen and bath styling with sleek, premium fixtures." },
      { title: "Water & Utility Savings", description: "Modern low-flow toilets and aerated faucets use up to 45% less water." },
      { title: "Durable, Leak-Free Seals", description: "Professional installation prevents hidden leaks that lead to warped cabinetry." },
      { title: "Brand Warranty Protected", description: "Keep product lifetime finishes and replacement warranties valid with licensed installation." }
    ],
    whyChooseUs: [
      "Authorized installers of premium fixture brands (Kohler, Delta, Moen, Grohe)",
      "Meticulous attention to detail to protect your delicate countertops and cabinets",
      "Expert understanding of plumbing configurations and drain-waste-vent piping",
      "Upfront pricing and prompt scheduling to fit your home renovation timeline"
    ],
    process: [
      { step: 1, title: "Design & Select", description: "Choose your new faucets, sink styles, low-flow toilets, or shower controls, or let us recommend highly durable models." },
      { step: 2, title: "Removal & Prep", description: "We shut off the local valves, carefully remove the old fixture, and inspect the structural plumbing lines." },
      { step: 3, title: "Precision Mounting", description: "We secure the new fixtures, install braided steel supply lines, configure traps, and set leak-tight seals." },
      { step: 4, title: "Leak & Flow Testing", description: "We run water, test high-pressure cycles, verify hot/cold balance, and check joints to guarantee flawless operation." }
    ],
    faqs: [
      { question: "Can I purchase my own fixtures and have you install them?", answer: "Yes! You are welcome to purchase the exact faucets, sinks, or toilets you love, and our professional plumbers will handle the installation and supply lines." },
      { question: "Why is my new toilet running constantly?", answer: "A constantly running toilet is usually caused by a worn flapper valve, an incorrectly adjusted fill valve, or a tangled chain inside the tank, which wastes water. We can diagnose and fix it or replace the toilet." },
      { question: "What is a low-flow toilet and does it flush effectively?", answer: "Modern low-flow toilets (WaterSense certified) use just 1.28 gallons per flush compared to older toilets that used 3.5 to 5 gallons. Thanks to advanced gravity and pressure-assisted designs, they offer incredible flushing power while saving water." }
    ],
    localSeoTitle: "Plumbing Fixture Upgrades in Mesquite, NV & Bunkerville, NV",
    localSeoContent: "Upgrading to modern, high-durability plumbing fixtures is highly recommended in our region. Local mineral scale deposits will quickly damage plastic or low-quality finishes. Our plumbing team recommends solid brass bodies and premium ceramic disc cartridges to resist mineral buildup and provide decades of leak-free service.",
    relatedSlugs: ["plumbing-repair", "water-heater-services", "gas-line-services"]
  },

  // --- ADDITIONAL SERVICES ---
  "gas-line-services": {
    slug: "gas-line-services",
    title: "Gas Line Installation & Repair",
    category: "additional",
    iconName: "Flame",
    shortDescription: "Safe, licensed gas line services. We run gas lines for outdoor kitchens, pool heaters, gas ranges, fire pits, and perform repairs.",
    longOverview: "Natural gas and liquid propane are highly efficient energy sources for heating your home, cooking, and fueling outdoor appliances; however, gas requires absolute precision and safety. Working with gas lines is a highly regulated service that must only be completed by specially licensed plumbing and HVAC technicians. At Guillen Heating, Cooling & Refrigeration LLC, we provide safe gas line services, including leak detection, pipeline expansions, appliance hookups, and repairs using durable steel and flexible CSST piping.",
    benefits: [
      { title: "Safety-First Certifications", description: "All technicians are licensed, certified, and trained under strict gas piping codes." },
      { title: "Reliable Leak Detection", description: "We use advanced gas sniffer sensors and pressure testing to locate and repair micro-leaks." },
      { title: "Outdoor Appliance Piping", description: "Enjoy outdoor living with dedicated lines for pool heaters, grills, and fire pits." },
      { title: "Compliant Connections", description: "Ensure your new gas range, dryer, or water heater is connected safely and to code." }
    ],
    whyChooseUs: [
      "Specially certified gas pipeline installers using heavy-duty steel and flex line",
      "Rigorous safety check procedures on all valves, regulators, and appliance connections",
      "Prompt emergency response times for gas leak diagnostics",
      "Full assistance with local city permits and gas utility coordination"
    ],
    process: [
      { step: 1, title: "Piping Consultation", description: "We evaluate your gas meter capacity, pressure needs, and plan the route for your new line or repair." },
      { step: 2, title: "Custom Sizing & Design", description: "We size gas lines to prevent pressure drops and select piping types matching indoor/outdoor routes." },
      { step: 3, title: "Piping & Mounting", description: "We install the gas pipes, secure them to code, and add safety shut-off valves at key locations." },
      { step: 4, title: "Pressure & Soap Testing", description: "We pump pressurized air to verify zero pressure drop, apply soap leak tests to joints, and connect appliances." }
    ],
    faqs: [
      { question: "What should I do if I smell gas in my home?", answer: "Immediately evacuate all occupants, leaving the front door open. DO NOT turn light switches on or off, or use phones inside. Once at a safe distance, call 911 and your gas utility provider, then call us for repair." },
      { question: "Can you run a gas line to my backyard barbecue grill?", answer: "Yes! Running a dedicated gas line to your backyard grill is one of our most popular services. It eliminates propane tank refills and provides endless fuel for your barbecue." },
      { question: "What is CSST and is it safe?", answer: "CSST (Corrugated Stainless Steel Tubing) is a flexible gas line pipe. It is highly safe, easy to install in walls, and less likely to leak during structural shifts than traditional rigid black iron pipe." }
    ],
    localSeoTitle: "Safe Gas Line Services in Mesquite, NV & Virgin Valley",
    localSeoContent: "From running gas lines for custom pool heaters in desert estates to converting electric ranges to natural gas in family homes, our team ensures every connection is solid and compliant. Our certified gas technicians ensure total safety and peace of mind for you and your family.",
    relatedSlugs: ["furnace-installation", "water-heater-services", "commercial-hvac"]
  },
  "indoor-air-quality": {
    slug: "indoor-air-quality",
    title: "Indoor Air Quality Solutions",
    category: "additional",
    iconName: "Wind",
    shortDescription: "Breathe cleaner, healthier air. We install whole-home air purifiers, UV germicidal lights, high-efficiency filters, and humidifiers.",
    longOverview: "The air inside our homes can be up to five times more polluted than outdoor air. In our high desert region, airborne sand, dust, pollen, and pet dander circulate constantly inside tight, modern homes. For family members with asthma, allergies, or respiratory issues, poor indoor air quality is a significant health concern. At Guillen Heating, Cooling & Refrigeration LLC, we offer whole-home air purification, high-efficiency air filters, and UV lights to eliminate airborne bacteria, mold spores, and viruses.",
    benefits: [
      { title: "Reduce Allergy Symptoms", description: "Eliminate sand, dust, and pollen before they trigger painful allergy symptoms." },
      { title: "Kill Viruses & Bacteria", description: "UV-C germicidal lights disrupt the DNA of pathogens, sterilizing your air stream." },
      { title: "Control Indoor Odors", description: "Activated carbon air filters capture cooking smells, chemical fumes, and pet odors." },
      { title: "Protect HVAC Equipment", description: "Cleaner air means less dust settling on internal blower motors and cooling coils." }
    ],
    whyChooseUs: [
      "Authorized installers of premium whole-home air scrubbers and UV lights",
      "Thorough testing to identify particle counts and recommend solutions",
      "Specialized desert solutions targeting sand, dust, and low humidity challenges",
      "Affordable upgrades that integrate directly into your existing ductwork"
    ],
    process: [
      { step: 1, title: "Air Quality Analysis", description: "We test your indoor air, inspect your ductwork, check your filter racks, and note concerns." },
      { step: 2, title: "System Selection", description: "Choose from whole-home HEPA air filtration, air scrubbers, UV lights, or humidity controllers." },
      { step: 3, title: "Ductwork Integration", description: "We cut into your return air plenum, install the purifier housing, and wire it to activate with your blower." },
      { step: 4, title: "Clean Air Testing", description: "We run a cycle test, verify electrical draws, and show you how to maintain the filters or UV bulbs." }
    ],
    faqs: [
      { question: "How does a whole-house air purifier compare to portable units?", answer: "Portable air purifiers only clean the air in a single room. A whole-house air purifier is installed directly into your central HVAC ductwork, cleaning all the air circulating through your home." },
      { question: "What do UV lights do inside an air conditioner?", answer: "UV-C germicidal lights are installed next to your cooling coil. The coil is damp from condensation, making it a breeding ground for mold and bacteria. UV lights sterilize this area, preventing mold from growing and spreading." },
      { question: "How often should I change a MERV 11 or 13 air filter?", answer: "High-efficiency pleated filters should be checked monthly and replaced every 3 to 6 months, depending on pet counts, dust levels, and system usage." }
    ],
    localSeoTitle: "Desert Air Quality Solutions in Mesquite & Scenic, AZ",
    localSeoContent: "High desert winds carry fine silica sand and seasonal allergens across the Virgin Valley, where they are sucked into residential return ducts. Without high-quality filtration, these particles are circulated through your living spaces. We specialize in custom-engineered indoor air quality packages to keep your home's air clean, fresh, and healthy.",
    relatedSlugs: ["ac-maintenance", "heating-maintenance", "ductless-mini-splits"]
  },
  "commercial-hvac": {
    slug: "commercial-hvac",
    title: "Commercial HVAC Services",
    category: "additional",
    iconName: "Building",
    shortDescription: "Keep your business comfortable and productive. Commercial HVAC design, rooftop unit installations, emergency repairs, and maintenance.",
    longOverview: "Commercial HVAC systems are complex and demand specialized knowledge. Business comfort, product storage, and computer room temperatures are vital to your daily operations. A heating or cooling failure can lead to lost revenue and uncomfortable customers. At Guillen Heating, Cooling & Refrigeration LLC, we provide full commercial HVAC services for retail, office buildings, clinics, and restaurants. We service and install rooftop package units, split systems, variable refrigerant flow (VRF) systems, and multi-zone commercial configurations.",
    benefits: [
      { title: "Minimize Business Downtime", description: "Fast commercial dispatch to restore cooling and keep your doors open." },
      { title: "Energy Cost Reduction", description: "Optimize energy consumption on heavy commercial rooftop units to lower overhead." },
      { title: "Custom Maintenance Plans", description: "Tailored commercial service agreements to prevent unexpected seasonal failures." },
      { title: "Licensed Commercial Crew", description: "Specially trained commercial technicians who respect your business and operate safely." }
    ],
    whyChooseUs: [
      "Vast experience servicing complex commercial rooftop package systems and controls",
      "Access to heavy cranes and rigging gear for fast rooftop unit swaps",
      "Flexible scheduling to perform maintenance or installations outside business hours",
      "Honest commercial proposals and detailed cost-benefit analysis reporting"
    ],
    process: [
      { step: 1, title: "Commercial Site Visit", description: "We inspect your business's rooftop package systems, electrical supplies, thermostat controls, and ducts." },
      { step: 2, title: "System Recommendation", description: "We present a customized plan for repairs, new systems, or custom commercial maintenance programs." },
      { step: 3, title: "Rigorous Plan & Prep", description: "We coordinate permits, organize crane rigging, schedule safety crews, and prepare replacement systems." },
      { step: 4, title: "Precision Commercial Setup", description: "We lift and set the new systems, secure all duct connections, charge refrigerant, and test performance." }
    ],
    faqs: [
      { question: "What size commercial HVAC units do you service?", answer: "We repair, maintain, and replace commercial systems ranging from light commercial split systems to heavy-duty 25-ton rooftop package units." },
      { question: "Do you offer commercial maintenance agreements?", answer: "Yes! We provide customizable commercial maintenance agreements. Routine cleanings and safety checks prevent costly breakdowns and lower operating costs." },
      { question: "Can you install commercial programmable thermostats?", answer: "Yes! We install smart commercial thermostats and multi-zone control systems to optimize indoor temperatures and lower utility bills." }
    ],
    localSeoTitle: "Commercial HVAC Specialists in Mesquite, NV & St. George, UT",
    localSeoContent: "From commercial retail units along W Mesquite Blvd to offices in St. George, UT, businesses trust Guillen Heating, Cooling & Refrigeration LLC to deliver high-quality, professional, and compliant HVAC solutions. We ensure your business remains comfortable, productive, and inviting for your clients and staff.",
    relatedSlugs: ["refrigeration-services", "ac-installation", "ductless-mini-splits"]
  },
  "refrigeration-services": {
    slug: "refrigeration-services",
    title: "Commercial Refrigeration Services",
    category: "additional",
    iconName: "IceCream",
    shortDescription: "Keep your inventory fresh and cold. We repair and install commercial walk-in coolers, freezers, reach-in cases, and ice machines.",
    longOverview: "Commercial refrigeration systems are vital for restaurants, grocery stores, hotels, convenience stores, and food service businesses. A cooler or freezer failure can result in thousands of dollars in lost inventory, health code violations, and operational disruptions. At Guillen Heating, Cooling & Refrigeration LLC, we provide commercial refrigeration repairs and installations. Our refrigeration specialists are highly trained to service walk-in coolers, walk-in freezers, display reach-ins, prep tables, and commercial ice machines, ensuring correct cooling temperatures.",
    benefits: [
      { title: "24/7 Emergency Repairs", description: "Rapid, round-the-clock emergency response to protect valuable food inventory." },
      { title: "Protect Inventory Value", description: "Keep food and drinks cold to comply with food safety standards." },
      { title: "All Refrigerants Covered", description: "Full licensing for modern eco-friendly refrigerants and high-efficiency coils." },
      { title: "Preventative Maintenance", description: "Routine condenser cleanings prevent warm-box events and reduce power draws." }
    ],
    whyChooseUs: [
      "Specially trained commercial refrigeration technicians with years of complex service",
      "Trucks stocked with commercial defrost controls, fans, and compressors",
      "On-time, professional service that respects your busy business hours",
      "Detailed invoices detailing cooling diagnostics, temperatures, and repairs"
    ],
    process: [
      { step: 1, title: "Emergency Dispatch Call", description: "Call (702) 346-3000 for rapid dispatch when you notice high temperatures or box failures." },
      { step: 2, title: "System Diagnostic", description: "We check evaporator fans, defrost timers, expansion valves, condenser coils, and compressor draws." },
      { step: 3, title: "Clear Pricing", description: "We present a written repair estimate and detail the required parts to restore cooling." },
      { step: 4, title: "Repair & Cold Cycle Check", description: "We replace the faulty component, check system pressures, test defrost cycles, and confirm the system reaches target temperatures." }
    ],
    faqs: [
      { question: "What is your typical emergency response time for walk-in cooler failures?", answer: "We treat walk-in cooler and freezer failures as urgent business emergencies, striving to dispatch a technician within 1 to 2 hours of your call." },
      { question: "Why is my commercial freezer building up thick ice?", answer: "Excessive ice buildup is typically caused by a faulty door gasket letting in warm, humid air, a clogged condensate drain pipe, or a failed defrost heater assembly." },
      { question: "Do you service commercial ice machines?", answer: "Yes! We repair, clean, and sanitize commercial ice machines, including Manitowoc, Hoshizaki, Scotsman, and more." }
    ],
    localSeoTitle: "Commercial Refrigeration in Mesquite, NV",
    localSeoContent: "Mesquite's hot climate means commercial compressors run under high pressure, making regular maintenance critical. We wash out grease and dust from condenser coils and check refrigerant levels to prevent premature compressor failure, protecting your business's inventory and bottom line.",
    relatedSlugs: ["commercial-hvac", "ac-repair", "gas-line-services"]
  },
  "emergency-hvac-services": {
    slug: "emergency-hvac-services",
    title: "Emergency HVAC Services",
    category: "additional",
    iconName: "AlertTriangle",
    shortDescription: "True 24/7 emergency heating and cooling support. Fast response times in Mesquite, Bunkerville, Beaver Dam, and surrounding areas.",
    longOverview: "In our desert climate, a heating or cooling failure can quickly become a serious health and safety emergency, especially for seniors, infants, and pets. You shouldn't have to wait days or throughout a long weekend for a technician. At Guillen Heating, Cooling & Refrigeration LLC, we provide true 24/7 emergency HVAC services. Our standby technicians are ready to dispatch, diagnose, and resolve your heating or cooling emergency quickly, restoring comfort and safety to your home.",
    benefits: [
      { title: "24/7/365 Emergency Dispatch", description: "Standby technicians ready to help day or night, including weekends and holidays." },
      { title: "Protect Family Safety", description: "Quick response to prevent indoor temperatures from climbing to dangerous levels." },
      { title: "All HVAC Brands Serviced", description: "Certified technicians trained to repair all major heating and cooling units." },
      { title: "Trucks Ready to Roll", description: "Our service vans are stocked with capacitors, fan motors, valves, and contactors." }
    ],
    whyChooseUs: [
      "Fast response times in Mesquite, Bunkerville, Beaver Dam, Scenic, and Littlefield",
      "Fair, honest pricing on emergency services without hidden trip charges",
      "Consistently high 4.9-star rating for trusted emergency HVAC solutions",
      "Fully licensed, bonded, and insured contractors for total peace of mind"
    ],
    process: [
      { step: 1, title: "Call (702) 346-3000", description: "Contact our 24/7 emergency line to speak with a dispatcher and describe your issue." },
      { step: 2, title: "Emergency Dispatch", description: "Our standby technician is immediately dispatched to your home or business in a fully stocked truck." },
      { step: 3, title: "Rapid Diagnostic Audit", description: "We run quick technical tests to identify the failed component and present a clear repair quote." },
      { step: 4, title: "System Restored", description: "We replace the failed component, run a complete cycle test, and confirm safe, reliable operation." }
    ],
    faqs: [
      { question: "What qualifies as an HVAC emergency?", answer: "An HVAC emergency is any system failure during extreme outdoor temperatures (over 100°F in summer or below 40°F in winter), or issues presenting immediate safety risks like smelling gas or burning electrical odors." },
      { question: "Do you charge extra for weekend or night emergency service?", answer: "We charge a standard, honest diagnostic fee for after-hours emergency dispatch. We present this clearly before sending a technician so there are no surprises." },
      { question: "Can I do anything to protect my system before you arrive?", answer: "If your AC is blowing warm air, shut it off at your thermostat immediately to prevent compressor damage. If you smell gas, exit your home, close the main gas valve if safe, and call 911." }
    ],
    localSeoTitle: "24/7 Emergency HVAC in Mesquite, NV & Virgin Valley",
    localSeoContent: "From extreme summer heat to freezing winter nights, our team is committed to keeping the families of Mesquite, NV, Bunkerville, NV, Beaver Dam, AZ, Littlefield, AZ, Scenic, AZ, and St. George, UT safe and comfortable. We are your trusted, fast-responding local HVAC partner.",
    relatedSlugs: ["ac-repair", "furnace-repair", "plumbing-repair"]
  }
};
