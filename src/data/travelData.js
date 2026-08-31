import React from "react";

export const placeCategories = [
  { id: "All", label: "✨ All Destinations" },
  { id: "Cultural Triangle", label: "🏰 Cultural Triangle" },
  { id: "Hill Country", label: "🏔️ Hill Country" },
  { id: "South Coast", label: "⚓ South Coast" },
  { id: "Wildlife", label: "🐆 Wildlife Safaris" },
  { id: "Beach", label: "🌊 Beaches & Surf" },
  { id: "East Coast", label: "🤿 East Coast Reefs" }
];

export const placesData = [
  {
    name: "Sigiriya",
    tagline: "Ancient 5th-century rock fortress, jungle panoramas & sunrise climbs.",
    region: "Cultural Triangle",
    position: "0% 0%",
    icon: "🏰",
    rating: "4.9",
    reviews: "3,240",
    vibe: "Ancient History & Sunrise Hikes",
    bestTime: "Nov - Apr",
    estCost: "$42",
    highlights: ["5th-Century Rock Fortress Climb", "Pidurangala Sunrise Viewpoint", "Traditional Village Rice & Curry Lunch"],
    badge: "UNESCO World Heritage Site"
  },
  {
    name: "Ella",
    tagline: "Emerald tea plantations, blue train mountain rides & roaring waterfalls.",
    region: "Hill Country",
    position: "50% 0%",
    icon: "🚂",
    rating: "4.95",
    reviews: "4,510",
    vibe: "Mist, Mountains & Scenic Rail Rides",
    bestTime: "Dec - Mar",
    estCost: "$38",
    highlights: ["Nine Arch Bridge Train Photo Stop", "Little Adam's Peak Sunset Hike", "Diyaluma & Ravana Waterfall Dip"],
    badge: "Iconic Mountain Route"
  },
  {
    name: "Galle",
    tagline: "Cobblestone fort alleys, boutique heritage stays & sunset ocean ramparts.",
    region: "South Coast",
    position: "100% 0%",
    icon: "⚓",
    rating: "4.85",
    reviews: "2,890",
    vibe: "Colonial Fort & Ocean Sunset Ramparts",
    bestTime: "Dec - Apr",
    estCost: "$30",
    highlights: ["Galle Lighthouse & Fort Ramparts", "Artisan Cafes & Gem Boutiques", "Unawatuna Coastal Sunset"],
    badge: "17th-Century Dutch Fort"
  },
  {
    name: "Yala",
    tagline: "Dawn safari jeeps, dense dry-zone jungle & wild leopard tracking.",
    region: "Wildlife",
    position: "0% 100%",
    icon: "🐆",
    rating: "4.88",
    reviews: "2,120",
    vibe: "Wild Leopards & Jungle Game Drives",
    bestTime: "Feb - Jul",
    estCost: "$72",
    highlights: ["Open-Top 4x4 Leopard Safari", "Wild Elephant Herd Sightings", "Eco Luxury Nature Camps"],
    badge: "Top Wildlife Sanctuary"
  },
  {
    name: "Mirissa",
    tagline: "Palm-fringed surf bays, blue whale expeditions & beachfront dining.",
    region: "Beach",
    position: "50% 100%",
    icon: "🌊",
    rating: "4.82",
    reviews: "3,940",
    vibe: "Turquoise Waves & Sunset Beach Bars",
    bestTime: "Nov - Apr",
    estCost: "$45",
    highlights: ["Ocean Blue Whale & Dolphin Tour", "Coconut Tree Hill Sunrise", "Beginner Surf Lessons & Seafood Dinners"],
    badge: "Whale Watching Haven"
  },
  {
    name: "Trincomalee",
    tagline: "Crystal-clear eastern seas, ancient cliff temples & coral reef diving.",
    region: "East Coast",
    position: "100% 100%",
    icon: "🤿",
    rating: "4.91",
    reviews: "1,650",
    vibe: "Untouched Beaches & Coral Marine Park",
    bestTime: "May - Sep",
    estCost: "$40",
    highlights: ["Pigeon Island Marine Park Snorkeling", "Koneswaram Temple Cliff Walk", "Nilaveli Quiet Sandy Beaches"],
    badge: "Protected Marine Reserve"
  }
];

