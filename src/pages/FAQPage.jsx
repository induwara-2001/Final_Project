import React, { useState } from "react";
import { HelpCircle, ChevronDown, DollarSign, ShieldCheck, Mail, Globe, Thermometer, Compass } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { faqItems, CURRENCY_RATES } from "../data/travelData";

export default function FAQPage({ darkMode }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [currencyInputUsd, setCurrencyInputUsd] = useState(100);
  const [targetCurrency, setTargetCurrency] = useState("LKR");

  const convertedValue = (currencyInputUsd * (CURRENCY_RATES[targetCurrency]?.rate || 1)).toLocaleString();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-8 py-8 space-y-12">
      {/* Title */}
      <div className="space-y-3">
        <span className="text-xs font-black uppercase tracking-widest text-[#f3bd5a] flex items-center gap-1.5">
          ❓ Island Travel Advice
        </span>
        <h1 className={`font-display text-4xl sm:text-5xl font-black tracking-tight ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
          Sri Lanka Travel FAQs & Practical Guide
        </h1>
        <p className={`text-sm sm:text-base max-w-3xl leading-relaxed opacity-85 ${darkMode ? "text-slate-300" : "text-[#0e3835]"}`}>
          Everything you need to know about visas, monsoon weather, currency exchange, power sockets, and local etiquette.
        </p>
      </div>

      {/* Currency Converter Widget */}
      <div className={`p-6 rounded-3xl border shadow-xl space-y-4 transition-colors ${
        darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
      }`}>
        <div className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-[#f3bd5a]" />
          <h3 className="font-display text-lg font-black">Live Travel Currency Converter</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-wider opacity-80 mb-1">Amount (USD)</label>
            <input
              type="number"
              value={currencyInputUsd}
              onChange={(e) => setCurrencyInputUsd(Number(e.target.value))}
              className={`w-full p-3 rounded-xl border text-sm font-black ${
                darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"
              }`}
            />
          </div>

          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-wider opacity-80 mb-1">Target Currency</label>
            <select
              value={targetCurrency}
              onChange={(e) => setTargetCurrency(e.target.value)}
              className={`w-full p-3 rounded-xl border text-sm font-black ${
                darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"
              }`}
            >
              <option value="LKR">LKR (Sri Lankan Rupee)</option>
              <option value="EUR">EUR (Euro)</option>
              <option value="GBP">GBP (British Pound)</option>
              <option value="AUD">AUD (Australian Dollar)</option>
            </select>
          </div>

          <div className="p-4 rounded-xl bg-[#f3bd5a]/10 border border-[#f3bd5a]/30 text-center">
            <span className="text-[10px] uppercase font-black text-[#f3bd5a] block">Estimated Value</span>
            <span className="text-2xl font-black text-[#f3bd5a]">
              {CURRENCY_RATES[targetCurrency]?.symbol} {convertedValue}
            </span>
          </div>
        </div>
      </div>

      {/* FAQs Accordion List */}
      <div className="space-y-4">
        <h3 className="font-display text-2xl font-black text-[#f3bd5a]">Frequently Asked Questions</h3>
        <div className="space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#e5d9b5] bg-white text-[#0e3835]"
                }`}
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between font-display font-extrabold text-sm sm:text-base cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180 text-[#f3bd5a]" : "opacity-60"}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-0 text-xs sm:text-sm leading-relaxed opacity-85 border-t border-current/10">
                    <p className="pt-3">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Essential Travel Tips Cards */}
      <div className="space-y-4 pt-6 border-t border-current/15">
        <h3 className="font-display text-2xl font-black">Essential Travel Tips</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`p-5 rounded-2xl border space-y-2 ${
            darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"
          }`}>
            <span className="text-xl">🏛️ Temple Etiquette</span>
            <p className="text-xs opacity-85 leading-relaxed">Cover shoulders and knees when visiting ancient temples like Dambulla and Tooth Temple. Remove shoes and hats before entering sacred inner sanctums.</p>
          </div>

          <div className={`p-5 rounded-2xl border space-y-2 ${
            darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"
          }`}>
            <span className="text-xl">🔌 Power Sockets</span>
            <p className="text-xs opacity-85 leading-relaxed">Sri Lanka uses Type D and Type G plugs (230V). Universal adapters are readily available at hotels and airport arrivals.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
