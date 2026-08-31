import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plane,
  Calendar,
  Users,
  Search,
  ArrowRight,
  TrendingDown,
  DollarSign,
  Info,
  CheckCircle2,
  Bell,
  Check,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Building2,
  Clock,
  Coins,
  Luggage,
  Sparkles,
  X
} from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export default function FlightsPage({ darkMode }) {
  const [origin, setOrigin] = useState("LHR");
  const [destination, setDestination] = useState("CMB");
  const [passengers, setPassengers] = useState(2);
  const [cabinClass, setCabinClass] = useState("Economy");
  const [currency, setCurrency] = useState("USD");
  const [selectedFlightModal, setSelectedFlightModal] = useState(null);

  const currencyRates = {
    USD: { symbol: "$", rate: 1, name: "USD ($)" },
    LKR: { symbol: "Rs.", rate: 305, name: "LKR (Rs.)" },
    EUR: { symbol: "€", rate: 0.92, name: "EUR (€)" },
    GBP: { symbol: "£", rate: 0.79, name: "GBP (£)" },
    AUD: { symbol: "A$", rate: 1.52, name: "AUD (A$)" },
    AED: { symbol: "AED", rate: 3.67, name: "AED" }
  };

  const airportOptions = [
    { code: "LHR", label: "🇬🇧 LHR (London Heathrow, UK)", city: "London" },
    { code: "FRA", label: "🇩🇪 FRA (Frankfurt Main, Germany)", city: "Frankfurt" },
    { code: "DXB", label: "🇦🇪 DXB (Dubai International, UAE)", city: "Dubai" },
    { code: "SIN", label: "🇸🇬 SIN (Singapore Changi, Singapore)", city: "Singapore" },
    { code: "SYD", label: "🇦🇺 SYD (Sydney Kingsford, Australia)", city: "Sydney" },
    { code: "JFK", label: "🇺🇸 JFK (New York JFK, USA)", city: "New York" },
    { code: "MLE", label: "🇲🇻 MLE (Velana International, Maldives)", city: "Male" }
  ];

  // Dynamic Route Schedules by Origin Airport
  const routeDataByOrigin = {
    LHR: {
      city: "London LHR",
      flights: [
        {
          id: "fl1_lhr",
          airline: "SriLankan Airlines",
          flightNo: "UL 504",
          aircraft: "Airbus A350-900",
          type: "Direct Non-Stop",
          duration: "10h 45m",
          departure: "10:30 PM",
          arrival: "12:45 PM+1",
          depCode: "LHR (London Heathrow)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "2x 23kg Checked + 7kg Cabin",
          basePriceUSD: 850,
          recommendation: "Book Immediately 🎯",
          recReason: "Lowest fare in 30 days; 92% capacity booked for peak season.",
          amenities: ["Sri Lankan Culinary Meals", "In-Flight Wi-Fi & Movies", "Direct Non-Stop Route"]
        },
        {
          id: "fl2_lhr",
          airline: "Emirates",
          flightNo: "EK 030 / EK 652",
          aircraft: "Boeing 777-300ER",
          type: "1 Stop (Dubai DXB)",
          duration: "12h 15m",
          departure: "08:15 PM",
          arrival: "11:30 AM+1",
          depCode: "LHR (London Heathrow)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "30kg Checked + 7kg Cabin",
          basePriceUSD: 920,
          recommendation: "Wait for Price Drop ⏳",
          recReason: "Mid-week fare drop predicted in 4 days (-$65 USD).",
          amenities: ["ICE Award-Winning Entertainment", "Complimentary Gourmet Wine", "2h DXB Transit Lounge"]
        },
        {
          id: "fl3_lhr",
          airline: "Qatar Airways",
          flightNo: "QR 004 / QR 664",
          aircraft: "Boeing 787 Dreamliner",
          type: "1 Stop (Doha DOH)",
          duration: "11h 50m",
          departure: "03:00 PM",
          arrival: "05:50 AM+1",
          depCode: "LHR (London Heathrow)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "30kg Checked + 7kg Cabin",
          basePriceUSD: 890,
          recommendation: "Modify Travel Dates 🗓️",
          recReason: "Flying 2 days earlier saves $110 USD per passenger.",
          amenities: ["Spacious Cabin Seating", "Oryx One Touchscreen TV", "On-Demand Meal Service"]
        }
      ]
    },
    DXB: {
      city: "Dubai DXB",
      flights: [
        {
          id: "fl1_dxb",
          airline: "Emirates",
          flightNo: "EK 650",
          aircraft: "Boeing 777-300ER",
          type: "Direct Non-Stop",
          duration: "4h 25m",
          departure: "02:40 AM",
          arrival: "08:35 AM",
          depCode: "DXB (Dubai International)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "30kg Checked + 7kg Cabin",
          basePriceUSD: 420,
          recommendation: "Book Immediately 🎯",
          recReason: "Direct non-stop flight arriving early morning in Colombo.",
          amenities: ["ICE Entertainment", "Emirates Gourmet Dining", "Direct 4h 25m Flight"]
        },
        {
          id: "fl2_dxb",
          airline: "SriLankan Airlines",
          flightNo: "UL 226",
          aircraft: "Airbus A330-300",
          type: "Direct Non-Stop",
          duration: "4h 30m",
          departure: "11:00 PM",
          arrival: "05:00 AM+1",
          depCode: "DXB (Dubai International)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "2x 23kg Checked + 7kg Cabin",
          basePriceUSD: 380,
          recommendation: "Best Value Fare 💎",
          recReason: "Cheapest direct flight with generous 46kg baggage allowance.",
          amenities: ["Warm Ceylon Hospitality", "In-Flight Hot Breakfast", "Direct Non-Stop"]
        },
        {
          id: "fl3_dxb",
          airline: "Flydubai",
          flightNo: "FZ 569",
          aircraft: "Boeing 737 MAX 8",
          type: "Direct Non-Stop",
          duration: "4h 35m",
          departure: "01:15 PM",
          arrival: "07:20 PM",
          depCode: "DXB (Dubai International)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "20kg Checked + 7kg Cabin",
          basePriceUSD: 310,
          recommendation: "Budget Saver Choice 🏷️",
          recReason: "Afternoon departure perfect for daytime travel.",
          amenities: ["Leather Reciting Seats", "Buy-on-Board Hot Meals", "Direct Flight"]
        }
      ]
    },
    FRA: {
      city: "Frankfurt FRA",
      flights: [
        {
          id: "fl1_fra",
          airline: "SriLankan Airlines",
          flightNo: "UL 554",
          aircraft: "Airbus A330-300",
          type: "Direct Non-Stop",
          duration: "9h 55m",
          departure: "04:30 PM",
          arrival: "06:55 AM+1",
          depCode: "FRA (Frankfurt Main)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "2x 23kg Checked + 7kg Cabin",
          basePriceUSD: 780,
          recommendation: "Book Immediately 🎯",
          recReason: "Popular seasonal non-stop direct flight from Central Europe.",
          amenities: ["German-speaking Crew", "Full Recline Seats", "Direct Non-Stop"]
        },
        {
          id: "fl2_fra",
          airline: "Qatar Airways",
          flightNo: "QR 068 / QR 664",
          aircraft: "Boeing 787-9",
          type: "1 Stop (Doha DOH)",
          duration: "11h 35m",
          departure: "05:35 PM",
          arrival: "08:40 AM+1",
          depCode: "FRA (Frankfurt Main)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "30kg Checked + 7kg Cabin",
          basePriceUSD: 810,
          recommendation: "High Comfort Choice 🌟",
          recReason: "Smooth 1h 45m transit at Hamad International Airport.",
          amenities: ["Qsuite Private Cabins Available", "Free Wi-Fi", "Doha Transit"]
        }
      ]
    },
    SIN: {
      city: "Singapore SIN",
      flights: [
        {
          id: "fl1_sin",
          airline: "Singapore Airlines",
          flightNo: "SQ 468",
          aircraft: "Airbus A350-900",
          type: "Direct Non-Stop",
          duration: "3h 50m",
          departure: "10:10 PM",
          arrival: "11:30 PM",
          depCode: "SIN (Singapore Changi)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "30kg Checked + 7kg Cabin",
          basePriceUSD: 460,
          recommendation: "5-Star Top Rated 🏆",
          recReason: "Voted world's best airline; fast 3h 50m direct flight.",
          amenities: ["KrisWorld Touchscreen TV", "Givenchy Linens", "Direct Flight"]
        },
        {
          id: "fl2_sin",
          airline: "SriLankan Airlines",
          flightNo: "UL 309",
          aircraft: "Airbus A320neo",
          type: "Direct Non-Stop",
          duration: "3h 45m",
          departure: "12:15 PM",
          arrival: "01:30 PM",
          depCode: "SIN (Singapore Changi)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "2x 23kg Checked + 7kg Cabin",
          basePriceUSD: 395,
          recommendation: "Great Daytime Option ☀️",
          recReason: "Arrive in Colombo early afternoon to start your beach stay.",
          amenities: ["Hot Lunch Included", "In-Flight Audio", "Direct Flight"]
        }
      ]
    },
    SYD: {
      city: "Sydney SYD",
      flights: [
        {
          id: "fl1_syd",
          airline: "SriLankan Airlines",
          flightNo: "UL 607",
          aircraft: "Airbus A330-300",
          type: "Direct Non-Stop",
          duration: "11h 20m",
          departure: "10:10 PM",
          arrival: "04:00 AM+1",
          depCode: "SYD (Sydney Kingsford)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "2x 23kg Checked + 7kg Cabin",
          basePriceUSD: 1150,
          recommendation: "Book Immediately 🎯",
          recReason: "Only direct non-stop link between Australia & Sri Lanka.",
          amenities: ["Direct Non-Stop Ocean Flight", "Spacious Legroom", "Ceylon Tea Service"]
        },
        {
          id: "fl2_syd",
          airline: "Singapore Airlines",
          flightNo: "SQ 232 / SQ 468",
          aircraft: "Boeing 787 / A350",
          type: "1 Stop (Singapore SIN)",
          duration: "14h 10m",
          departure: "11:00 AM",
          arrival: "11:30 PM",
          depCode: "SYD (Sydney Kingsford)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "30kg Checked + 7kg Cabin",
          basePriceUSD: 1240,
          recommendation: "Premium Comfort 🌟",
          recReason: "Includes Changi Airport lounge pass.",
          amenities: ["Changi Airport Connection", "Gourmet Meals", "High-Speed Wi-Fi"]
        }
      ]
    },
    JFK: {
      city: "New York JFK",
      flights: [
        {
          id: "fl1_jfk",
          airline: "Qatar Airways",
          flightNo: "QR 702 / QR 664",
          aircraft: "Airbus A350-1000",
          type: "1 Stop (Doha DOH)",
          duration: "18h 15m",
          departure: "09:00 PM",
          arrival: "02:35 AM+2",
          depCode: "JFK (New York JFK)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "2x 23kg Checked + 7kg Cabin",
          basePriceUSD: 1380,
          recommendation: "Top Rated Transatlantic 🌟",
          recReason: "Seamless connection via Doha Hamad International Airport.",
          amenities: ["Transatlantic Luxury Service", "Qsuite Option", "Doha Airport Transit"]
        },
        {
          id: "fl2_jfk",
          airline: "Emirates",
          flightNo: "EK 202 / EK 652",
          aircraft: "Airbus A380 / B777",
          type: "1 Stop (Dubai DXB)",
          duration: "19h 30m",
          departure: "11:00 PM",
          arrival: "05:00 AM+2",
          depCode: "JFK (New York JFK)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "2x 23kg Checked + 7kg Cabin",
          basePriceUSD: 1420,
          recommendation: "A380 Double-Decker ✈️",
          recReason: "Fly famous A380 superjumbo to Dubai.",
          amenities: ["A380 Onboard Lounge", "Ice Entertainment", "Dubai Transit"]
        }
      ]
    },
    MLE: {
      city: "Male MLE",
      flights: [
        {
          id: "fl1_mle",
          airline: "SriLankan Airlines",
          flightNo: "UL 102",
          aircraft: "Airbus A320neo",
          type: "Direct Non-Stop",
          duration: "1h 25m",
          departure: "09:10 AM",
          arrival: "11:05 AM",
          depCode: "MLE (Velana Male)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "2x 23kg Checked + 7kg Cabin",
          basePriceUSD: 210,
          recommendation: "Island Hopper Express 🏝️",
          recReason: "Quick 1h 25m flight connecting Maldives twin-hub holidays.",
          amenities: ["Scenic Ocean Atoll Views", "Refreshments Included", "Direct Flight"]
        },
        {
          id: "fl2_mle",
          airline: "Emirates",
          flightNo: "EK 653",
          aircraft: "Boeing 777-300ER",
          type: "Direct Non-Stop",
          duration: "1h 30m",
          departure: "08:30 PM",
          arrival: "10:30 PM",
          depCode: "MLE (Velana Male)",
          arrCode: "CMB (Colombo BIA)",
          baggage: "30kg Checked + 7kg Cabin",
          basePriceUSD: 240,
          recommendation: "5-Star Short Haul 💎",
          recReason: "Wide-body aircraft luxury on short 1h 30m hop.",
          amenities: ["Widebody B777 Comfort", "In-Flight Snacks", "Direct Non-Stop"]
        }
      ]
    }
  };

  const currentCurr = currencyRates[currency] || currencyRates.USD;

  const formatPrice = (usdAmount) => {
    const converted = Math.round(usdAmount * currentCurr.rate);
    return `${currentCurr.symbol} ${converted.toLocaleString()} ${currency}`;
  };

  // Get active flight schedule for the currently selected origin airport
  const activeOriginData = routeDataByOrigin[origin] || routeDataByOrigin["LHR"];
  const activeFlights = activeOriginData.flights;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10 overflow-x-hidden">
      {/* Header Banner */}
      <div className="space-y-3 text-center sm:text-left">
        <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
          darkMode ? "bg-[#f3bd5a]/20 text-[#f3bd5a]" : "bg-[#f3bd5a]/30 text-[#0e3835]"
        }`}>
          <Plane className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a]" /> Live Flight Ticket Price Tracker & Matrix
        </span>
        <h1 className={`font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
          Compare International Flights to Colombo BIA
        </h1>
        <p className={`text-xs sm:text-sm md:text-base max-w-3xl leading-relaxed font-extrabold ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>
          Real-time fare updates, multi-currency switcher, cabin class multipliers, and smart AI booking recommendations.
        </p>
      </div>

      {/* SEARCH PARAMETERS CARD WITH HIGH-CONTRAST LABELS & INPUTS */}
      <Card className={`p-5 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl border shadow-2xl space-y-6 ${
        darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
      }`}>
        <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 ${
          darkMode ? "border-slate-800" : "border-slate-200"
        }`}>
          <div className="flex items-center gap-2.5">
            <Plane className="h-5 w-5 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
            <h3 className={`font-display text-base sm:text-lg font-black ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
              Search & Customize Airfares
            </h3>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            <Coins className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
            <span className={`text-xs font-black ${darkMode ? "text-slate-100" : "text-[#0e3835]"}`}>Currency:</span>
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
        </div>

        {/* Form Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-xs font-black">
          {/* Origin Dropdown */}
          <div className="space-y-1.5">
            <label className={`text-[11px] font-extrabold uppercase tracking-wider block ${darkMode ? "text-slate-100" : "text-[#0e3835]"}`}>Origin Airport</label>
            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className={`w-full p-3 rounded-xl border text-xs font-black outline-none cursor-pointer min-h-[44px] ${
                darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
              }`}
            >
              {airportOptions.map((apt) => (
                <option key={apt.code} value={apt.code} className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>
                  {apt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Destination Selector */}
          <div className="space-y-1.5">
            <label className={`text-[11px] font-extrabold uppercase tracking-wider block ${darkMode ? "text-slate-100" : "text-[#0e3835]"}`}>Destination Airport</label>
            <div className={`w-full p-3 rounded-xl border text-xs font-black flex items-center justify-between min-h-[44px] ${
              darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
            }`}>
              <span>🇱🇰 CMB (Colombo BIA, Sri Lanka)</span>
              <Badge className="bg-emerald-600 text-white text-[9px] font-black">Direct</Badge>
            </div>
          </div>

          {/* Cabin Class Selector */}
          <div className="space-y-1.5">
            <label className={`text-[11px] font-extrabold uppercase tracking-wider block ${darkMode ? "text-slate-100" : "text-[#0e3835]"}`}>Cabin Class</label>
            <select
              value={cabinClass}
              onChange={(e) => setCabinClass(e.target.value)}
              className={`w-full p-3 rounded-xl border text-xs font-black outline-none cursor-pointer min-h-[44px] ${
                darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
              }`}
            >
              <option value="Economy" className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>Economy Class (1.0x)</option>
              <option value="Premium Economy" className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>Premium Economy (1.5x)</option>
              <option value="Business Class" className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>Business Class (2.8x)</option>
            </select>
          </div>

          {/* Passengers Selector */}
          <div className="space-y-1.5">
            <label className={`text-[11px] font-extrabold uppercase tracking-wider block ${darkMode ? "text-slate-100" : "text-[#0e3835]"}`}>Passengers</label>
            <div className={`flex items-center justify-between p-2 rounded-xl border min-h-[44px] ${
              darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
            }`}>
              <button
                onClick={() => setPassengers(Math.max(1, passengers - 1))}
                className={`w-8 h-8 rounded-lg font-black text-sm flex items-center justify-center cursor-pointer ${
                  darkMode ? "bg-slate-700 text-white hover:bg-slate-600" : "bg-slate-200 text-[#0e3835] hover:bg-slate-300"
                }`}
              >
                -
              </button>
              <span className={`font-black text-sm ${darkMode ? "text-white" : "text-[#0e3835]"}`}>{passengers} Pax</span>
              <button
                onClick={() => setPassengers(passengers + 1)}
                className={`w-8 h-8 rounded-lg font-black text-sm flex items-center justify-center cursor-pointer ${
                  darkMode ? "bg-slate-700 text-white hover:bg-slate-600" : "bg-slate-200 text-[#0e3835] hover:bg-slate-300"
                }`}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* FLIGHT RESULTS LIST WITH EXPLICIT HIGH-CONTRAST TEXT & DYNAMIC ORIGIN TIMETABLES */}
      <div className="space-y-6">
        {activeFlights.map((flight) => {
          const classMult = cabinClass === "Business Class" ? 2.8 : cabinClass === "Premium Economy" ? 1.5 : 1.0;
          const totalFareUsd = Math.round(flight.basePriceUSD * classMult * passengers);

          return (
            <Card
              key={flight.id}
              className={`p-5 sm:p-7 rounded-3xl border shadow-xl space-y-5 transition-all duration-300 hover:-translate-y-1 ${
                darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
              }`}
            >
              {/* Card Header Row */}
              <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 ${
                darkMode ? "border-slate-800" : "border-slate-200"
              }`}>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] flex items-center justify-center font-black text-sm shadow-md">
                    ✈️
                  </div>
                  <div>
                    {/* Airline Name with Explicit React State Class */}
                    <h3 className={`font-display text-xl sm:text-2xl font-black ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
                      {flight.airline}
                    </h3>
                    <span className={`text-xs font-extrabold ${darkMode ? "text-slate-200" : "text-[#0e3835]/90"}`}>
                      {flight.flightNo} • {flight.aircraft}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-emerald-700 text-white text-[10px] font-black uppercase rounded-full px-3 py-1">
                    {flight.type}
                  </Badge>
                  <Badge className="bg-[#f3bd5a] text-[#071d1f] text-[10px] font-black uppercase rounded-full px-3 py-1">
                    {flight.recommendation}
                  </Badge>
                </div>
              </div>

              {/* Flight Timetable Row - Dynamic Departure / Arrival / Duration per Origin Airport */}
              <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 items-center p-4 sm:p-5 rounded-2xl border ${
                darkMode ? "bg-slate-800/90 border-slate-700 text-white" : "bg-slate-100 border-slate-200 text-[#0e3835]"
              }`}>
                <div>
                  <span className={`text-[11px] uppercase font-black tracking-wider block ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>DEPARTURE</span>
                  <span className={`text-xl font-black block ${darkMode ? "text-[#f3bd5a]" : "text-[#0e3835]"}`}>{flight.departure}</span>
                  <span className={`text-xs font-black block ${darkMode ? "text-white" : "text-[#0e3835]"}`}>{flight.depCode}</span>
                </div>

                <div className="text-center space-y-1">
                  <span className={`text-[11px] uppercase font-black tracking-wider block ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>FLIGHT DURATION</span>
                  <div className="flex items-center justify-center gap-2">
                    <span className={`border-t-2 border-dashed w-12 ${darkMode ? "border-slate-600" : "border-slate-400"}`} />
                    <span className={`text-sm font-black ${darkMode ? "text-emerald-300" : "text-emerald-700"}`}>{flight.duration}</span>
                    <span className={`border-t-2 border-dashed w-12 ${darkMode ? "border-slate-600" : "border-slate-400"}`} />
                  </div>
                  <span className={`text-[10px] font-black block ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>{flight.type}</span>
                </div>

                <div className="text-left md:text-right">
                  <span className={`text-[11px] uppercase font-black tracking-wider block ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>ARRIVAL</span>
                  <span className={`text-xl font-black block ${darkMode ? "text-[#f3bd5a]" : "text-[#0e3835]"}`}>{flight.arrival}</span>
                  <span className={`text-xs font-black block ${darkMode ? "text-white" : "text-[#0e3835]"}`}>{flight.arrCode}</span>
                </div>
              </div>

              {/* Baggage & High-Contrast Price Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-bold pt-1">
                <div className={`flex items-center gap-2 font-black ${darkMode ? "text-slate-100" : "text-[#0e3835]"}`}>
                  <Luggage className={`h-4 w-4 shrink-0 ${darkMode ? "text-[#f3bd5a]" : "text-[#b47b10]"}`} />
                  <span>Baggage Allowance: {flight.baggage}</span>
                </div>

                {/* Price & Booking Button */}
                <div className="flex items-center gap-4 self-end sm:self-auto">
                  <div className="text-right">
                    <span className={`text-[11px] uppercase font-black block ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>TOTAL FARE ({passengers} PAX)</span>
                    <span className={`text-2xl sm:text-3xl font-black ${darkMode ? "text-[#f3bd5a]" : "text-[#b47b10]"}`}>
                      {formatPrice(totalFareUsd)}
                    </span>
                  </div>

                  <Button
                    onClick={() => setSelectedFlightModal({ ...flight, totalFareUsd })}
                    className="rounded-2xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-5 py-3.5 hover:brightness-110 shadow-lg flex items-center gap-2 cursor-pointer border-none"
                  >
                    <span>Inspect Ticket</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* RICH FLIGHT TICKET DETAIL MODAL */}
      {selectedFlightModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
          <div className={`relative w-full max-w-2xl rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto ${
            darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
          }`}>
            {/* Close Button */}
            <button
              onClick={() => setSelectedFlightModal(null)}
              className="absolute right-5 top-5 p-2 rounded-full border border-current/20 opacity-70 hover:opacity-100 transition-opacity cursor-pointer z-10"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-2 border-b border-current/15 pb-4">
              <span className={`text-xs font-black uppercase tracking-wider block ${darkMode ? "text-[#f3bd5a]" : "text-[#b47b10]"}`}>Flight Itinerary & Ticket Overview</span>
              <h2 className={`font-display text-2xl font-black ${darkMode ? "text-white" : "text-[#0e3835]"}`}>{selectedFlightModal.airline} • {selectedFlightModal.flightNo}</h2>
              <p className={`text-xs opacity-90 font-extrabold ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>{selectedFlightModal.aircraft} • {selectedFlightModal.type}</p>
            </div>

            {/* Timetable Details */}
            <div className={`p-4 rounded-2xl space-y-3 text-xs font-bold ${
              darkMode ? "bg-slate-800 text-white" : "bg-slate-100 text-[#0e3835]"
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <span className={`text-[10px] uppercase font-black block ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>Origin</span>
                  <span className={`text-sm font-black ${darkMode ? "text-white" : "text-[#0e3835]"}`}>{selectedFlightModal.departure} ({selectedFlightModal.depCode})</span>
                </div>
                <div>
                  <span className={`text-[10px] uppercase font-black block ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>Destination</span>
                  <span className={`text-sm font-black ${darkMode ? "text-white" : "text-[#0e3835]"}`}>{selectedFlightModal.arrival} ({selectedFlightModal.arrCode})</span>
                </div>
              </div>

              <div className="pt-2 border-t border-current/10 flex items-center justify-between">
                <span className={darkMode ? "text-slate-200" : "text-[#0e3835]"}>Luggage Included:</span>
                <span className={`font-black ${darkMode ? "text-emerald-300" : "text-emerald-700"}`}>{selectedFlightModal.baggage}</span>
              </div>
            </div>

            {/* Inclusions */}
            <div className="space-y-2">
              <h4 className={`text-xs font-black uppercase tracking-wider ${darkMode ? "text-[#f3bd5a]" : "text-[#b47b10]"}`}>In-Flight Amenities</h4>
              <div className="space-y-2">
                {selectedFlightModal.amenities.map((item, i) => (
                  <div key={i} className={`p-3 rounded-xl flex items-center gap-2 text-xs font-bold ${
                    darkMode ? "bg-slate-800 text-white" : "bg-slate-100 text-[#0e3835]"
                  }`}>
                    <CheckCircle2 className={`h-4 w-4 shrink-0 ${darkMode ? "text-emerald-400" : "text-emerald-600"}`} />
                    <span className="font-extrabold">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Total Fare & CTA */}
            <div className="pt-4 border-t border-current/15 flex items-center justify-between">
              <div>
                <span className={`text-[10px] uppercase font-black block ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>Total Fare ({passengers} Passengers)</span>
                <span className={`text-xl font-black ${darkMode ? "text-[#f3bd5a]" : "text-[#b47b10]"}`}>
                  {formatPrice(selectedFlightModal.totalFareUsd)}
                </span>
              </div>

              <Link to="/planner">
                <Button className="rounded-2xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-6 py-3.5 hover:brightness-110 shadow-lg flex items-center gap-2 cursor-pointer border-none">
                  <span>Book Ticket via Planner</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
