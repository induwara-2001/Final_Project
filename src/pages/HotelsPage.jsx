import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Hotel,
  Star,
  CheckCircle2,
  ArrowRight,
  Heart,
  Users,
  Calculator,
  Coins,
  Filter,
  Search,
  X,
  Camera,
  Wifi,
  Coffee,
  Waves
} from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

export default function HotelsPage({ darkMode }) {
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [followedHotels, setFollowedHotels] = useState([]);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [selectedHotelModal, setSelectedHotelModal] = useState(null);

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

  const curatedHotels = [
    {
      id: "h1",
      name: "Tea Ridge Villas & Cabins",
      region: "Highland Tea Country",
      city: "Ella / Nuwara Eliya",
      nightlyUsd: 145,
      rating: "4.95",
      reviews: "1,420",
      photo: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&auto=format&fit=crop&q=80",
      tagline: "Panoramic tea valley infinity deck, private stone fireplace & farm-to-table dining.",
      amenities: [
        "Tea Valley Infinity Deck & Plunge Pool",
        "Private In-Suite Stone Fireplace",
        "Organic Farm-to-Table Breakfast Included",
        "Highland Tea Factory Guided Tour"
      ]
    },
    {
      id: "h2",
      name: "Fort House No. 07 Heritage",
      region: "Southern Coast",
      city: "Galle Dutch Fort",
      nightlyUsd: 180,
      rating: "4.98",
      reviews: "980",
      photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80",
      tagline: "Located inside 17th-century fort walls. High teak ceilings, courtyard pool & ramparts.",
      amenities: [
        "Ancient Courtyard Plunge Pool",
        "Inside Galle Dutch Fort Ramparts",
        "Artisan Sri Lankan Breakfast Spread",
        "Colonial High Ceilings & Teak Furniture"
      ]
    },
    {
      id: "h3",
      name: "Cove Palm Beach Retreat",
      region: "Southern Coast",
      city: "Mirissa Beach",
      nightlyUsd: 165,
      rating: "4.92",
      reviews: "2,150",
      photo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop&q=80",
      tagline: "Private beach bay access, tropical palm gardens, morning ocean yoga & surf deck.",
      amenities: [
        "Private Beach Bay & Coral Reef Access",
        "Beachfront Sunset Cocktail Bar",
        "Daily Morning Oceanfront Yoga",
        "Surfboards & Snorkel Equipment Included"
      ]
    },
    {
      id: "h4",
      name: "Wild Coast Eco Leopard Lodge",
      region: "Cultural Triangle",
      city: "Yala Wilderness",
      nightlyUsd: 220,
      rating: "4.96",
      reviews: "860",
      photo: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80",
      tagline: "Luxury air-conditioned canvas pods nestled between jungle and ocean with 4x4 drivers.",
      amenities: [
        "Private 4x4 Jeep Safari Driver Included",
        "Jungle Plunge Pool & Bush Dinners",
        "All-Inclusive Gourmet Dining & Drinks",
        "Wildlife Tracker Concierge"
      ]
    },
    {
      id: "h5",
      name: "Heritance Kandalama Citadel Resort",
      region: "Cultural Triangle",
      city: "Sigiriya / Dambulla",
      nightlyUsd: 195,
      rating: "4.94",
      reviews: "3,110",
      photo: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop&q=80",
      tagline: "World-famous Geoffrey Bawa cliffside eco-resort overlooking Sigiriya Rock Citadel.",
      amenities: [
        "Direct View of Sigiriya Rock Fortress",
        "3 Infinity Pools Carved into Granite Rock",
        "Ayurvedic Spa & Herbal Massage",
        "Eco Nature Trails & Bird Watching"
      ]
    },
    {
      id: "h6",
      name: "Cinnamon Bentota Beach Resort",
      region: "Capital Hub",
      city: "Bentota / Colombo",
      nightlyUsd: 155,
      rating: "4.89",
      reviews: "1,890",
      photo: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80",
      tagline: "5-star river & ocean beachfront estate featuring water sports and luxury dining.",
      amenities: [
        "Water Sports Center & Jet Skiing",
        "Lagoon & Indian Ocean Dual Views",
        "5 Specialty Restaurants & Bars",
        "Kids Club & Family Pool Suites"
      ]
    },
    {
      id: "h7",
      name: "Heritance Kandy",
      region: "Cultural Triangle",
      city: "Kandy Hill Capital",
      nightlyUsd: 175,
      rating: "4.96",
      reviews: "2,480",
      photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80",
      tagline: "Colonial sanctuary nestled amidst mist-covered Kandy hills and royal botanical gardens.",
      amenities: [
        "Overlooking Kandy Royal Botanic Gardens",
        "High Tea Served on Colonial Verandah",
        "Ayurvedic Spa & Heated Mountain Pool",
        "Private Kandyan Cultural Dance Show"
      ]
    },
    {
      id: "h8",
      name: "Heritance Ahungalla",
      region: "Southern Coast",
      city: "Ahungalla / Galle",
      nightlyUsd: 185,
      rating: "4.93",
      reviews: "1,920",
      photo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop&q=80",
      tagline: "Geoffrey Bawa's premier 5-star beachfront resort featuring endless horizon infinity pools.",
      amenities: [
        "Dual Infinity Pools Overlooking Ocean",
        "Turtle Conservation Hatchery Sanctuary",
        "Private Beachfront Seafood Barbecue",
        "Luxury Ocean View Suites with Jacuzzi"
      ]
    },
    {
      id: "h9",
      name: "98 Acres Eco Resort Ella",
      region: "Highland Tea Country",
      city: "Ella Gap",
      nightlyUsd: 210,
      rating: "4.99",
      reviews: "3,850",
      photo: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&auto=format&fit=crop&q=80",
      tagline: "Iconic eco-luxury chalets built on a 98-acre tea estate overlooking Little Adam's Peak.",
      amenities: [
        "Panoramic Ella Gap & Nine Arch Views",
        "Helipad & Private Zipline Access",
        "Boutique Timber Chalets with Balcony",
        "Ravana Pool Club VIP Cabana Access"
      ]
    }
  ];

  const regions = ["All", "Highland Tea Country", "Cultural Triangle", "Southern Coast", "Capital Hub"];

  // Real-time filtering by Region AND Search Keyword Query
  const filteredHotels = curatedHotels.filter((hotel) => {
    const matchesRegion = selectedRegion === "All" || hotel.region === selectedRegion;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      hotel.name.toLowerCase().includes(query) ||
      hotel.city.toLowerCase().includes(query) ||
      hotel.region.toLowerCase().includes(query) ||
      hotel.tagline.toLowerCase().includes(query) ||
      hotel.amenities.some((a) => a.toLowerCase().includes(query));

    return matchesRegion && matchesSearch;
  });

  const toggleFollow = (hotelName) => {
    if (followedHotels.includes(hotelName)) {
      setFollowedHotels(followedHotels.filter(h => h !== hotelName));
    } else {
      setFollowedHotels([...followedHotels, hotelName]);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10 overflow-x-hidden">
      {/* Header Banner */}
      <div className="space-y-3 text-center sm:text-left">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f3bd5a]/20 text-[#f3bd5a] text-xs font-black uppercase tracking-wider">
          <Hotel className="h-4 w-4" /> Handpicked Boutique & Luxury Stays
        </span>
        <h1 className={`font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
          Sri Lanka Heritage Resorts & Tea Plantation Villas
        </h1>
        <p className={`text-xs sm:text-sm md:text-base max-w-3xl leading-relaxed opacity-85 ${darkMode ? "text-slate-300" : "text-[#0e3835]"}`}>
          Explore luxury colonial tea factory suites, private beachfront villas, and eco-jungle lodges with direct booking price estimates.
        </p>
      </div>

      {/* SEARCH & FILTER CONTROL BAR */}
      <Card className={`p-4 sm:p-5 rounded-2xl sm:rounded-3xl border shadow-xl flex flex-col lg:flex-row items-center justify-between gap-4 ${
        darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
      }`}>
        {/* LIVE SEARCH BAR INPUT */}
        <div className="relative flex-1 min-w-[240px] max-w-md w-full">
          <Search className="h-4 w-4 absolute left-3.5 top-3 text-[#b47b10] dark:text-[#f3bd5a]" />
          <input
            type="text"
            placeholder="Search resort name (e.g. Heritance, 98 Acres), city, or amenity..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-9 py-2.5 rounded-xl text-xs font-bold border outline-none transition-all ${
              darkMode
                ? "bg-slate-800 border-slate-700 text-white placeholder-slate-400 focus:border-[#f3bd5a]"
                : "bg-slate-50 border-slate-300 text-[#0e3835] placeholder-slate-400 focus:border-[#b47b10]"
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-3 opacity-60 hover:opacity-100 cursor-pointer"
              title="Clear Search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* REGION FILTER PILLS */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="opacity-80 flex items-center gap-1 uppercase tracking-wider text-[10px] mr-1 font-bold">
            <Filter className="h-3.5 w-3.5 text-[#f3bd5a]" /> Region:
          </span>

          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer shadow-xs ${
                selectedRegion === region
                  ? "bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black scale-105 border-none"
                  : darkMode
                    ? "bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700"
                    : "bg-[#fff7e6] text-[#0e3835] border border-[#f3bd5a]/50 hover:bg-[#f3bd5a]/20"
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {/* CURRENCY SWITCHER */}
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

      {/* HOTEL CARDS GRID */}
      {filteredHotels.length === 0 ? (
        <div className={`p-12 text-center rounded-3xl border ${
          darkMode ? "border-slate-800 bg-[#0f172a] text-slate-300" : "border-slate-200 bg-white text-slate-600"
        }`}>
          <Hotel className="h-12 w-12 mx-auto text-[#f3bd5a] mb-3 opacity-80" />
          <h3 className="text-xl font-black mb-1">No Resorts Found</h3>
          <p className="text-xs opacity-75 max-w-md mx-auto">
            No luxury stays matched "{searchQuery}". Try searching for another destination like "Heritance", "Ella", or "Galle".
          </p>
          <Button
            onClick={() => { setSearchQuery(""); setSelectedRegion("All"); }}
            className="mt-4 rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-5 py-2"
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHotels.map((hotel) => {
            const isFollowed = followedHotels.includes(hotel.name);

            return (
              <Card key={hotel.id} className={`overflow-hidden border rounded-3xl shadow-xl flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 ${
                darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#e5d9b5] bg-white text-[#0e3835]"
              }`}>
                {/* Photo & Badge */}
                <div className="relative h-60 w-full overflow-hidden group">
                  <img
                    src={hotel.photo}
                    alt={hotel.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-[#f3bd5a] border border-[#f3bd5a]/30">
                    {hotel.region}
                  </span>

                  <button
                    onClick={() => toggleFollow(hotel.name)}
                    className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md border transition-all cursor-pointer ${
                      isFollowed
                        ? "bg-rose-500 text-white border-rose-400 shadow-lg scale-110"
                        : "bg-black/40 text-white border-white/20 hover:bg-black/60"
                    }`}
                    title={isFollowed ? "In Wishlist" : "Add to Wishlist"}
                  >
                    <Heart className={`h-4 w-4 ${isFollowed ? "fill-white" : ""}`} />
                  </button>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-black uppercase text-[#f3bd5a] tracking-widest block">
                      {hotel.city}
                    </span>
                    <h3 className="font-display text-xl font-black leading-tight drop-shadow-md">
                      {hotel.name}
                    </h3>
                  </div>

                  <span className="absolute bottom-4 right-4 px-2.5 py-1 rounded-full bg-[#f3bd5a] text-[#071d1f] font-black text-xs flex items-center gap-1 shadow-md">
                    <Star className="h-3.5 w-3.5 fill-[#071d1f]" /> {hotel.rating}
                  </span>
                </div>

                {/* Content Details */}
                <CardContent className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className={`text-xs leading-relaxed opacity-90 font-medium ${darkMode ? "text-slate-300" : "text-[#0e3835]"}`}>
                      {hotel.tagline}
                    </p>

                    <div className="space-y-2 border-t border-current/10 pt-3">
                      <span className="text-[10px] font-black uppercase tracking-wider opacity-70 block">
                        Inclusions & Amenities:
                      </span>
                      {hotel.amenities.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs font-semibold">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pricing & CTA */}
                  <div className="pt-4 border-t border-current/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider opacity-70 block">Est. Nightly Rate</span>
                        <span className="text-xl font-black text-[#b47b10] dark:text-[#f3bd5a]">
                          {formatPrice(hotel.nightlyUsd)}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold opacity-60">Per Room / Night</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        onClick={() => setSelectedHotelModal(hotel)}
                        variant="outline"
                        className={`w-full rounded-xl text-xs font-black py-2.5 border cursor-pointer ${
                          darkMode ? "border-slate-700 text-white hover:bg-slate-800" : "border-slate-300 text-[#0e3835] hover:bg-slate-100"
                        }`}
                      >
                        Inspect Stay
                      </Button>

                      <Link to="/planner">
                        <Button className="w-full rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs py-2.5 hover:brightness-110 shadow-md border-none flex items-center justify-center gap-1 cursor-pointer">
                          <span>Book Stay</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* INSPECT HOTEL MODAL */}
      {selectedHotelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
          <div className={`relative w-full max-w-2xl rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto ${
            darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
          }`}>
            <button
              onClick={() => setSelectedHotelModal(null)}
              className="absolute right-5 top-5 p-2 rounded-full border border-current/15 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-black uppercase text-[#b47b10] dark:text-[#f3bd5a]">
                {selectedHotelModal.region} • {selectedHotelModal.city}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black">
                {selectedHotelModal.name}
              </h2>
            </div>

            <div className="h-64 w-full rounded-2xl overflow-hidden relative shadow-lg">
              <img src={selectedHotelModal.photo} alt={selectedHotelModal.name} className="h-full w-full object-cover" />
              <span className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-[#f3bd5a] text-[#071d1f] font-black text-xs flex items-center gap-1">
                <Star className="h-4 w-4 fill-[#071d1f]" /> {selectedHotelModal.rating} ({selectedHotelModal.reviews} Verified Reviews)
              </span>
            </div>

            <p className="text-sm font-medium leading-relaxed opacity-90">
              {selectedHotelModal.tagline}
            </p>

            <div className="space-y-3 border-t border-current/10 pt-4">
              <h4 className="font-black text-sm uppercase tracking-wider text-[#b47b10] dark:text-[#f3bd5a]">
                Luxury Package Amenities:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedHotelModal.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-bold p-2.5 rounded-xl bg-current/5 border border-current/10">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-current/10">
              <div>
                <span className="text-xs opacity-70 font-bold block">Rate Per Night</span>
                <span className="text-2xl font-black text-[#b47b10] dark:text-[#f3bd5a]">
                  {formatPrice(selectedHotelModal.nightlyUsd)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  onClick={() => setSelectedHotelModal(null)}
                  variant="outline"
                  className="rounded-xl text-xs font-black px-4 py-2"
                >
                  Close
                </Button>
                <Link to="/planner">
                  <Button className="rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-6 py-2.5 shadow-md border-none flex items-center gap-2">
                    <span>Reserve Stay</span>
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
