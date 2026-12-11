export type Destination = {
  slug: string;
  title: string;
  eyebrow: string;
  region: string;
  ecosystem: string;
  coordinates: string;
  elevation: string;
  duration: string;
  price: string;
  priceValue: number;
  excerpt: string;
  overview: string;
  image: string;
  gallery: string[];
  wildlife: string[];
  highlights: string[];
  bestMonths: string;
  seasonNote: string;
  packing: string[];
  itinerary: { day: string; title: string; copy: string }[];
  featured?: boolean;
  color: string;
};

export const destinations: Destination[] = [
  {
    slug: "maasai-mara-great-migration",
    title: "Maasai Mara Great Migration",
    eyebrow: "01 / The endless grasslands",
    region: "South-west Kenya",
    ecosystem: "Savannah",
    coordinates: "01°29'S 35°08'E",
    elevation: "1,600M",
    duration: "7 nights",
    price: "$4,800",
    priceValue: 4800,
    excerpt: "A private, slow-paced immersion into the Mara’s predator-rich plains and the ancient theatre of the wildebeest crossing.",
    overview: "The Mara is not a checklist. It is a rhythm of dawn drives, lion-shadowed afternoons and firelit evenings that stretch into the grasslands. We pair a private conservancy camp with two nights inside the reserve for the rare privilege of following the story, not the crowd.",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=86",
    gallery: [
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=82",
      "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1400&q=82",
      "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1400&q=82"
    ],
    wildlife: ["Lion", "Leopard", "Cheetah", "Elephant", "Black Rhino"],
    highlights: ["Private conservancy game drives", "Golden-hour hot air balloon flight", "Maasai-led bush walk", "Migration crossing strategy sessions"],
    bestMonths: "July — October",
    seasonNote: "The great crossing usually gathers between July and October. The shoulder months bring quieter plains, vivid newborns and extraordinary predator activity.",
    packing: ["Neutral layers for dawn and dusk", "Binoculars with a soft case", "A lightweight rain shell", "A wide-brim field hat"],
    itinerary: [
      { day: "01", title: "The Mara reveals itself", copy: "A private charter lands at Ngerende. Your guide meets you for a first, unhurried drive through the conservancy before sundowners on a granite kopje." },
      { day: "02", title: "A language of tracks", copy: "Read the morning with a Maasai naturalist, then follow a pride of lions as the heat draws the plains into stillness." },
      { day: "03", title: "Above the river", copy: "Rise before the birds for a balloon flight above the Mara, followed by a champagne breakfast beneath a fever tree." },
      { day: "04", title: "Following the herds", copy: "Cross into the reserve with a packed lunch and spend the day tracing the wildebeest and zebra as they move toward the river." },
      { day: "05", title: "The quiet edge", copy: "A slower conservancy day: camera hides, a guided bush walk, and a private dinner under the southern sky." }
    ],
    featured: true,
    color: "#243626"
  },
  {
    slug: "amboseli-elephant-kilimanjaro",
    title: "Amboseli & Kilimanjaro",
    eyebrow: "02 / The long shadow",
    region: "Southern Kenya",
    ecosystem: "Mountain & savannah",
    coordinates: "02°39'S 37°15'E",
    elevation: "1,180M",
    duration: "5 nights",
    price: "$3,950",
    priceValue: 3950,
    excerpt: "Elephant country beneath Africa’s most iconic summit, with a private hideout at the edge of the Amboseli wetlands.",
    overview: "Amboseli is a study in scale: tuskers moving through silver dust, a mountain appearing and disappearing behind cloud, and the intimate drama of a wetland that sustains the park. This route makes room for stillness, close observation and a beautifully located camp.",
    image: "https://images.unsplash.com/photo-1534188753412-9f3f3c3c15e5?auto=format&fit=crop&w=1800&q=86",
    gallery: [
      "https://images.unsplash.com/photo-1534188753412-9f3f3c3c15e5?auto=format&fit=crop&w=1400&q=82",
      "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1400&q=82",
      "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?auto=format&fit=crop&w=1400&q=82"
    ],
    wildlife: ["Elephant", "Lion", "Cheetah", "Giraffe", "Hippo"],
    highlights: ["Elephant research visit", "Kilimanjaro sunrise viewpoint", "Amboseli wetlands picnic", "Night sky photography"],
    bestMonths: "June — October",
    seasonNote: "Dry season brings the clearest mountain views and concentrates wildlife around the marshes. January and February are a luminous, quieter alternative.",
    packing: ["Dustproof camera cover", "Polarising sunglasses", "A warm layer for pre-dawn drives", "Refillable water flask"],
    itinerary: [
      { day: "01", title: "Into the shadow", copy: "Land at Amboseli airstrip and settle into a private suite overlooking the marsh. Your first drive begins when the mountain turns rose-gold." },
      { day: "02", title: "The elephant corridor", copy: "Meet a local elephant research team, then spend the afternoon with one of Amboseli’s iconic matriarchal herds." },
      { day: "03", title: "Wetland light", copy: "A full day around the swamps, where hippo, pelican and elephant gather in the cool of the morning." }
    ],
    featured: true,
    color: "#66502c"
  },
  {
    slug: "diani-lamu-swahili-coast",
    title: "Diani & Lamu Coast",
    eyebrow: "03 / Salt, spice, silence",
    region: "Indian Ocean",
    ecosystem: "Coast",
    coordinates: "04°03'S 39°39'E",
    elevation: "8M",
    duration: "8 nights",
    price: "$4,250",
    priceValue: 4250,
    excerpt: "Barefoot days between coral gardens, Swahili architecture, dhow sails and private oceanfront villas.",
    overview: "After the dust, the ocean. This coastal chapter pairs the soft white sands of Diani with Lamu’s layered Swahili history, using the tide as its itinerary and the sea as its compass. Expect salt-air mornings, a private dhow and dinners lit by lanterns.",
    image: "https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1800&q=86",
    gallery: [
      "https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1400&q=82",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=82",
      "https://images.unsplash.com/photo-1544550285-f813152fb2fd?auto=format&fit=crop&w=1400&q=82"
    ],
    wildlife: ["Dolphin", "Sea turtle", "Whale shark", "Colobus monkey"],
    highlights: ["Private dhow to Kiwayu", "Coral garden snorkel", "Lamu old town walk", "Oceanfront Swahili tasting menu"],
    bestMonths: "January — March",
    seasonNote: "The coast is at its clearest during the first long dry season. July to October brings cooler evenings and beautiful, wind-brushed sailing days.",
    packing: ["Reef-safe sunscreen", "Lightweight linen layers", "Water shoes", "A scarf for the dhow breeze"],
    itinerary: [
      { day: "01", title: "The ocean chapter", copy: "Arrive in Diani and step straight into warm Indian Ocean water. The evening is yours, with a table set beneath the palms." },
      { day: "02", title: "Tide lines", copy: "A private marine guide takes you to the coral gardens, where the day moves with turtles, reef fish and the tide." },
      { day: "04", title: "North by dhow", copy: "Sail toward Lamu on a traditional dhow, stopping for a swim in a quiet bay before a lantern-lit arrival." }
    ],
    featured: true,
    color: "#1E6B7B"
  },
  {
    slug: "samburu-special-five",
    title: "Samburu Special Five",
    eyebrow: "04 / The northern frontier",
    region: "Northern Kenya",
    ecosystem: "Arid frontier",
    coordinates: "00°38'N 37°32'E",
    elevation: "890M",
    duration: "6 nights",
    price: "$4,100",
    priceValue: 4100,
    excerpt: "Retreat into the red earth and riverine forests of Samburu for rare northern species and exceptional guiding.",
    overview: "In Samburu, the horizon is stripped back to colour and line. The Ewaso Nyiro threads through acacia and doum palms, drawing in Grevy’s zebra, reticulated giraffe and the other northern specialists that make this landscape unlike anywhere else in Kenya.",
    image: "https://images.unsplash.com/photo-1519659528534-7fd733a832a0?auto=format&fit=crop&w=1800&q=86",
    gallery: [
      "https://images.unsplash.com/photo-1519659528534-7fd733a832a0?auto=format&fit=crop&w=1400&q=82",
      "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1400&q=82",
      "https://images.unsplash.com/photo-1534567110243-8875d64ca8ff?auto=format&fit=crop&w=1400&q=82"
    ],
    wildlife: ["Grevy's Zebra", "Gerenuk", "Reticulated Giraffe", "Leopard", "Wild Dog"],
    highlights: ["Special Five tracking", "Samburu-led mountain walk", "Ewaso river sundowner", "Conservation conservancy visit"],
    bestMonths: "June — October",
    seasonNote: "The long dry months make wildlife viewing wonderfully concentrated. The green season gives the north a softer palette and excellent birding.",
    packing: ["A long-sleeve linen shirt", "Wide-brim hat", "High SPF lip balm", "A small daypack"],
    itinerary: [
      { day: "01", title: "Red earth, open sky", copy: "A scenic flight arrives above the Ewaso Nyiro. Settle into camp, then walk the river edge with a Samburu guide." },
      { day: "02", title: "The Special Five", copy: "A dawn drive goes deep into the conservancy, tracking the northern icons that define this remote country." },
      { day: "03", title: "A different pace", copy: "Climb a low ridge at first light, return for a shaded lunch, then follow elephants to the river at dusk." }
    ],
    color: "#8e512c"
  },
  {
    slug: "ol-pejeta-mount-kenya",
    title: "Ol Pejeta & Mount Kenya",
    eyebrow: "05 / The highland reserve",
    region: "Central Kenya",
    ecosystem: "Highlands",
    coordinates: "00°02'N 36°54'E",
    elevation: "2,000M",
    duration: "5 nights",
    price: "$3,650",
    priceValue: 3650,
    excerpt: "A high-altitude pairing of rhino conservation, forest walks and the blue, cool edge of Mount Kenya.",
    overview: "This is a journey for guests who like their wilderness with a little more texture. Spend time with the people protecting northern white rhinos at Ol Pejeta, then climb into the cedar forests and moorlands of Mount Kenya for a cooler, quieter finish.",
    image: "https://images.unsplash.com/photo-1602755689946-3d8a4c7d5d2d?auto=format&fit=crop&w=1800&q=86",
    gallery: [
      "https://images.unsplash.com/photo-1602755689946-3d8a4c7d5d2d?auto=format&fit=crop&w=1400&q=82",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=82",
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=82"
    ],
    wildlife: ["Black Rhino", "White Rhino", "Chimpanzee", "Lion", "Buffalo"],
    highlights: ["Rhino conservation briefing", "Mount Kenya forest walk", "Night game drive", "Local farm-to-table dinner"],
    bestMonths: "January — February",
    seasonNote: "Clear, dry highland mornings make January and February ideal. The short rains turn the foothills emerald in November and December.",
    packing: ["Fleece layer for high altitude", "Closed-toe walking shoes", "A soft headlamp", "Camera with a 200mm lens"],
    itinerary: [
      { day: "01", title: "Into the highlands", copy: "Drive north through coffee country to Ol Pejeta. The afternoon is spent with the reserve’s rhino protection team." },
      { day: "02", title: "The living landscape", copy: "Track black rhino and lion by morning, then join a keeper for the story behind the conservancy’s most important work." },
      { day: "04", title: "Forest line", copy: "Climb toward Mount Kenya’s lower slopes for a guided cedar walk and a night of cool, clear stars." }
    ],
    color: "#405548"
  }
];

