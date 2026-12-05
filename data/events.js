export const EVENT_CATEGORIES = [
  { id: "all", label: "All Events" },
  { id: "culture", label: "Dance & Music" },
  { id: "festival", label: "Sacred Festivals" },
  { id: "ecotourism", label: "Eco & Nature" },
  { id: "crafts", label: "Crafts & Fairs" },
];

export const EVENTS = [
  {
    slug: "konark-dance-festival",
    title: "Konark Dance & Sand Art Festival",
    category: "culture",
    categoryLabel: "Dance & Music",
    dateRange: "December 1 – December 5",
    month: "December",
    location: "Konark Natya Mandap & Chandrabhaga Beach, Puri",
    featured: true,
    image: "/images/dance-festival.jpg",
    shortDescription:
      "Five magical evenings of classical Indian dance staged before the illuminated Konark Sun Temple alongside the International Sand Art Festival.",
    overview:
      "Held every December since 1986, the Konark Dance Festival brings celebrated classical ensembles of Odissi, Bharatanatyam, Kuchipudi, Mohiniyattam, and Kathak to an open-air stone amphitheatre facing the UNESCO Sun Temple. Simultaneously at nearby Chandrabhaga Beach, international sculptors transform golden sands into monumental themed installations.",
    highlights: [
      "Open-air classical dance performances under starlight at Konark Natya Mandap",
      "International Sand Art Festival at Chandrabhaga Beach (3 km away)",
      "Craft Bazaar showcasing handloom weavers and Pattachitra artisans",
      "Convenient shuttle transfers and festival passes via Bhubaneswar & Puri",
    ],
    schedule: [
      { time: "10:00 AM – 6:00 PM", activity: "International Sand Art Exhibition at Chandrabhaga Beach" },
      { time: "5:30 PM – 8:30 PM", activity: "Classical Dance Recitals at Konark Open-Air Amphitheatre" },
      { time: "4:00 PM – 9:30 PM", activity: "Handicraft & Regional Food Mela Grounds" },
    ],
  },
  {
    slug: "eco-retreat-odisha",
    title: "Eco Retreat Odisha — Glamping Season",
    category: "ecotourism",
    categoryLabel: "Eco & Nature",
    dateRange: "December 15 – March 15",
    month: "Dec – Mar",
    location: "Konark, Puri, Satkosia, Bhitarkanika, Daringbadi, Hirakud & Sonapur",
    featured: true,
    image: "/images/eco-retreat-camp.jpg",
    shortDescription:
      "Seasonal luxury sustainable glamping across seven dramatic coastal, river gorge, mangrove, and mountain locations.",
    overview:
      "Odisha's flagship sustainable glamping showcase pairs five-star canvas cottages with zero-impact ecological practices. Guests enjoy guided forest treks, water sports, regional gourmet dining, yoga at sunrise, and cultural evenings around bonfires.",
    highlights: [
      "Seven scenic sites spanning beaches, gorges, deltas, reservoirs, and hills",
      "Guided nature trails, kayaking, cycling, and cultural performances",
      "Zero single-use plastic camp architecture dismantled cleanly after season",
      "All-inclusive stay packages with curated regional menus",
    ],
    schedule: [
      { time: "6:30 AM", activity: "Guided Sunrise Beach / Canyon Trail & Yoga" },
      { time: "11:00 AM", activity: "Water Sports, Boating & Local Excursion" },
      { time: "7:00 PM", activity: "Folk Cultural Evening & Coastal Dinner" },
    ],
  },
  {
    slug: "puri-ratha-jatra",
    title: "Shree Jagannath Ratha Jatra",
    category: "festival",
    categoryLabel: "Sacred Festivals",
    dateRange: "June / July (Ashadha Shukla Dwitiya)",
    month: "June – July",
    location: "Bada Danda (Grand Road), Puri",
    featured: true,
    image: "/images/rath-festival.jpg",
    shortDescription:
      "The world-renowned Chariot Festival of Puri where three colossal hand-crafted wooden chariots journey from the main temple to Gundicha.",
    overview:
      "One of humanity's oldest and grandest living processions, Ratha Jatra celebrates the annual ceremonial journey of Lord Jagannath, Balabhadra, and Subhadra atop Nandighosa, Taladhwaja, and Darpadalana—newly constructed each year by hereditary carpenters without iron nails.",
    highlights: [
      "Three towering wooden chariots draped in crimson, yellow, green, and black canopies",
      "Nine-day sacred festival culminating in Bahuda Jatra & Suna Besha (Golden Attire)",
      "Devotional Sankirtan ensembles, Conch choirs & Bada Danda illuminations",
      "Special pilgrimage rail services and visitor assistance hubs across Puri",
    ],
    schedule: [
      { time: "Morning", activity: "Pahandi ceremonial procession from Singhadwara" },
      { time: "Midday", activity: "Chhera Pahanra ritual and chariot pulling down Bada Danda" },
      { time: "Day 9 – 11", activity: "Bahuda return journey & Suna Besha darshan" },
    ],
  },
  {
    slug: "toshali-national-crafts-mela",
    title: "Toshali National Crafts Mela",
    category: "crafts",
    categoryLabel: "Crafts & Fairs",
    dateRange: "December 15 – December 27",
    month: "December",
    location: "Janata Maidan, Bhubaneswar",
    featured: false,
    image: "/images/crafts-handloom.jpg",
    shortDescription:
      "Premier national handloom and handicraft exposition bringing hundreds of master weavers, stone sculptors, and folk artists to Bhubaneswar.",
    overview:
      "Hosted annually in the capital, Toshali gathers national award-winning artisans alongside regional textile clusters—ideal for discovering authentic Sambalpuri ikat, Pipili applique, Dhokra brassware, stone carving, and traditional food pavilions.",
    highlights: [
      "Over 350 direct-from-artisan craft and handloom pavilions",
      "Live craft demonstrations in Pattachitra, terracotta & silver filigree",
      "Evening folk dance & Odia culinary food court",
    ],
    schedule: [
      { time: "2:00 PM – 9:30 PM", activity: "Craft Pavilions & Live Artisan Workshops" },
      { time: "6:30 PM – 9:00 PM", activity: "Regional Folk & Classical Stage Performances" },
    ],
  },
  {
    slug: "chilika-national-bird-festival",
    title: "National Chilika Bird Festival",
    category: "ecotourism",
    categoryLabel: "Eco & Nature",
    dateRange: "January (Peak Winter Migration)",
    month: "January",
    location: "Mangalajodi & Barkul, Chilika Lagoon",
    featured: false,
    image: "/images/lagoon-chilika.jpg",
    shortDescription:
      "Celebration of avian biodiversity across Chilika's marshes featuring guided boat tours, photography workshops, and conservation talks.",
    overview:
      "Timed to the arrival of over one million migratory waterfowl from Siberia, Central Asia, and the Himalayas, the festival invites birders, wildlife photographers, and students into Mangalajodi and Nalabana with expert naturalists.",
    highlights: [
      "Dawn country-boat birding trails at Mangalajodi marshes",
      "Wildlife photography exhibitions & conservation workshops",
      "Community-hosted regional hospitality at Barkul & Rambha",
    ],
    schedule: [
      { time: "5:45 AM", activity: "Dawn Marsh Boat Excursion with Local Bird Guides" },
      { time: "11:00 AM", activity: "Conservation Forum & Photo Exhibition" },
    ],
  },
  {
    slug: "mukteswara-odissi-festival",
    title: "Mukteswara & Rajarani Music & Dance Festivals",
    category: "culture",
    categoryLabel: "Dance & Music",
    dateRange: "January 14 – January 20",
    month: "January",
    location: "Mukteswara & Rajarani Temple Lawns, Bhubaneswar",
    featured: false,
    image: "/images/temple-city-heritage.jpg",
    shortDescription:
      "Intimate heritage recitals staged amidst the 10th-century sculpted arches of Bhubaneswar's Old Town temples.",
    overview:
      "Focusing purely on Odissi solo, duet, and group choreography at Mukteswara followed by Hindustani and Carnatic classical vocal/instrumental concerts at Rajarani Temple, these twin winter festivals offer extraordinary acoustic intimacy.",
    highlights: [
      "Staged in front of the iconic 10th-century Mukteswara Torana arch",
      "Celebrated classical vocalists, flute maestros, and Odissi gurus",
      "Open seating on illuminated temple lawns",
    ],
    schedule: [
      { time: "6:00 PM – 9:00 PM", activity: "Evening Classical Dance & Instrumental Recitals" },
    ],
  },
  {
    slug: "bali-jatra-cuttack",
    title: "Historic Bali Jatra Maritime Fair",
    category: "crafts",
    categoryLabel: "Crafts & Fairs",
    dateRange: "November (Kartika Purnima Week)",
    month: "November",
    location: "Mahanadi Riverfront (Gadagadia Ghat), Cuttack",
    featured: false,
    image: "/images/wildlife-mangrove.jpg",
    shortDescription:
      "Asia's vibrant open-air riverfront trade fair commemorating ancient Kalinga mariners who sailed to Bali, Java, and Sumatra.",
    overview:
      "Opening on Kartika Purnima morning when thousands float miniature paper and banana-stem boats (Boita Bandana) down rivers and temple tanks, Cuttack's week-long Bali Jatra transforms the Mahanadi riverbank into a lively showcase of commerce, crafts, and cuisine.",
    highlights: [
      "Dawn Boita Bandana ritual honoring ancient Sadhab mariners",
      "Vast riverside fairgrounds with cultural stages & regional street foods",
      "Showcases of Cuttack Tarakasi silver filigree & Pallishree Mela",
    ],
    schedule: [
      { time: "Dawn (Day 1)", activity: "Boita Bandana floating lamp ceremony at river ghats" },
      { time: "3:00 PM – 10:00 PM", activity: "Fairground Pavilions, Cultural Performances & Food Streets" },
    ],
  },
];

export function getEventBySlug(slug) {
  return EVENTS.find((e) => e.slug === slug);
}