export const travelerTypes = [
  {
    id: "Family",
    label: "Family & Kids",
    emoji: "👨‍👩‍👧‍👦",
    badge: "Most Popular",
    tagline: "Kid-Friendly & Relaxed Pace",
    note: "Kid-friendly hotels with pools, gentle pace & AC van",
    pills: ["🏊 Pool Resorts", "🚐 Private AC Van", "⏱️ Gentle Pace", "🍱 Kid Meals"],
    accent: "#f3bd5a"
  },
  {
    id: "Couple",
    label: "Couples & Honeymoon",
    emoji: "💑",
    badge: "Romantic Escape",
    tagline: "Boutique Villas & Sunsets",
    note: "Romantic sunsets, boutique tea villas & quiet beaches",
    pills: ["🏡 Tea Villas", "🕯️ Private Dinners", "🏖️ Quiet Beaches", "🌅 Sunsets"],
    accent: "#e84393"
  },
  {
    id: "Solo",
    label: "Solo & Friends",
    emoji: "🎒",
    badge: "Adventure & Surf",
    tagline: "Highland Trains & Vibrant Bays",
    note: "Scenic train rides, surf spots & vibrant hostels",
    pills: ["🚂 Blue Train", "🏄 Beginner Surf", "🤝 Social Hostels", "🏔️ Peak Hikes"],
    accent: "#00cec9"
  },
  {
    id: "Seniors",
    label: "Seniors & Leisure",
    emoji: "👵",
    badge: "Maximum Comfort",
    tagline: "Chauffeur & Luxury Stays",
    note: "Comfortable private driver, minimal walking & luxury stays",
    pills: ["🚘 Private Chauffeur", "🛗 Zero-Stairs", "☕ Leisure Pace", "👑 5-Star Stays"],
    accent: "#1dbfa9"
  }
];

export const tripVibes = [
  { id: "Sigiriya", label: "Ancient Temples & Rock Citadel", emoji: "🏰", tag: "UNESCO Heritage", desc: "Climb the 5th-century rock citadel & ancient caves." },
  { id: "Ella", label: "Highland Blue Train & Tea Valleys", emoji: "🚂", tag: "Highland Rail", desc: "Ride the iconic mountain railway past tea estates." },
  { id: "Yala", label: "Wild Elephant & Leopard Safaris", emoji: "🐆", tag: "Jungle Wildlife", desc: "Dawn 4x4 open safari jeeps tracking wild leopards." },
  { id: "Mirissa", label: "Surf Waves & Whale Watching", emoji: "🌊", tag: "Ocean & Beaches", desc: "Turquoise surf breaks & blue whale ocean tours." },
  { id: "Galle", label: "Dutch Fort Alleys & Sunset Ramparts", emoji: "⚓", tag: "Colonial Fort", desc: "Walk 17th-century cobblestone bastions & cafes." },
  { id: "Trincomalee", label: "East Coast Beaches & Coral Reefs", emoji: "🤿", tag: "Coral Reefs", desc: "Snorkel protected marine parks & soft sand beaches." }
];

export const videoStories = [
  {
    id: 1,
    title: "The Cloud Fortress of Sigiriya",
    region: "Cultural Triangle",
    badge: "UNESCO Citadel",
    duration: "0:45 min",
    video: "/sri-lanka-hero.mp4",
    poster: "/sri-lanka-journey-hero.png",
    vibe: "Ancient Majesty",
    quote: "Built in the 5th century atop a 200m sheer granite rock rising out of primeval jungle.",
    stats: "370m Elevation | 1,200 Steps",
    bgPos: "0% 0%"
  },
  {
    id: 2,
    title: "Nine Arch Railway & Highland Mist",
    region: "Hill Country",
    badge: "Scenic Rail Journey",
    duration: "1:15 min",
    video: "/sri-lanka-hero.mp4",
    poster: "/sri-lanka-journey-hero.png",
    vibe: "Highland Mist",
    quote: "Wind through rolling emerald tea estates and Victorian arch bridges on the iconic blue train.",
    stats: "1,041m Altitude | 24°C Year-Round",
    bgPos: "50% 0%"
  },
  {
    id: 3,
    title: "Wild Leopards of Yala Safari",
    region: "Wildlife Reserve",
    badge: "Highest Leopard Density",
    duration: "0:58 min",
    video: "/sri-lanka-hero.mp4",
    poster: "/sri-lanka-journey-hero.png",
    vibe: "Jungle Dawns",
    quote: "Track wild Sri Lankan leopards, sloth bears, and elephant herds roaming free in dry-zone sanctuaries.",
    stats: "978 sq km | 44 Mammal Species",
    bgPos: "0% 100%"
  },
  {
    id: 4,
    title: "Dutch Fort Sunset & Surfing Bays",
    region: "South Coast",
    badge: "Coastal Paradise",
    duration: "1:05 min",
    video: "/sri-lanka-hero.mp4",
    poster: "/sri-lanka-journey-hero.png",
    vibe: "Ocean Breeze",
    quote: "Walk cobblestone ramparts, surf warm turquoise point breaks, and dine on ocean-fresh catch.",
    stats: "28°C Sea Temp | 17th-Cent Ramparts",
    bgPos: "100% 0%"
  }
];