export const ecosystems = [
  { label: "Maasai Mara", count: "01", note: "Predators / plains", slug: "maasai-mara-great-migration", image: destinations[0].image, tone: "#243626" },
  { label: "Amboseli", count: "02", note: "Elephants / summit", slug: "amboseli-elephant-kilimanjaro", image: destinations[1].image, tone: "#66502c" },
  { label: "Diani & Lamu", count: "03", note: "Salt / spice", slug: "diani-lamu-swahili-coast", image: destinations[2].image, tone: "#1E6B7B" },
  { label: "Samburu", count: "04", note: "Special Five / river", slug: "samburu-special-five", image: destinations[3].image, tone: "#8e512c" },
  { label: "Mount Kenya", count: "05", note: "Highlands / rhino", slug: "ol-pejeta-mount-kenya", image: destinations[4].image, tone: "#405548" }
];

export const testimonials = [
  { quote: "Emda gave us the rarest luxury: enough time to notice. Every detail felt considered, from the first dawn drive to the last ocean swim.", name: "Sofia & James", detail: "London · Mara / Coast · 2025" },
  { quote: "The trip had the rhythm of a great book. We never felt hurried, and our guide seemed to read the landscape as if it were a familiar face.", name: "Amélie R.", detail: "Paris · Samburu / Mount Kenya · 2024" },
  { quote: "Kenya was already on our list. Emda made it personal — beautifully paced, deeply local and far more soulful than a standard safari.", name: "Daniel K.", detail: "Nairobi · Amboseli / Mara · 2025" }
];

