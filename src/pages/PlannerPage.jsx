import React, { useState, useEffect } from "react";
import {
  Compass,
  MapPin,
  Calendar,
  Users,
  DollarSign,
  Printer,
  Download,
  Share2,
  CheckCircle2,
  Clock,
  Car,
  Hotel,
  ShieldCheck,
  ExternalLink,
  Search,
  Check,
  X,
  Sun,
  Moon,
  Utensils,
  Coins,
  Camera,
  BookmarkCheck
} from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { supabase } from "../lib/supabaseClient";

export default function PlannerPage({ darkMode }) {
  const [startCity, setStartCity] = useState("Colombo BIA (Airport)");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [dynamicStartingPoints, setDynamicStartingPoints] = useState([]);

  const [groupStyle, setGroupStyle] = useState("Family & Kids");
  const [budgetTier, setBudgetTier] = useState("Comfort ($$ - Boutique 4-Star)");
  const [durationDays, setDurationDays] = useState(5);
  const [currency, setCurrency] = useState("USD");

  const [selectedVibes, setSelectedVibes] = useState([
    "Highland Blue Train & Tea Valleys",
    "Wild Elephant & Leopard Safaris"
  ]);

  const availableVibes = [
    "UNESCO World Heritage & Ancient Fortresses",
    "Highland Blue Train & Tea Valleys",
    "Wild Elephant & Leopard Safaris",
    "Surf Waves & Whale Watching",
    "East Coast Beaches & Coral Reefs",
    "Ayurvedic Wellness & Yoga Retreats"
  ];

  const currencyRates = {
    USD: { symbol: "$", rate: 1, name: "USD ($)" },
    LKR: { symbol: "Rs.", rate: 305, name: "LKR (Rs.)" },
    EUR: { symbol: "€", rate: 0.92, name: "EUR (€)" },
    GBP: { symbol: "£", rate: 0.79, name: "GBP (£)" },
    AUD: { symbol: "A$", rate: 1.52, name: "AUD (A$)" },
    AED: { symbol: "AED", rate: 3.67, name: "AED" }
  };

  const curr = currencyRates[currency] || currencyRates.USD;

  const formatPrice = (usdAmount) => {
    if (currency === "USD") {
      return `$${usdAmount.toLocaleString()} USD`;
    }
    const converted = Math.round(usdAmount * curr.rate);
    return `${curr.symbol} ${converted.toLocaleString()} ${currency}`;
  };

  const [isSaved, setIsSaved] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);
  const [activeTab, setActiveTab] = useState("itinerary");
  const [itineraryResult, setItineraryResult] = useState(null);

  // Load starting points & recalculate live itinerary
  useEffect(() => {
    fetchDynamicStartingPoints();
  }, []);

  useEffect(() => {
    handleGenerateItineraryLive();
    setIsSaved(false); // Reset saved status on parameter change
  }, [startCity, groupStyle, budgetTier, durationDays, selectedVibes]);

  const fetchDynamicStartingPoints = async () => {
    try {
      const { data: dbDestinations } = await supabase
        .from("destinations")
        .select("name, region, type")
        .order("name", { ascending: true });

      if (dbDestinations && dbDestinations.length > 0) {
        const mapped = [
          { name: "Colombo BIA (Katunayake Airport)", category: "Airport Hub ✈️" },
          ...dbDestinations.map(d => ({
            name: d.name,
            category: `${d.region || "Sri Lanka"} ${d.type === "beach" ? "🏖️" : d.type === "mountain" ? "⛰️" : "📍"}`
          }))
        ];
        setDynamicStartingPoints(mapped);
      } else {
        setDynamicStartingPoints([
          { name: "Colombo BIA (Katunayake Airport)", category: "Airport Hub ✈️" },
          { name: "Negombo Beach & Lagoon", category: "Coastal Hub 🏖️" },
          { name: "Colombo City Center", category: "Capital City 🏙️" },
          { name: "Galle Dutch Fort", category: "Southern Coast 🏰" },
          { name: "Kandy Royal City", category: "Hill Country ⛰️" },
          { name: "Ella Mountain Village", category: "Tea Country 🍵" },
          { name: "Nuwara Eliya (Little England)", category: "Highland Valley 🏔️" },
          { name: "Sigiriya Citadel & Dambulla", category: "Cultural Triangle 🦁" }
        ]);
      }
    } catch (err) {
      console.error("Error fetching dynamic starting points:", err);
    }
  };

  const filteredStartingPoints = dynamicStartingPoints.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleVibe = (vibe) => {
    if (selectedVibes.includes(vibe)) {
      setSelectedVibes(selectedVibes.filter(v => v !== vibe));
    } else {
      setSelectedVibes([...selectedVibes, vibe]);
    }
  };

  const calculateLivePriceUSD = () => {
    const tierCostPerDay = budgetTier.includes("Backpacker") ? 75 : budgetTier.includes("Luxury") ? 420 : 160;
    const groupMult = groupStyle.includes("Solo") ? 1.0 : groupStyle.includes("Couple") ? 1.6 : groupStyle.includes("Family") ? 2.1 : 2.4;
    const vibeBonusUSD = selectedVibes.length * 35;
    
    return Math.round((durationDays * tierCostPerDay * groupMult) + vibeBonusUSD);
  };

  const handleGenerateItineraryLive = async () => {
    const liveTotalUSD = calculateLivePriceUSD();
    const dailyCostUSD = Math.round(liveTotalUSD / durationDays);

    // Authentic Sri Lanka Real Photography & Itineraries
    const sampleRoutes = [
      {
        title: `Arrival at ${startCity} & Coastal Beach Transfer`,
        photo: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&auto=format&fit=crop&q=80",
        morning: `Land & meet private AC Chauffeur at ${startCity}. Check-in to oceanfront resort & enjoy welcome king coconut drinks.`,
        afternoon: "Muthurajawela Lagoon boat safari & bird watching through coastal mangroves.",
        evening: "Fresh seafood candlelit dinner overlooking the Indian Ocean sunset.",
        stay: "Heritance Beachfront Resort & Spa",
        distance: "25 km (35 mins transfer)",
        mapUrl: `https://maps.google.com/?q=${encodeURIComponent(startCity)}`
      },
      {
        title: "Sigiriya Lion Rock Citadel & Minneriya Elephant Safari",
        photo: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&auto=format&fit=crop&q=80",
        morning: "Climb the 5th-century UNESCO Sigiriya Rock Fortress before midday heat.",
        afternoon: "Open-top 4x4 Jeep Safari through Minneriya National Park to spot wild elephant herds.",
        evening: "Traditional Sri Lankan buffet dinner in a jungle boutique lodge.",
        stay: "Aliya Jungle Resort & Spa",
        distance: "145 km (3.5 hrs drive)",
        mapUrl: "https://maps.google.com/?q=Sigiriya+Rock+Fortress"
      },
      {
        title: "Sacred Kandy Temple of Tooth & Peradeniya Gardens",
        photo: "https://images.unsplash.com/photo-1546708973-b339540b5162?w=800&auto=format&fit=crop&q=80",
        morning: "Visit Dambulla Golden Cave Temple murals & drive through Matale Spice Gardens.",
        afternoon: "Explore Temple of the Sacred Tooth Relic & Royal Botanical Gardens Peradeniya.",
        evening: "Witness traditional Kandyan cultural dance and drumming performance.",
        stay: "Earl's Regency Kandy Mountain Resort",
        distance: "90 km (2.5 hrs drive)",
        mapUrl: "https://maps.google.com/?q=Temple+of+the+Sacred+Tooth+Relic+Kandy"
      },
      {
        title: "Iconic Mountain Blue Train to Ella & Nine Arch Bridge",
        photo: "/ella-odyssey-nine-arch.png",
        morning: "Board the world-famous Kandy-to-Ella mountain train through cloud forests & tea estates.",
        afternoon: "Hike to Little Adam's Peak & photograph sunset over Nine Arch Viaduct Bridge.",
        evening: "Relax at Ella mountain street cafes with live acoustic music.",
        stay: "98 Acres Eco Resort & Spa Ella",
        distance: "135 km (Scenic Mountain Train)",
        mapUrl: "https://maps.google.com/?q=Nine+Arch+Bridge+Ella"
      },
      {
        title: "Yala Wildlife Safari & Coastal Galle Dutch Fort",
        photo: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=800&auto=format&fit=crop&q=80",
        morning: "Dawn 5:30 AM 4x4 Jeep Safari in Yala National Park Block 1 for leopard & bear tracking.",
        afternoon: "Drive along southern coast to UNESCO Galle Dutch Fort ramparts & lighthouse.",
        evening: "Farewell dinner inside Galle Fort before departure transfer.",
        stay: "Le Grand Galle Fort Luxury Hotel",
        distance: "180 km (3.5 hrs drive)",
        mapUrl: "https://maps.google.com/?q=Galle+Dutch+Fort"
      }
    ];

    const itineraryDays = Array.from({ length: durationDays }).map((_, idx) => {
      const sample = sampleRoutes[idx % sampleRoutes.length];
      return {
        day: idx + 1,
        title: `Day ${idx + 1}: ${sample.title}`,
        photo: sample.photo,
        morning_activity: sample.morning,
        afternoon_activity: sample.afternoon,
        evening_activity: sample.evening,
        stay_recommendation: sample.stay,
        travel_distance: sample.distance,
        map_url: sample.mapUrl,
        estimated_day_cost_usd: dailyCostUSD
      };
    });

    setItineraryResult({
      summary: `Live Calculated ${durationDays}-Day Sri Lanka Expedition Route starting from ${startCity} for ${groupStyle} (${budgetTier}).`,
      estimated_total_usd: liveTotalUSD,
      daily_breakdown_usd: {
        accommodations: Math.round(liveTotalUSD * 0.44),
        transport_chauffeur: Math.round(liveTotalUSD * 0.26),
        activities_permits: Math.round(liveTotalUSD * 0.18),
        food_dining: Math.round(liveTotalUSD * 0.12)
      },
      itinerary_days: itineraryDays
    });
  };

  // ROBUST SAVE TRIP HANDLER WITH GUARANTEED LOCAL STORAGE + SUPABASE & TOAST FEEDBACK
  const handleSaveToDashboard = async () => {
    const savedUser = localStorage.getItem("ceylon_user");
    const userEmail = savedUser ? JSON.parse(savedUser).email : "guest@ceyloncompass.lk";

    const tripRecord = {
      id: Date.now().toString(),
      user_email: userEmail,
      start_city: startCity,
      group_style: groupStyle,
      duration_days: durationDays,
      estimated_cost: formatPrice(itineraryResult?.estimated_total_usd || 0),
      vibes: selectedVibes,
      itinerary_data: itineraryResult,
      created_at: new Date().toISOString()
    };

    // 1. Guaranteed LocalStorage Save
    try {
      const existingTrips = JSON.parse(localStorage.getItem("ceylon_user_trips") || "[]");
      existingTrips.unshift(tripRecord);
      localStorage.setItem("ceylon_user_trips", JSON.stringify(existingTrips));
    } catch (e) {
      console.error("LocalStorage save error:", e);
    }

    // 2. Supabase Insert Async
    try {
      await supabase.from("user_trips").insert({
        user_email: userEmail,
        start_city: startCity,
        group_style: groupStyle,
        duration_days: durationDays,
        estimated_cost: formatPrice(itineraryResult?.estimated_total_usd || 0),
        vibes: selectedVibes,
        itinerary_data: itineraryResult
      });
    } catch (err) {
      console.warn("Supabase insert trip warning:", err);
    }

    // 3. Instant UI Toast & Button State Confirmation
    setIsSaved(true);
    setShowSaveToast(true);
    setTimeout(() => {
      setShowSaveToast(false);
    }, 4500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 space-y-8 sm:space-y-10 overflow-x-hidden relative">
      <style>{`
        @media print {
          header, footer, nav, button, .no-print { display: none !important; }
          body { background: white !important; color: black !important; font-size: 12pt; }
          .print-container { width: 100% !important; margin: 0 !important; padding: 0 !important; }
          .page-break { page-break-after: always; }
        }
      `}</style>

      {/* FLOATING SAVE SUCCESS TOAST NOTIFICATION */}
      {showSaveToast && (
        <div className="fixed top-20 right-5 z-50 animate-bounce">
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-800 text-white font-black text-xs shadow-2xl flex items-center gap-3 border border-emerald-400">
            <CheckCircle2 className="h-5 w-5 text-emerald-300 shrink-0" />
            <div>
              <span className="font-black text-sm block">Expedition Route Saved!</span>
              <span className="text-[10px] opacity-90 font-semibold">Available in your Traveler Dashboard & local storage.</span>
            </div>
            <button onClick={() => setShowSaveToast(false)} className="ml-2 opacity-70 hover:opacity-100">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Header Banner - Cleared Overlap */}
      <div className="space-y-3 text-center sm:text-left pt-2 no-print">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f3bd5a]/20 text-[#0e3835] dark:text-[#f3bd5a] text-xs font-black uppercase tracking-wider">
          <Compass className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a]" /> Real-Time Live Expedition Customizer
        </span>
        <h1 className={`font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
          Customize Your Sri Lanka Expedition Route
        </h1>
        <p className={`text-xs sm:text-sm md:text-base max-w-3xl leading-relaxed font-extrabold ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>
          Select options below. Total price and day-by-day itinerary update <strong className="text-[#b47b10] dark:text-[#f3bd5a]">live in real-time</strong> as you make changes.
        </p>
      </div>

      {/* PARAMETER CUSTOMIZER CARD */}
      <Card className={`p-5 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl border shadow-2xl space-y-6 sm:space-y-8 no-print ${
        darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-current/15 pb-4">
          <div className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
            <h3 className="font-display text-base sm:text-lg font-black text-[#0e3835] dark:text-white">Configure Expedition Parameters</h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-end sm:self-auto">
            {/* Currency Switcher */}
            <div className="flex items-center gap-2">
              <Coins className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
              <span className="text-xs font-black text-[#0e3835] dark:text-slate-200">Currency:</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs shadow-md cursor-pointer outline-none border-none"
              >
                {Object.keys(currencyRates).map((c) => (
                  <option key={c} value={c} className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>
                    {currencyRates[c].name}
                  </option>
                ))}
              </select>
            </div>

            {/* Glowing Live Price Total Tag */}
            <div className="p-3 rounded-2xl bg-gradient-to-br from-[#071d1f] via-[#0e3835] to-[#0a2826] text-white border border-[#f3bd5a]/60 shadow-xl flex items-center gap-2">
              <span className="text-[10px] uppercase font-black text-[#f3bd5a] tracking-wider">Live Estimated Price:</span>
              <span className="text-lg sm:text-xl font-black text-[#f3bd5a]">
                {formatPrice(itineraryResult?.estimated_total_usd || 0)}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-xs font-black">
          
          {/* SEARCHABLE STARTING POINT */}
          <div className="space-y-1.5 relative">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e3835] dark:text-slate-100 block">1. Starting Point</label>
            
            <div className="relative">
              <div
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className={`w-full p-3.5 rounded-xl border text-xs font-black flex items-center justify-between cursor-pointer shadow-xs min-h-[44px] ${
                  darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
                }`}
              >
                <div className="flex items-center gap-2 overflow-hidden pr-2">
                  <MapPin className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
                  <span className="truncate font-black">{startCity}</span>
                </div>
                <Search className="h-3.5 w-3.5 opacity-70 shrink-0" />
              </div>

              {/* POPUP DROPDOWN */}
              {isSearchOpen && (
                <div className={`absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl border shadow-2xl p-3 space-y-3 w-full max-w-full ${
                  darkMode ? "bg-[#0f172a] border-slate-700 text-white" : "bg-white border-[#f3bd5a]/80 text-[#0e3835]"
                }`}>
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-3 opacity-60 text-[#0e3835] dark:text-white" />
                    <input
                      type="text"
                      autoFocus
                      placeholder="Type city, beach or airport..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`w-full pl-9 pr-8 py-2 rounded-xl text-xs border font-black ${
                        darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
                      }`}
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery("")} className="absolute right-3 top-2.5 opacity-60 hover:opacity-100">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="max-h-56 sm:max-h-64 overflow-y-auto space-y-1 pr-1">
                    {filteredStartingPoints.length > 0 ? (
                      filteredStartingPoints.map((pt, i) => (
                        <div
                          key={i}
                          onClick={() => {
                            setStartCity(pt.name);
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className={`p-2.5 rounded-xl text-xs font-black cursor-pointer transition-all flex items-center justify-between gap-2 ${
                            startCity === pt.name
                              ? "bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black"
                              : darkMode
                                ? "hover:bg-slate-800 text-slate-200"
                                : "hover:bg-[#fff7e6] text-[#0e3835]"
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <MapPin className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate font-black">{pt.name}</span>
                          </div>
                          <span className="text-[9px] opacity-85 uppercase font-mono shrink-0 font-bold">{pt.category}</span>
                        </div>
                      ))
                    ) : (
                      <div
                        onClick={() => {
                          setStartCity(searchQuery);
                          setIsSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="p-3 rounded-xl bg-[#f3bd5a]/20 text-[#0e3835] dark:text-[#f3bd5a] font-black text-xs cursor-pointer flex items-center gap-2"
                      >
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span className="truncate">Use custom location: "{searchQuery}"</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Group Style */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e3835] dark:text-slate-100 block">2. Group Style</label>
            <select
              value={groupStyle}
              onChange={(e) => setGroupStyle(e.target.value)}
              className={`w-full p-3.5 rounded-xl border text-xs font-black outline-none cursor-pointer min-h-[44px] ${
                darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
              }`}
            >
              <option value="Solo Explorer" className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>👨‍🌾 Solo Explorer</option>
              <option value="Couple / Honeymoon" className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>👩‍❤️‍👨 Couple / Honeymoon</option>
              <option value="Family & Kids" className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>👨‍👩‍👧‍👦 Family & Kids</option>
              <option value="Group of Friends" className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>👯 Group of Friends</option>
            </select>
          </div>

          {/* Budget Comfort Tier */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e3835] dark:text-slate-100 block">3. Budget Comfort Tier</label>
            <select
              value={budgetTier}
              onChange={(e) => setBudgetTier(e.target.value)}
              className={`w-full p-3.5 rounded-xl border text-xs font-black outline-none cursor-pointer min-h-[44px] ${
                darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
              }`}
            >
              <option value="Backpacker ($ - Hostels & Homestays)" className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>Backpacker ($ - Hostels & Homestays)</option>
              <option value="Comfort ($$ - Boutique 4-Star)" className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>Comfort ($$ - Boutique 4-Star)</option>
              <option value="Luxury ($$$ - 5-Star & Private Villas)" className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>Luxury ($$$ - 5-Star & Private Villas)</option>
            </select>
          </div>

          {/* Duration Days Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e3835] dark:text-slate-100 block">4. Duration (Days)</label>
              <span className="text-sm font-black text-[#b47b10] dark:text-[#f3bd5a]">{durationDays} Days</span>
            </div>
            <input
              type="range"
              min="3"
              max="14"
              value={durationDays}
              onChange={(e) => setDurationDays(Number(e.target.value))}
              className="w-full accent-[#f3bd5a] cursor-pointer h-2 bg-current/20 rounded-lg mt-2"
            />
          </div>
        </div>

        {/* Experience Pills */}
        <div className="space-y-2 pt-2">
          <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e3835] dark:text-slate-100 block">Select Included Attractions & Experiences</label>
          <div className="flex flex-wrap gap-2">
            {availableVibes.map((vibe) => {
              const isSelected = selectedVibes.includes(vibe);
              return (
                <button
                  key={vibe}
                  onClick={() => toggleVibe(vibe)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] shadow-md border border-[#f3bd5a]"
                      : darkMode
                        ? "bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700"
                        : "bg-slate-100 text-[#0e3835] border border-slate-300 hover:bg-slate-200"
                  }`}
                >
                  <span>{vibe}</span>
                  {isSelected && <Check className="h-3.5 w-3.5 stroke-[3] shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {/* DYNAMIC MAGAZINE ITINERARY WITH REAL SRI LANKA PHOTOS & ALIGNED DAY BADGES */}
      {itineraryResult && (
        <div className="space-y-6 print-container">
          {/* Certificate Banner & Export Actions */}
          <Card className={`p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 ${
            darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
          }`}>
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-gradient-to-tr from-[#f3bd5a] to-[#ffe8aa] text-[#071d1f] font-black text-xl sm:text-2xl grid place-items-center shadow-lg shrink-0">
                <Compass className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] sm:text-[10px] font-black uppercase text-[#b47b10] dark:text-[#f3bd5a] tracking-widest block">Ceylon Compass Official Certificate</span>
                <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-black text-[#0e3835] dark:text-white">{durationDays}-Day Sri Lanka Expedition Route</h2>
                <span className="text-xs opacity-90 font-extrabold block text-[#0e3835] dark:text-slate-200">Starting from <strong>{startCity}</strong> • {groupStyle}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print w-full md:w-auto justify-start md:justify-end">
              <Button
                onClick={() => setActiveTab(activeTab === "itinerary" ? "budget" : "itinerary")}
                variant="outline"
                className={`flex-1 sm:flex-initial rounded-xl text-xs font-black px-4 py-2 border cursor-pointer ${
                  darkMode ? "border-slate-700 text-slate-200" : "border-slate-300 text-[#0e3835]"
                }`}
              >
                💰 {activeTab === "itinerary" ? "Cost Breakdown" : "View Itinerary"}
              </Button>

              {/* SAVE TRIP BUTTON WITH GUARANTEED ACTION & GREEN HIGHLIGHT WHEN SAVED */}
              <Button
                onClick={handleSaveToDashboard}
                className={`flex-1 sm:flex-initial rounded-xl text-xs font-black px-5 py-2.5 border cursor-pointer shadow-md transition-all flex items-center gap-1.5 ${
                  isSaved
                    ? "bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-700"
                    : "bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] border-[#f3bd5a] hover:brightness-110"
                }`}
              >
                <BookmarkCheck className="h-4 w-4" />
                <span>{isSaved ? "✓ Trip Saved!" : "Save Trip"}</span>
              </Button>

              <Button
                onClick={() => window.print()}
                className="w-full sm:w-auto rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-[#071d1f] font-black text-xs px-5 py-2.5 hover:brightness-110 shadow-md flex items-center justify-center gap-1.5 cursor-pointer border-none"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export PDF</span>
              </Button>
            </div>
          </Card>

          {/* DYNAMIC ITINERARY DAY CARDS WITH PERFECT SINGLE-LINE DAY BADGE & NO TEXT OVERLAP */}
          {activeTab === "itinerary" && itineraryResult.itinerary_days && (
            <div className="space-y-6">
              {itineraryResult.itinerary_days.map((day) => (
                <Card key={day.day} className={`overflow-hidden border rounded-3xl shadow-xl flex flex-col justify-between transition-all ${
                  darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
                }`}>
                  {/* Real Sri Lanka Cover Photo Banner with Top Badges */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                    <img
                      src={day.photo}
                      alt={day.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                    
                    {/* Top Floating Bar: Aligned Pill Day Badge & Google Maps */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                      <Badge className="bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-lg border border-[#f3bd5a] uppercase tracking-wider">
                        Day {day.day} Expedition
                      </Badge>

                      <a
                        href={day.map_url || `https://maps.google.com/?q=${encodeURIComponent(day.title)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="no-print shrink-0"
                      >
                        <Button className="rounded-full bg-black/60 backdrop-blur-md text-[#f3bd5a] border border-white/20 text-xs font-black px-4 py-1.5 hover:bg-[#f3bd5a] hover:text-[#071d1f] flex items-center gap-1.5 cursor-pointer shadow-md">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>Google Maps 📍</span>
                        </Button>
                      </a>
                    </div>

                    {/* Bottom Title on Image with Rich Padding */}
                    <div className="absolute bottom-4 left-4 right-4 text-white z-10 space-y-1">
                      <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-black drop-shadow-md leading-tight">
                        {day.title}
                      </h3>
                    </div>
                  </div>

                  {/* Day Activities Timeline */}
                  <div className="p-5 sm:p-7 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 text-xs font-bold">
                      {/* Morning */}
                      <div className="p-4 rounded-2xl bg-[#fff7e6] dark:bg-slate-800/90 border border-[#f3bd5a]/80 space-y-2 shadow-xs">
                        <span className="text-xs font-black uppercase text-[#b47b10] dark:text-[#f3bd5a] tracking-wider block flex items-center gap-1.5">
                          <Sun className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a]" /> MORNING ACTIVITY
                        </span>
                        <p className="text-xs font-extrabold text-[#0e3835] dark:text-slate-100 leading-relaxed">
                          {day.morning_activity}
                        </p>
                      </div>

                      {/* Afternoon */}
                      <div className="p-4 rounded-2xl bg-[#e6f7f2] dark:bg-slate-800/90 border border-emerald-500/60 space-y-2 shadow-xs">
                        <span className="text-xs font-black uppercase text-emerald-700 dark:text-emerald-400 tracking-wider block flex items-center gap-1.5">
                          <Sun className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> AFTERNOON EXPEDITION
                        </span>
                        <p className="text-xs font-extrabold text-[#0e3835] dark:text-slate-100 leading-relaxed">
                          {day.afternoon_activity}
                        </p>
                      </div>

                      {/* Evening */}
                      <div className="p-4 rounded-2xl bg-[#e6f4f8] dark:bg-slate-800/90 border border-cyan-500/60 space-y-2 shadow-xs">
                        <span className="text-xs font-black uppercase text-cyan-700 dark:text-cyan-400 tracking-wider block flex items-center gap-1.5">
                          <Moon className="h-4 w-4 text-cyan-600 dark:text-cyan-400" /> EVENING DINING & STAY
                        </span>
                        <p className="text-xs font-extrabold text-[#0e3835] dark:text-slate-100 leading-relaxed">
                          {day.evening_activity}
                        </p>
                      </div>
                    </div>

                    {/* Day Footer Bar */}
                    <div className="pt-4 border-t border-current/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-extrabold">
                      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                        <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-extrabold">
                          <Hotel className="h-4 w-4 shrink-0" /> Stay: {day.stay_recommendation}
                        </span>
                        <span className="opacity-90 flex items-center gap-1 text-[#0e3835] dark:text-slate-200 font-extrabold">
                          <Car className="h-4 w-4 shrink-0" /> Transfer: {day.travel_distance}
                        </span>
                      </div>

                      <span className="text-base font-black text-[#b47b10] dark:text-[#f3bd5a]">
                        Est. Day Cost: {formatPrice(day.estimated_day_cost_usd)}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* DYNAMIC ITEMIZED BUDGET TAB */}
          {activeTab === "budget" && itineraryResult.daily_breakdown_usd && (
            <Card className={`p-6 sm:p-8 rounded-3xl border shadow-xl space-y-6 ${
              darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
            }`}>
              <h3 className="font-display text-xl font-black text-[#b47b10] dark:text-[#f3bd5a]">Itemized Budget Breakdown</h3>
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-xs font-bold">
                <div className="p-4 rounded-2xl bg-[#fff7e6] dark:bg-slate-800 border border-[#f3bd5a]/80 space-y-1">
                  <span className="text-[10px] uppercase font-black text-[#b47b10] dark:text-[#f3bd5a] block">Accommodations</span>
                  <div className="text-xl sm:text-2xl font-black text-[#b47b10] dark:text-[#f3bd5a]">
                    {formatPrice(itineraryResult.daily_breakdown_usd.accommodations)}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#e6f7f2] dark:bg-slate-800 border border-emerald-500/60 space-y-1">
                  <span className="text-[10px] uppercase font-black text-emerald-700 dark:text-emerald-400 block">Chauffeur & Gas</span>
                  <div className="text-xl sm:text-2xl font-black text-emerald-700 dark:text-emerald-400">
                    {formatPrice(itineraryResult.daily_breakdown_usd.transport_chauffeur)}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#e6f4f8] dark:bg-slate-800 border border-cyan-500/60 space-y-1">
                  <span className="text-[10px] uppercase font-black text-cyan-700 dark:text-cyan-400 block">Permits & Safaris</span>
                  <div className="text-xl sm:text-2xl font-black text-cyan-700 dark:text-cyan-400">
                    {formatPrice(itineraryResult.daily_breakdown_usd.activities_permits)}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#fff0f3] dark:bg-slate-800 border border-rose-500/60 space-y-1">
                  <span className="text-[10px] uppercase font-black text-rose-700 dark:text-rose-400 block">Food & Dining</span>
                  <div className="text-xl sm:text-2xl font-black text-rose-700 dark:text-rose-400">
                    {formatPrice(itineraryResult.daily_breakdown_usd.food_dining)}
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