export const testimonials = [
  {
    author: {
      name: "Elena Rostova",
      handle: "@elena_travels",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
    },
    text: "Ceylon Compass AI created a 10-day route that hit every spot we wanted: Sigiriya sunrise, Kandy to Ella blue train, and Yala safari! Seamless and stress-free."
  },
  {
    author: {
      name: "Marcus Vance",
      handle: "@marcus_v",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
    },
    text: "The customizer algorithm recommended boutique tea villas and private drivers at half the agency price. Best Sri Lanka travel tool available."
  },
  {
    author: {
      name: "Sophia Chen",
      handle: "@sophia_sea",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    },
    text: "The interactive map and AI chat answered all our questions about monsoon timing and whale watching in Mirissa. 10/10 recommendation!"
  }
];

export const luxuryHotels = [
  {
    id: "h1",
    name: "Tea Ridge Villas & Cabins",
    city: "Ella / Hill Country",
    style: "Hill Country Cabin",
    price: "$145",
    nightly: 145,
    rating: "4.95",
    reviews: "1,420",
    bgPos: "50% 0%",
    copy: "Panoramic tea valley infinity deck, private fireplace, farm-to-table breakfast included.",
    amenities: ["Tea Valley Deck", "Fireplace", "Organic Dining", "Infinity Pool"]
  },
  {
    id: "h2",
    name: "Fort House No. 07 Heritage",
    city: "Galle Dutch Fort",
    style: "Heritage Boutique",
    price: "$180",
    nightly: 180,
    rating: "4.98",
    reviews: "980",
    bgPos: "100% 0%",
    copy: "Located inside the ancient fort walls. High ceilings, courtyard plunge pool & sunset ramparts.",
    amenities: ["Plunge Pool", "Fort Location", "Artisan Breakfast", "High Ceilings"]
  },
  {
    id: "h3",
    name: "Cove Palm Beach Retreat",
    city: "Mirissa Coast",
    style: "Beachfront Villa",
    price: "$165",
    nightly: 165,
    rating: "4.92",
    reviews: "2,150",
    bgPos: "50% 100%",
    copy: "Private beach bay access, tropical palm gardens, morning ocean yoga & surf equipment.",
    amenities: ["Private Bay", "Beach Bar", "Ocean Yoga", "Surf Deck"]
  },
  {
    id: "h4",
    name: "Wild Coast Eco Leopard Lodge",
    city: "Yala Wilderness",
    style: "Eco Safari Pod",
    price: "$220",
    nightly: 220,
    rating: "4.96",
    reviews: "860",
    bgPos: "0% 100%",
    copy: "Luxury air-conditioned canvas pods nestled between jungle and ocean with private 4x4 drivers.",
    amenities: ["Private 4x4 Driver", "Jungle Plunge Pool", "Bush Dinners", "All Inclusive"]
  }
];

