import "dotenv/config";
import cors from "cors";
import express from "express";
import OpenAI from "openai";
import { initBackgroundFareScheduler, executeFareCheckJob, getCronStatus } from "./cronJob.js";

const app = express();
const port = process.env.PORT || 8787;

// Initialize OpenAI Client
const openaiApiKey = process.env.OPENAI_API_KEY;
const client = openaiApiKey ? new OpenAI({ apiKey: openaiApiKey }) : null;
const modelName = process.env.OPENAI_MODEL || "gpt-4o-mini";

app.use(cors({ origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"] }));
app.use(express.json({ limit: "2mb" }));

// Initialize Node-Cron Scheduler
initBackgroundFareScheduler();

// Train Routes Database
const trainRoutesData = {
  "KANDY_ELLA": {
    routeName: "Kandy → Nanu Oya (Nuwara Eliya) → Ella",
    tagline: "World-Famous Scenic Mountain Line through Tea Estates & Cloud Forests",
    trains: [
      {
        name: "Ella Odyssey (Luxury Tourist Train)",
        no: "1041",
        depKandy: "07:00 AM",
        arrElla: "01:50 PM",
        duration: "6h 50m",
        photoStops: ["St. Clair's Waterfall (10 min)", "Demodara Loop (10 min)", "Nine Arch Bridge (15 min)"],
        prices: {
          firstObservationLKR: 5000,
          firstObservationUSD: 16.4,
          firstACLKR: 4000,
          firstACUSD: 13.1,
          secondReservedLKR: 2500,
          secondReservedUSD: 8.2
        },
        bestSide: "Right side from Kandy to Nanu Oya, Left side from Nanu Oya to Ella",
        badge: "Most Popular Tourist Train",
        badgeColor: "emerald"
      },
      {
        name: "Podi Menike Express",
        no: "1005",
        depKandy: "08:47 AM",
        arrElla: "03:25 PM",
        duration: "6h 38m",
        prices: {
          firstObservationLKR: 3000,
          firstObservationUSD: 9.8,
          firstACLKR: 2500,
          firstACUSD: 8.2,
          secondReservedLKR: 1500,
          secondReservedUSD: 4.9,
          thirdReservedLKR: 800,
          thirdReservedUSD: 2.6
        },
        bestSide: "Right side from Kandy to Nanu Oya for waterfall views",
        badge: "Daily Express",
        badgeColor: "amber"
      },
      {
        name: "Udarata Menike Express",
        no: "1015",
        depKandy: "11:10 AM",
        arrElla: "05:45 PM",
        duration: "6h 35m",
        prices: {
          firstACLKR: 2500,
          firstACUSD: 8.2,
          secondReservedLKR: 1500,
          secondReservedUSD: 4.9,
          thirdReservedLKR: 800,
          thirdReservedUSD: 2.6
        },
        bestSide: "Left side from Nanu Oya for tea estate panorama",
        badge: "Sunset Mountain Express",
        badgeColor: "cyan"
      }
    ]
  },
  "COLOMBO_KANDY": {
    routeName: "Colombo Fort → Kandy",
    tagline: "Hill Country Gateway Line rising from coastal plains to the Royal Capital",
    trains: [
      {
        name: "Intercity Express",
        no: "1029",
        depColombo: "07:00 AM",
        arrKandy: "09:30 AM",
        duration: "2h 30m",
        prices: {
          firstACLKR: 2000,
          firstACUSD: 6.5,
          secondReservedLKR: 1200,
          secondReservedUSD: 3.9
        },
        bestSide: "Right side for Kadugannawa Pass valley views",
        badge: "Fastest Commuter",
        badgeColor: "emerald"
      }
    ]
  },
  "COLOMBO_GALLE": {
    routeName: "Colombo Fort → Galle → Matara",
    tagline: "Coastal Ocean Railway hugging the Indian Ocean shore",
    trains: [
      {
        name: "Rajarata Rejini (Coastal Express)",
        no: "8086",
        depColombo: "02:30 PM",
        arrGalle: "04:45 PM",
        duration: "2h 15m",
        prices: {
          firstACLKR: 1800,
          firstACUSD: 5.9,
          secondReservedLKR: 1000,
          secondReservedUSD: 3.3
        },
        bestSide: "Right side facing the ocean waves",
        badge: "Sunset Beach Route",
        badgeColor: "cyan"
      }
    ]
  }
};

// Root Endpoint GET /
app.get("/", (req, res) => {
  res.json({
    service: "Ceylon Compass Travel Financial & Intelligence Suite",
    status: "online",
    openai_configured: Boolean(client),
    cron_scheduler: getCronStatus(),
    endpoints: {
      chat: "POST /api/chat",
      planner: "POST /api/planner/generate",
      flights: "POST /api/flights/search",
      trains: "POST /api/trains/search",
      predict_budget: "POST /api/budget/predict",
      cron_status: "GET /api/cron/status",
      health: "GET /api/health"
    }
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    openai_configured: Boolean(client),
    cron_scheduler: getCronStatus()
  });
});

// Endpoint: Train Search & Timetable API (/api/trains/search)
app.post("/api/trains/search", (req, res) => {
  const { routeKey = "KANDY_ELLA" } = req.body;
  const routeData = trainRoutesData[routeKey] || trainRoutesData.KANDY_ELLA;

  res.json({
    routeKey,
    routeName: routeData.routeName,
    tagline: routeData.tagline,
    officialBookingPortal: "https://seatreservation.railway.gov.lk",
    advanceBookingDays: 30,
    bookingOpensTimeSL: "10:00 AM (Sri Lanka Time)",
    seatClasses: [
      {
        className: "1st Class Observation Saloon",
        description: "Reclining seats with huge panoramic glass rear window.",
        amenities: ["Large Viewing Window", "Air Conditioning", "Reserved Numbered Seat", "Quiet Cabin"],
        avgPriceLKR: 3500,
        avgPriceUSD: 11.5
      },
      {
        className: "1st Class Air-Conditioned (1st AC)",
        description: "Comfortable air-conditioned carriage with reclining seats.",
        amenities: ["Air Conditioning", "Reclining Seats", "Reserved Seat"],
        avgPriceLKR: 2500,
        avgPriceUSD: 8.2
      },
      {
        className: "2nd Class Reserved Seat",
        description: "Openable windows for photography with overhead fans and reserved seats.",
        amenities: ["Open Windows (Best for Photos)", "Overhead Fans", "Reserved Seat"],
        avgPriceLKR: 1500,
        avgPriceUSD: 4.9
      },
      {
        className: "3rd Class Reserved Seat",
        description: "Budget reserved seating with open windows.",
        amenities: ["Open Windows", "Reserved Seat", "Budget Friendly"],
        avgPriceLKR: 800,
        avgPriceUSD: 2.6
      }
    ],
    trains: routeData.trains
  });
});

// Node-Cron Status & Run Now Endpoints
app.get("/api/cron/status", (req, res) => {
  res.json(getCronStatus());
});

app.post("/api/cron/run-now", async (req, res) => {
  const result = await executeFareCheckJob();
  res.json(result);
});

// Budget Prediction Engine Endpoint (/api/budget/predict)
app.post("/api/budget/predict", (req, res) => {
  const {
    originCode = "LHR",
    passengers = 1,
    durationDays = 5,
    userAccommodationBudgetUSD = 500,
    historicalTripsCount = 3
  } = req.body;

  const originFlightData = {
    LHR: { basePriceUSD: 680 },
    DXB: { basePriceUSD: 340 },
    SIN: { basePriceUSD: 390 },
    SYD: { basePriceUSD: 850 }
  };

  const baseUSD = originFlightData[originCode]?.basePriceUSD || 680;
  const flightFareTotal = baseUSD * passengers;

  const historicalSpendingFactor = historicalTripsCount > 0 ? 1.08 : 1.0;
  const projectedChauffeurTransport = Math.round(durationDays * 45 * historicalSpendingFactor);
  const projectedActivities = Math.round(durationDays * 35 * historicalSpendingFactor);
  const projectedFood = Math.round(durationDays * 25 * passengers * historicalSpendingFactor);
  const totalProjected = flightFareTotal + userAccommodationBudgetUSD + projectedChauffeurTransport + projectedActivities + projectedFood;

  res.json({
    predictionEngine: "Rule-Based Historical Spending Model v2.4",
    totalProjectedUSD: Math.round(totalProjected),
    projectedCostBreakdownUSD: {
      flightFareTotal,
      accommodationTotal: userAccommodationBudgetUSD,
      chauffeurTransport: projectedChauffeurTransport,
      activitiesPermits: projectedActivities,
      foodDining: projectedFood
    }
  });
});

// Real-time Flight Ticket Search API (/api/flights/search)
app.post("/api/flights/search", (req, res) => {
  const { originCode = "LHR", cabinClass = "Economy", departureDate, passengers = 1 } = req.body;
  const basePriceUSD = originCode === "DXB" ? 340 : originCode === "SIN" ? 390 : originCode === "SYD" ? 850 : 680;
  const classMultiplier = cabinClass === "Business" ? 2.8 : cabinClass === "First" ? 4.5 : cabinClass === "Premium Economy" ? 1.4 : 1.0;
  const baseRate = Math.round(basePriceUSD * classMultiplier * passengers);

  const airlinesList = [
    {
      airline: "SriLankan Airlines",
      code: "UL",
      flightNo: "UL-504",
      logo: "✈️",
      priceUSD: baseRate,
      type: "Direct Non-Stop",
      duration: "10h 30m",
      layover: "None (Direct)",
      baggage: "30 kg Checked + 7 kg Cabin",
      badge: "Fastest Direct Route",
      badgeColor: "emerald"
    },
    {
      airline: "Qatar Airways",
      code: "QR",
      flightNo: "QR-668",
      logo: "🟣",
      priceUSD: Math.round(baseRate * 1.05),
      type: "1 Stop",
      duration: "14h 15m",
      layover: "Doha (DOH) 1h 55m",
      baggage: "30 kg Checked + 7 kg Cabin",
      badge: "Best Layover Hub",
      badgeColor: "cyan"
    },
    {
      airline: "Emirates",
      code: "EK",
      flightNo: "EK-652",
      logo: "🔴",
      priceUSD: Math.round(baseRate * 1.12),
      type: "1 Stop",
      duration: "13h 40m",
      layover: "Dubai (DXB) 2h 10m",
      baggage: "35 kg Checked + 7 kg Cabin",
      badge: "Top Rated Service",
      badgeColor: "amber"
    }
  ];

  res.json({
    origin: originCode,
    destination: "Colombo Bandaranaike (CMB)",
    cabinClass,
    passengers,
    currency: "USD",
    cheapestPriceUSD: Math.min(...airlinesList.map(a => a.priceUSD)),
    averagePriceUSD: Math.round(airlinesList.reduce((acc, curr) => acc + curr.priceUSD, 0) / airlinesList.length),
    monthlyTrends: [
      { month: "Jan", price: Math.round(baseRate * 1.1) },
      { month: "Feb", price: Math.round(baseRate * 0.95) },
      { month: "Mar", price: Math.round(baseRate * 0.9) },
      { month: "Apr", price: Math.round(baseRate * 1.05) },
      { month: "May", price: Math.round(baseRate * 0.85) },
      { month: "Jun", price: Math.round(baseRate * 0.88) },
      { month: "Jul", price: Math.round(baseRate * 1.25) },
      { month: "Aug", price: Math.round(baseRate * 1.3) },
      { month: "Sep", price: Math.round(baseRate * 0.85) },
      { month: "Oct", price: Math.round(baseRate * 0.92) },
      { month: "Nov", price: Math.round(baseRate * 1.0) },
      { month: "Dec", price: Math.round(baseRate * 1.4) }
    ],
    flights: airlinesList
  });
});

// Endpoint 1: AI Chat Assistant (/api/chat)
// Intelligent Sri Lanka AI Knowledge Engine for Local & Offline Responses
function generateSriLankaAiReply(userPrompt) {
  const query = (userPrompt || "").toLowerCase();

  // 1. Tea Country / 3-day / Nuwara Eliya / Ella / Train Trek
  if (query.includes("3-day") || query.includes("3 day") || query.includes("tea country") || query.includes("nuwara eliya") || query.includes("ella")) {
    return `☕ **Ultimate 3-Day Ceylon Tea Country Expedition:**

### 🍃 **Day 1: Kandy to Nuwara Eliya ("Little England")**
- **Morning**: Board the morning train from Kandy Royal Station or drive through Ramboda Pass.
- **Midday**: Visit **St. Clair's & Ramboda Waterfalls**, then tour the historic **Bluefield & Pedro Tea Factory** to learn authentic orthodox tea plucking & tasting.
- **Evening**: Stroll around **Lake Gregory** & Victoria Park. Enjoy high tea at Grand Hotel.
- **Stay**: *Heritance Tea Factory Nuwara Eliya* or *Grand Hotel*.

### 🚂 **Day 2: Highland Blue Train to Ella & Nine Arch Bridge**
- **Morning**: Scenic morning hike at **Horton Plains National Park** to the 880m vertical drop at *World's End*.
- **Afternoon**: Board the iconic **Highland Blue Train** from Nanu Oya to Ella (approx 3 hours through mist-covered tea hills).
- **Late Afternoon**: Sunset photo walk at the world-famous **Nine Arch Viaduct Bridge**.
- **Stay**: *98 Acres Eco Resort Ella*.

### 🏔️ **Day 3: Ella Rock & Ravana Waterfalls**
- **Morning**: Sunrise hike up **Little Adam's Peak** or **Ella Rock Summit**.
- **Midday**: Experience the *Flying Ravana Mega Zipline* and dip in **Ravana Waterfalls**.
- **Afternoon**: Onward transfer to Yala Safari National Park or Galle Dutch Fort.

💡 *Tip: Book your 1st Class Observation car tickets 30 days in advance via our **Trains** tab!*`;
  }

  // 2. 7-Day / Family Itinerary / Colombo start
  if (query.includes("7-day") || query.includes("7 day") || query.includes("family") || query.includes("itinerary")) {
    return `🌴 **Grand 7-Day Sri Lanka Island Highlights Itinerary:**

- 📍 **Day 1: Colombo / Negombo**: Airport arrival, private AC chauffeur pick-up, lagoon catamaran ride & beach relaxation.
- 🏰 **Day 2: Sigiriya Lion Rock**: Climb the 5th-century UNESCO Rock Fortress & Dambulla Golden Cave Temple.
- 🐘 **Day 3: Minneriya Elephant Safari**: Open 4x4 Jeep safari tracking wild elephant herds.
- 👑 **Day 4: Kandy Hill Capital**: Sacred Temple of Tooth Relic & Royal Botanical Gardens Peradeniya.
- 🚂 **Day 5: Tea Country Blue Train**: Kandy to Nuwara Eliya & Ella scenic train trek through cloud forests.
- 🐆 **Day 6: Yala Leopard Safari**: Early morning safari in Yala National Park Block 1.
- 🏖️ **Day 7: Galle Dutch Fort & Departure**: Walk the 17th-century Dutch ramparts, shopping & transfer to Colombo BIA Airport.

💡 *You can generate & save a customized day-by-day itinerary with budget estimates in our **Customizer (/planner)** tab!*`;
  }

  // 3. Train tickets / Kandy to Ella / Observation car
  if (query.includes("train") || query.includes("observation") || query.includes("ticket") || query.includes("podi menike") || query.includes("1st class")) {
    return `🚂 **Sri Lanka Railways Scenic Train Ticket Guide:**

### 🎟️ **Top Scenic Train Routes:**
1. **Kandy → Nanu Oya (Nuwara Eliya) → Ella**:
   - **Ella Odyssey Special Express #1041** (Departs 07:00 AM, includes 10-min photo stops at Nine Arch Viaduct & Demodara Loop).
   - **Podi Menike Express #1005** (Departs 08:47 AM).
   - **Udarata Menike Express #1015** (Departs 11:10 AM).
2. **Colombo Fort → Kandy**:
   - Intercity Express #1029 (Departs 07:00 AM, 2h 30m).
3. **Colombo → Galle (Coastal Ocean Line)**:
   - Rajarata Rejini Coastal Express #8086 (Departs 02:30 PM).

### 💡 **Seat Classes & Prices:**
- **1st Class Observation Car**: LKR 3,500 - 5,000 ($11 - $16 USD) - Panoramic glass rear window & AC.
- **1st Class AC Compartment**: LKR 2,500 - 3,000 ($8 - $10 USD) - Reclining seats & climate control.
- **2nd Class Reserved Seat**: LKR 1,500 - 1,800 ($5 - $6 USD) - Open windows (Best for photography!).

📅 *Note: Official tickets open 30 days prior to departure date at 10:00 AM Sri Lanka Time. Check live schedules on our **Trains** tab!*`;
  }

  // 4. Safaris / Leopards / Yala / Wilpattu / September
  if (query.includes("safari") || query.includes("leopard") || query.includes("yala") || query.includes("wilpattu") || query.includes("september") || query.includes("park")) {
    return `🐆 **Sri Lanka Wildlife Safari & Leopard Guide:**

### 🐾 **Best National Parks:**
1. **Yala National Park (Block 1 - Palatupana)**:
   - **World Highest Leopard Density**: Peak chance of sighting Sri Lankan Leopards (*Panthera pardus kotiya*), Sloth Bears, and Asian Elephants.
   - **Best Season**: July to October (Dry season forces animals to gather around remaining waterholes).
2. **Wilpattu National Park**:
   - Sri Lanka's largest national park featuring natural rain-fed lakes (*Villus*). Excellent for quiet leopard tracking & sloth bear sightings.
3. **Minneriya & Kaudulla National Parks**:
   - Famous for **"The Elephant Gathering"** (August to October) where over 300+ wild elephants gather around the ancient Minneriya reservoir tank.

💡 *Tip: Morning safaris start at 05:30 AM; afternoon safaris start at 02:30 PM. Book private 4x4 Jeeps with expert trackers!*`;
  }

  // 5. Luxury Hotels / Tea Factory / Heritance
  if (query.includes("hotel") || query.includes("resort") || query.includes("villa") || query.includes("stay") || query.includes("luxury")) {
    return `🏨 **Featured Luxury Hotels & Heritage Tea Estates:**

1. **Heritance Tea Factory Nuwara Eliya** ($175 USD / Night):
   - Unique 5-star luxury hotel converted from a 19th-century colonial tea factory surrounded by organic tea fields at 2,000m altitude.
2. **98 Acres Eco Resort Ella** ($210 USD / Night):
   - Award-winning luxury eco-chalets built on a scenic 98-acre tea estate overlooking Ella Gap & Little Adam's Peak.
3. **Heritance Kandy** ($175 USD / Night):
   - Riverside luxury sanctuary nestled in the Kandyan hills along the Mahaweli River.
4. **Heritance Ahungalla** ($185 USD / Night):
   - Icon of tropical modernism designed by legendary architect Geoffrey Bawa on the Southern beachfront.

💡 *Browse room packages, photos, and amenities on our **Hotels** tab!*`;
  }

  // 6. Visa / ETA
  if (query.includes("visa") || query.includes("eta") || query.includes("entry") || query.includes("passport")) {
    return `🛂 **Sri Lanka Visa & Tourist ETA Entry Requirements:**

- **Electronic Travel Authorization (ETA)**: International visitors must apply online via the official portal (\`eta.gov.lk\`) before arrival.
- **Validity**: Standard Tourist ETA is valid for **30 days** from date of entry with **double entry** privileges.
- **Passport Requirements**: Passport must be valid for at least **6 months** from your intended departure date.
- **Processing Time**: Online approval usually arrives within 24 to 48 hours via email.`;
  }

  // 7. General Ceylon Compass Concierge Fallback
  return `🌴 **Welcome to Ceylon Compass Luxury Travel Concierge!**

I am your dedicated Sri Lanka travel AI assistant. Here is how I can help you plan an unforgettable expedition:

- 🚂 **Train Timetables & Tickets**: Schedules, Observation car rates & booking tips for Kandy-to-Ella & Coastal express lines.
- 🗺️ **Custom Itineraries**: Tailored 3-day, 7-day, or 14-day routes starting from Colombo, Kandy, or Galle.
- 🐆 **Wildlife Safaris**: Leopard tracking in Yala, Sloth bears in Wilpattu, and Minneriya Elephant Gathering dates.
- 🏨 **Curated Stays**: Heritance Tea Factory, 98 Acres Ella, and luxury beachfront villas.

*Ask me any specific question about your trip dates, preferred activities, or budget!*`;
}

// Endpoint 1: AI Chat Assistant (/api/chat)
app.post("/api/chat", async (req, res) => {
  const { messages, prompt, message } = req.body;
  const userPrompt = prompt || message || (messages && messages.length > 0 ? messages[messages.length - 1].content : "");

  if (!client) {
    return res.json({
      reply: generateSriLankaAiReply(userPrompt),
      source: "local intelligence engine"
    });
  }

  try {
    const formattedMessages = [
      {
        role: "system",
        content: `You are Ceylon Compass, a high-end luxury Sri Lanka travel concierge and AI guide.
STRICT TOPIC GUARDRAILS:
1. You MUST focus strictly and exclusively on Sri Lanka travel, tourism, places to visit, culture, food, itineraries, hotels, transport, wildlife safaris, and visas.
2. If the user asks about politics, political leaders, elections, non-travel news, software coding, or unrelated topics, politely decline.
3. Answer travel questions with clear markdown formatting.`
      },
      ...(messages || [{ role: "user", content: userPrompt }])
    ];

    const completion = await client.chat.completions.create({
      model: modelName,
      messages: formattedMessages,
      temperature: 0.5,
      max_tokens: 2000
    });

    const replyText = completion.choices[0]?.message?.content || generateSriLankaAiReply(userPrompt);
    res.json({
      reply: replyText,
      source: `OpenAI ${modelName}`
    });
  } catch (error) {
    console.error("OpenAI Chat Error:", error.message);
    res.json({
      reply: generateSriLankaAiReply(userPrompt),
      source: `local fallback after error: ${error.message}`
    });
  }
});

// Endpoint 2: Dynamic AI Trip Customizer & Budget Generator (/api/planner/generate)
app.post("/api/planner/generate", async (req, res) => {
  const payload = req.body;
  const days = payload.duration_days || 5;

  const sampleRoutes = [
    {
      name: "Colombo & Negombo",
      title: `Arrival & Coastal Relaxation in ${payload.start_city || "Colombo"}`,
      morning: `Land at Airport, private AC chauffeur pick-up, check-in to resort`,
      afternoon: "Coastal beach walk, coconut refreshments & orientation stroll",
      evening: "Fresh seafood dinner overlooking the Indian Ocean",
      stay: "Beachfront Lagoon Resort",
      distance: "25 km (45 mins)",
      mapUrl: "https://maps.google.com/?q=Negombo+Beach",
      bgPos: "0% 0%"
    },
    {
      name: "Sigiriya",
      title: "Sigiriya Lion Rock Citadel & Minneriya Elephant Safari",
      morning: "Climb the 5th-century UNESCO Sigiriya Rock Fortress before midday heat",
      afternoon: "Open-top 4x4 Jeep Safari through Minneriya National Park to spot wild elephant herds",
      evening: "Traditional Sri Lankan buffet dinner in a jungle boutique lodge",
      stay: "Heritage Jungle Lodge",
      distance: "140 km (3 hrs)",
      mapUrl: "https://maps.google.com/?q=Sigiriya+Rock+Fortress",
      bgPos: "0% 0%"
    },
    {
      name: "Kandy",
      title: "Spiritual Kandy & Royal Botanical Gardens",
      morning: "Visit Dambulla Cave Temple murals & drive through Matale Spice Gardens",
      afternoon: "Explore the Sacred Temple of the Tooth Relic & Royal Botanical Gardens Peradeniya",
      evening: "Kandyan cultural dance performance & lakeside dinner",
      stay: "Kandy Mountain View Retreat",
      distance: "90 km (2.5 hrs)",
      mapUrl: "https://maps.google.com/?q=Temple+of+the+Sacred+Tooth+Relic+Kandy",
      bgPos: "50% 0%"
    },
    {
      name: "Ella",
      title: "Iconic Mountain Blue Train to Ella & Nine Arch Bridge",
      morning: "Board the world-famous Kandy-to-Ella mountain train through tea plantations",
      afternoon: "Hike to Little Adam's Peak & photograph sunset at Nine Arch Viaduct Bridge",
      evening: "Relax at Ella's vibrant mountain street cafes & live music spots",
      stay: "Tea Valley Eco Chalet",
      distance: "135 km (Scenic Train)",
      mapUrl: "https://maps.google.com/?q=Nine+Arch+Bridge+Ella",
      bgPos: "100% 0%"
    },
    {
      name: "Yala",
      title: "Yala Wild Leopard Safari & Tissa Lake Sunset",
      morning: "Early 5:30 AM 4x4 Jeep Safari into Yala National Park Block 1 for leopard tracking",
      afternoon: "Visit Kirinda Beach sand dunes & ancient coastal stupas",
      evening: "Barbecue dinner under the stars at eco-safari camp",
      stay: "Wild Leopard Safari Tents",
      distance: "95 km (2 hrs)",
      mapUrl: "https://maps.google.com/?q=Yala+National+Park",
      bgPos: "0% 100%"
    }
  ];

  const itineraryDays = Array.from({ length: days }).map((_, idx) => {
    const sample = sampleRoutes[idx % sampleRoutes.length];
    return {
      day: idx + 1,
      title: `Day ${idx + 1}: ${sample.title}`,
      morning_activity: sample.morning,
      afternoon_activity: sample.afternoon,
      evening_activity: sample.evening,
      stay_recommendation: sample.stay,
      travel_distance: sample.distance,
      map_url: sample.mapUrl,
      bg_pos: sample.bgPos,
      estimated_day_cost_usd: 180
    };
  });

  res.json({
    summary: `Customized ${days}-Day Sri Lanka Expedition starting from ${payload.start_city || "Colombo"} for ${payload.group_style || "Family"}. Features tea country trains, UNESCO fortresses, and safaris.`,
    estimated_total_usd: days * 180,
    daily_breakdown_usd: {
      accommodations: Math.round(days * 180 * 0.42),
      transport_chauffeur: Math.round(days * 180 * 0.28),
      activities_permits: Math.round(days * 180 * 0.18),
      food_dining: Math.round(days * 180 * 0.12)
    },
    itinerary_days: itineraryDays
  });
});

app.listen(port, () => {
  console.log(`🚀 Ceylon Compass OpenAI API Server running on http://localhost:${port}`);
  console.log(`🔑 OpenAI API Key Status: ${client ? "Configured ✓" : "Missing (Using Local Fallbacks)"}`);
  console.log(`⏰ Background Node-Cron Scheduler Active (Runs every 6 hours) ✓`);
});
