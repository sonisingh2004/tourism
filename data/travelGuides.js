export const TRAVEL_GUIDES = [
  {
    slug: "best-time-to-visit",
    title: "Best Time to Visit",
    eyebrow: "Seasonal Planning",
    subtitle: "Month-by-month climate comfort, wildlife openings & festival windows across Odisha",
    heroImage: "/images/coastal-beach-sunrise.jpg",
    summary:
      "Odisha welcomes travelers year-round, with each season revealing a distinct facet—from crisp winter festivals and migratory birds to dramatic monsoon waterfalls.",
    highlights: [
      { label: "Peak Travel Season", value: "October – March (15°C – 28°C)" },
      { label: "Monsoon Cascades", value: "July – September (Lush Eastern Ghats)" },
      { label: "Eco Retreat Window", value: "December – early March" },
      { label: "Sanctuary Closures", value: "Mid-June – Mid-October (Similipal & Satkosia)" },
    ],
    seasonsTable: [
      {
        season: "Winter (Oct – Feb)",
        temperature: "12°C – 27°C",
        bestFor: "Golden Triangle, Chilika birding, Similipal, Bhitarkanika, Eco Retreats, Konark Dance Festival",
        notes: "Dry sunny days and cool nights; advance hotel and wildlife permit booking recommended.",
      },
      {
        season: "Spring / Summer (Mar – Jun)",
        temperature: "24°C – 39°C",
        bestFor: "Daringbadi & Koraput hill stations, morning temple trails, Puri Ratha Jatra preparations",
        notes: "Coastal evenings remain breezy; highlands stay pleasantly mild.",
      },
      {
        season: "Monsoon (Jul – Sep)",
        temperature: "23°C – 32°C",
        bestFor: "Puri Ratha Jatra, waterfalls in Keonjhar/Koraput, emerald rice landscapes",
        notes: "Core tiger reserves close for breeding; beaches and heritage cities remain open.",
      },
    ],
    sections: [
      {
        heading: "Planning Around Wildlife & Festivals",
        body: "For wildlife enthusiasts, mid-November through February pairs open forest trails with peak migratory bird flocks at Chilika and Bhitarkanika. Cultural travelers often anchor trips around Konark Dance Festival (December 1–5) or Puri Ratha Jatra (June/July).",
      },
      {
        heading: "Packing Essentials by Season",
        body: "Pack breathable cottons and sun protection year-round, light woolens for December–January nights (especially in Daringbadi, Koraput, and Similipal), and comfortable slip-on footwear for temple visits.",
      },
    ],
    relatedGuideSlugs: ["weather-and-climate", "how-to-reach", "dos-and-donts"],
  },
  {
    slug: "weather-and-climate",
    title: "Weather & Climate",
    eyebrow: "Regional Climate Overview",
    subtitle: "Coastal humidity, plateau breezes & seasonal rainfall patterns",
    heroImage: "/images/lagoon-chilika.jpg",
    summary:
      "Spanning Bay of Bengal shores and 1,600-meter Eastern Ghats peaks, Odisha experiences three broad tropical-to-subtropical seasons.",
    highlights: [
      { label: "Coastal Belt", value: "Moderated sea breezes (Puri, Konark, Gopalpur)" },
      { label: "Southern Highlands", value: "Coolest temperatures; winter frost in Daringbadi" },
      { label: "Western Plains", value: "Warm dry winters; vibrant monsoon reservoirs" },
      { label: "Cyclone Preparedness", value: "Oct–Nov coastal weather advisories monitored" },
    ],
    seasonsTable: [
      {
        season: "East & Coast (Puri / Chilika)",
        temperature: "17°C winter / 34°C summer",
        bestFor: "Year-round beaches & winter birding",
        notes: "Evening sea breezes soften daytime warmth.",
      },
      {
        season: "Central & North (Bhubaneswar / Similipal)",
        temperature: "11°C winter / 38°C summer",
        bestFor: "Winter monument & forest safaris",
        notes: "Misty mornings inside Similipal plateau.",
      },
      {
        season: "South Highlands (Daringbadi / Koraput)",
        temperature: "5°C winter / 29°C summer",
        bestFor: "Cool retreats even in spring",
        notes: "Warm jacket required December–January.",
      },
    ],
    sections: [
      {
        heading: "Coastal vs. Highland Microclimates",
        body: "While coastal Puri stays mild through January, hill stations such as Daringbadi and Koraput drop near 5°C–8°C on winter nights—offering crisp mountain air just hours from the Bay of Bengal.",
      },
    ],
    relatedGuideSlugs: ["best-time-to-visit", "safety-guidelines", "tourist-map"],
  },
  {
    slug: "how-to-reach",
    title: "How to Reach",
    eyebrow: "Air, Rail & Highway Connectivity",
    subtitle: "Direct flights, express rail corridors & scenic coastal highways into Odisha",
    heroImage: "/images/temple-city-heritage.jpg",
    summary:
      "Anchored by Biju Patnaik International Airport in Bhubaneswar and major East Coast Railway trunk lines, Odisha connects seamlessly to every Indian metro.",
    highlights: [
      { label: "Primary Airport", value: "Bhubaneswar (BBI) — Domestic & International" },
      { label: "Regional Airports", value: "Jharsuguda (JRG), Rourkela & Jeypore" },
      { label: "Major Rail Hubs", value: "Bhubaneswar, Puri, Cuttack, Berhampur & Sambalpur" },
      { label: "Key Highways", value: "NH-16 Golden Quadrilateral & Puri–Konark Marine Drive" },
    ],
    seasonsTable: [
      {
        season: "By Air",
        temperature: "1.5 – 2.5 hrs from metros",
        bestFor: "Delhi, Mumbai, Bengaluru, Hyderabad, Kolkata, Chennai",
        notes: "BBI airport sits just 4 km from central Bhubaneswar.",
      },
      {
        season: "By Rail",
        temperature: "Vande Bharat, Rajdhani & Express",
        bestFor: "Direct trains to Puri, Bhubaneswar, Cuttack & Sambalpur",
        notes: "Scenic coastal tracks pass right beside Chilika Lagoon.",
      },
      {
        season: "By Road",
        temperature: "4- & 6-lane corridors",
        bestFor: "Odisha by Road self-drive & intercity AC coaches",
        notes: "Wayside amenities and EV charging stations along major circuits.",
      },
    ],
    sections: [
      {
        heading: "Arriving via Bhubaneswar Gateway",
        body: "From Biju Patnaik International Airport, Puri and Konark lie roughly 60–65 km south via smooth four-lane highways, making weekend and multi-week loops equally straightforward.",
      },
    ],
    relatedGuideSlugs: ["getting-around", "tourist-map", "best-time-to-visit"],
  },
  {
    slug: "getting-around",
    title: "Getting Around",
    eyebrow: "Local Mobility & Intercity Transit",
    subtitle: "Mo Bus AC coaches, registered tourist cabs, ferries & boat jetties",
    heroImage: "/images/hero-sun-temple.jpg",
    summary:
      "Move smoothly between temples, lagoons, and forests using modern urban AC transit, chauffeur-driven tourist cabs, and authorized lagoon ferries.",
    highlights: [
      { label: "Urban AC Transit", value: "CRUT Mo Bus across Bhubaneswar, Puri & Cuttack" },
      { label: "Intercity Coaches", value: "OSRTC & private Volvo buses on major corridors" },
      { label: "Lagoon & Delta Boats", value: "Authorized boats at Satapada, Barkul & Khola" },
      { label: "Self-Drive & Cabs", value: "App-based cabs & OTDC-approved tour vehicles" },
    ],
    sections: [
      {
        heading: "Golden Triangle & Regional Transfers",
        body: "Frequent AC electric and diesel buses link Bhubaneswar Airport directly with Puri and Konark. For multi-stop circuits such as Raghurajpur, Pipili, and Dhauli, booking a full-day licensed tourist cab offers maximum flexibility.",
      },
      {
        heading: "Waterway & Sanctuary Transfers",
        body: "Always board government-registered boats displaying tariff boards and life-jacket availability at Chilika (Satapada, Barkul, Mangalajodi) and Bhitarkanika (Khola, Gupti).",
      },
    ],
    relatedGuideSlugs: ["how-to-reach", "tourist-map", "safety-guidelines"],
  },
  {
    slug: "currency-information",
    title: "Currency Information",
    eyebrow: "Payments, ATMs & Forex",
    subtitle: "Indian Rupee (INR) guidance, digital UPI convenience & cash tips for rural trails",
    heroImage: "/images/crafts-handloom.jpg",
    summary:
      "Major cities and hotels widely accept cards and UPI payments, while carrying moderate Indian Rupee cash ensures effortless purchases at craft haats and forest gates.",
    highlights: [
      { label: "Official Currency", value: "Indian Rupee (INR / ₹)" },
      { label: "Digital Payments", value: "UPI, Visa & Mastercard accepted across cities" },
      { label: "Forex Exchange", value: "Available at BBI Airport, major banks & Bhubaneswar hubs" },
      { label: "Rural Cash Tip", value: "Carry ₹50–₹500 notes for tribal haats & boat jetties" },
    ],
    sections: [
      {
        heading: "Digital Payments & International Travelers",
        body: "International visitors arriving at major airports can activate UPI One World wallets or withdraw INR from widely distributed ATMs in Bhubaneswar, Puri, Cuttack, Sambalpur, and Berhampur.",
      },
    ],
    relatedGuideSlugs: ["best-time-to-visit", "dos-and-donts"],
  },
  {
    slug: "tourist-map",
    title: "Tourist Map & Circuit Planner",
    eyebrow: "Interactive Regional Explorer",
    subtitle: "Visualize Odisha's five tourism regions, major circuits & travel distances",
    heroImage: "/images/lagoon-chilika.jpg",
    isMapPage: true,
    summary:
      "Explore flagship monuments, national parks, beaches, and highland retreats across Odisha's five geographic tourism zones.",
    highlights: [
      { label: "Golden Triangle", value: "Bhubaneswar – Puri – Konark (165 km loop)" },
      { label: "Diamond Triangle", value: "Ratnagiri – Lalitgiri – Udayagiri" },
      { label: "Coastal Eco Circuit", value: "Chilika – Gopalpur – Bhitarkanika" },
      { label: "Highland Circuit", value: "Daringbadi – Koraput – Deomali" },
    ],
    sections: [
      {
        heading: "Distance Matrix from Bhubaneswar",
        body: "Puri (60 km / 1.5 hrs), Konark (65 km / 1.5 hrs), Chilika Barkul (100 km / 2 hrs), Ratnagiri (95 km / 2.5 hrs), Satkosia (150 km / 3.5 hrs), Bhitarkanika (145 km / 3.5 hrs), Daringbadi (250 km / 6 hrs), Similipal (270 km / 5.5 hrs).",
      },
    ],
    relatedGuideSlugs: ["how-to-reach", "getting-around", "best-time-to-visit"],
  },
  {
    slug: "dos-and-donts",
    title: "Do's & Don'ts",
    eyebrow: "Visitor Etiquette",
    subtitle: "Cultural respect, temple customs & nature preservation tips",
    heroImage: "/images/temple-city-heritage.jpg",
    summary:
      "Thoughtful travel habits keep Odisha's living shrines, artisan neighborhoods, and fragile wetlands welcoming for generations.",
    highlights: [
      { label: "Temple Dress Code", value: "Modest attire covering shoulders & knees" },
      { label: "Photography", value: "Ask permission before photographing people or rituals" },
      { label: "Plastic-Free Zones", value: "Avoid single-use plastic in beaches & sanctuaries" },
      { label: "Licensed Guides", value: "Engage certified tourism guides & registered boats" },
    ],
    sections: [
      {
        heading: "Do's for Respectful Exploration",
        body: "Remove footwear at marked temple stands, follow local sanctuary silence rules on boat safaris, support authentic artisans directly at cooperative hubs, and carry reusable water bottles.",
      },
      {
        heading: "Don'ts to Keep in Mind",
        body: "Do not touch delicate heritage carvings, feed wild animals in sanctuaries, bring drones into protected monuments without DGCA/ASI clearance, or swim in unmonitored deep-current beach zones.",
      },
    ],
    relatedGuideSlugs: ["responsible-tourism", "safety-guidelines"],
  },
  {
    slug: "responsible-tourism",
    title: "Responsible Tourism",
    eyebrow: "Sustainable Travel Charter",
    subtitle: "Supporting community livelihoods, coastal habitats & living craft heritage",
    heroImage: "/images/wildlife-mangrove.jpg",
    summary:
      "Every stay at a community-managed Nature Camp or purchase from a village handloom loom directly strengthens rural conservation and cultural continuity.",
    highlights: [
      { label: "Zero-Plastic Trails", value: "Carry reusable bottles across parks & Blue Flag beaches" },
      { label: "Fair Artisan Trade", value: "Buy GI-tagged crafts directly from weavers & painters" },
      { label: "Wildlife Distance", value: "Respect olive ridley nesting buffers & dolphin zones" },
    ],
    sections: [
      {
        heading: "Leave Only Footprints Along Coast & Forest",
        body: "From Gahirmatha's olive ridley rookeries to Mangalajodi's birding marshes, Odisha's conservation milestones depend on mindful low-noise, zero-litter travel.",
      },
    ],
    relatedGuideSlugs: ["dos-and-donts", "safety-guidelines"],
  },
  {
    slug: "safety-guidelines",
    title: "Safety Guidelines",
    eyebrow: "Traveler Security & Emergency Support",
    subtitle: "24x7 tourism helpline, beach lifeguard zones & sanctuary advisories",
    heroImage: "/images/coastal-beach-sunrise.jpg",
    summary:
      "Travel with confidence using official tourism assistance counters, Blue Flag lifeguard flags, and registered transit services.",
    highlights: [
      { label: "Travel Helpline", value: "+91 93383 82999 / +0674 2727999" },
      { label: "Emergency Police / Fire / Med", value: "112 (Unified Emergency Response)" },
      { label: "Marine Safety", value: "Swim only inside flagged lifeguard corridors" },
      { label: "Boat Safety", value: "Always wear life jackets on Chilika & river safaris" },
    ],
    sections: [
      {
        heading: "Coastal, Forest & Transit Safety",
        body: "Heed red warning flags during high monsoon swells along Puri and Gopalpur beaches. On forest safaris in Similipal or Satkosia, stay inside designated vehicles and camps after dusk.",
      },
    ],
    relatedGuideSlugs: ["dos-and-donts", "responsible-tourism"],
  },
];

