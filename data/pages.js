export const INFO_PAGES = {
  about: {
    slug: "about",
    title: "About Odisha Tourism",
    eyebrow: "Department of Tourism, Government of Odisha",
    subtitle:
      "Showcasing India's Best Kept Secret through heritage conservation, community ecotourism, and world-class visitor hospitality.",
    heroImage: "/images/hero-sun-temple.jpg",
    sections: [
      {
        heading: "Custodians of Living Heritage",
        body: "Situated along India's scenic eastern seaboard, Odisha unites 2,000 years of architectural mastery with lush Eastern Ghats rainforests and vibrant indigenous cultures. The Department of Tourism works alongside heritage conservation agencies, local communities, and hospitality partners to curate authentic, sustainable travel experiences.",
      },
      {
        heading: "Key Strategic Pillars",
        body: "From upgrading Blue Flag certified coastlines and seasonal Eco Retreats to supporting Raghurajpur's Pattachitra artists and Mangalajodi's conservation boatmen, tourism development in Odisha places environmental stewardship and community prosperity at the forefront.",
      },
    ],
    stats: [
      { label: "Coastline", value: "485 km" },
      { label: "Districts", value: "30" },
      { label: "Wildlife Sanctuaries", value: "19+" },
      { label: "Indigenous Communities", value: "62" },
    ],
  },
  "vision-and-mission": {
    slug: "vision-and-mission",
    title: "Vision & Mission",
    eyebrow: "Strategic Roadmap",
    subtitle: "Positioning Odisha as a premier global destination for responsible cultural, coastal, and nature travel.",
    heroImage: "/images/lagoon-chilika.jpg",
    sections: [
      {
        heading: "Our Vision",
        body: "To establish Odisha globally as an iconic, sustainable year-round destination celebrated for timeless heritage monuments, pristine ecosystems, sporting excellence, and warm hospitality.",
      },
      {
        heading: "Our Mission",
        body: "Develop world-class visitor infrastructure while safeguarding biodiversity and cultural integrity; empower rural youth, women's self-help groups, and master artisans through inclusive tourism livelihoods; and streamline trip planning through transparent digital platforms.",
      },
    ],
    stats: [
      { label: "Focus Areas", value: "5 Tourism Regions" },
      { label: "Eco Model", value: "Community-Led" },
      { label: "Hospitality", value: "Zero-Plastic Trails" },
      { label: "Heritage", value: "UNESCO & ASI Circuits" },
    ],
  },
  "tourism-policy": {
    slug: "tourism-policy",
    title: "Odisha Tourism Policy",
    eyebrow: "Policy & Investment Framework",
    subtitle: "Incentivizing sustainable resorts, heritage restoration, caravan parks, and experiential circuits.",
    heroImage: "/images/eco-retreat-camp.jpg",
    sections: [
      {
        heading: "Enabling Sustainable Hospitality",
        body: "The Odisha Tourism Policy fosters high-quality accommodations—from boutique heritage palaces and eco-resorts to houseboats, caravan parks, and wellness retreats—backed by streamlined single-window facilitation.",
      },
      {
        heading: "Priority Tourism Segments",
        body: "Special focus incentives support ecotourism nature camps, coastal water sports, rural craft homestays, MICE convention facilities, and culinary/cultural experiential venues.",
      },
    ],
    stats: [
      { label: "Single Window", value: "GO-SWIFT Portal" },
      { label: "Priority Zones", value: "Coastal & Highlands" },
      { label: "Green Focus", value: "Eco-Certified Builds" },
      { label: "Heritage Reuse", value: "Palaces & Mansions" },
    ],
  },
  guidelines: {
    slug: "guidelines",
    title: "Institutional & Visitor Guidelines",
    eyebrow: "Standards & Compliance",
    subtitle: "Guidelines for tour operators, homestay hosts, film shoots, and eco-sensitive travelers.",
    heroImage: "/images/temple-city-heritage.jpg",
    sections: [
      {
        heading: "Homestay & Operator Registration",
        body: "Hospitality units, local tour operators, and heritage guides operating within Odisha Tourism circuits adhere to transparent safety, hygiene, and pricing display standards.",
      },
      {
        heading: "Monument & Sanctuary Filming",
        body: "Commercial photography and aerial filming across protected monuments or wildlife reserves require prior clearances from ASI, State Archaeology, and the Wildlife Wing of the Forest Department.",
      },
    ],
    stats: [
      { label: "Safety Standard", value: "Verified Operators" },
      { label: "Coastal Care", value: "CRZ Compliant" },
      { label: "Wildlife Ethics", value: "Zero Disturbance" },
      { label: "Visitor Desk", value: "1800-208-1414" },
    ],
  },
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    eyebrow: "Portal Governance",
    subtitle: "How visitor preferences and inquiry details are handled on this portal.",
    heroImage: "/images/temple-city-heritage.jpg",
    sections: [
      {
        heading: "Information Collection",
        body: "This informational tourism portal allows visitors to browse destinations, events, travel guides, and accommodation listings without mandatory registration. Newsletter or contact form inputs presented in the interface operate strictly as client-side previews in this frontend showcase.",
      },
      {
        heading: "External Reservation Portals",
        body: "Links routing to external booking engines (such as bookodisha.com or ecotourodisha.com) are governed by their respective official privacy notices and terms of service.",
      },
    ],
  },
  disclaimer: {
    slug: "disclaimer",
    title: "Disclaimer",
    eyebrow: "Portal Notice",
    subtitle: "Important advisory regarding schedules, monument timings, and sample portal data.",
    heroImage: "/images/coastal-beach-sunrise.jpg",
    sections: [
      {
        heading: "General Travel Information",
        body: "Monument hours, sanctuary entry windows, seasonal Eco Retreat dates, and tariff estimates presented across this portal are curated for itinerary inspiration and planning reference. Visitors are advised to verify live permit availability and weather advisories ahead of departure.",
      },
      {
        heading: "Frontend Architecture Notice",
        body: "This application is an independent frontend recreation of a state tourism portal built with reusable data-driven Next.js templates; booking CTAs, login UI, and form confirmations represent client-side interface flows.",
      },
    ],
  },
};

export const CONTACT_INFO = {
  title: "Contact Us",
  eyebrow: "Visitor Support & Department Desk",
  subtitle: "Reach our travel facilitation desks, regional tourist offices, or toll-free helpline.",
  heroImage: "/images/temple-city-heritage.jpg",
  headquarters: {
    name: "Department of Tourism, Government of Odisha",
    address: "Paryatan Bhawan, Lewis Road, Bhubaneswar – 751014, Odisha, India",
    helpline: "1800-208-1414 (Toll-Free)",
    phone: "+91-674-2432177",
    email: "info@odishatourism.example",
    hours: "Monday – Saturday, 10:00 AM – 5:30 PM IST",
  },
  regionalDesks: [
    { city: "Bhubaneswar Airport Desk", detail: "Arrival Hall, BBI Airport", phone: "1800-208-1414" },
    { city: "Puri Regional Office", detail: "Station Road, Puri", phone: "+91-6752-222664" },
    { city: "Sambalpur Regional Office", detail: "Panthanivas Complex, Sambalpur", phone: "+91-663-2411282" },
    { city: "Koraput Regional Office", detail: "District Tourism Desk, Koraput", phone: "+91-6852-250318" },
  ],
};
