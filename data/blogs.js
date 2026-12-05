export const BLOGS = [
  {
    slug: "winter-glamping-eco-retreat-odisha",
    title: "Inside Odisha's Eco Retreats: Glamping Between Sea, Mangroves & Gorge",
    category: "Ecotourism",
    author: "Ananya Mohanty",
    publishedAt: "November 2026",
    readTime: "6 min read",
    isTravelStory: true,
    image: "/images/eco-retreat-camp.jpg",
    excerpt:
      "How sustainable winter canvas camps across Konark, Satkosia, and Bhitarkanika are redefining coastal and wilderness stays.",
    content: [
      "As winter settles over the Bay of Bengal, seven distinct landscapes across Odisha welcome temporary canvas villages designed to leave zero lasting imprint on sand or forest floor.",
      "Wake at Ramchandi Beach to turquoise surf just steps from your deck, or trade sea breeze for towering canyon walls along the Mahanadi at Satkosia—each retreat blends modern comfort with local cultural stewardship.",
      "Evenings gather travelers around warm lanterns for Odissi music, folk storytelling, and multi-course coastal feasts sourced directly from neighboring fishing and farming cooperatives.",
    ],
  },
  {
    slug: "konark-dance-festival-guide",
    title: "Five Starlit Nights: Attending the Konark Dance & Sand Art Festival",
    category: "Culture & Festivals",
    author: "Raghavendra Patnaik",
    publishedAt: "November 2026",
    readTime: "5 min read",
    isTravelStory: false,
    image: "/images/dance-festival.jpg",
    excerpt:
      "Everything you need to plan an unforgettable December cultural itinerary around Konark's open-air stage and Chandrabhaga Beach.",
    content: [
      "Few performing arts stages on Earth match the sheer drama of Konark Natya Mandap at dusk, when floodlights awaken the sandstone chariot wheels behind classical dancers.",
      "Arrive by mid-afternoon to stroll through Chandrabhaga's International Sand Art Festival before taking your seat as mardala drumbeats echo across the temple courtyard.",
    ],
  },
  {
    slug: "raghurajpur-living-canvas-odisha",
    title: "A Morning Walk Through Raghurajpur, India's Painted Craft Village",
    category: "Arts & Crafts",
    author: "Meera Dash",
    publishedAt: "October 2026",
    readTime: "5 min read",
    isTravelStory: true,
    image: "/images/crafts-handloom.jpg",
    excerpt:
      "Along two shaded lanes outside Puri, every doorway opens onto mineral pigments, palm-leaf manuscripts, and living Gotipua studios.",
    content: [
      "Just fourteen kilometers from Puri's bustling seafront, time slows beneath coconut palms in Raghurajpur—Odisha's officially recognized Heritage Crafts Village.",
      "Watch master Chitrakaras grind conch-shell white and lampblack ink to paint fine-lined Pattachitra scrolls, then step inside courtyard workshops where young Gotipua performers rehearse timeless verses.",
    ],
  },
  {
    slug: "flavors-of-odisha-cuisine-trail",
    title: "From Temple Mahaprasad to Chhena Poda: A Culinary Trail Through Odisha",
    category: "Food & Cuisine",
    author: "Siddharth Panda",
    publishedAt: "October 2026",
    readTime: "7 min read",
    isTravelStory: true,
    image: "/images/cuisine-thali.jpg",
    excerpt:
      "Subtle spices, earthen-pot cooking, and sweet milk desserts reveal why Odisha's gastronomy lingers in memory long after the trip.",
    content: [
      "Unlike heavier spice profiles elsewhere, Odia cuisine lets seasonal produce, mustard oil, and roasted panch phoran shine with remarkable restraint.",
      "Begin with comforting temple Dalma and morning Chakuli Pitha in Bhubaneswar, follow the highway to Pahala for warm syrup-soaked Rasagola, and end beside Chilika with fragrant mud-crab curry.",
    ],
  },
  {
    slug: "ratha-jatra-sacred-craftsmanship",
    title: "Building the Chariots of Puri: Sacred Woodcraft Behind Ratha Jatra",
    category: "Heritage & Faith",
    author: "Subham Tripathy",
    publishedAt: "September 2026",
    readTime: "6 min read",
    isTravelStory: false,
    image: "/images/rath-festival.jpg",
    excerpt:
      "Every spring, hereditary Maharana carpenters assemble three towering wooden chariots using traditional hand tools and centuries-old geometry.",
    content: [
      "Long before millions gather along Puri's Bada Danda in summer, rhythmic mallet blows ring across Ratha Khala outside the royal palace.",
      "Guided purely by generational memory rather than modern blueprints, artisans shape Phasi, Asan, and Dhaura logs into three iconic temples on wheels.",
    ],
  },
  {
    slug: "chilika-dawn-birding-mangalajodi",
    title: "Silent Oars at Dawn: Birding Chilika's Mangalajodi Marshes",
    category: "Wildlife & Nature",
    author: "Devika Behera",
    publishedAt: "September 2026",
    readTime: "5 min read",
    isTravelStory: true,
    image: "/images/lagoon-chilika.jpg",
    excerpt:
      "How a community of former poachers turned Mangalajodi into one of Asia's most celebrated bird conservation stories.",
    content: [
      "Before sunrise breaks over Chilika's northern reed beds, wooden country boats push quietly into mist-covered channels without a single motor engine.",
      "Guided by local villagers who know every bird call by heart, visitors glide within meters of purple swamphens, godwits, and painted storks.",
    ],
  },
];

export function getBlogBySlug(slug) {
  return BLOGS.find((b) => b.slug === slug);
}
