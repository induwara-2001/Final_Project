import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Navigation,
  Compass,
  Star,
  ArrowRight,
  CheckCircle2,
  Filter,
  Coins,
  Calendar,
  Clock,
  Layers
} from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { mapHotspotsData, placeCosts } from "../data/travelData";

export default function MapPage({ darkMode }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCurrency, setSelectedCurrency] = useState("USD");

  const currencyRates = {
    USD: { symbol: "$", rate: 1, name: "USD ($)" },
    LKR: { symbol: "Rs.", rate: 305, name: "LKR (Rs.)" },
    EUR: { symbol: "€", rate: 0.92, name: "EUR (€)" },
    GBP: { symbol: "£", rate: 0.79, name: "GBP (£)" },
    AUD: { symbol: "A$", rate: 1.52, name: "AUD (A$)" },
    AED: { symbol: "AED", rate: 3.67, name: "AED" }
  };

  const curr = currencyRates[selectedCurrency] || currencyRates.USD;

  const formatPrice = (usdAmount) => {
    const converted = Math.round(usdAmount * curr.rate);
    return `${curr.symbol} ${converted.toLocaleString()} ${selectedCurrency}`;
  };

  // Enriched map locations list
  const mapHotspots = [
    {
      id: "sigiriya",
      name: "Sigiriya Rock Citadel",
      region: "Cultural Triangle",
      category: "cultural",
      icon: "🏰",
      rating: "4.95",
      estCostUsd: 45,
      bestMonths: "Nov - Apr",
      photo: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&auto=format&fit=crop&q=80",
      tagline: "Ancient 5th-century rock fortress, water gardens, frescoes & jungle panoramas.",
      highlights: [
        "1,200 Lion Staircase Steps to Peak Citadel",
        "Pidurangala Rock Sunrise Panoramic View",
        "Traditional Village Rice & Curry Lunch",
        "Dambulla Golden Rock Cave Temples"
      ],
      distances: "115 km from Colombo BIA (approx. 2.5 hrs)"
    },
    {
      id: "kandy",
      name: "Kandy Sacred City",
      region: "Hill Country",
      category: "cultural",
      icon: "🛕",
      rating: "4.88",
      estCostUsd: 38,
      bestMonths: "Dec - Apr",
      photo: "https://images.unsplash.com/photo-1546708973-b339540b5162?w=800&auto=format&fit=crop&q=80",
      tagline: "Sacred Temple of the Tooth Relic, royal lake walk & traditional drum shows.",
      highlights: [
        "Temple of the Sacred Tooth Relic",
        "Royal Botanical Gardens Peradeniya",
        "Kandyan Cultural Dance & Drumming",
        "Damro Labookellie Tea Estate Visit"
      ],
      distances: "115 km from Colombo • 135 km to Ella"
    },
    {
      id: "ella",
      name: "Ella Mountain Valley",
      region: "Highlands & Tea",
      category: "highlands",
      icon: "🚂",
      rating: "4.98",
      estCostUsd: 35,
      bestMonths: "Dec - Mar",
      photo: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&auto=format&fit=crop&q=80",
      tagline: "Iconic blue train mountain rides, Nine Arch Viaduct & tea estate hikes.",
      highlights: [
        "Nine Arch Viaduct Bridge Train Photo Spot",
        "Little Adam's Peak Sunset Hike",
        "Diyaluma & Ravana Waterfall Dip",
        "Highland Tea Factory & Tasting Tours"
      ],
      distances: "135 km from Kandy via Blue Train"
    },
    {
      id: "nuwara-eliya",
      name: "Nuwara Eliya (Little England)",
      region: "Highlands & Tea",
      category: "highlands",
      icon: "☕",
      rating: "4.87",
      estCostUsd: 42,
      bestMonths: "Dec - Apr",
      photo: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=800&auto=format&fit=crop&q=80",
      tagline: "Colonial tea plantations, mist-covered mountain valleys & Gregory Lake.",
      highlights: [
        "Damro Labookellie Tea Estate Factory",
        "Horton Plains & World's End Precipice",
        "Gregory Lake Pedal Boating",
        "Colonial Heritage Post Office"
      ],
      distances: "75 km from Kandy • 55 km to Ella"
    },
    {
      id: "yala",
      name: "Yala National Park Safari",
      region: "Wildlife Safaris",
      category: "safari",
      icon: "🐆",
      rating: "4.92",
      estCostUsd: 75,
      bestMonths: "Feb - Jul",
      photo: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?w=800&auto=format&fit=crop&q=80",
      tagline: "Dawn 4x4 open jeep safari, wild leopard tracking & elephant herds.",
      highlights: [
        "Open-Top 4x4 Leopard Safari Drive",
        "Wild Sloth Bear & Elephant Sightings",
        "Eco-Luxury Jungle Camping Lodges",
        "Patanangala Beach & Lagoon Birding"
      ],
      distances: "110 km from Ella (approx. 2.5 hrs)"
    },
    {
      id: "udawalawe",
      name: "Udawalawe Elephant Sanctuary",
      region: "Wildlife Safaris",
      category: "safari",
      icon: "🐘",
      rating: "4.89",
      estCostUsd: 55,
      bestMonths: "Year-Round",
      photo: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&auto=format&fit=crop&q=80",
      tagline: "Guaranteed elephant herd sightings, Transit Home baby feeding & reservoir.",
      highlights: [
        "Elephant Transit Home Baby Feeding",
        "Udawalawe Reservoir Safari Drive",
        "Waterbird & Eagle Watching",
        "Teak & Jungle Scrubland Trails"
      ],
      distances: "85 km from Ella • 65 km to Yala"
    },
    {
      id: "galle",
      name: "Galle Dutch Fort",
      region: "Southern Coast",
      category: "beach",
      icon: "⚓",
      rating: "4.91",
      estCostUsd: 35,
      bestMonths: "Nov - Apr",
      photo: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&auto=format&fit=crop&q=80",
      tagline: "17th-century Dutch ramparts, cobblestone artisan alleys & lighthouse sunsets.",
      highlights: [
        "Galle Lighthouse & Bastion Walk",
        "Artisan Boutiques & Fort Cafes",
        "Flag Rock Cliff Jumpers",
        "Unawatuna Coastal Sunset Beach"
      ],
      distances: "170 km from Yala • 120 km to Colombo BIA"
    },
    {
      id: "mirissa",
      name: "Mirissa Palm Beach & Whales",
      region: "Southern Coast",
      category: "beach",
      icon: "🌊",
      rating: "4.94",
      estCostUsd: 40,
      bestMonths: "Nov - Apr",
      photo: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=800&auto=format&fit=crop&q=80",
      tagline: "Golden surf bays, Coconut Tree Hill, ocean catamaran whale safaris.",
      highlights: [
        "Blue Whale & Dolphin Catamaran Safari",
        "Coconut Tree Hill Ocean Cliff View",
        "Weligama Beginner Surf Breaks",
        "Fresh Seafood Beachfront Dining"
      ],
      distances: "35 km from Galle Fort"
    }
  ];

  const [selectedHub, setSelectedHub] = useState(mapHotspots[0]);

  const filteredHotspots = mapHotspots.filter(
    (item) => selectedCategory === "all" || item.category === selectedCategory
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      {/* Header Banner */}
      <div className="space-y-3 text-center sm:text-left">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f3bd5a]/20 text-[#f3bd5a] text-xs font-black uppercase tracking-wider">
          <Compass className="h-4 w-4" /> Interactive Route Explorer
        </span>
        <h1 className={`font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
          Visual Sri Lanka Hotspot Route Explorer
        </h1>
        <p className={`text-xs sm:text-sm md:text-base max-w-3xl leading-relaxed opacity-85 ${darkMode ? "text-slate-300" : "text-[#0e3835]"}`}>
          Click on any major travel hub below to inspect distance markers, local attractions, travel tips, and accommodation recommendations.
        </p>
      </div>

      {/* FILTER & CURRENCY ACTION BAR */}
      <Card className={`p-4 sm:p-5 rounded-2xl sm:rounded-3xl border shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 ${
        darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
      }`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="opacity-80 flex items-center gap-1 uppercase tracking-wider text-[10px] mr-1 font-bold">
            <Filter className="h-3.5 w-3.5 text-[#f3bd5a]" /> Filter Hubs:
          </span>

          {[
            { id: "all", label: "✨ All Hubs" },
            { id: "cultural", label: "🏰 Cultural Triangle" },
            { id: "highlands", label: "⛰️ Highlands & Tea" },
            { id: "safari", label: "🐆 Safaris" },
            { id: "beach", label: "🌊 Beaches & Coast" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer shadow-xs ${
                selectedCategory === cat.id
                  ? "bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black scale-105 border-none"
                  : darkMode
                    ? "bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700"
                    : "bg-[#fff7e6] text-[#0e3835] border border-[#f3bd5a]/50 hover:bg-[#f3bd5a]/20"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Currency Switcher */}
        <div className="flex items-center gap-2 bg-[#fff7e6] dark:bg-slate-800 border border-[#f3bd5a]/80 px-3 py-1.5 rounded-xl shadow-md shrink-0">
          <Coins className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
          <span className="text-[10px] font-black uppercase text-[#0e3835] dark:text-slate-200 shrink-0">Currency:</span>
          <select
            value={selectedCurrency}
            onChange={(e) => setSelectedCurrency(e.target.value)}
            className="bg-transparent text-xs font-black text-[#b47b10] dark:text-[#f3bd5a] outline-none cursor-pointer"
          >
            {Object.keys(currencyRates).map((code) => (
              <option key={code} value={code} className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>
                {currencyRates[code].name}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* MAIN TWO-COLUMN MAP EXPLORER INTERFACE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: INTERACTIVE VISUAL HUB GRID */}
        <div className={`lg:col-span-2 rounded-3xl border shadow-2xl overflow-hidden p-6 space-y-6 flex flex-col justify-between ${
          darkMode ? "border-slate-800 bg-[#0c162c] text-white" : "border-[#dcd0a8] bg-[#071d1f] text-white"
        }`}>
          <div className="flex items-center justify-between border-b border-white/20 pb-4">
            <span className="text-xs font-black uppercase tracking-widest text-[#f3bd5a] flex items-center gap-1.5">
              <Navigation className="h-4 w-4" /> Island Expedition Route Hubs
            </span>
            <span className="text-xs font-bold text-slate-200">
              Selected: <strong className="text-[#f3bd5a] font-black">{selectedHub.name}</strong>
            </span>
          </div>

          {/* Interactive Location Card Pins */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 py-2">
            {filteredHotspots.map((item) => {
              const isSelected = selectedHub.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedHub(item)}
                  className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer flex flex-col justify-between h-36 shadow-lg ${
                    isSelected
                      ? "border-2 border-[#f3bd5a] shadow-2xl scale-[1.03] ring-4 ring-[#f3bd5a]/30"
                      : "border-white/20 hover:border-white/50 hover:scale-[1.01]"
                  }`}
                >
                  {/* Photo Background */}
                  <img
                    src={item.photo}
                    alt={item.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 transition-opacity ${
                    isSelected ? "bg-gradient-to-t from-black/90 via-black/60 to-black/40" : "bg-gradient-to-t from-black/85 via-black/40 to-black/30 opacity-90"
                  }`} />

                  {/* Card Content Top */}
                  <div className="relative z-10 flex items-center justify-between w-full">
                    <span className="text-lg">{item.icon}</span>
                    <Badge className={`text-[10px] font-black uppercase rounded-full ${
                      isSelected ? "bg-[#f3bd5a] text-[#071d1f]" : "bg-black/70 text-amber-300 border border-white/20"
                    }`}>
                      ★ {item.rating}
                    </Badge>
                  </div>

                  {/* Card Content Bottom */}
                  <div className="relative z-10">
                    <span className="text-xs font-black text-white block truncate drop-shadow-md">{item.name}</span>
                    <span className="text-[10px] font-bold text-[#f3bd5a] block truncate">
                      {formatPrice(item.estCostUsd)}/day
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Route Connection Summary Bar */}
          <div className="pt-4 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between text-xs font-bold gap-4 text-slate-200">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#f3bd5a] shrink-0" />
              <span>Colombo BIA → Kandy (115 km) → Ella (135 km) → Yala (110 km) → Galle (170 km)</span>
            </div>
            <Link to="/planner">
              <Button className="rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-5 py-2.5 hover:brightness-110 shadow-md whitespace-nowrap cursor-pointer">
                Plan Expedition Route →
              </Button>
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN: SELECTED HUB INSPECTOR PANEL */}
        <Card className={`rounded-3xl border shadow-2xl overflow-hidden flex flex-col justify-between ${
          darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
        }`}>
          <div>
            {/* Inspector Header Photo */}
            <div className="relative h-48 w-full overflow-hidden">
              <img
                src={selectedHub.photo}
                alt={selectedHub.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-3 right-3">
                <Badge className="bg-[#f3bd5a] text-[#071d1f] font-black text-xs uppercase shadow-md">
                  ★ {selectedHub.rating}
                </Badge>
              </div>

              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#f3bd5a] block">{selectedHub.region}</span>
                <h2 className="font-display text-2xl font-black">{selectedHub.name}</h2>
              </div>
            </div>

            {/* Inspector Body Details */}
            <CardContent className="p-6 space-y-5">
              <p className="text-xs leading-relaxed opacity-90 font-medium">
                {selectedHub.tagline}
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs font-bold p-3 rounded-2xl bg-current/5">
                <div>
                  <span className="text-[9px] uppercase font-black text-[#b47b10] dark:text-[#f3bd5a] block">Best Months</span>
                  <span>🗓️ {selectedHub.bestMonths}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-black text-emerald-700 dark:text-emerald-400 block">Est. Daily Budget</span>
                  <span>💵 {formatPrice(selectedHub.estCostUsd)}</span>
                </div>
              </div>

              {/* Highlights List */}
              <div className="space-y-2 pt-1">
                <h4 className="text-xs font-black uppercase tracking-wider text-[#b47b10] dark:text-[#f3bd5a]">
                  Top Experiences in {selectedHub.name}
                </h4>
                <div className="space-y-2">
                  {selectedHub.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-bold p-2.5 rounded-xl bg-current/5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span className="truncate">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Distances Info */}
              <div className="pt-2 text-[11px] font-bold opacity-80 flex items-center gap-1.5">
                <Navigation className="h-3.5 w-3.5 text-[#f3bd5a] shrink-0" />
                <span>{selectedHub.distances}</span>
              </div>
            </CardContent>
          </div>

          {/* Inspector Footer CTA */}
          <div className="p-6 border-t border-current/15">
            <Link to="/planner" className="block w-full">
              <Button className="w-full rounded-2xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs py-3.5 hover:brightness-110 shadow-lg flex items-center justify-center gap-2 cursor-pointer">
                <span>Add {selectedHub.name} to Itinerary</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
