import { ODISHA_GEO_PATHS } from "./odishaGeoPaths.js";

const DISTRICT_DATA = [
  {
    id: "puri",
    geoKey: "Puri",
    name: "Puri",
    region: "east",
    regionLabel: "East Region",
    headquarters: "Puri",
    tagline: "Sacred Char Dham coastline, Konark Sun Temple & Chilika shores",
    destinationSlug: "puri-golden-beach-jagannath",
    places: [
      {
        name: "Konark Sun Temple",
        category: "UNESCO Heritage",
        description:
          "13th-century stone chariot dedicated to Surya featuring 24 intricately carved astronomical wheels.",
        bestTime: "Oct – Mar",
        image: "/images/hero-sun-temple.jpg",
        href: "/destinations/konark-sun-temple",
      },
      {
        name: "Shree Jagannath Temple & Golden Beach",
        category: "Spiritual & Blue Flag Coast",
        description:
          "Sacred Char Dham shrine famed for Ratha Jatra alongside Puri's clean Blue Flag certified seafront.",
        bestTime: "Oct – Mar",
        image: "/images/coastal-beach-sunrise.jpg",
        href: "/destinations/puri-golden-beach-jagannath",
      },
      {
        name: "Raghurajpur Heritage Crafts Village",
        category: "Arts & Crafts",
        description:
          "Living craft lane celebrated for Pattachitra scroll painting, palm-leaf etching, and Gotipua dance.",
        bestTime: "Year-round",
        image: "/images/crafts-handloom.jpg",
        href: "/discover/arts-crafts-and-handloom",
      },
    ],
  },
  {
    id: "khordha",
    geoKey: "Khordha",
    name: "Khordha",
    region: "central",
    regionLabel: "Central Region",
    headquarters: "Khordha / Bhubaneswar",
    tagline: "Temple City Bhubaneswar, Jain caves & Mangalajodi wetlands",
    destinationSlug: "bhubaneswar-temple-city",
    places: [
      {
        name: "Lingaraj & Old Town Temples",
        category: "Kalinga Architecture",
        description:
          "Soaring 11th-century sandstone shrine surrounded by Bindusagar Lake and Mukteswara Torana.",
        bestTime: "Oct – Mar",
        image: "/images/temple-city-heritage.jpg",
        href: "/destinations/bhubaneswar-temple-city",
      },
      {
        name: "Mangalajodi Wetland & Birding Marsh",
        category: "Wildlife & Ecotourism",
        description:
          "Community-protected Chilika reed beds offering dawn wooden-boat birdwatching trails.",
        bestTime: "Nov – Feb",
        image: "/images/lagoon-chilika.jpg",
        href: "/destinations/chilika-lake",
      },
      {
        name: "Udayagiri & Khandagiri Caves",
        category: "Ancient Heritage",
        description:
          "2nd-century BCE rock-cut Jain monastic caves and Dhauli Shanti Stupa overlooking the Daya River.",
        bestTime: "Oct – Mar",
        image: "/images/hero-sun-temple.jpg",
        href: "/destinations/bhubaneswar-temple-city",
      },
    ],
  },
  {
    id: "cuttack",
    geoKey: "Cuttack",
    name: "Cuttack",
    region: "central",
    regionLabel: "Central Region",
    headquarters: "Cuttack",
    tagline: "Millennium silver filigree city between Mahanadi & Kathajodi",
    destinationSlug: "diamond-triangle-buddhist",
    places: [
      {
        name: "Barabati Fort & Silver Filigree (Tarakasi)",
        category: "Heritage & Crafts",
        description:
          "14th-century riverfront fort ruins paired with Cuttack's celebrated fine-spun silver filigree ateliers.",
        bestTime: "Oct – Mar",
        image: "/images/crafts-handloom.jpg",
        href: "/discover/arts-crafts-and-handloom",
      },
      {
        name: "Dhabaleswar Island & Ansupa Lake",
        category: "Spiritual & Lagoon",
        description:
          "Scenic Mahanadi river island temple and horseshoe-shaped freshwater lake surrounded by bamboo hills.",
        bestTime: "Nov – Feb",
        image: "/images/lagoon-chilika.jpg",
        href: "/regions/central",
      },
    ],
  },
  {
    id: "jajpur",
    geoKey: "Jajpur",
    name: "Jajpur",
    region: "central",
    regionLabel: "Central Region",
    headquarters: "Jajpur Town",
    tagline: "Diamond Triangle Buddhist monasteries & ancient Viraja Kshetra",
    destinationSlug: "diamond-triangle-buddhist",
    places: [
      {
        name: "Ratnagiri & Udayagiri Buddhist Complex",
        category: "Archaeological Heritage",
        description:
          "Monumental Mahayana monastic ruins, blue-chlorite gateways, and hundreds of carved votive stupas.",
        bestTime: "Oct – Mar",
        image: "/images/temple-city-heritage.jpg",
        href: "/destinations/diamond-triangle-buddhist",
      },
      {
        name: "Maa Biraja Shakti Peetha & Chandikhole",
        category: "Spiritual & Hills",
        description:
          "Ancient Shakti pilgrimage shrine on the Baitarani riverfront and tranquil forested hills at Chandikhole.",
        bestTime: "Oct – Mar",
        image: "/images/waterfall-forest.jpg",
        href: "/discover/spiritual-and-religious",
      },
    ],
  },
  {
    id: "kendrapara",
    geoKey: "Kendrapara",
    name: "Kendrapara",
    region: "east",
    regionLabel: "East Region",
    headquarters: "Kendrapara",
    tagline: "Bhitarkanika mangrove labyrinth & olive ridley shores",
    destinationSlug: "bhitarkanika-national-park",
    places: [
      {
        name: "Bhitarkanika National Park",
        category: "Mangrove Biosphere",
        description:
          "Tidal mangrove creeks famous for giant saltwater crocodiles, kingfishers, and Dangmal forest trails.",
        bestTime: "Nov – Mar",
        image: "/images/wildlife-mangrove.jpg",
        href: "/destinations/bhitarkanika-national-park",
      },
      {
        name: "Gahirmatha Marine Sanctuary & Hukitola",
        category: "Coastal Ecology",
        description:
          "Global mass-nesting shore for olive ridley sea turtles alongside a historic 19th-century island lighthouse.",
        bestTime: "Dec – Mar",
        image: "/images/coastal-beach-sunrise.jpg",
        href: "/destinations/bhitarkanika-national-park",
      },
    ],
  },
  {
    id: "jagatsinghpur",
    geoKey: "Jagatsinghpur",
    name: "Jagatsinghpur",
    region: "east",
    regionLabel: "East Region",
    headquarters: "Jagatsinghpur",
    tagline: "Maritime Paradip coast, river estuaries & Sarala Peetha",
    destinationSlug: "bhitarkanika-national-park",
    places: [
      {
        name: "Paradip Sea Beach & Marine Aquarium",
        category: "Coastal Promenade",
        description:
          "Confluence of the Mahanadi and Bay of Bengal with wide sunrise beaches, lighthouse vistas, and port gardens.",
        bestTime: "Oct – Mar",
        image: "/images/coastal-beach-sunrise.jpg",
        href: "/discover/beaches-and-coastal",
      },
      {
        name: "Maa Sarala Temple (Jhankad) & Siali Beach",
        category: "Spiritual & Coast",
        description:
          "Venerated shrine of Odisha's cultural heritage paired with quiet casuarina-lined Siali coastal sands.",
        bestTime: "Oct – Feb",
        image: "/images/temple-city-heritage.jpg",
        href: "/discover/spiritual-and-religious",
      },
    ],
  },
  {
    id: "bhadrak",
    geoKey: "Bhadrak",
    name: "Bhadrak",
    region: "east",
    regionLabel: "East Region",
    headquarters: "Bhadrak",
    tagline: "Sacred Baitarani river shrines & tranquil Dhamra estuary",
    destinationSlug: "bhitarkanika-national-park",
    places: [
      {
        name: "Baba Akhandalamani Temple, Aradi",
        category: "Riverfront Pilgrimage",
        description:
          "Renowned Shaivite shrine on the banks of the Baitarani River drawing devotees year-round.",
        bestTime: "Oct – Mar",
        image: "/images/temple-city-heritage.jpg",
        href: "/discover/spiritual-and-religious",
      },
      {
        name: "Dhamra Coast & Wheeler Island Vista",
        category: "Estuary & Coast",
        description:
          "Scenic fishing harbour and mangrove-edged delta mouth gateway to northern Bhitarkanika creeks.",
        bestTime: "Nov – Feb",
        image: "/images/wildlife-mangrove.jpg",
        href: "/discover/beaches-and-coastal",
      },
    ],
  },
  {
    id: "balasore",
    geoKey: "Balasore",
    name: "Balasore",
    region: "east",
    regionLabel: "East Region",
    headquarters: "Balasore",
    tagline: "Vanishing sea at Chandipur, Panchalingeswar & Kuldiha",
    destinationSlug: "bhitarkanika-national-park",
    places: [
      {
        name: "Chandipur Vanishing Sea Beach",
        category: "Unique Coastal Wonder",
        description:
          "Rare tidal beach where the Bay of Bengal recedes up to 5 km twice daily, revealing shimmering sand flats.",
        bestTime: "Oct – Mar",
        image: "/images/coastal-beach-sunrise.jpg",
        href: "/discover/beaches-and-coastal",
      },
      {
        name: "Panchalingeswar Hills & Kuldiha Sanctuary",
        category: "Hills & Wildlife",
        description:
          "Perennial mountain stream flowing over five sacred lingams beside elephant-rich Kuldiha forest trails.",
        bestTime: "Nov – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/discover/wildlife-and-nature",
      },
    ],
  },
  {
    id: "mayurbhanj",
    geoKey: "Mayurbhanj",
    name: "Mayurbhanj",
    region: "north",
    regionLabel: "North Region",
    headquarters: "Baripada",
    tagline: "Similipal biosphere waterfalls, Chhau heritage & Khiching",
    destinationSlug: "similipal-biosphere-reserve",
    places: [
      {
        name: "Similipal Biosphere Reserve & Barehipani",
        category: "Biosphere & Waterfalls",
        description:
          "UNESCO reserve protecting melanistic tigers, dense Sal forests, and the 399-meter Barehipani cascade.",
        bestTime: "Nov – May",
        image: "/images/waterfall-forest.jpg",
        href: "/destinations/similipal-biosphere-reserve",
      },
      {
        name: "Khiching Kichakeswari Temple & Belgadia Palace",
        category: "Heritage & Chhau Culture",
        description:
          "Intricately carved black-chlorite temple complex and restored royal estate championing Chhau dance.",
        bestTime: "Oct – Mar",
        image: "/images/dance-festival.jpg",
        href: "/experiences/culture-music-and-dance",
      },
    ],
  },
  {
    id: "kendujhar",
    geoKey: "Kendujhar",
    name: "Kendujhar (Keonjhar)",
    region: "north",
    regionLabel: "North Region",
    headquarters: "Kendujhargarh",
    tagline: "Land of cascading waterfalls, gorges & ancient rock paintings",
    destinationSlug: "similipal-biosphere-reserve",
    places: [
      {
        name: "Sanaghagara & Badaghagara Waterfalls",
        category: "Waterfalls & Nature",
        description:
          "Twin forested cascades along terraced mineral hills popular for seasonal nature trails and viewpoints.",
        bestTime: "Sep – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/discover/wildlife-and-nature",
      },
      {
        name: "Ghatagaon Maa Tarini & Bhimkund Gorge",
        category: "Spiritual & Canyon",
        description:
          "Revered woodland temple alongside dramatic granite river gorges along the Baitarani.",
        bestTime: "Oct – Mar",
        image: "/images/hill-station-tribal.jpg",
        href: "/regions/north",
      },
    ],
  },
  {
    id: "sundargarh",
    geoKey: "Sundargarh",
    name: "Sundargarh",
    region: "north",
    regionLabel: "North Region",
    headquarters: "Sundargarh / Rourkela",
    tagline: "Global hockey arenas, Khandadhar cascade & Vedavyas",
    destinationSlug: "similipal-biosphere-reserve",
    places: [
      {
        name: "Birsa Munda Hockey Stadium & Vedavyas",
        category: "Sports & River Confluence",
        description:
          "World-class international hockey complex in Rourkela alongside the serene Brahmani river confluence.",
        bestTime: "Oct – Mar",
        image: "/images/eco-retreat-camp.jpg",
        href: "/experiences/sports-tourism",
      },
      {
        name: "Khandadhar Waterfall & Mandira Dam",
        category: "Waterfalls & Hills",
        description:
          "Horsetail waterfall plunging 244 meters amidst lush Bonaigarh hills and serene reservoir overlooks.",
        bestTime: "Oct – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/regions/north",
      },
    ],
  },
  {
    id: "deogarh",
    geoKey: "Deogarh",
    name: "Deogarh",
    region: "north",
    regionLabel: "North Region",
    headquarters: "Deogarh",
    tagline: "Pradhanpat cascades, royal heritage & tranquil forested hills",
    destinationSlug: "similipal-biosphere-reserve",
    places: [
      {
        name: "Pradhanpat Waterfall & Hilltop Park",
        category: "Waterfalls & Nature",
        description:
          "Picturesque multi-tier waterfall framed by lush Sal hills and colonial-era terraced gardens.",
        bestTime: "Sep – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/regions/north",
      },
      {
        name: "Gohira Dam & Kailash Palace Heritage",
        category: "Reservoir & Heritage",
        description:
          "Quiet birding reservoir flanked by rolling hills and historic Bamanda royal architectural remnants.",
        bestTime: "Nov – Feb",
        image: "/images/lagoon-chilika.jpg",
        href: "/regions/north",
      },
    ],
  },
  {
    id: "angul",
    geoKey: "Angul",
    name: "Angul",
    region: "central",
    regionLabel: "Central Region",
    headquarters: "Angul",
    tagline: "22-km Satkosia Mahanadi gorge, gharial sanctuary & hot springs",
    destinationSlug: "satkosia-gorge",
    places: [
      {
        name: "Satkosia Tiger Reserve & Gorge",
        category: "Canyon & Glamping",
        description:
          "Dramatic 22-km Mahanadi river canyon offering gharial boat safaris and riverfront Eco Retreats.",
        bestTime: "Nov – Mar",
        image: "/images/eco-retreat-camp.jpg",
        href: "/destinations/satkosia-gorge",
      },
      {
        name: "Deulajhari Hot Springs & Hingula Shrine",
        category: "Geothermal & Sacred",
        description:
          "Natural sulfur thermal springs emerging amid lush Pandanus groves near Athmallik.",
        bestTime: "Nov – Feb",
        image: "/images/wildlife-mangrove.jpg",
        href: "/destinations/satkosia-gorge",
      },
    ],
  },
  {
    id: "dhenkanal",
    geoKey: "Dhenkanal",
    name: "Dhenkanal",
    region: "central",
    regionLabel: "Central Region",
    headquarters: "Dhenkanal",
    tagline: "Kapilash mountain shrine, Saptasajya hills & royal palace",
    destinationSlug: "satkosia-gorge",
    places: [
      {
        name: "Kapilash Temple & Wildlife Sanctuary",
        category: "Hilltop Temple & Forest",
        description:
          "60-foot Kalinga shrine perched atop forested Kapilash hill reached via winding ghat roads or 1,352 steps.",
        bestTime: "Oct – Mar",
        image: "/images/temple-city-heritage.jpg",
        href: "/regions/central",
      },
      {
        name: "Saptasajya Hills & Joranda Mahima Gadi",
        category: "Nature & Spiritual Heritage",
        description:
          "Seven-peaked scenic forest retreat and the serene monastic headquarters of the Mahima Dharma tradition.",
        bestTime: "Oct – Feb",
        image: "/images/hill-station-tribal.jpg",
        href: "/regions/central",
      },
    ],
  },
  {
    id: "nayagarh",
    geoKey: "Nayagarh",
    name: "Nayagarh",
    region: "central",
    regionLabel: "Central Region",
    headquarters: "Nayagarh",
    tagline: "Kantilo riverbank temple, Baisipalli sanctuary & Chhena Poda",
    destinationSlug: "satkosia-gorge",
    places: [
      {
        name: "Kantilo Nilamadhab Temple",
        category: "Riverfront Heritage",
        description:
          "Scenic twin-hill Mahanadi shrine celebrated for its ancient stone craftsmanship and peaceful river ghats.",
        bestTime: "Oct – Mar",
        image: "/images/temple-city-heritage.jpg",
        href: "/regions/central",
      },
      {
        name: "Baisipalli Sanctuary & Chhena Poda Trails",
        category: "Wildlife & Culinary",
        description:
          "Southern Mahanadi gorge forest adjoining Satkosia, plus Nayagarh's birthplace of caramelized Chhena Poda.",
        bestTime: "Nov – Mar",
        image: "/images/cuisine-thali.jpg",
        href: "/experiences/food-and-cuisine",
      },
    ],
  },
  {
    id: "ganjam",
    geoKey: "Ganjam",
    name: "Ganjam",
    region: "east",
    regionLabel: "East Region",
    headquarters: "Chhatrapur / Berhampur",
    tagline: "Gopalpur-on-Sea, Tampara Lake, Rambha Bay & Tara Tarini",
    destinationSlug: "gopalpur-on-sea",
    places: [
      {
        name: "Gopalpur-on-Sea & Tampara Lake",
        category: "Heritage Coast & Water Sports",
        description:
          "Calm maritime beach town with historic lighthouse paired with kayaking and boating on freshwater Tampara.",
        bestTime: "Oct – Mar",
        image: "/images/coastal-beach-sunrise.jpg",
        href: "/destinations/gopalpur-on-sea",
      },
      {
        name: "Tara Tarini Shrine & Rambha Chilika Bay",
        category: "Pilgrimage & Lagoon",
        description:
          "Hilltop Rushikulya river Shakti shrine and Chilika's scenic southern bay dotted with Breakfast Island.",
        bestTime: "Oct – Mar",
        image: "/images/lagoon-chilika.jpg",
        href: "/destinations/chilika-lake",
      },
    ],
  },
  {
    id: "gajapati",
    geoKey: "Gajapati",
    name: "Gajapati",
    region: "south",
    regionLabel: "South Region",
    headquarters: "Paralakhemundi",
    tagline: "Jiranga Tibetan monastery, Mahendragiri peak & waterfalls",
    destinationSlug: "daringbadi-hill-station",
    places: [
      {
        name: "Padmasambhava Mahavihara, Jiranga",
        category: "Buddhist Monastery",
        description:
          "Eastern India's largest Tibetan monastery set amid misty hills of Chandragiri, known as Mini Tibet.",
        bestTime: "Oct – Mar",
        image: "/images/temple-city-heritage.jpg",
        href: "/regions/south",
      },
      {
        name: "Mahendragiri Hills & Gandahati Waterfall",
        category: "Mountain Trek & Cascade",
        description:
          "Mythological Eastern Ghats summit rising 1,501 m alongside lush Gandahati and Khasada waterfalls.",
        bestTime: "Oct – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/experiences/adventure-and-outdoors",
      },
    ],
  },
  {
    id: "kandhamal",
    geoKey: "Kandhamal",
    name: "Kandhamal",
    region: "south",
    regionLabel: "South Region",
    headquarters: "Phulbani",
    tagline: "Daringbadi pine forests, spice estates & Mandasaru gorge",
    destinationSlug: "daringbadi-hill-station",
    places: [
      {
        name: "Daringbadi Pine Valleys & Coffee Estates",
        category: "Hill Station",
        description:
          "Cool 915-meter plateau known as the Kashmir of Odisha, featuring pine ridges and black pepper gardens.",
        bestTime: "Oct – Mar",
        image: "/images/hill-station-tribal.jpg",
        href: "/destinations/daringbadi-hill-station",
      },
      {
        name: "Mandasaru Eco-Valley & Putudi Waterfall",
        category: "Ecotourism & Cascades",
        description:
          "Biodiverse cloud-draped canyon overlook with eco-cottages and scenic Saluki river cascades.",
        bestTime: "Oct – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/destinations/daringbadi-hill-station",
      },
    ],
  },
  {
    id: "boudh",
    geoKey: "Boudh",
    name: "Boudh",
    region: "west",
    regionLabel: "West Region",
    headquarters: "Boudh",
    tagline: "Gandharadi twin temples, Mahanadi heritage & Padmatola",
    destinationSlug: "satkosia-gorge",
    places: [
      {
        name: "Gandharadi Twin Temples & Buddha Statue",
        category: "Early Kalinga Heritage",
        description:
          "Rare 9th-century Siddheswar and Nilamadhab twin temples showcasing early Somavamsi stone architecture.",
        bestTime: "Oct – Mar",
        image: "/images/temple-city-heritage.jpg",
        href: "/discover/heritage-and-architecture",
      },
      {
        name: "Padmatola Wildlife Sanctuary",
        category: "Forest & River Gorge",
        description:
          "Western buffer of the Satkosia landscape protecting dense bamboo groves and scenic Mahanadi stretches.",
        bestTime: "Nov – Feb",
        image: "/images/wildlife-mangrove.jpg",
        href: "/regions/west",
      },
    ],
  },
  {
    id: "sambalpur",
    geoKey: "Sambalpur",
    name: "Sambalpur",
    region: "west",
    regionLabel: "West Region",
    headquarters: "Sambalpur",
    tagline: "Hirakud Dam vistas, Leaning Temple of Huma & Sambalpuri ikat",
    destinationSlug: "debrigarh-hirakud",
    places: [
      {
        name: "Hirakud Dam & Jawahar Minar",
        category: "Reservoir & Panorama",
        description:
          "One of the world's longest earthen dams with sweeping reservoir views, sunset drives, and island cruises.",
        bestTime: "Oct – Mar",
        image: "/images/lagoon-chilika.jpg",
        href: "/destinations/debrigarh-hirakud",
      },
      {
        name: "Leaning Temple of Huma & Samaleswari Shrine",
        category: "Architectural Curiosity",
        description:
          "Unique 17th-century tilted riverside Shiva temple alongside Sambalpur's venerated Samaleswari Peetha.",
        bestTime: "Oct – Mar",
        image: "/images/crafts-handloom.jpg",
        href: "/destinations/debrigarh-hirakud",
      },
    ],
  },
  {
    id: "bargarh",
    geoKey: "Bargarh",
    name: "Bargarh",
    region: "west",
    regionLabel: "West Region",
    headquarters: "Bargarh",
    tagline: "Debrigarh Wildlife Sanctuary, Nrusinghanath & Barpali looms",
    destinationSlug: "debrigarh-hirakud",
    places: [
      {
        name: "Debrigarh Wildlife Sanctuary",
        category: "Wildlife & Nature Camps",
        description:
          "Eco-certified forest peninsula bordering Hirakud Reservoir famed for gaur sightings and nature cottages.",
        bestTime: "Oct – Mar",
        image: "/images/wildlife-mangrove.jpg",
        href: "/destinations/debrigarh-hirakud",
      },
      {
        name: "Nrusinghanath Temple & Barpali Ikat Cluster",
        category: "Hills & Handloom",
        description:
          "Gandhamardan mountain cascades paired with Barpali's master tie-and-dye Sambalpuri silk weavers.",
        bestTime: "Oct – Mar",
        image: "/images/crafts-handloom.jpg",
        href: "/discover/arts-crafts-and-handloom",
      },
    ],
  },
  {
    id: "jharsuguda",
    geoKey: "Jharsuguda",
    name: "Jharsuguda",
    region: "west",
    regionLabel: "West Region",
    headquarters: "Jharsuguda",
    tagline: "Koilighugar rock cascade, Ulapgarh fort & rock-art shelters",
    destinationSlug: "debrigarh-hirakud",
    places: [
      {
        name: "Koilighugar Waterfall",
        category: "Forest Cascade",
        description:
          "200-foot seasonal cascade tumbling into a sheltered rock gorge with an ancient submerged Shiva shrine.",
        bestTime: "Sep – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/regions/west",
      },
      {
        name: "Vikramkhol Rock Art & Ulapgarh Hill Fort",
        category: "Prehistoric Heritage",
        description:
          "Ancient cliff-face pictographic inscriptions and hilltop fortress remnants overlooking verdant valleys.",
        bestTime: "Oct – Mar",
        image: "/images/temple-city-heritage.jpg",
        href: "/regions/west",
      },
    ],
  },
  {
    id: "subarnapur",
    geoKey: "Subarnapur",
    name: "Subarnapur (Sonepur)",
    region: "west",
    regionLabel: "West Region",
    headquarters: "Sonepur",
    tagline: "Temples at Mahanadi-Tel confluence & famed Sonepuri silk",
    destinationSlug: "debrigarh-hirakud",
    places: [
      {
        name: "Sonepur Handloom Silk Clusters",
        category: "GI Handloom Heritage",
        description:
          "Master weaver households crafting intricate Pasapalli, Bomkai, and Sonepuri ikat silk saris.",
        bestTime: "Year-round",
        image: "/images/crafts-handloom.jpg",
        href: "/discover/arts-crafts-and-handloom",
      },
      {
        name: "Sureswari & Kosaleswar River Shrines",
        category: "Sacred Confluence",
        description:
          "Historic temple clusters rising at the scenic meeting point of the Mahanadi and Tel rivers.",
        bestTime: "Oct – Mar",
        image: "/images/temple-city-heritage.jpg",
        href: "/regions/west",
      },
    ],
  },
  {
    id: "balangir",
    geoKey: "Balangir",
    name: "Balangir",
    region: "west",
    regionLabel: "West Region",
    headquarters: "Balangir",
    tagline: "64 Yogini circular shrine & Harishankar Gandhamardan hills",
    destinationSlug: "debrigarh-hirakud",
    places: [
      {
        name: "Ranipur-Jharial (Chausathi Yogini Temple)",
        category: "Monumental Heritage",
        description:
          "Rare hypaethral circular sandstone Yogini shrine alongside over 50 ancient brick and stone temples.",
        bestTime: "Oct – Mar",
        image: "/images/temple-city-heritage.jpg",
        href: "/discover/heritage-and-architecture",
      },
      {
        name: "Harishankar Temple & Waterfall",
        category: "Hills & Cascades",
        description:
          "Southern slope of medicinal Gandhamardan hills famed for sparkling stream cascades and pilgrimage trails.",
        bestTime: "Oct – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/regions/west",
      },
    ],
  },
  {
    id: "nuapada",
    geoKey: "Nuapada",
    name: "Nuapada",
    region: "west",
    regionLabel: "West Region",
    headquarters: "Nuapada",
    tagline: "Sunabeda plateau wildlife sanctuary & Godhas cascades",
    destinationSlug: "debrigarh-hirakud",
    places: [
      {
        name: "Sunabeda Wildlife Sanctuary & Godhas Falls",
        category: "Plateau & Waterfalls",
        description:
          "Grassy upland sanctuary along the Jonk river featuring Kharaldhas and Godhas waterfalls.",
        bestTime: "Nov – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/discover/wildlife-and-nature",
      },
      {
        name: "Patalaganga & Patora Dam",
        category: "Sacred Spring & Dam",
        description:
          "Tranquil limestone perennial spring and scenic Yogeswar temple overlooking Patora reservoir.",
        bestTime: "Oct – Mar",
        image: "/images/lagoon-chilika.jpg",
        href: "/regions/west",
      },
    ],
  },
  {
    id: "kalahandi",
    geoKey: "Kalahandi",
    name: "Kalahandi",
    region: "west",
    regionLabel: "West Region",
    headquarters: "Bhawanipatna",
    tagline: "Karlapat waterfalls, Phurlijharan & ancient Asurgarh",
    destinationSlug: "daringbadi-hill-station",
    places: [
      {
        name: "Phurlijharan & Karlapat Waterfalls",
        category: "Wildlife & Cascades",
        description:
          "Perennial 16-meter waterfall creating natural rainbows near Karlapat Wildlife Sanctuary.",
        bestTime: "Oct – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/discover/wildlife-and-nature",
      },
      {
        name: "Asurgarh Fort & Dokrichanchara Hills",
        category: "Archaeological & Scenic",
        description:
          "Early historic fortified settlement alongside misty hill valleys and forest streams.",
        bestTime: "Nov – Feb",
        image: "/images/hill-station-tribal.jpg",
        href: "/regions/west",
      },
    ],
  },
  {
    id: "rayagada",
    geoKey: "Rayagada",
    name: "Rayagada",
    region: "south",
    regionLabel: "South Region",
    headquarters: "Rayagada",
    tagline: "Nagavali boulders, Hatipathar cascades & indigenous haats",
    destinationSlug: "koraput-deomali",
    places: [
      {
        name: "Hatipathar Waterfalls & Suspension Bridge",
        category: "River & Boulders",
        description:
          "Twin Nagavali river cascades carving giant elephant-shaped granite boulders on Rayagada's edge.",
        bestTime: "Oct – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/regions/south",
      },
      {
        name: "Chatikona Cultural Haat & Minajhola",
        category: "Tribal Heritage & Nature",
        description:
          "Guided ethical cultural visits to Eastern Ghats craft markets and the forested confluence at Minajhola.",
        bestTime: "Nov – Feb",
        image: "/images/hill-station-tribal.jpg",
        href: "/discover/tribal-culture",
      },
    ],
  },
  {
    id: "koraput",
    geoKey: "Koraput",
    name: "Koraput",
    region: "south",
    regionLabel: "South Region",
    headquarters: "Koraput",
    tagline: "Odisha's highest summit Deomali, Duduma & coffee valleys",
    destinationSlug: "koraput-deomali",
    places: [
      {
        name: "Deomali Peak & Kolab Valley",
        category: "Mountain Summit",
        description:
          "Odisha's highest mountain crest (1,672 m) offering rolling cloud meadows and single-origin coffee estates.",
        bestTime: "Oct – Feb",
        image: "/images/hill-station-tribal.jpg",
        href: "/destinations/koraput-deomali",
      },
      {
        name: "Duduma Waterfall & Kotpad Weaves",
        category: "Cascade & GI Crafts",
        description:
          "Thunderous 175-meter Machkund river cascade paired with organic madder-dyed Kotpad handlooms.",
        bestTime: "Oct – Mar",
        image: "/images/crafts-handloom.jpg",
        href: "/destinations/koraput-deomali",
      },
    ],
  },
  {
    id: "nabarangapur",
    geoKey: "Nabarangapur",
    name: "Nabarangapur",
    region: "south",
    regionLabel: "South Region",
    headquarters: "Nabarangapur",
    tagline: "Chandan Dhara cascades, Podagarh hills & forest retreats",
    destinationSlug: "koraput-deomali",
    places: [
      {
        name: "Chandan Dhara Waterfall & Podagarh",
        category: "Hills & Cascades",
        description:
          "Scenic stepped forest waterfall and ancient Nala-dynasty hill shrine framed by quiet Sal woods.",
        bestTime: "Oct – Feb",
        image: "/images/waterfall-forest.jpg",
        href: "/regions/south",
      },
      {
        name: "Maa Bhandargharani & Keliyapadar",
        category: "Cultural & Nature Trails",
        description:
          "Beloved regional temple complex alongside quiet Indravati-basin picnic groves and craft markets.",
        bestTime: "Oct – Mar",
        image: "/images/hill-station-tribal.jpg",
        href: "/regions/south",
      },
    ],
  },
  {
    id: "malkangiri",
    geoKey: "Malkangiri",
    name: "Malkangiri",
    region: "south",
    regionLabel: "South Region",
    headquarters: "Malkangiri",
    tagline: "Chitrakonda reservoir islands, Ammakunda gorge & hills",
    destinationSlug: "koraput-deomali",
    places: [
      {
        name: "Chitrakonda & Balimela Reservoir",
        category: "Reservoir & Islands",
        description:
          "Expansive mountain-rimmed Sileru backwaters dotted with scenic forested islands and Gurupriya bridge views.",
        bestTime: "Nov – Feb",
        image: "/images/lagoon-chilika.jpg",
        href: "/regions/south",
      },
      {
        name: "Ammakunda Natural Gorge & Satiguda Dam",
        category: "River Gorge & Nature",
        description:
          "Crystalline emerald river pools carved into smooth canyon rocks near lush Satiguda hills.",
        bestTime: "Oct – Feb",
        image: "/images/wildlife-mangrove.jpg",
        href: "/regions/south",
      },
    ],
  },
];

export const ODISHA_DISTRICTS = DISTRICT_DATA.map((d) => {
  const geo = ODISHA_GEO_PATHS[d.geoKey];
  return {
    ...d,
    code: geo?.code || "",
    path: geo?.path || "",
    labelX: geo?.labelX || 500,
    labelY: geo?.labelY || 420,
  };
});

export function getDistrictById(id) {
  return ODISHA_DISTRICTS.find((d) => d.id === id) || ODISHA_DISTRICTS[0];
}