export const wildlife = [
  { name: "Lion", latin: "Panthera leo", image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=85", tone: "#243626" },
  { name: "Leopard", latin: "Panthera pardus", image: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?auto=format&fit=crop&w=1200&q=85", tone: "#66502c" },
  { name: "Elephant", latin: "Loxodonta africana", image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=85", tone: "#405548" },
  { name: "Black Rhino", latin: "Diceros bicornis", image: "https://images.unsplash.com/photo-1551799517-eb8f03cb5e6a?auto=format&fit=crop&w=1200&q=85", tone: "#8e512c" },
  { name: "Grevy's Zebra", latin: "Equus grevyi", image: "https://images.unsplash.com/photo-1526095179574-86e545346ae6?auto=format&fit=crop&w=1200&q=85", tone: "#1E6B7B" }
];

export const inquiries = [
  { id: "EMD-1048", name: "Sofia Morel", email: "sofia.morel@example.com", route: "Mara / Diani", dates: "12 — 22 Aug 2026", status: "New", submitted: "2h ago" },
  { id: "EMD-1047", name: "Daniel Kimani", email: "daniel.k@example.com", route: "Amboseli / Mara", dates: "04 — 14 Sep 2026", status: "In Discussion", submitted: "1d ago" },
  { id: "EMD-1046", name: "Amélie Rousseau", email: "amelie.r@example.com", route: "Samburu / Mount Kenya", dates: "19 — 27 Jan 2027", status: "Confirmed", submitted: "3d ago" }
];
