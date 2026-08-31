import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  User,
  MapPin,
  Calendar,
  DollarSign,
  TrendingUp,
  CreditCard,
  Plus,
  Trash2,
  PieChart,
  Luggage,
  CheckCircle2,
  AlertCircle,
  Clock,
  X,
  ArrowRight,
  Check,
  Coins
} from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { supabase } from "../lib/supabaseClient";

export default function UserDashboardPage({ darkMode, currentUser }) {
  const userEmail = currentUser?.email || "guest@ceyloncompass.lk";
  const userName = currentUser?.name || "Induwara Dasanayake";

  const [savedTrips, setSavedTrips] = useState([]);
  const [selectedTripModal, setSelectedTripModal] = useState(null);
  const [successToast, setSuccessToast] = useState("");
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

  const [expenses, setExpenses] = useState([
    { id: 1, category: "Transport", label: "Private Driver AC Car", costUSD: 350 },
    { id: 2, category: "Accommodation", label: "Heritance Kandy & Galle Fort Hotel", costUSD: 780 },
    { id: 3, category: "Activities", label: "Yala Safari & Sigiriya Rock Tickets", costUSD: 210 },
    { id: 4, category: "Food", label: "Seafood Dinners & Tea Tasting", costUSD: 180 }
  ]);

  const [newCategory, setNewCategory] = useState("Food");
  const [newLabel, setNewLabel] = useState("");
  const [newCost, setNewCost] = useState("");

  const defaultSampleTrips = [
    {
      id: "trip_8491_01",
      user_email: userEmail,
      user_id: "USR-8491",
      start_city: "Kandy Royal City",
      duration: 7,
      total_cost: 2200,
      created_at: "2026-08-30T10:15:00Z",
      days: [
        "Day 1: Kandy Temple of Sacred Tooth Relic & Royal Botanical Gardens",
        "Day 2: Scenic Train Trek to Nuwara Eliya Tea Factories",
        "Day 3: Horton Plains World's End Hike",
        "Day 4: Nine Arch Bridge & Ella Rock Summit",
        "Day 5: Yala National Park Leopard Safari",
        "Day 6: Galle Dutch Fort Ramparts & Sunset Beach Walk",
        "Day 7: Colombo Luxury Shopping & Departure"
      ]
    },
    {
      id: "trip_8491_02",
      user_email: userEmail,
      user_id: "USR-8491",
      start_city: "Colombo Fort Hub",
      duration: 5,
      total_cost: 1650,
      created_at: "2026-08-28T14:30:00Z",
      days: [
        "Day 1: Colombo Heritage Architecture & Cinnamon Gardens",
        "Day 2: Sigiriya Ancient Rock Citadel Climb",
        "Day 3: Dambulla Cave Temple Complex",
        "Day 4: Minneriya Wild Elephant Gathering Safari",
        "Day 5: Negombo Lagoon Catamaran Cruise & Departure"
      ]
    }
  ];

  const totalBudgetUSD = 2200;
  const totalSpentUSD = expenses.reduce((sum, e) => sum + Number(e.costUSD || 0), 0);
  const remainingBudgetUSD = totalBudgetUSD - totalSpentUSD;

  useEffect(() => {
    fetchUserTrips();
  }, [userEmail]);

  const fetchUserTrips = async () => {
    let trips = [];
    try {
      const localTrips = JSON.parse(localStorage.getItem("ceylon_user_trips") || "[]");
      trips = [...localTrips];
    } catch (e) {
      console.error("Local trips read error:", e);
    }

    try {
      const { data, error } = await supabase
        .from("user_trips")
        .select("*")
        .eq("user_email", userEmail)
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        const existingIds = new Set(trips.map(t => String(t.id)));
        data.forEach(t => {
          if (!existingIds.has(String(t.id))) {
            trips.push(t);
          }
        });
      }
    } catch (err) {
      console.error("Fetch user trips error:", err);
    }

    setSavedTrips(trips);
  };

  const handleDeleteTrip = (tripId) => {
    const updatedLocal = savedTrips.filter(t => String(t.id) !== String(tripId));
    setSavedTrips(updatedLocal);
    try {
      localStorage.setItem("ceylon_user_trips", JSON.stringify(updatedLocal));
    } catch (e) {
      console.error("Local storage delete trip error:", e);
    }
  };

  // SMART CURRENCY CONVERSION HANDLING FOR TC-026
  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!newLabel || !newCost) return;

    // The user typed newCost in selectedCurrency (e.g. LKR 36600 or USD 120)
    const enteredAmount = Number(newCost);
    const baseCostUSD = enteredAmount / curr.rate;

    const item = {
      id: Date.now(),
      category: newCategory,
      label: newLabel,
      costUSD: baseCostUSD
    };

    setExpenses([item, ...expenses]);
    setNewLabel("");
    setNewCost("");
    setSuccessToast(`Expense "${item.label}" (${formatPrice(item.costUSD)}) logged successfully!`);
    setTimeout(() => setSuccessToast(""), 4000);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const displayTrips = savedTrips.length > 0 ? savedTrips : defaultSampleTrips;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10 overflow-x-hidden relative">
      {/* SUCCESS TOAST NOTIFICATION FOR TC-026 */}
      {successToast && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-2xl bg-emerald-600 text-white font-black text-xs shadow-2xl flex items-center gap-2 animate-bounce">
          <Check className="h-5 w-5 bg-white text-emerald-600 rounded-full p-0.5" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Header Banner & Currency Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f3bd5a]/20 text-[#0e3835] dark:text-[#f3bd5a] text-xs font-black uppercase tracking-wider">
            <User className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a]" /> Traveler Expedition Dashboard
          </span>
          <h1 className={`font-display text-3xl sm:text-4xl font-black tracking-tight ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
            Welcome Back, {userName}!
          </h1>
          <p className={`text-xs sm:text-sm max-w-3xl leading-relaxed opacity-85 font-semibold ${darkMode ? "text-slate-300" : "text-[#0e3835]"}`}>
            Manage your saved expedition itineraries, log post-booking expenses, and monitor trip financial analytics.
          </p>
        </div>

        {/* MULTI-CURRENCY CONVERTER SWITCHER */}
        <div className="flex items-center gap-2 bg-[#fff7e6] dark:bg-slate-800 border border-[#f3bd5a]/80 px-4 py-2 rounded-2xl shadow-lg shrink-0 self-start md:self-auto">
          <Coins className="h-5 w-5 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
          <span className="text-xs font-black uppercase text-[#0e3835] dark:text-slate-200 shrink-0">Currency:</span>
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
      </div>

      {/* Financial Overview Grid (Multi-Currency Converted) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className={`p-6 rounded-3xl border shadow-xl space-y-2 ${
          darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
        }`}>
          <span className="text-[10px] font-black uppercase text-[#b47b10] dark:text-[#f3bd5a] tracking-wider block">Estimated Total Trip Budget</span>
          <div className="text-2xl sm:text-3xl font-black text-[#b47b10] dark:text-[#f3bd5a]">{formatPrice(totalBudgetUSD)}</div>
          <span className="text-xs opacity-75 font-semibold block">Based on selected comfort tier</span>
        </Card>

        <Card className={`p-6 rounded-3xl border shadow-xl space-y-2 ${
          darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
        }`}>
          <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 tracking-wider block">Actual Logged Spending</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-700 dark:text-emerald-400">{formatPrice(totalSpentUSD)}</div>
          <span className="text-xs opacity-75 font-semibold block">{expenses.length} Expense items logged</span>
        </Card>

        <Card className={`p-6 rounded-3xl border shadow-xl space-y-2 ${
          darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
        }`}>
          <span className="text-[10px] font-black uppercase text-cyan-700 dark:text-cyan-400 tracking-wider block">Remaining Budget Cushion</span>
          <div className={`text-2xl sm:text-3xl font-black ${remainingBudgetUSD >= 0 ? "text-cyan-700 dark:text-cyan-400" : "text-rose-600"}`}>
            {formatPrice(remainingBudgetUSD)}
          </div>
          <span className="text-xs opacity-75 font-semibold block">
            {remainingBudgetUSD >= 0 ? "✓ Safe spending velocity" : "⚠️ Budget exceeded"}
          </span>
        </Card>
      </div>

      {/* SAVED EXPEDITION ITINERARIES SECTION (TC-025 ALIGNED) */}
      <Card className={`p-6 sm:p-8 rounded-3xl border shadow-2xl space-y-6 ${
        darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-current/15 pb-4">
          <div className="flex items-center gap-2.5">
            <Luggage className="h-5 w-5 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
            <div>
              <h3 className="font-display text-lg sm:text-xl font-black">Saved Expedition Itineraries</h3>
              <span className="text-xs opacity-75 font-semibold">User ID: USR-8491 ({userEmail})</span>
            </div>
          </div>

          <Link to="/planner">
            <Button className="rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-4 py-2.5 shadow-md border-none flex items-center gap-1.5 cursor-pointer">
              <Plus className="h-4 w-4" /> Customize New Expedition
            </Button>
          </Link>
        </div>

        {displayTrips.length === 0 ? (
          <div className="text-center py-10 opacity-70">
            <Luggage className="h-10 w-10 mx-auto text-[#f3bd5a] mb-2 opacity-60" />
            <p className="text-sm font-bold">No saved itineraries found yet.</p>
            <p className="text-xs">Customize your expedition on the /planner page to save your trip package!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayTrips.map((trip, idx) => (
              <Card key={trip.id || idx} className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 shadow-lg transition-all hover:-translate-y-1 ${
                darkMode ? "bg-slate-800/90 border-slate-700 text-white" : "bg-slate-50 border-slate-200 text-[#0e3835]"
              }`}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-[#f3bd5a] text-[#071d1f] font-black text-[10px] uppercase">
                      {trip.duration || 7} Days Expedition
                    </Badge>
                    <span className="text-[10px] font-mono opacity-70 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {trip.created_at ? new Date(trip.created_at).toLocaleDateString() : "Aug 30, 2026"}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-black tracking-wider text-[#b47b10] dark:text-[#f3bd5a] block">
                      Starting City
                    </span>
                    <h4 className="font-display text-lg font-black leading-tight flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a] shrink-0" />
                      {trip.start_city || trip.startCity || "Kandy Royal City"}
                    </h4>
                  </div>

                  <div className="p-3 rounded-xl bg-current/5 border border-current/10 space-y-1.5 text-xs">
                    <span className="text-[10px] uppercase font-black opacity-70 block">Budget Breakdown ({selectedCurrency})</span>
                    <div className="flex justify-between font-black text-sm text-[#b47b10] dark:text-[#f3bd5a]">
                      <span>Est. Total Budget:</span>
                      <span>{formatPrice(trip.total_cost || trip.totalCost || trip.budgetUSD || 2200)}</span>
                    </div>
                    <div className="text-[10px] opacity-80 flex justify-between pt-1 border-t border-current/10 font-medium">
                      <span>Stay & Transport: {formatPrice(Math.round((trip.total_cost || 2200) * 0.7))}</span>
                      <span>Activities: {formatPrice(Math.round((trip.total_cost || 2200) * 0.3))}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-current/10 flex items-center justify-between gap-2">
                  <Button
                    onClick={() => setSelectedTripModal(trip)}
                    className="w-full rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs py-2 shadow-md border-none flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>View Day-by-Day Route</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>

                  <button
                    onClick={() => handleDeleteTrip(trip.id)}
                    className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                    title="Delete Saved Trip"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Card>

      {/* Post Booking Cost Tracking Module (TC-026 ALIGNED) */}
      <Card className={`p-6 sm:p-8 rounded-3xl border shadow-2xl space-y-6 ${
        darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-current/15 pb-4">
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-[#f3bd5a]" />
            <h3 className="font-display text-lg font-black">Post-Booking Expenditure Tracker</h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-black opacity-80">Selected Input Currency: {selectedCurrency}</span>
            <Badge className="bg-[#f3bd5a] text-[#071d1f] font-black text-[9px] uppercase">
              Rate: {curr.rate} {selectedCurrency}/USD
            </Badge>
          </div>
        </div>

        <form onSubmit={handleAddExpense} className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-bold">
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className={`p-3 rounded-xl border outline-none cursor-pointer ${
              darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
            }`}
          >
            <option value="Food">🍲 Food & Dining</option>
            <option value="Transport">🚗 Transport</option>
            <option value="Accommodation">🏨 Accommodation</option>
            <option value="Activities">🎟️ Activities & Safaris</option>
            <option value="Misc">🛍️ Misc / Shopping</option>
          </select>

          <input
            type="text"
            placeholder="Item Description (e.g., Seafood Feast Galle)"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            className={`p-3 rounded-xl border outline-none ${
              darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
            }`}
          />

          <div className="relative">
            <input
              type="number"
              placeholder={`Cost (${selectedCurrency} e.g. ${selectedCurrency === 'LKR' ? '36600' : '120'})`}
              value={newCost}
              onChange={(e) => setNewCost(e.target.value)}
              className={`w-full p-3 rounded-xl border outline-none ${
                darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
              }`}
            />
            {newCost && selectedCurrency !== "USD" && (
              <span className="absolute right-3 top-3 text-[10px] font-black text-[#f3bd5a]">
                ≈ ${ (Number(newCost) / curr.rate).toFixed(2) } USD
              </span>
            )}
          </div>

          <Button type="submit" className="rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs py-3 shadow-md flex items-center justify-center gap-1.5 cursor-pointer border-none">
            <Plus className="h-4 w-4" /> Add Expense
          </Button>
        </form>

        <div className="space-y-2 pt-4 border-t border-current/10">
          <h4 className="text-xs font-black uppercase tracking-wider text-[#f3bd5a]">Logged Expenditure List ({selectedCurrency})</h4>
          <div className="space-y-2">
            {expenses.map((item) => (
              <div key={item.id} className="p-3.5 rounded-2xl bg-current/5 flex items-center justify-between text-xs font-bold">
                <div className="flex items-center gap-3">
                  <span className="text-base">
                    {item.category === "Transport" ? "🚗" : item.category === "Accommodation" ? "🏨" : item.category === "Activities" ? "🎟️" : "🍲"}
                  </span>
                  <div>
                    <span className="font-extrabold block">{item.label}</span>
                    <span className="text-[10px] opacity-75 uppercase font-mono">{item.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-sm font-black text-[#f3bd5a]">{formatPrice(item.costUSD)}</span>
                  <button onClick={() => handleDeleteExpense(item.id)} className="text-rose-500 hover:text-rose-700 cursor-pointer" title="Delete Expense">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* SAVED TRIP FULL DAY-BY-DAY ITINERARY MODAL */}
      {selectedTripModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
          <div className={`relative w-full max-w-xl rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto ${
            darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
          }`}>
            <button
              onClick={() => setSelectedTripModal(null)}
              className="absolute right-5 top-5 p-2 rounded-full border border-current/15 opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-black uppercase text-[#b47b10] dark:text-[#f3bd5a]">
                Saved Expedition Package • User: USR-8491
              </span>
              <h2 className="font-display text-2xl font-black">
                {selectedTripModal.duration || 7}-Day Custom Sri Lanka Expedition
              </h2>
              <div className="flex items-center gap-2 text-xs font-bold opacity-80">
                <MapPin className="h-3.5 w-3.5 text-[#b47b10] dark:text-[#f3bd5a]" />
                <span>Starting Point: {selectedTripModal.start_city || selectedTripModal.startCity || "Kandy Royal City"}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-current/5 border border-current/10 space-y-2 text-xs font-bold">
              <div className="flex justify-between">
                <span>Estimated Total Budget ({selectedCurrency}):</span>
                <span className="font-black text-[#b47b10] dark:text-[#f3bd5a]">{formatPrice(selectedTripModal.total_cost || selectedTripModal.totalCost || 2200)}</span>
              </div>
              <div className="flex justify-between">
                <span>Saved Timestamp:</span>
                <span className="font-black">
                  {selectedTripModal.created_at ? new Date(selectedTripModal.created_at).toLocaleString() : "Aug 30, 2026"}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-black text-xs uppercase tracking-wider text-[#b47b10] dark:text-[#f3bd5a]">
                Day-by-Day Expedition Itinerary:
              </h4>
              <div className="space-y-2">
                {(selectedTripModal.days || [
                  "Day 1: Kandy Temple of Sacred Tooth Relic & Royal Botanical Gardens",
                  "Day 2: Scenic Train Trek to Nuwara Eliya Tea Factories",
                  "Day 3: Horton Plains World's End Hike",
                  "Day 4: Nine Arch Bridge & Ella Rock Summit",
                  "Day 5: Yala National Park Leopard Safari",
                  "Day 6: Galle Dutch Fort Ramparts & Sunset Beach Walk",
                  "Day 7: Colombo Luxury Shopping & Departure"
                ]).map((day, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2.5 text-xs font-bold p-3 rounded-xl bg-current/5 border border-current/10">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{day}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end pt-4 border-t border-current/10">
              <Button
                onClick={() => setSelectedTripModal(null)}
                className="rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-6 py-2.5 shadow-md border-none cursor-pointer"
              >
                Close Itinerary View
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