export const faqItems = [
  {
    q: "Do I need an ETA / Visa before traveling to Sri Lanka?",
    a: "Yes! Most international travelers can apply online for an Electronic Travel Authorization (ETA) in 5 minutes via the official portal. Processing is fast and valid for 30 days."
  },
  {
    q: "When is the best month to visit Sri Lanka?",
    a: "Sri Lanka is a year-round destination thanks to two opposing monsoon seasons! Dec – Apr is ideal for the West & South Coasts (Galle, Mirissa, Ella), while May – Sep is perfect for the East Coast (Trincomalee)."
  },
  {
    q: "Is it better to take the Train or hire a Private Driver?",
    a: "We recommend a hybrid approach! The Kandy to Ella train ride is world-famous for its scenery and should not be missed. For convenience between cities and safaris, a private car with driver is comfortable and very affordable."
  },
  {
    q: "How accurate is the AI Budget Planner?",
    a: "Our algorithm calculates real-time costs based on current hotel rates, driver daily allowances, safari jeep fees, and museum entry tickets with 98% accuracy."
  }
];

export const mapHotspotsData = [
  {
    id: "sigiriya",
    name: "Sigiriya & Dambulla",
    region: "Cultural Triangle",
    icon: "🏰",
    coords: { top: "38%", left: "49%" },
    rating: "4.9",
    tagline: "Ancient 5th-century rock palace & sacred cave temples surrounded by wild jungle.",
    bestTime: "Nov – Apr",
    category: "UNESCO Heritage",
    nearbyAttractions: [
      { name: "Pidurangala Rock Sunrise Hike", dist: "2.1 km away", desc: "Best panoramic view of Sigiriya Rock at dawn." },
      { name: "Dambulla Golden Cave Temple", dist: "18 km away", desc: "Largest cave temple complex with 150+ Buddha statues." },
      { name: "Minneriya Elephant Gathering", dist: "24 km away", desc: "Witness 300+ wild elephants at the ancient reservoir." }
    ]
  },
  {
    id: "kandy",
    name: "Kandy & Nuwara Eliya",
    region: "Hill Country",
    icon: "☕",
    coords: { top: "52%", left: "45%" },
    rating: "4.8",
    tagline: "Royal sacred lake city surrounded by misty emerald tea gardens & waterfalls.",
    bestTime: "Dec – Apr",
    category: "Tea & Mountains",
    nearbyAttractions: [
      { name: "Temple of the Sacred Tooth Relic", dist: "In City Center", desc: "Sri Lanka's most venerated Buddhist shrine." },
      { name: "Royal Botanical Gardens Peradeniya", dist: "5.5 km away", desc: "147-acre orchid & giant bamboo paradise." },
      { name: "Damro Labookellie Tea Estate", dist: "45 km away", desc: "Scenic mountain tea tasting & factory tour." }
    ]
  },
  {
    id: "ella",
    name: "Ella & Nine Arch",
    region: "Highlands",
    icon: "🚂",
    coords: { top: "62%", left: "55%" },
    rating: "4.95",
    tagline: "World-famous mountain train ride, roaring waterfalls & peak panoramic viewpoints.",
    bestTime: "Dec – Mar",
    category: "Tea & Mountains",
    nearbyAttractions: [
      { name: "Nine Arch Railway Bridge", dist: "2.5 km away", desc: "Iconic colonial-era viaduct train photo location." },
      { name: "Little Adam's Peak", dist: "3.0 km away", desc: "Easy 45-min sunset mountain hike with 360° views." },
      { name: "Diyaluma Waterfall Dip", dist: "28 km away", desc: "Natural rock infinity pools at Sri Lanka's 2nd highest fall." }
    ]
  },
  {
    id: "galle",
    name: "Galle Fort & Coast",
    region: "South Coast",
    icon: "⚓",
    coords: { top: "84%", left: "34%" },
    rating: "4.85",
    tagline: "17th-century Dutch Fort, cobblestone artisan alleys & ocean sunset ramparts.",
    bestTime: "Dec – Apr",
    category: "UNESCO Heritage",
    nearbyAttractions: [
      { name: "Galle Lighthouse & Bastions", dist: "In Fort", desc: "Sunset walk along ancient stone ramparts." },
      { name: "Unawatuna Jungle Beach", dist: "6 km away", desc: "Hidden turquoise cove sheltered by coral reefs." },
      { name: "Koggala Stilt Fishermen", dist: "14 km away", desc: "Traditional coastal ocean fishing art." }
    ]
  },
  {
    id: "mirissa",
    name: "Mirissa & Weligama",
    region: "South Coast",
    icon: "🌊",
    coords: { top: "88%", left: "44%" },
    rating: "4.9",
    tagline: "Golden surf beaches, Coconut Tree Hill sunset spot & blue whale watching.",
    bestTime: "Nov – Apr",
    category: "Beaches & Coast",
    nearbyAttractions: [
      { name: "Coconut Tree Hill", dist: "1.2 km away", desc: "Famous palm-studded ocean cliff sunrise spot." },
      { name: "Weligama Bay Surf Schools", dist: "8 km away", desc: "World-class gentle waves for beginner surfers." },
      { name: "Mirissa Harbor Whale Safari", dist: "Offshore", desc: "Catamaran tours to spot wild Blue Whales & dolphins." }
    ]
  },
  {
    id: "yala",
    name: "Yala National Park",
    region: "Wildlife Safaris",
    icon: "🐆",
    coords: { top: "76%", left: "68%" },
    rating: "4.92",
    tagline: "Highest leopard density in the world, wild elephants, sloth bears & jungle lagoons.",
    bestTime: "Feb – Jul",
    category: "Wildlife & Nature",
    nearbyAttractions: [
      { name: "Block 1 Safari Drive", dist: "Park Entrance", desc: "Prime leopard & sloth bear tracking zone." },
      { name: "Kirinda Rock Temple & Beach", dist: "12 km away", desc: "Dramatic ocean cliff shrine overlooking the Indian Ocean." },
      { name: "Bundala Bird Sanctuary", dist: "28 km away", desc: "RAMSAR wetland famous for flamingos & migratory birds." }
    ]
  },
  {
    id: "trincomalee",
    name: "Trincomalee & Nilaveli",
    region: "East Coast",
    icon: "🤿",
    coords: { top: "28%", left: "70%" },
    rating: "4.88",
    tagline: "Pristine white sand beaches, Pigeon Island coral reef snorkeling & cliffside temples.",
    bestTime: "May – Sep",
    category: "Beaches & Coast",
    nearbyAttractions: [
      { name: "Pigeon Island Marine National Park", dist: "1 km offshore", desc: "Snorkel with blacktip reef sharks & sea turtles." },
      { name: "Koneswaram Temple of 1000 Pillars", dist: "In City", desc: "Clifftop Hindu temple over Swami Rock cliff." },
      { name: "Nilaveli Quiet Beach", dist: "12 km away", desc: "Powder-soft white sand & calm ocean waters." }
    ]
  }
];

