import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Compass,
  Star,
  Search,
  CheckCircle2,
  ArrowRight,
  Filter,
  SlidersHorizontal,
  Hotel,
  X,
  Camera,
  Calendar,
  Clock,
  ExternalLink,
  Coins,
  Globe
} from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { supabase } from "../lib/supabaseClient";

export default function DestinationsPage({ darkMode }) {
  const [selectedType, setSelectedType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDestinationModal, setSelectedDestinationModal] = useState(null);
  
  // Multi-Currency Switcher State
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

  // Curated Full Destination Roster with High-Res Local Photos & Explicit Feature Lists
  const fullDestinations = [
    {
      id: "sigiriya",
      name: "Sigiriya Lion Rock Citadel",
      region: "Cultural Triangle",
      type: "cultural",
      tagline: "Ancient 5th-century rock fortress, water gardens, frescoes & jungle panoramas.",
      badge: "UNESCO World Heritage Site",
      rating: "4.95",
      estCost: 45,
      bestMonths: "Nov - Apr",
      photo: "/images/destinations/sigiriya.jpg",
      gallery: [
        "/images/destinations/sigiriya.jpg"
      ],
      features: [
        "1,200 Lion Staircase Steps to Peak Citadel",
        "5th-Century Mirror Wall & Fresco Murals",
        "Pidurangala Rock Sunrise Panoramic Spot",
        "Royal Water Gardens & Moats"
      ]
    },
    {
      id: "kandy",
      name: "Kandy Royal Sacred City",
      region: "Hill Country",
      type: "cultural",
      tagline: "Sacred Temple of the Tooth Relic, royal lake walk & traditional drum shows.",
      badge: "Sacred Cultural Capital",
      rating: "4.88",
      estCost: 38,
      bestMonths: "Dec - Apr",
      photo: "/images/destinations/kandy.jpg",
      gallery: [
        "/images/destinations/kandy.jpg"
      ],
      features: [
        "Temple of the Sacred Tooth Relic",
        "Peradeniya Royal Botanical Gardens",
        "Kandyan Cultural Dance & Drumming",
        "Upper Lake Viewpoint & Spice Gardens"
      ]
    },
    {
      id: "ella",
      name: "Ella Mountain Valley",
      region: "Hill Country",
      type: "mountain",
      tagline: "Iconic blue train mountain rides, Nine Arch Viaduct & tea estate hikes.",
      badge: "Iconic Mountain Route",
      rating: "4.98",
      estCost: 35,
      bestMonths: "Dec - Mar",
      photo: "/images/destinations/nine-arch-bridge-1.jpg",
      gallery: [
        "/images/destinations/nine-arch-bridge-1.jpg"
      ],
      features: [
        "Nine Arch Viaduct Bridge Train Photo Spot",
        "Little Adam's Peak Sunset Hike",
        "Diyaluma & Ravana Waterfall Pools",
        "Highland Tea Factory & Tasting Tours"
      ]
    },
    {
      id: "nuwara-eliya",
      name: "Nuwara Eliya (Little England)",
      region: "Hill Country",
      type: "mountain",
      tagline: "Colonial tea plantations, mist-covered mountain valleys & Gregory Lake.",
      badge: "Highland Tea Capital",
      rating: "4.87",
      estCost: 42,
      bestMonths: "Dec - Apr",
      photo: "/images/destinations/nuwara eliya post office.jpg",
      gallery: [
        "/images/destinations/nuwara eliya post office.jpg"
      ],
      features: [
        "Damro Labookellie Tea Estate Factory",
        "Horton Plains & World's End Precipice",
        "Gregory Lake Pedal Boating",
        "Colonial Heritage Post Office & Golf Club"
      ]
    },
    {
      id: "yala",
      name: "Yala National Park Safari",
      region: "Wildlife Reserve",
      type: "wildlife",
      tagline: "Dawn 4x4 open jeep safari, wild leopard tracking & elephant herds.",
      badge: "Highest Leopard Density",
      rating: "4.92",
      estCost: 75,
      bestMonths: "Feb - Jul",
      photo: "/images/destinations/yala.jpg",
      gallery: [
        "/images/destinations/yala.jpg"
      ],
      features: [
        "Open-Top 4x4 Leopard Safari Drive",
        "Wild Sloth Bear & Elephant Sightings",
        "Eco-Luxury Jungle Camping Lodges",
        "Patanangala Beach & Lagoon Birding"
      ]
    },
    {
      id: "udawalawe",
      name: "Udawalawe Elephant Sanctuary",
      region: "Wildlife Reserve",
      type: "wildlife",
      tagline: "Guaranteed elephant herd sightings, Transit Home baby feeding & reservoir.",
      badge: "Elephant Sanctuary",
      rating: "4.89",
      estCost: 55,
      bestMonths: "Year-Round",
      photo: "/images/destinations/udawalawe.jpg",
      gallery: [
        "/images/destinations/udawalawe.jpg"
      ],
      features: [
        "Elephant Transit Home Baby Feeding",
        "Udawalawe Reservoir Safari Drive",
        "Waterbird & Eagle Watching",
        "Teak & Jungle Scrubland Trails"
      ]
    },
    {
      id: "galle",
      name: "Galle Dutch Fort",
      region: "Southern Coast",
      type: "beach",
      tagline: "17th-century Dutch ramparts, cobblestone artisan alleys & lighthouse sunsets.",
      badge: "17th-Century Dutch Fort",
      rating: "4.91",
      estCost: 35,
      bestMonths: "Nov - Apr",
      photo: "/images/destinations/galle dutch fort.jpg",
      gallery: [
        "/images/destinations/galle dutch fort.jpg"
      ],
      features: [
        "Galle Lighthouse & Bastion Walk",
        "Artisan Boutiques & Fort Cafes",
        "Flag Rock Cliff Jumpers",
        "Unawatuna Coastal Sunset Beach"
      ]
    },
    {
      id: "mirissa",
      name: "Mirissa Palm Beach & Whales",
      region: "Southern Coast",
      type: "beach",
      tagline: "Golden surf bays, Coconut Tree Hill, ocean catamaran whale safaris.",
      badge: "Whale Watching Haven",
      rating: "4.94",
      estCost: 40,
      bestMonths: "Nov - Apr",
      photo: "/images/destinations/mirissa.jpg",
      gallery: [
        "/images/destinations/mirissa.jpg"
      ],
      features: [
        "Blue Whale & Dolphin Catamaran Safari",
        "Coconut Tree Hill Ocean Cliff View",
        "Weligama Beginner Surf Breaks",
        "Fresh Seafood Beachfront Dining"
      ]
    }
  ];

  // Filtering Logic
  const filteredDestinations = fullDestinations.filter((dest) => {
    const matchesType = selectedType === "all" || dest.type === selectedType;
    const matchesQuery =
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10 overflow-x-hidden">
      {/* Header Banner */}
      <div className="space-y-3 text-center sm:text-left">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f3bd5a]/20 text-[#f3bd5a] text-xs font-black uppercase tracking-wider">
          <Compass className="h-4 w-4" /> Sri Lanka Destination Directory & Photos
        </span>
        <h1 className={`font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
          Explore Sri Lanka Hotspots & Hidden Gems
        </h1>
        <p className={`text-xs sm:text-sm md:text-base max-w-3xl leading-relaxed opacity-85 ${darkMode ? "text-slate-300" : "text-[#0e3835]"}`}>
          Filter through ancient UNESCO citadels, highland tea plantations, wild national parks, surf beaches, and coastal fortresses.
        </p>
      </div>

      {/* SEARCH & INTERACTIVE CATEGORY FILTER BAR WITH MARKED CURRENCY SWITCHER */}
      <Card className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl border shadow-2xl space-y-6 ${
        darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
      }`}>
        <div className="relative">
          <Search className="h-4 w-4 absolute left-3.5 top-3.5 opacity-60" />
          <input
            type="text"
            placeholder="Search city, attraction or region..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 rounded-xl text-xs font-bold border outline-none ${
              darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
            }`}
          />
        </div>

        {/* Category Buttons Filter & Currency Switcher Action (Marked Location) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-current/15 pt-4 text-xs font-bold">
          <div className="flex flex-wrap items-center gap-2">
            <span className="opacity-80 flex items-center gap-1 uppercase tracking-wider text-[10px] mr-1">
              <Filter className="h-3.5 w-3.5 text-[#f3bd5a]" /> Category Type:
            </span>

            {[
              { id: "all", label: "✨ All" },
              { id: "cultural", label: "🏰 Cultural" },
              { id: "mountain", label: "⛰️ Mountain" },
              { id: "wildlife", label: "🐆 Wildlife" },
              { id: "beach", label: "🏖️ Beach" }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedType(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer shadow-xs ${
                  selectedType === cat.id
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

          {/* EXACT MARKED LOCATION: CURRENCY SWITCHER ACTION BUTTON */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#fff7e6] dark:bg-slate-800 border border-[#f3bd5a]/80 px-3 py-1.5 rounded-xl shadow-md">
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

            <span className="text-xs font-black text-[#b47b10] dark:text-[#f3bd5a] shrink-0">
              {filteredDestinations.length} Destinations Found
            </span>
          </div>
        </div>
      </Card>

      {/* DESTINATION CARDS GRID WITH DYNAMIC CONVERTED CURRENCY PRICES */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDestinations.map((dest) => (
          <Card
            key={dest.id}
            className={`overflow-hidden border rounded-3xl shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between ${
              darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#e5d9b5] bg-white text-[#0e3835]"
            }`}
          >
            <div>
              {/* Card Photo Container */}
              <div className="relative h-56 w-full overflow-hidden group">
                <img
                  src={dest.photo}
                  alt={dest.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                <div className="absolute top-3 left-3">
                  <Badge className="bg-black/70 text-[#f3bd5a] border border-[#f3bd5a]/40 text-[10px] uppercase font-black rounded-full px-3 py-1">
                    {dest.badge}
                  </Badge>
                </div>

                <div className="absolute top-3 right-3">
                  <span className="text-xs font-black bg-amber-400 text-slate-950 px-2.5 py-1 rounded-full shadow-md">
                    ★ {dest.rating}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#f3bd5a] block">{dest.region}</span>
                  <h3 className="font-display text-xl font-black">{dest.name}</h3>
                </div>
              </div>

              {/* Card Body & Features */}
              <CardContent className="p-5 space-y-4">
                <p className="text-xs leading-relaxed opacity-85 font-medium">
                  {dest.tagline}
                </p>

                {/* Explicit Feature Pills */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-black uppercase text-[#b47b10] dark:text-[#f3bd5a] tracking-wider block">Key Features & Highlights</span>
                  <div className="flex flex-col gap-1.5">
                    {dest.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] font-bold opacity-90">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </div>

            {/* Card Footer Bar with Converted Currency */}
            <div className="p-5 border-t border-current/15 flex items-center justify-between gap-3">
              <div>
                <span className="text-[9px] uppercase font-bold opacity-75 block">Est. Daily Budget</span>
                <span className="text-sm sm:text-base font-black text-[#b47b10] dark:text-[#f3bd5a]">
                  {formatPrice(dest.estCost)}/day
                </span>
              </div>

              <Button
                onClick={() => setSelectedDestinationModal(dest)}
                className="rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-4 py-2.5 hover:brightness-110 shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Explore Photos</span>
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* RICH DESTINATION DETAIL & PHOTO MODAL WITH CONVERTED CURRENCY */}
      {selectedDestinationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
          <div className={`relative w-full max-w-2xl rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto ${
            darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
          }`}>
            {/* Close Button */}
            <button
              onClick={() => setSelectedDestinationModal(null)}
              className="absolute right-5 top-5 p-2 rounded-full border border-current/20 opacity-70 hover:opacity-100 transition-opacity cursor-pointer z-10 bg-black/40 text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Image Banner */}
            <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden">
              <img
                src={selectedDestinationModal.photo}
                alt={selectedDestinationModal.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <Badge className="bg-[#f3bd5a] text-[#071d1f] font-black text-xs uppercase mb-1">
                  {selectedDestinationModal.badge}
                </Badge>
                <h2 className="font-display text-2xl sm:text-3xl font-black">{selectedDestinationModal.name}</h2>
                <span className="text-xs opacity-90">{selectedDestinationModal.region} • Rating ★ {selectedDestinationModal.rating}</span>
              </div>
            </div>

            {/* Overview & Features */}
            <div className="space-y-4">
              <p className="text-sm font-medium leading-relaxed opacity-90">
                {selectedDestinationModal.tagline}
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs font-bold p-4 rounded-2xl bg-current/5">
                <div>
                  <span className="text-[10px] uppercase font-black text-[#b47b10] dark:text-[#f3bd5a] block">Best Visiting Months</span>
                  <span>🗓️ {selectedDestinationModal.bestMonths}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-black text-emerald-700 dark:text-emerald-400 block">Est. Daily Expense</span>
                  <span>💵 {formatPrice(selectedDestinationModal.estCost)}/day</span>
                </div>
              </div>

              {/* Full Features List */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-black uppercase text-[#b47b10] dark:text-[#f3bd5a] tracking-wider">All Top Experiences & Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedDestinationModal.features.map((feat, i) => (
                    <div key={i} className="p-3 rounded-xl bg-current/5 flex items-center gap-2 text-xs font-bold">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Action */}
              <div className="pt-4 border-t border-current/15 flex items-center justify-between">
                <span className="text-xs font-bold opacity-75">Ready to explore {selectedDestinationModal.name}?</span>
                <Link to="/planner">
                  <Button className="rounded-2xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-6 py-3 hover:brightness-110 shadow-lg flex items-center gap-2 cursor-pointer">
                    <span>Build Trip Route</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
