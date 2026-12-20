export const SITE_BRAND = {
  name: "Odisha Vacations",
  legalName: "Odisha Vacations Services Pvt. Ltd.",
  tagline: "India's Best Kept Secret",
  department: "Odisha Vacations Services Pvt. Ltd.",
  helpline: "+91 93383 82999",
  landline: "+0674 2727999",
  email: "booking@odishavacations.com",
  headOffice:
    "Plot No - 308C, 2nd Floor, Upper ICICI Bank, Mahanee Complex, Chandrasekharpur, Bhubaneswar, Odisha 751016",
  corporateOffice:
    "L/62, Nandan Enclave, Nandan Vihar, Patia, Bhubaneswar, Odisha 751024",
  bookNowUrl: "https://www.odishavacations.com/",
  bookNowLabel: "Book Now",
  planJourneyHref: "/contact",
  languages: [
    { code: "en", label: "English", native: "English" },
    { code: "or", label: "Odia", native: "ଓଡ଼ିଆ" },
    { code: "hi", label: "Hindi", native: "हिन्दी" },
  ],
  socialLinks: [
    { name: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
    { name: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
    { name: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
    { name: "x", label: "X", href: "https://x.com/" },
  ],
};

export const HEADER_NAV = [
  {
    id: "discover",
    label: "Discover",
    href: "/destinations",
    featured: {
      eyebrow: "Timeless Heritage & Wild Landscapes",
      title: "Explore India's Best Kept Secret",
      description:
        "From 13th-century Kalinga stone marvels and sacred coastal shrines to Asia's largest brackish lagoon.",
      ctaLabel: "Destination Overview",
      ctaHref: "/destinations",
      image: "/images/hero-sun-temple.jpg",
    },
    columns: [
      {
        heading: "Curated Discovery",
        links: [
          {
            label: "Destination Overview",
            href: "/destinations",
            description: "Complete showcase of heritage, coastal & nature icons",
          },
          {
            label: "Iconic Destinations",
            href: "/discover/iconic-destinations",
            description: "UNESCO sites, golden triangles & signature landmarks",
          },
          {
            label: "Heritage & Architecture",
            href: "/discover/heritage-and-architecture",
            description: "Kalinga temples, Buddhist stupas & rock-cut caves",
          },
          {
            label: "Spiritual & Religious Destinations",
            href: "/discover/spiritual-and-religious",
            description: "Sacred pilgrimage trails and living temple traditions",
          },
        ],
      },
      {
        heading: "Nature & Living Culture",
        links: [
          {
            label: "Wildlife & Nature",
            href: "/discover/wildlife-and-nature",
            description: "Mangroves, biosphere reserves, wetlands & waterfalls",
          },
          {
            label: "Beaches & Coastal Experiences",
            href: "/discover/beaches-and-coastal",
            description: "Blue Flag shores, estuaries & tranquil Bay of Bengal coves",
          },
          {
            label: "Tribal Culture",
            href: "/discover/tribal-culture",
            description: "Indigenous communities, haats & Eastern Ghats valleys",
          },
          {
            label: "Arts, Crafts & Handloom",
            href: "/discover/arts-crafts-and-handloom",
            description: "Pattachitra scrolls, Sambalpuri ikat & silver filigree",
          },
        ],
      },
    ],
  },
  {
    id: "destinations",
    label: "Destinations",
    href: "/destinations",
    featured: {
      eyebrow: "Eight Places, One Unforgettable State",
      title: "From Konark's Stone Chariot to Koraput's Highlands",
      description:
        "Sacred coastlines, mangrove deltas, misty pine valleys and handloom towns—discover the places that define Odisha.",
      ctaLabel: "Explore All Destinations",
      ctaHref: "/destinations",
      image: "/images/coastal-beach-sunrise.jpg",
    },
    columns: [
      {
        heading: "Signature Destinations",
        links: [
          {
            label: "Puri",
            href: "/destinations/puri-golden-beach-jagannath",
            description: "Jagannath Temple, Golden Beach & sacred coast",
          },
          {
            label: "Konark",
            href: "/destinations/konark-sun-temple",
            description: "UNESCO Sun Temple & Chandrabhaga shoreline",
          },
          {
            label: "Chilika Lake",
            href: "/destinations/chilika-lake",
            description: "Dolphins, islands & winter migratory birds",
          },
          {
            label: "Bhitarkanika",
            href: "/destinations/bhitarkanika-national-park",
            description: "Mangrove creeks & estuarine wildlife",
          },
        ],
      },
      {
        heading: "Hills, Forests & Heritage",
        links: [
          {
            label: "Daringbadi",
            href: "/destinations/daringbadi-hill-station",
            description: "Pine ridges & the Kashmir of Odisha",
          },
          {
            label: "Similipal",
            href: "/destinations/similipal-biosphere-reserve",
            description: "Tiger reserve & thundering waterfalls",
          },
          {
            label: "Koraput",
            href: "/destinations/koraput-deomali",
            description: "Deomali Peak, coffee hills & tribal culture",
          },
          {
            label: "Sambalpur",
            href: "/destinations/debrigarh-hirakud",
            description: "Sambalpuri ikat & Hirakud reservoir",
          },
        ],
      },
      {
        heading: "Explore by Region",
        links: [
          { label: "East Odisha", href: "/regions/east" },
          { label: "Central Odisha", href: "/regions/central" },
          { label: "North Odisha", href: "/regions/north" },
          { label: "West Odisha", href: "/regions/west" },
          { label: "South Odisha", href: "/regions/south" },
          { label: "All Tourist Places", href: "/tourist-places" },
        ],
      },
    ],
  },
  {
    id: "experiences",
    label: "Experiences",
    href: "/experiences",
    featured: {
      eyebrow: "Immersive Journeys",
      title: "Feel the Rhythm of Living Traditions",
      description:
        "Savor temple gastronomy, glamp beside pristine estuaries, and witness classical Odissi under starry temple skies.",
      ctaLabel: "All Experiences",
      ctaHref: "/experiences",
      image: "/images/dance-festival.jpg",
    },
    columns: [
      {
        heading: "Culture & Heritage",
        links: [
          {
            label: "Festivals & Celebrations",
            href: "/experiences/festivals-and-celebrations",
            description: "Ratha Jatra, Konark Dance Festival & seasonal fairs",
          },
          {
            label: "Food & Cuisine",
            href: "/experiences/food-and-cuisine",
            description: "Temple Mahaprasad, seafood trails & Chhena Poda",
          },
          {
            label: "Culture, Music & Dance",
            href: "/experiences/culture-music-and-dance",
            description: "Odissi, Gotipua, Chhau & classical ragas",
          },
          {
            label: "Guided Walks",
            href: "/experiences/guided-walks",
            description: "Ekamra heritage walks & artisan village trails",
          },
        ],
      },
      {
        heading: "Outdoors & Community",
        links: [
          {
            label: "Ecotourism",
            href: "/experiences/ecotourism",
            description: "Community-run nature camps & forest sanctuaries",
          },
          {
            label: "Village & Rural Tourism",
            href: "/experiences/village-and-rural-tourism",
            description: "Raghurajpur craft village & homestay hospitality",
          },
          {
            label: "Adventure & Outdoors",
            href: "/experiences/adventure-and-outdoors",
            description: "Trekking, kayaking, parasailing & gorge camping",
          },
          {
            label: "Sports Tourism",
            href: "/experiences/sports-tourism",
            description: "International hockey arenas, marathons & coastal sports",
          },
        ],
      },
    ],
  },
  {
    id: "plan",
    label: "Travel Guide",
    href: "/travel-guides/best-time-to-visit",
    featured: {
      eyebrow: "Seamless Travel Planning",
      title: "Five Distinct Regions, One Effortless Journey",
      description:
        "Browse regional circuits, verified stays, climate calendars, and official visitor services across all 30 districts.",
      ctaLabel: "Explore Tourist Map",
      ctaHref: "/travel-guides/tourist-map",
      image: "/images/eco-retreat-camp.jpg",
    },
    columns: [
      {
        heading: "Where to Go",
        links: [
          { label: "East Region", href: "/regions/east" },
          { label: "Central Region", href: "/regions/central" },
          { label: "North Region", href: "/regions/north" },
          { label: "West Region", href: "/regions/west" },
          { label: "South Region", href: "/regions/south" },
          { label: "All Destinations", href: "/destinations" },
          { label: "Tourist Places", href: "/tourist-places" },
        ],
      },
      {
        heading: "Travel Essentials",
        links: [
          { label: "Best Time to Visit", href: "/travel-guides/best-time-to-visit" },
          { label: "Weather & Climate", href: "/travel-guides/weather-and-climate" },
          { label: "How to Reach", href: "/travel-guides/how-to-reach" },
          { label: "Getting Around", href: "/travel-guides/getting-around" },
          { label: "Currency Information", href: "/travel-guides/currency-information" },
          { label: "Tourist Map", href: "/travel-guides/tourist-map" },
        ],
      },
      {
        heading: "Accommodation",
        links: [
          { label: "All Stays", href: "/accommodation" },
          { label: "Hotels", href: "/accommodation/hotels" },
          { label: "Resorts", href: "/accommodation/resorts" },
          { label: "Nature Camps", href: "/accommodation/nature-camps" },
          { label: "Heritage Properties", href: "/accommodation/heritage-properties" },
        ],
      },
      {
        heading: "Services & Guidelines",
        links: [
          { label: "Tourist Offices", href: "/tourist-services/tourist-offices" },
          { label: "Tour Operators", href: "/tourist-services/tour-operators" },
          { label: "Hospitals", href: "/tourist-services/hospitals" },
          { label: "Tourist Assistance", href: "/tourist-services/tourist-assistance" },
          { label: "Wayside Amenities", href: "/tourist-services/wayside-amenities" },
          { label: "Do's & Don'ts", href: "/travel-guides/dos-and-donts" },
          { label: "Responsible Tourism", href: "/travel-guides/responsible-tourism" },
          { label: "Safety Guidelines", href: "/travel-guides/safety-guidelines" },
        ],
      },
    ],
  },
  {
    id: "events",
    label: "Events",
    href: "/events",
    featured: {
      eyebrow: "Culture & Celebrations",
      title: "Festivals That Animate Every Season",
      description:
        "Sacred chariot processions, open-air classical dance, riverfront fairs and winter glamping across Odisha.",
      ctaLabel: "All Events & Festivals",
      ctaHref: "/events",
      image: "/images/rath-festival.jpg",
    },
    columns: [
      {
        heading: "Festivals & Events",
        links: [
          {
            label: "All Events & Festivals",
            href: "/events",
            description: "Complete cultural calendar across Odisha",
          },
          {
            label: "Jagannath Ratha Jatra",
            href: "/events/puri-ratha-jatra",
            description: "Puri's grand chariot procession on Bada Danda",
          },
          {
            label: "Konark Dance Festival",
            href: "/events/konark-dance-festival",
            description: "Classical dance & sand art before the Sun Temple",
          },
          {
            label: "Bali Jatra",
            href: "/events/bali-jatra-cuttack",
            description: "Cuttack's historic Mahanadi riverfront fair",
          },
          {
            label: "Nuakhai",
            href: "/events/nuakhai-harvest-festival",
            description: "Western Odisha's beloved harvest festival",
          },
          {
            label: "Magha Saptami",
            href: "/events/magha-saptami-chandrabhaga",
            description: "Sacred winter sunrise at Chandrabhaga",
          },
        ],
      },
      {
        heading: "Visual Media & Stories",
        links: [
          {
            label: "Photo Gallery",
            href: "/media/photo-gallery",
            description: "High-resolution collections across monuments & wilds",
          },
          {
            label: "Video Gallery",
            href: "/media/video-gallery",
            description: "Destination films, aerial reels & cultural features",
          },
          {
            label: "Travel Stories",
            href: "/media/travel-stories",
            description: "First-person journeys through coastal & highland trails",
          },
          {
            label: "Blogs & Field Notes",
            href: "/blogs",
            description: "Editorial guides on food, craft, wildlife & architecture",
          },
          {
            label: "Newsletter",
            href: "/media/newsletter",
            description: "Seasonal dispatches, new circuits & policy alerts",
          },
          {
            label: "Brochures",
            href: "/media/brochures",
            description: "Downloadable circuit maps & heritage pocket guides",
          },
        ],
      },
    ],
  },
  {
    id: "about",
    label: "About Us",
    href: "/about",
    featured: {
      eyebrow: "About Odisha Vacations",
      title: "Odisha Vacations Services Pvt. Ltd.",
      description:
        "Committed to sustainable heritage preservation, curated Odisha tour packages, and world-class visitor hospitality.",
      ctaLabel: "About Us",
      ctaHref: "/about",
      image: "/images/temple-city-heritage.jpg",
    },
    columns: [
      {
        heading: "Organization & Policy",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Vision & Mission", href: "/about/vision-and-mission" },
          { label: "Tourism Policy", href: "/about/tourism-policy" },
          { label: "Guidelines", href: "/about/guidelines" },
        ],
      },
      {
        heading: "Support & Legal",
        links: [
          { label: "Contact Us", href: "/contact" },
          { label: "FAQs", href: "/faqs" },
          { label: "Sitemap", href: "/site-map" },
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Disclaimer", href: "/disclaimer" },
        ],
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "All Destinations", href: "/destinations" },
      { label: "Iconic Destinations", href: "/discover/iconic-destinations" },
      { label: "Heritage & Architecture", href: "/discover/heritage-and-architecture" },
      { label: "Wildlife & Nature", href: "/discover/wildlife-and-nature" },
      { label: "Beaches & Coastal", href: "/discover/beaches-and-coastal" },
      { label: "Arts, Crafts & Handloom", href: "/discover/arts-crafts-and-handloom" },
    ],
  },
  {
    title: "Experiences",
    links: [
      { label: "Festivals & Celebrations", href: "/experiences/festivals-and-celebrations" },
      { label: "Food & Cuisine", href: "/experiences/food-and-cuisine" },
      { label: "Ecotourism", href: "/experiences/ecotourism" },
      { label: "Village & Rural Tourism", href: "/experiences/village-and-rural-tourism" },
      { label: "Adventure & Outdoors", href: "/experiences/adventure-and-outdoors" },
      { label: "Culture, Music & Dance", href: "/experiences/culture-music-and-dance" },
    ],
  },
  {
    title: "Travel Resources",
    links: [
      { label: "Best Time to Visit", href: "/travel-guides/best-time-to-visit" },
      { label: "How to Reach", href: "/travel-guides/how-to-reach" },
      { label: "Tourist Map", href: "/travel-guides/tourist-map" },
      { label: "Accommodation", href: "/accommodation" },
      { label: "Tourist Offices", href: "/tourist-services/tourist-offices" },
      { label: "Safety Guidelines", href: "/travel-guides/safety-guidelines" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Events & Festivals", href: "/events" },
      { label: "Photo Gallery", href: "/media/photo-gallery" },
      { label: "Travel Stories", href: "/media/travel-stories" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "Sitemap", href: "/site-map" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Guidelines", href: "/about/guidelines" },
];