export const placeCosts = {
  Sigiriya: { cost: 42, activity: "Sigiriya sunrise climb + village lunch" },
  Ella: { cost: 38, activity: "Tea train, Nine Arch Bridge, waterfall stop" },
  Galle: { cost: 30, activity: "Fort walk, coastal dinner, boutique shopping" },
  Yala: { cost: 72, activity: "Shared safari jeep and park timing support" },
  Mirissa: { cost: 45, activity: "Surf lesson or whale watching estimate" },
  Trincomalee: { cost: 40, activity: "Snorkel reef and temple visit" }
};

export const CURRENCY_RATES = {
  USD: { symbol: "$", rate: 1.0, locale: "en-US", code: "USD" },
  EUR: { symbol: "€", rate: 0.92, locale: "de-DE", code: "EUR" },
  GBP: { symbol: "£", rate: 0.78, locale: "en-GB", code: "GBP" },
  AUD: { symbol: "A$", rate: 1.52, locale: "en-AU", code: "AUD" },
  LKR: { symbol: "Rs.", rate: 305.0, locale: "en-LK", code: "LKR" }
};

export function currency(usdValue, currencyCode = 'USD') {
  const curr = CURRENCY_RATES[currencyCode] || CURRENCY_RATES.USD;
  const converted = (Number(usdValue) || 0) * curr.rate;
  if (currencyCode === 'LKR') {
    return `Rs. ${Math.round(converted).toLocaleString('en-US')}`;
  }
  return new Intl.NumberFormat(curr.locale, {
    style: "currency",
    currency: curr.code,
    maximumFractionDigits: 0
  }).format(Math.round(converted));
}
