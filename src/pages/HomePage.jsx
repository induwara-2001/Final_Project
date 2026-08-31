import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  Compass,
  Star,
  Bot,
  Hotel,
  Globe,
  Waves,
  Train,
  CheckCircle2,
  ShieldCheck,
  Search,
  MessageCircle,
  CalendarDays
} from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { placesData, travelerTypes, luxuryHotels, faqItems } from "../data/travelData";
import { supabase } from "../lib/supabaseClient";

export default function HomePage({ darkMode }) {
  const [selectedGroup, setSelectedGroup] = useState("Family");

  // Dynamic Section Content from Supabase
  const [heroTitle, setHeroTitle] = useState("Discover Sri Lanka Beyond the Ordinary");
  const [heroSubtitle, setHeroSubtitle] = useState("Custom day-by-day itineraries, luxury tea plantation stays, blue train mountain tickets, and wild leopard safaris tailored in seconds.");
  const [heroBannerImg, setHeroBannerImg] = useState("/sri-lanka-journey-hero.png");
  const [announcementText, setAnnouncementText] = useState("Smart AI Travel Companion • Sri Lanka");

  useEffect(() => {
    const fetchSiteSections = async () => {
      try {
        const { data } = await supabase.from("site_sections").select("*").eq("id", "home_page").single();
        if (data) {
          if (data.hero_title) setHeroTitle(data.hero_title);
          if (data.hero_subtitle) setHeroSubtitle(data.hero_subtitle);
          if (data.hero_banner_image) setHeroBannerImg(data.hero_banner_image);
          if (data.announcement_text) setAnnouncementText(data.announcement_text);
        }
      } catch (err) {
        console.error("Fetch site sections error:", err);
      }
    };
    fetchSiteSections();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* HERO BANNER WITH VIDEO & FLOATING UI (NO STAR / SPARKLES ICONS) */}
      <section className="relative isolate min-h-[85vh] rounded-3xl overflow-hidden text-white flex flex-col justify-between p-6 sm:p-12 shadow-2xl mx-3 sm:mx-6 border border-white/10">
        
        {/* Poster Image */}
        <img
          src={heroBannerImg}
          alt="Sri Lanka Travel Hero"
          className="absolute inset-0 h-full w-full object-cover brightness-[0.65] blur-[1px] transform scale-105 transition-transform duration-1000"
        />
        
        {/* Background Video Kept Intact */}
        <video
          className="hero-video absolute inset-0 h-full w-full object-cover opacity-90 brightness-95"
          poster={heroBannerImg}
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/sri-lanka-hero.mp4" type="video/mp4" />
        </video>

        {/* Anti-Gravity Depth of Field & Floating Glow Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#040814]/90 via-[#040814]/30 to-black/40 backdrop-blur-[2px] pointer-events-none" />
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-[#f3bd5a]/25 blur-[140px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-emerald-500/20 blur-[130px] pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-10 my-auto max-w-4xl space-y-6 pt-12">
          
          {/* Floating Announcement Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f3bd5a]/50 bg-black/40 px-4.5 py-2 backdrop-blur-xl shadow-lg shadow-[#f3bd5a]/10 hover:-translate-y-1 transition-transform duration-500">
            <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-[#f3bd5a]">
              {announcementText}
            </span>
          </div>

          {/* Typography */}
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] text-white drop-shadow-2xl">
            {heroTitle}
          </h1>

          <p className="text-base sm:text-xl text-slate-200/90 font-medium max-w-2xl leading-relaxed drop-shadow-md backdrop-blur-xs">
            {heroSubtitle}
          </p>

          {/* Translucent Anti-Gravity Buttons (No Star Icons) */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            
            {/* Primary Glowing Floating Button */}
            <Link to="/planner">
              <Button className="rounded-full bg-gradient-to-r from-[#f3bd5a] via-[#ffe8aa] to-[#e5aa43] text-[#071d1f] font-black text-sm sm:text-base px-8 py-7 hover:brightness-110 shadow-xl shadow-[#f3bd5a]/30 hover:shadow-[#f3bd5a]/50 hover:-translate-y-1.5 transition-all duration-500 border-none flex items-center gap-3 cursor-pointer group">
                <span>Build Custom Itinerary</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>

            {/* Secondary Outlined Borderless Floating Button */}
            <Link to="/destinations">
              <Button variant="outline" className="rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white font-bold text-sm sm:text-base px-8 py-7 backdrop-blur-md hover:-translate-y-1.5 transition-all duration-500 flex items-center gap-2.5 shadow-lg border-none hover:border-white/60 cursor-pointer">
                <Compass className="h-5 w-5 text-[#f3bd5a]" />
                <span>Explore Destinations</span>
              </Button>
            </Link>
          </div>

          {/* Key Stats Floating Cards */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/15">
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-md">
              <div className="text-2xl sm:text-3xl font-black text-[#f3bd5a]">8 UNESCO</div>
              <div className="text-xs text-slate-300 font-bold">World Heritage Sites</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-md">
              <div className="text-2xl sm:text-3xl font-black text-emerald-400">100% Custom</div>
              <div className="text-xs text-slate-300 font-bold">AI Itineraries</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-md">
              <div className="text-2xl sm:text-3xl font-black text-cyan-400">24/7 Helpline</div>
              <div className="text-xs text-slate-300 font-bold">Private Drivers & Support</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-md">
              <div className="text-2xl sm:text-3xl font-black text-[#f3bd5a]">4.95 ★</div>
              <div className="text-xs text-slate-300 font-bold">Traveler Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TEASER - QUICK TRIP PREFERENCE BUILDER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className={`rounded-3xl border p-6 sm:p-10 shadow-2xl transition-colors backdrop-blur-xl ${darkMode ? "border-slate-800 bg-[#0f172a]/90 text-white" : "border-[#dcd0a8] bg-white/95 text-[#0e3835]"}`}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-[#f3bd5a] flex items-center gap-1.5">
                Quick Trip Customizer Teaser
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight mt-1">
                Select Your Travel Style
              </h2>
            </div>
            <Link to="/planner">
              <Button className="rounded-full bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 hover:brightness-110 shadow-md hover:-translate-y-0.5 transition-all">
                Launch Full Customizer Wizard →
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {travelerTypes.map((type) => (
              <div
                key={type.id}
                onClick={() => setSelectedGroup(type.id)}
                className={`group relative rounded-2xl border p-5 cursor-pointer transition-all duration-500 ${selectedGroup === type.id
                    ? "border-[#f3bd5a] bg-[#f3bd5a]/15 shadow-xl scale-[1.02] -translate-y-1"
                    : darkMode
                      ? "border-slate-800 bg-slate-900/60 hover:border-slate-700"
                      : "border-slate-200 bg-slate-50 hover:border-slate-300"
                  }`}
              >
                <div className="text-3xl mb-2">{type.emoji}</div>
                <h3 className="font-display font-extrabold text-base">{type.label}</h3>
                <p className="text-xs opacity-75 mt-1">{type.tagline}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {type.pills.map((pill, i) => (
                    <span
                      key={i}
                      className={`text-[10px] font-black px-2.5 py-1 rounded-full border transition-colors ${
                        darkMode
                          ? "bg-[#f3bd5a]/20 text-[#f3bd5a] border-[#f3bd5a]/30"
                          : "bg-[#fff7e6] text-[#0e3835] border-[#f3bd5a]/60"
                      }`}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED DESTINATIONS HIGHLIGHTS TEASER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#f3bd5a] flex items-center gap-1.5">
              🌴 Top Sri Lanka Highlights
            </span>
            <h2 className={`font-display text-3xl sm:text-4xl font-black tracking-tight mt-1 ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
              Unforgettable Destinations
            </h2>
          </div>
          <Link to="/destinations">
            <Button variant="outline" className={`rounded-full border font-bold text-xs uppercase tracking-wider ${darkMode ? "border-slate-700 text-slate-200 hover:bg-slate-800" : "border-slate-300 text-[#0e3835] hover:bg-slate-100"}`}>
              View All Destinations →
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {placesData.slice(0, 3).map((place) => (
            <Card key={place.name} className={`overflow-hidden border rounded-3xl shadow-xl transition-all duration-500 hover:-translate-y-2 ${darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#e5d9b5] bg-white text-[#0e3835]"}`}>
              <div className="relative h-48 w-full overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-110"
                  style={{
                    backgroundImage: "url('/sri-lanka-destinations-mosaic.png')",
                    backgroundPosition: place.position,
                    backgroundSize: "300% 200%"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-black/70 border border-[#f3bd5a]/40 text-[#f3bd5a] text-[10px] uppercase font-black rounded-full">
                    {place.badge}
                  </Badge>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{place.icon}</span>
                    <h3 className="font-display text-xl font-extrabold">{place.name}</h3>
                  </div>
                  <span className="text-xs font-bold bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full">
                    ★ {place.rating}
                  </span>
                </div>
              </div>
              <CardContent className="p-5 space-y-3">
                <p className="text-xs leading-relaxed opacity-85 font-medium">
                  {place.tagline}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-bold border-t border-current/10">
                  <span className="text-[#b47b10] dark:text-[#f3bd5a]">Est. {place.estCost}/day</span>
                  <Link to="/destinations" className="text-emerald-500 hover:underline flex items-center gap-1">
                    Explore Details →
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE MAP TEASER BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className={`relative overflow-hidden rounded-3xl border p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 ${darkMode ? "border-slate-800 bg-[#0c162c] text-white" : "border-[#dcd0a8] bg-[#071d1f] text-white"}`}>
          <div className="space-y-4 max-w-xl">
            <span className="text-xs font-black uppercase tracking-widest text-[#f3bd5a] flex items-center gap-1.5">
              🗺️ Visual Island Explorer
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white">
              Explore Sri Lanka Hotspots on an Interactive Map
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Click through Sigiriya, Kandy, Ella, Yala, Galle, Mirissa, and Trincomalee to preview top attractions, distance markers, and travel timing.
            </p>
            <Link to="/map">
              <Button className="mt-2 rounded-full bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-sm px-7 py-6 hover:brightness-110 shadow-lg flex items-center gap-2.5 hover:-translate-y-1 transition-all">
                <Globe className="h-5 w-5" />
                <span>Open Full Interactive Map</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="relative w-full md:w-80 h-64 rounded-2xl overflow-hidden border border-white/20 bg-black/40 shadow-inner flex items-center justify-center p-4">
            <img
              src="/sri-lanka-journey-hero.png"
              alt="Map Preview"
              className="absolute inset-0 h-full w-full object-cover opacity-50"
            />
            <div className="relative z-10 text-center space-y-2">
              <div className="h-12 w-12 rounded-full bg-[#f3bd5a] text-[#071d1f] grid place-items-center mx-auto shadow-lg animate-bounce">
                <MapPin className="h-6 w-6" />
              </div>
              <span className="text-xs font-black text-white uppercase tracking-wider block bg-black/70 px-3 py-1 rounded-full border border-white/20">
                7 Major Travel Hubs
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: AI CHAT PROMO BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className={`rounded-3xl border p-8 sm:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 transition-colors ${darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"}`}>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-full bg-[#f3bd5a]/20 text-[#f3bd5a] grid place-items-center">
                <Bot className="h-5 w-5" />
              </span>
              <span className="text-xs font-black uppercase tracking-widest text-[#f3bd5a]">
                AI Travel Assistant
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-black">
              Got Questions About Your Sri Lanka Trip?
            </h3>
            <p className="text-xs sm:text-sm opacity-80 max-w-xl">
              Ask our local AI companion about train tickets, visa requirements, best safari months, or hidden beach cafes.
            </p>
          </div>
          <Link to="/chat" className="shrink-0">
            <Button className="rounded-full bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-sm px-7 py-6 hover:brightness-110 shadow-lg flex items-center gap-2.5 hover:-translate-y-1 transition-all">
              <MessageCircle className="h-5 w-5" />
              <span>Chat With AI Now</span>
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
