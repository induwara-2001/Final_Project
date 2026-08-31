import React, { useState, useEffect, useRef } from "react";
import { Bot, Send, User, RefreshCw, Compass, Download, MapPin, ExternalLink, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { supabase } from "../lib/supabaseClient";

export default function AIChatPage({ darkMode }) {
  const [messages, setMessages] = useState([
    {
      id: "1",
      sender: "ai",
      text: "Ayubowan! 🙏 I am your Ceylon Compass AI Assistant. Ask me anything about Sri Lanka travel routes, blue train tickets, safari permits, luxury tea estates, or beach weather!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const suggestedPrompts = [
    "Best 3-day itinerary for tea country",
    "What is the best 7-day itinerary for a family starting in Colombo?",
    "How do I book 1st Class Observation train tickets from Kandy to Ella?",
    "Which national park is best for seeing leopards in September?",
    "What are the top luxury tea factory hotels in Nuwara Eliya?"
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Client-side Fallback Knowledge Engine for Offline / Instant Response
  const generateSriLankaAiReply = (userPrompt) => {
    const query = (userPrompt || "").toLowerCase();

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

    if (query.includes("visa") || query.includes("eta") || query.includes("entry") || query.includes("passport")) {
      return `🛂 **Sri Lanka Visa & Tourist ETA Entry Requirements:**

- **Electronic Travel Authorization (ETA)**: International visitors must apply online via the official portal (\`eta.gov.lk\`) before arrival.
- **Validity**: Standard Tourist ETA is valid for **30 days** from date of entry with **double entry** privileges.
- **Passport Requirements**: Passport must be valid for at least **6 months** from your intended departure date.
- **Processing Time**: Online approval usually arrives within 24 to 48 hours via email.`;
    }

    return `🌴 **Welcome to Ceylon Compass Luxury Travel Concierge!**

I am your dedicated Sri Lanka travel AI assistant. Here is how I can help you plan an unforgettable expedition:

- 🚂 **Train Timetables & Tickets**: Schedules, Observation car rates & booking tips for Kandy-to-Ella & Coastal express lines.
- 🗺️ **Custom Itineraries**: Tailored 3-day, 7-day, or 14-day routes starting from Colombo, Kandy, or Galle.
- 🐆 **Wildlife Safaris**: Leopard tracking in Yala, Sloth bears in Wilpattu, and Minneriya Elephant Gathering dates.
- 🏨 **Curated Stays**: Heritance Tea Factory, 98 Acres Ella, and luxury beachfront villas.

*Ask me any specific question about your trip dates, preferred activities, or budget!*`;
  };

  const handleSend = async (textToSend) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText("");
    setIsTyping(true);

    try {
      const response = await fetch("http://localhost:8787/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query, prompt: query })
      });

      if (response.ok) {
        const data = await response.json();
        const replyContent = data.reply && !data.reply.includes("How can I help you explore Sri Lanka today?")
          ? data.reply
          : generateSriLankaAiReply(query);

        const aiMsg = {
          id: (Date.now() + 1).toString(),
          sender: "ai",
          text: replyContent,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        throw new Error("API error");
      }
    } catch (err) {
      console.error("AI Chat Error:", err);
      const fallbackMsg = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        text: generateSriLankaAiReply(query),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Header Banner */}
      <div className="space-y-2 text-center sm:text-left">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f3bd5a]/20 text-[#0e3835] dark:text-[#f3bd5a] text-xs font-black uppercase tracking-wider">
          <Bot className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a]" /> 24/7 AI Travel Assistant
        </span>
        <h1 className={`font-display text-3xl sm:text-4xl font-black tracking-tight ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
          Ceylon Compass AI Chat
        </h1>
        <p className={`text-xs sm:text-sm max-w-2xl leading-relaxed opacity-85 font-semibold ${darkMode ? "text-slate-300" : "text-[#0e3835]"}`}>
          Real-time Sri Lanka travel guidance powered by AI. Get instant answers on train schedules, visa rules, luxury villas, and safari timing.
        </p>
      </div>

      {/* Main Chat Interface */}
      <Card className={`rounded-3xl border shadow-2xl flex flex-col overflow-hidden h-[600px] ${
        darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
      }`}>
        {/* Chat Messages Log */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${
                msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              }`}
            >
              <div className={`h-9 w-9 rounded-2xl grid place-items-center shrink-0 shadow-md ${
                msg.sender === "user"
                  ? "bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black"
                  : "bg-[#0e3835] text-[#f3bd5a] border border-[#f3bd5a]/40"
              }`}>
                {msg.sender === "user" ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
              </div>

              <div className="space-y-1">
                <div className={`p-4 rounded-2xl text-xs sm:text-sm font-semibold leading-relaxed shadow-sm whitespace-pre-line ${
                  msg.sender === "user"
                    ? "bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] rounded-tr-none"
                    : darkMode
                      ? "bg-slate-800 text-slate-100 border border-slate-700 rounded-tl-none"
                      : "bg-slate-100 text-[#0e3835] border border-slate-200 rounded-tl-none"
                }`}>
                  {msg.text}
                </div>
                <span className="text-[10px] opacity-60 px-1 block">{msg.timestamp}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 max-w-[85%] mr-auto">
              <div className="h-9 w-9 rounded-2xl bg-[#0e3835] text-[#f3bd5a] grid place-items-center shrink-0 border border-[#f3bd5a]/40">
                <Bot className="h-5 w-5 animate-pulse" />
              </div>
              <div className={`p-4 rounded-2xl text-xs font-bold flex items-center gap-2 ${
                darkMode ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-[#0e3835]"
              }`}>
                <RefreshCw className="h-4 w-4 animate-spin text-[#f3bd5a]" />
                <span>Ceylon AI is crafting your recommendation...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="px-4 sm:px-6 py-2.5 border-t border-current/10 flex flex-wrap gap-2">
          {suggestedPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className={`text-[11px] font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                darkMode
                  ? "bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700"
                  : "bg-[#fff7e6] border-[#f3bd5a]/60 text-[#0e3835] hover:bg-[#f3bd5a]/20"
              }`}
            >
              💡 {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-current/15 flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask AI about travel dates, blue train tickets, safaris, or custom routes..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className={`flex-1 p-3.5 rounded-2xl text-xs font-bold border outline-none ${
              darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"
            }`}
          />
          <Button
            onClick={() => handleSend()}
            disabled={isTyping}
            className="rounded-2xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-6 py-3.5 hover:brightness-110 shadow-md flex items-center gap-1.5 cursor-pointer border-none"
          >
            <Send className="h-4 w-4" />
            <span>Send</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