export const TOURIST_SERVICES = [
  {
    slug: "tourist-offices",
    title: "Tourist Offices & Information Counters",
    eyebrow: "Official Visitor Assistance",
    subtitle: "State & district tourism facilitation desks at airports, stations & heritage hubs",
    heroImage: "/images/temple-city-heritage.jpg",
    intro:
      "Dedicated Odisha Vacations & regional tourist reception desks across major transit gateways provide circuit maps, tour assistance, and hospitality support.",
    cards: [
      {
        name: "Odisha Vacations — Head Office (Chandrasekharpur)",
        detail:
          "Plot No - 308C, 2nd Floor, Upper ICICI Bank, Mahanee Complex, Bhubaneswar 751016",
        contact: "+91 93383 82999",
      },
      {
        name: "Odisha Vacations — Corporate Office (Patia)",
        detail:
          "L/62, Nandan Enclave, Nandan Vihar, Patia, Bhubaneswar, Odisha 751024",
        contact: "+0674 2727999",
      },
      {
        name: "Puri Tourist Reception Centre",
        detail: "Station Road, Near Gundicha / Chakratirtha, Puri",
        contact: "+91-6752-222664",
      },
      {
        name: "Konark Tourist Office",
        detail: "Near Sun Temple Complex, Konark",
        contact: "+91-6758-236821",
      },
    ],
  },
  {
    slug: "tour-operators",
    title: "Registered Tour Operators",
    eyebrow: "Recognized Travel Partners",
    subtitle: "Department-recognized agencies for heritage, wildlife & tribal circuits",
    heroImage: "/images/hero-sun-temple.jpg",
    intro:
      "Choose registered destination management companies and specialized naturalists experienced in wildlife permits, Eastern Ghats logistics, and multilingual guiding.",
    cards: [
      {
        name: "Odisha Vacations Custom Tours Desk",
        detail: "Daily Golden Triangle, Chilika, Tribal & Wildlife Package Tours",
        contact: "odishavacations.com",
      },
      {
        name: "Coastal & Heritage Circuit Specialists",
        detail: "Bhubaneswar, Puri, Konark & Diamond Triangle curated tours",
        contact: "Verified List at Reception Desks",
      },
      {
        name: "Ecotourism & Wildlife Guides",
        detail: "Licensed naturalists for Similipal, Bhitarkanika & Satkosia",
        contact: "ecotourodisha.com",
      },
      {
        name: "Highland & Indigenous Cultural Guides",
        detail: "Community-partnered Eastern Ghats routes in Koraput & Rayagada",
        contact: "District Tourism Office Koraput",
      },
    ],
  },
  {
    slug: "hospitals",
    title: "Hospitals & Medical Facilities",
    eyebrow: "Healthcare & Emergency Care",
    subtitle: "Major tertiary hospitals and district medical centers across tourist corridors",
    heroImage: "/images/eco-retreat-camp.jpg",
    intro:
      "Travelers across Bhubaneswar, Cuttack, Puri, Sambalpur, Berhampur, and Rourkela have access to multi-specialty public and private healthcare institutions.",
    cards: [
      {
        name: "AIIMS Bhubaneswar",
        detail: "Sijua, Patrapada, Bhubaneswar — 24x7 Trauma & Emergency",
        contact: "Emergency: 112 / +91-674-2476789",
      },
      {
        name: "SCB Medical College & Hospital",
        detail: "Mangalabag, Cuttack — Premier State Tertiary Hospital",
        contact: "+91-671-2414359",
      },
      {
        name: "District Headquarters Hospital, Puri",
        detail: "Grand Road Corridor, Puri — 24x7 Visitor Medical Unit",
        contact: "+91-6752-222062",
      },
      {
        name: "MKCG Medical College & Hospital",
        detail: "Berhampur (Near Gopalpur & Southern Chilika)",
        contact: "+91-680-2292746",
      },
    ],
  },
  {
    slug: "tourist-assistance",
    title: "Tourist Assistance & Helplines",
    eyebrow: "24x7 Support Services",
    subtitle: "Dedicated toll-free helpline, tourist police units & digital grievance desks",
    heroImage: "/images/coastal-beach-sunrise.jpg",
    intro:
      "Whether verifying permit timings, recovering lost property, or requesting immediate roadside assistance, state tourist support teams respond round the clock.",
    cards: [
      {
        name: "Odisha Vacations Travel Helpline",
        detail: "Dedicated tour planning, booking & assistance desk",
        contact: "+91 93383 82999",
      },
      {
        name: "Unified Emergency Services",
        detail: "Police, Ambulance & Fire Services statewide",
        contact: "Dial 112",
      },
      {
        name: "Tourist Police Counters",
        detail: "Dedicated hospitality-trained officers at Puri Beach & Konark",
        contact: "On-site Kiosks",
      },
      {
        name: "Coastal Lifeguard & Rescue Network",
        detail: "Flagged patrolled zones at Puri Golden Beach & Chandrabhaga",
        contact: "Sunrise – Sunset Patrols",
      },
    ],
  },
  {
    slug: "wayside-amenities",
    title: "Wayside Amenities",
    eyebrow: "Highway Comfort Stops",
    subtitle: "Clean restrooms, regional cafés, EV charging & tourist rest plazas",
    heroImage: "/images/lagoon-chilika.jpg",
    intro:
      "Odisha's highway network features dedicated Tourism Wayside Amenities (TWAs) along NH-16, Marine Drive, and scenic ghat routes for comfortable road trips.",
    cards: [
      {
        name: "Konark – Puri Marine Drive Plaza",
        detail: "Clean restrooms, craft kiosks, shaded parking & café",
        contact: "Open Daily 7 AM – 9 PM",
      },
      {
        name: "Chilika (Rambha / Barkul) Highway Stop",
        detail: "Refreshments, lagoon viewpoint & tourist facilitation desk",
        contact: "NH-16 Corridor",
      },
      {
        name: "Daringbadi & Ghat Rest Plazas",
        detail: "Scenic overlooks, coffee counters & clean washrooms",
        contact: "Kandhamal Road Corridor",
      },
      {
        name: "Sambalpur – Hirakud Rest Hub",
        detail: "Regional snacks, parking & visitor information",
        contact: "NH-53 Corridor",
      },
    ],
  },
];

export function getTravelGuideBySlug(slug) {
  return TRAVEL_GUIDES.find((g) => g.slug === slug);
}

export function getTouristServiceBySlug(slug) {
  return TOURIST_SERVICES.find((s) => s.slug === slug);
}
