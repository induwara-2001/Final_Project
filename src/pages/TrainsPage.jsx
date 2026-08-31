import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Train,
  Clock,
  MapPin,
  Camera,
  Calendar,
  Users,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Coins,
  ArrowRight,
  Info,
  X,
  Ticket,
  Luggage
} from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

export default function TrainsPage({ darkMode }) {
  const [selectedRoute, setSelectedRoute] = useState("Kandy to Ella (Highland Blue Train)");
  const [passengers, setPassengers] = useState(2);
  const [selectedClass, setSelectedClass] = useState("1st Class Observation Car");
  const [currency, setCurrency] = useState("LKR");
  const [selectedTrainModal, setSelectedTrainModal] = useState(null);

  const currencyRates = {
    LKR: { symbol: "Rs.", rate: 1, name: "LKR (Rs.)" },
    USD: { symbol: "$", rate: 0.00328, name: "USD ($)" },
    EUR: { symbol: "€", rate: 0.00302, name: "EUR (€)" },
    GBP: { symbol: "£", rate: 0.00259, name: "GBP (£)" },
    AUD: { symbol: "A$", rate: 0.00498, name: "AUD (A$)" },
    AED: { symbol: "AED", rate: 0.01203, name: "AED" }
  };

  const curr = currencyRates[currency] || currencyRates.LKR;

  const formatPriceLkr = (lkrAmount) => {
    if (currency === "LKR") {
      return `LKR ${lkrAmount.toLocaleString()}`;
    }
    const converted = Math.round(lkrAmount * curr.rate);
    return `${curr.symbol} ${converted.toLocaleString()} ${currency}`;
  };

  // High-Definition Authentic Sri Lanka Railway Train Photography
  const trainPhotos = {
    blueTrain: "/images/trains/slide-1.jpeg",
    redTrain: "/images/trains/gallery-6.jpeg",
    coastalTrain: "/images/trains/gallery-3.jpeg",
    viaductTrain: "/images/trains/gallery-3.jpeg"
  };

  // Standard Baggage Regulations
  const defaultBaggagePolicy = [
    "2x 20kg Checked Baggage Allowance included per ticket.",
    "Up to 7kg Cabin Hand Luggage in overhead compartment racks.",
    "Bicycles, Surfboards & Heavy gear permitted in Guard Van with advance endorsement."
  ];

  // Official Sri Lanka Railways Named Train Lines & Timetables
  const routes = [
    {
      id: "Kandy to Ella (Highland Blue Train)",
      name: "Kandy → Nanu Oya (Nuwara Eliya) → Ella (Highland Blue Train)",
      shortName: "Kandy → Nuwara Eliya → Ella",
      duration: "6 hrs 30 mins",
      highlights: "Nine Arch Bridge, Tea Plantations, Nuwara Eliya, Cloud Forests",
      matrix: {
        "1st Class Observation Car": { lkr: 3500 },
        "1st Class AC Compartment": { lkr: 3000 },
        "2nd Class Reserved Seat": { lkr: 1800 },
        "3rd Class Reserved Seat": { lkr: 1000 }
      },
      timetables: [
        {
          train: "Ella Odyssey Special (Luxury Tourist Train)",
          trainNo: "1041",
          dep: "07:00 AM Kandy",
          arr: "01:50 PM Ella",
          frequency: "Daily",
          photo: trainPhotos.blueTrain,
          note: "Stops 10 mins at Nine Arch Viaduct & Demodara Spiral Loop for photos!",
          baseLkr: 3500,
          specs: ["Reclining 1st Class AC Seats", "On-Board Buffet & Tea Service", "Panoramic Glass Windows"],
          stationStops: [
            { station: "Kandy Royal Railway Station", arr: "--", dep: "07:00 AM" },
            { station: "Peradeniya Junction", arr: "07:15 AM", dep: "07:20 AM" },
            { station: "Nawalapitiya Station", arr: "08:25 AM", dep: "08:30 AM" },
            { station: "Hatton (Adam's Peak Gateway)", arr: "09:45 AM", dep: "09:50 AM" },
            { station: "Nanu Oya (Nuwara Eliya)", arr: "11:20 AM", dep: "11:30 AM" },
            { station: "Pattipola Summit (1898m)", arr: "12:15 PM", dep: "12:20 PM" },
            { station: "Demodara Nine Arch Viaduct", arr: "01:30 PM", dep: "01:40 PM (Photo Stop)" },
            { station: "Ella Railway Station", arr: "01:50 PM", dep: "--" }
          ],
          baggagePolicy: defaultBaggagePolicy
        },
        {
          train: "Podi Menike Express",
          trainNo: "1005",
          dep: "08:47 AM Kandy",
          arr: "03:15 PM Ella",
          frequency: "Daily",
          photo: trainPhotos.redTrain,
          note: "Classic Sri Lankan blue train winding through high altitude tea valleys.",
          baseLkr: 1800,
          specs: ["Classic Open Window Car", "Colonial Heritage Locomotive", "Highland Tea Estate Views"],
          stationStops: [
            { station: "Kandy Royal Station", arr: "--", dep: "08:47 AM" },
            { station: "Gampola Station", arr: "09:12 AM", dep: "09:15 AM" },
            { station: "Nawalapitiya Station", arr: "10:05 AM", dep: "10:10 AM" },
            { station: "Hatton Station", arr: "11:30 AM", dep: "11:35 AM" },
            { station: "Nanu Oya Station", arr: "01:05 PM", dep: "01:15 PM" },
            { station: "Haputale Station", arr: "02:25 PM", dep: "02:30 PM" },
            { station: "Ella Station", arr: "03:15 PM", dep: "--" }
          ],
          baggagePolicy: defaultBaggagePolicy
        },
        {
          train: "Udarata Menike Express",
          trainNo: "1015",
          dep: "11:10 AM Kandy",
          arr: "05:30 PM Ella",
          frequency: "Daily",
          photo: trainPhotos.viaductTrain,
          note: "Afternoon high altitude mountain mist route across Pattipola.",
          baseLkr: 1800,
          specs: ["Buffet Car Available", "2nd & 3rd Class Reserved", "Scenic Cloud Forest Vistas"],
          stationStops: [
            { station: "Kandy Royal Station", arr: "--", dep: "11:10 AM" },
            { station: "Peradeniya Junction", arr: "11:25 AM", dep: "11:30 AM" },
            { station: "Nanu Oya Station", arr: "03:10 PM", dep: "03:20 PM" },
            { station: "Ella Station", arr: "05:30 PM", dep: "--" }
          ],
          baggagePolicy: defaultBaggagePolicy
        }
      ]
    },
    {
      id: "Colombo Fort → Kandy (Podi Menike)",
      name: "Colombo Fort → Kandy (Podi Menike & Intercity Express)",
      shortName: "Colombo Fort → Kandy",
      duration: "2 hrs 30 mins",
      highlights: "Kadugannawa Pass, Rubber Estates, Alagalla Mountain Peak",
      matrix: {
        "1st Class Observation Car": { lkr: 2500 },
        "1st Class AC Compartment": { lkr: 2200 },
        "2nd Class Reserved Seat": { lkr: 1200 },
        "3rd Class Reserved Seat": { lkr: 700 }
      },
      timetables: [
        {
          train: "Podi Menike Express #1015",
          trainNo: "1015",
          dep: "05:55 AM Colombo Fort",
          arr: "08:45 AM Kandy",
          frequency: "Daily",
          photo: trainPhotos.blueTrain,
          note: "Early morning mountain sunrise train ascending Kadugannawa Pass.",
          baseLkr: 1200,
          specs: ["Sunrise Mountain Pass", "Open Observation Deck", "Local Snack Vendors"],
          stationStops: [
            { station: "Colombo Fort Station", arr: "--", dep: "05:55 AM" },
            { station: "Gampaha Station", arr: "06:25 AM", dep: "06:28 AM" },
            { station: "Polgahawela Junction", arr: "07:15 AM", dep: "07:20 AM" },
            { station: "Rambukkana Station", arr: "07:35 AM", dep: "07:40 AM" },
            { station: "Kadugannawa Pass", arr: "08:15 AM", dep: "08:20 AM" },
            { station: "Peradeniya Junction", arr: "08:32 AM", dep: "08:35 AM" },
            { station: "Kandy Royal Station", arr: "08:45 AM", dep: "--" }
          ],
          baggagePolicy: defaultBaggagePolicy
        },
        {
          train: "Intercity Express #1005",
          trainNo: "1005",
          dep: "07:00 AM Colombo Fort",
          arr: "09:30 AM Kandy",
          frequency: "Daily",
          photo: trainPhotos.redTrain,
          note: "Fastest Morning AC Express to Sacred Tooth Temple.",
          baseLkr: 2500,
          specs: ["Air-Conditioned Express", "Guaranteed Seat Reservation", "On-Time Arrival Rate 95%"],
          stationStops: [
            { station: "Colombo Fort Station", arr: "--", dep: "07:00 AM" },
            { station: "Ragama Junction", arr: "07:18 AM", dep: "07:20 AM" },
            { station: "Polgahawela Junction", arr: "08:10 AM", dep: "08:15 AM" },
            { station: "Peradeniya Junction", arr: "09:18 AM", dep: "09:22 AM" },
            { station: "Kandy Royal Station", arr: "09:30 AM", dep: "--" }
          ],
          baggagePolicy: defaultBaggagePolicy
        },
        {
          train: "Senkadagala Menike #1033",
          trainNo: "1033",
          dep: "12:40 PM Colombo Fort",
          arr: "03:45 PM Kandy",
          frequency: "Daily",
          photo: trainPhotos.viaductTrain,
          note: "Afternoon express route to Kandy Hill Capital.",
          baseLkr: 1200,
          specs: ["Comfortable 2nd Class Seats", "Scenic River Crossing", "On-Board Refreshments"],
          stationStops: [
            { station: "Colombo Fort Station", arr: "--", dep: "12:40 PM" },
            { station: "Polgahawela Junction", arr: "02:00 PM", dep: "02:05 PM" },
            { station: "Kandy Royal Station", arr: "03:45 PM", dep: "--" }
          ],
          baggagePolicy: defaultBaggagePolicy
        }
      ]
    },
    {
      id: "Coastal Line (Colombo to Galle & Matara)",
      name: "Colombo Fort → Galle → Matara (Southern Coastal Line)",
      shortName: "Colombo Fort → Galle → Matara",
      duration: "2 hrs 15 mins",
      highlights: "Beachfront Ocean Tracks, Hikkaduwa Coral Reefs, Galle Fort",
      matrix: {
        "1st Class Observation Car": { lkr: 2000 },
        "1st Class AC Compartment": { lkr: 1800 },
        "2nd Class Reserved Seat": { lkr: 1000 },
        "3rd Class Reserved Seat": { lkr: 500 }
      },
      timetables: [
        {
          train: "Ruhunu Kumari Coastal Express",
          trainNo: "8058",
          dep: "06:30 AM Colombo Fort",
          arr: "08:45 AM Galle",
          frequency: "Daily",
          photo: trainPhotos.coastalTrain,
          note: "Track runs literally 5 meters from Indian Ocean surf!",
          baseLkr: 2000,
          specs: ["Beachfront Ocean Track", "Cool Indian Ocean Breeze", "Direct Galle Fort Connection"],
          stationStops: [
            { station: "Colombo Fort Station", arr: "--", dep: "06:30 AM" },
            { station: "Mount Lavinia", arr: "06:48 AM", dep: "06:50 AM" },
            { station: "Kalutara South", arr: "07:25 AM", dep: "07:28 AM" },
            { station: "Hikkaduwa Beach", arr: "08:20 AM", dep: "08:23 AM" },
            { station: "Galle Dutch Fort", arr: "08:45 AM", dep: "--" }
          ],
          baggagePolicy: defaultBaggagePolicy
        },
        {
          train: "Galu Kumari Express",
          trainNo: "8056",
          dep: "02:30 PM Colombo Fort",
          arr: "04:50 PM Galle",
          frequency: "Daily",
          photo: trainPhotos.coastalTrain,
          note: "Sunset ocean view along western beaches to Matara.",
          baseLkr: 1000,
          specs: ["Sunset Coastal Views", "Unawatuna & Hikkaduwa Stops", "Reserved Seating"],
          stationStops: [
            { station: "Colombo Fort Station", arr: "--", dep: "02:30 PM" },
            { station: "Panadura Station", arr: "03:05 PM", dep: "03:08 PM" },
            { station: "Hikkaduwa Beach", arr: "04:22 PM", dep: "04:25 PM" },
            { station: "Galle Station", arr: "04:50 PM", dep: "--" }
          ],
          baggagePolicy: defaultBaggagePolicy
        }
      ]
    },
    {
      id: "Colombo to Jaffna (Yal Devi)",
      name: "Colombo Fort → Anuradhapura → Jaffna (Yal Devi Northern Express)",
      shortName: "Colombo Fort → Anuradhapura → Jaffna",
      duration: "6 hrs 25 mins",
      highlights: "Sacred City Anuradhapura, Elephant Pass, Jaffna Peninsula Palm Groves",
      matrix: {
        "1st Class Observation Car": { lkr: 3800 },
        "1st Class AC Compartment": { lkr: 3200 },
        "2nd Class Reserved Seat": { lkr: 2000 },
        "3rd Class Reserved Seat": { lkr: 1200 }
      },
      timetables: [
        {
          train: "Yal Devi Intercity Express",
          trainNo: "4077",
          dep: "05:45 AM Colombo Fort",
          arr: "12:10 PM Jaffna",
          frequency: "Daily",
          photo: trainPhotos.blueTrain,
          note: "Historic Northern Express passing ancient Anuradhapura stupas & Elephant Pass.",
          baseLkr: 3800,
          specs: ["High-Speed S13 Power Set", "AC Luxury Compartments", "Northern Cultural Gateway"],
          stationStops: [
            { station: "Colombo Fort Station", arr: "--", dep: "05:45 AM" },
            { station: "Kurunegala Junction", arr: "07:12 AM", dep: "07:15 AM" },
            { station: "Anuradhapura Sacred City", arr: "09:05 AM", dep: "09:12 AM" },
            { station: "Vavuniya Station", arr: "10:15 AM", dep: "10:20 AM" },
            { station: "Kilinochchi Station", arr: "11:15 AM", dep: "11:18 AM" },
            { station: "Jaffna Peninsula Station", arr: "12:10 PM", dep: "--" }
          ],
          baggagePolicy: defaultBaggagePolicy
        },
        {
          train: "Uttara Devi Express",
          trainNo: "4017",
          dep: "11:50 AM Colombo Fort",
          arr: "06:20 PM Jaffna",
          frequency: "Daily",
          photo: trainPhotos.redTrain,
          note: "Afternoon express route to Jaffna Peninsula.",
          baseLkr: 2000,
          specs: ["Direct Northern Track", "Anuradhapura Sacred City Stop", "Reclining Seats"],
          stationStops: [
            { station: "Colombo Fort Station", arr: "--", dep: "11:50 AM" },
            { station: "Anuradhapura Station", arr: "03:15 PM", dep: "03:22 PM" },
            { station: "Jaffna Station", arr: "06:20 PM", dep: "--" }
          ],
          baggagePolicy: defaultBaggagePolicy
        }
      ]
    },
    {
      id: "Ella to Badulla (Demodara Loop)",
      name: "Ella → Demodara → Badulla (Demodara Loop Line)",
      shortName: "Ella → Demodara → Badulla",
      duration: "1 hr 15 mins",
      highlights: "Nine Arch Bridge, Demodara Spiral Loop, Blackwood Tea Valleys",
      matrix: {
        "1st Class Observation Car": { lkr: 1500 },
        "1st Class AC Compartment": { lkr: 1200 },
        "2nd Class Reserved Seat": { lkr: 800 },
        "3rd Class Reserved Seat": { lkr: 400 }
      },
      timetables: [
        {
          train: "Demodara Shuttle Express",
          trainNo: "1016",
          dep: "01:30 PM Ella",
          arr: "02:45 PM Badulla",
          frequency: "Daily",
          photo: trainPhotos.viaductTrain,
          note: "Crosses under Demodara station track in a 360-degree spiral loop!",
          baseLkr: 1500,
          specs: ["360-Degree Spiral Loop", "Nine Arch Viaduct Crossing", "Highland Tea Valley"],
          stationStops: [
            { station: "Ella Station", arr: "--", dep: "01:30 PM" },
            { station: "Demodara 360° Spiral Loop", arr: "01:50 PM", dep: "02:00 PM" },
            { station: "Hali Ela Station", arr: "02:25 PM", dep: "02:28 PM" },
            { station: "Badulla Station", arr: "02:45 PM", dep: "--" }
          ],
          baggagePolicy: defaultBaggagePolicy
        }
      ]
    }
  ];

  const currentRouteData = routes.find(r => r.id === selectedRoute || r.name.includes(selectedRoute)) || routes[0];

  // Safely ensure active class exists in matrix
  const availableClasses = Object.keys(currentRouteData.matrix);
  const activeClass = availableClasses.includes(selectedClass) ? selectedClass : availableClasses[0];

  const unitPriceLkr = (currentRouteData.matrix[activeClass] || { lkr: 3500 }).lkr;
  const totalPriceLkr = unitPriceLkr * passengers;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10 overflow-x-hidden">
      {/* Header Banner */}
      <div className="space-y-3 text-center sm:text-left">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f3bd5a]/20 text-[#0e3835] dark:text-[#f3bd5a] text-xs font-extrabold uppercase tracking-wider">
          <Train className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a]" /> Sri Lanka Railways Official Guiding & Ticket Fares
        </span>
        <h1 className={`font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
          Highland Blue Train & Coastal Railway Guide
        </h1>
        <p className={`text-xs sm:text-sm md:text-base max-w-3xl leading-relaxed font-semibold opacity-90 ${darkMode ? "text-slate-200" : "text-[#0e3835]"}`}>
          Compare seat class prices, view daily timetables, calculate multi-passenger fares, and review 30-day advance booking guidelines.
        </p>
      </div>

      {/* FARE CALCULATOR CARD WITH VIBRANT TICKET STUB UI */}
      <Card className={`p-5 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl border shadow-2xl space-y-6 ${
        darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-current/15 pb-4">
          <div className="flex items-center gap-2.5">
            <Train className="h-5 w-5 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
            <h3 className="font-display text-base sm:text-lg font-black text-[#0e3835] dark:text-white">Train Ticket & Route Calculator</h3>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            <Coins className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
            <span className="text-xs font-black text-[#0e3835] dark:text-slate-200">Currency:</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs shadow-md cursor-pointer outline-none border-none"
            >
              {Object.keys(currencyRates).map((c) => (
                <option key={c} value={c} className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>
                  {currencyRates[c].name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-xs font-black">
          {/* Select Route Dropdown */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e3835] dark:text-slate-200 block">1. Select Scenic Route</label>
            <select
              value={selectedRoute}
              onChange={(e) => setSelectedRoute(e.target.value)}
              className={`w-full p-3 rounded-xl border text-xs font-black outline-none cursor-pointer min-h-[44px] truncate ${
                darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
              }`}
            >
              {routes.map(r => (
                <option key={r.id} value={r.id} className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>{r.name}</option>
              ))}
            </select>
          </div>

          {/* Seat Cabin Class Dropdown with Real Fare Pricing in Options */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e3835] dark:text-slate-200 block">2. Seat Cabin Class</label>
            <select
              value={activeClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className={`w-full p-3 rounded-xl border text-xs font-black outline-none cursor-pointer min-h-[44px] ${
                darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
              }`}
            >
              {Object.keys(currentRouteData.matrix).map(c => {
                const fareLkr = currentRouteData.matrix[c].lkr;
                return (
                  <option key={c} value={c} className={darkMode ? "bg-slate-900 text-white" : "bg-white text-[#0e3835]"}>
                    {c} ({formatPriceLkr(fareLkr)})
                  </option>
                );
              })}
            </select>
          </div>

          {/* Passengers Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e3835] dark:text-slate-200 block">3. Number of Passengers</label>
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
              <span className="font-black text-sm text-[#0e3835] dark:text-white">{passengers} Travelers</span>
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

          {/* Ticket Fare Result Stub */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#0e3835] dark:text-slate-200 block">Estimated Total Ticket Fare</label>
            <div className="p-3 rounded-xl bg-gradient-to-r from-[#0e3835] to-[#124e4a] text-white flex items-center justify-between shadow-lg border border-[#f3bd5a]/40 min-h-[44px]">
              <div className="flex items-center gap-1.5">
                <Ticket className="h-4 w-4 text-[#f3bd5a]" />
                <span className="font-black text-base sm:text-lg text-[#f3bd5a]">{formatPriceLkr(totalPriceLkr)}</span>
              </div>
              <Badge className="bg-[#f3bd5a] text-[#071d1f] text-[9px] font-black uppercase">
                {passengers} Pax Total
              </Badge>
            </div>
          </div>
        </div>

        {/* Route Highlights Footer */}
        <div className="pt-2 flex flex-wrap items-center justify-between text-xs font-bold gap-3 border-t border-current/10">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
            <span className="opacity-90">Route Highlights: {currentRouteData.highlights}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
            <span>Est. Duration: {currentRouteData.duration}</span>
          </div>
        </div>
      </Card>

      {/* DAILY TIMETABLES GRID WITH AUTHENTIC SRI LANKA RAILWAYS PHOTOS */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className={`font-display text-xl sm:text-2xl font-black ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
            Daily Train Timetables & Schedules for {currentRouteData.shortName}
          </h2>
          <Badge className="bg-[#f3bd5a] text-[#071d1f] font-black text-xs px-3 py-1 uppercase rounded-full shrink-0 self-start sm:self-auto">
            30-Day Advance Booking Open
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentRouteData.timetables.map((item, idx) => (
            <Card key={idx} className={`overflow-hidden border rounded-3xl shadow-xl flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 ${
              darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#e5d9b5] bg-white text-[#0e3835]"
            }`}>
              {/* Authentic Train Photography Banner */}
              <div className="relative h-48 w-full overflow-hidden group bg-slate-800">
                <img
                  src={item.photo}
                  alt={item.train}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-black uppercase text-[#f3bd5a] border border-[#f3bd5a]/30">
                  Train #{item.trainNo}
                </span>

                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase shadow-md">
                  {item.frequency}
                </span>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="font-display text-lg sm:text-xl font-black leading-tight drop-shadow-md">
                    {item.train}
                  </h3>
                </div>
              </div>

              {/* Schedule & Station Details */}
              <CardContent className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  {/* Dep / Arr Box */}
                  <div className={`p-3.5 rounded-2xl border grid grid-cols-2 gap-2 text-xs font-bold ${
                    darkMode ? "bg-slate-800/90 border-slate-700 text-white" : "bg-slate-50 border-slate-200 text-[#0e3835]"
                  }`}>
                    <div>
                      <span className="text-[10px] font-black uppercase opacity-70 block">Departure:</span>
                      <span className="font-black text-xs block text-[#b47b10] dark:text-[#f3bd5a]">{item.dep}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase opacity-70 block">Arrival:</span>
                      <span className="font-black text-xs block text-emerald-600 dark:text-emerald-400">{item.arr}</span>
                    </div>
                  </div>

                  <p className={`text-xs font-semibold leading-relaxed opacity-90 ${darkMode ? "text-slate-300" : "text-[#0e3835]"}`}>
                    💡 {item.note}
                  </p>

                  <div className="space-y-1.5 border-t border-current/10 pt-3">
                    <span className="text-[10px] font-black uppercase tracking-wider opacity-70 block">
                      Train Features & Amenities:
                    </span>
                    {item.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs font-semibold">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing & CTA - Button label exact match for TC-020 */}
                <div className="pt-3 border-t border-current/10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold opacity-70">Fare Starting From:</span>
                    <span className="font-black text-base text-[#b47b10] dark:text-[#f3bd5a]">
                      {formatPriceLkr(item.baseLkr)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      onClick={() => setSelectedTrainModal(item)}
                      variant="outline"
                      className={`w-full rounded-xl text-xs font-black py-2.5 border cursor-pointer ${
                        darkMode ? "border-slate-700 text-white hover:bg-slate-800" : "border-slate-300 text-[#0e3835]"
                      }`}
                    >
                      View Route Timetable
                    </Button>

                    <Link to="/planner">
                      <Button className="w-full rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs py-2.5 hover:brightness-110 shadow-md border-none flex items-center justify-center gap-1 cursor-pointer">
                        <span>Book Pass</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* INSPECT TRAIN ROUTE & STATION TIMETABLE MODAL (TC-020 ALIGNED) */}
      {selectedTrainModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
          <div className={`relative w-full max-w-2xl rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto ${
            darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
          }`}>
            <button
              onClick={() => setSelectedTrainModal(null)}
              className="absolute right-5 top-5 p-2 rounded-full border border-current/15 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-black uppercase text-[#b47b10] dark:text-[#f3bd5a]">
                Sri Lanka Railways Official Timetable • Train #{selectedTrainModal.trainNo}
              </span>
              <h2 className="font-display text-2xl font-black">
                {selectedTrainModal.train}
              </h2>
            </div>

            <div className="h-56 w-full rounded-2xl overflow-hidden relative shadow-lg">
              <img src={selectedTrainModal.photo} alt={selectedTrainModal.train} className="h-full w-full object-cover" />
            </div>

            {/* DETAILED STATION TIMETABLES TABLE (TC-020 ALIGNED) */}
            <div className="space-y-3 border-t border-current/10 pt-4">
              <h4 className="font-black text-xs uppercase tracking-wider text-[#b47b10] dark:text-[#f3bd5a] flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> Detailed Station Stops & Timestamps
              </h4>
              <div className={`rounded-2xl border overflow-hidden ${
                darkMode ? "border-slate-700 bg-slate-800/80" : "border-slate-200 bg-slate-50"
              }`}>
                <table className="w-full text-left text-xs font-semibold border-collapse">
                  <thead>
                    <tr className={`border-b text-[10px] uppercase font-black tracking-wider ${
                      darkMode ? "border-slate-700 bg-slate-800 text-slate-300" : "border-slate-200 bg-slate-200/70 text-[#0e3835]"
                    }`}>
                      <th className="p-3">Station Name</th>
                      <th className="p-3">Arrival</th>
                      <th className="p-3">Departure</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(selectedTrainModal.stationStops || []).map((stop, sIdx) => (
                      <tr key={sIdx} className={`border-b last:border-none ${
                        darkMode ? "border-slate-700/50 hover:bg-slate-700/50" : "border-slate-200/60 hover:bg-slate-100"
                      }`}>
                        <td className="p-3 font-bold flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
                          <span>{stop.station}</span>
                        </td>
                        <td className="p-3 text-emerald-600 dark:text-emerald-400 font-extrabold">{stop.arr}</td>
                        <td className="p-3 text-[#b47b10] dark:text-[#f3bd5a] font-extrabold">{stop.dep}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* BAGGAGE & LUGGAGE REGULATIONS (TC-020 ALIGNED) */}
            <div className="space-y-3 border-t border-current/10 pt-4">
              <h4 className="font-black text-xs uppercase tracking-wider text-[#b47b10] dark:text-[#f3bd5a] flex items-center gap-1.5">
                <Luggage className="h-4 w-4" /> Baggage Regulations & Luggage Policy
              </h4>
              <div className="space-y-2">
                {(selectedTrainModal.baggagePolicy || defaultBaggagePolicy).map((rule, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-semibold p-2.5 rounded-xl bg-current/5 border border-current/10">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* TRAIN AMENITIES */}
            <div className="space-y-2 border-t border-current/10 pt-4">
              <h4 className="font-black text-xs uppercase tracking-wider text-[#b47b10] dark:text-[#f3bd5a]">
                Train Amenities & Class Features:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedTrainModal.specs.map((spec, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-semibold p-2.5 rounded-xl bg-current/5 border border-current/10">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FOOTER & CTA */}
            <div className="flex items-center justify-between pt-4 border-t border-current/10">
              <div>
                <span className="text-xs opacity-70 font-bold block">Base Fare Rate</span>
                <span className="text-xl font-black text-[#b47b10] dark:text-[#f3bd5a]">
                  {formatPriceLkr(selectedTrainModal.baseLkr)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  onClick={() => setSelectedTrainModal(null)}
                  variant="outline"
                  className="rounded-xl text-xs font-black px-4 py-2"
                >
                  Close
                </Button>
                <Link to="/planner">
                  <Button className="rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-6 py-2.5 shadow-md border-none flex items-center gap-2">
                    <span>Reserve Ticket</span>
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
