import React, { useState } from "react";
import { Play, Star, Heart, Camera, X } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { TestimonialsSection } from "../components/ui/testimonials-with-marquee";
import { videoStories, testimonials } from "../data/travelData";

export default function ReviewsPage({ darkMode }) {
  const [activeVideoModal, setActiveVideoModal] = useState(null);

  const galleryImages = [
    { title: "Sunrise at Sigiriya Rock", location: "Cultural Triangle", pos: "0% 0%" },
    { title: "Kandy to Ella Train", location: "Hill Country", pos: "50% 0%" },
    { title: "Sunset Ramparts", location: "Galle Fort", pos: "100% 0%" },
    { title: "Wild Leopard Spotting", location: "Yala National Park", pos: "0% 100%" },
    { title: "Coconut Tree Hill", location: "Mirissa Coast", pos: "50% 100%" },
    { title: "Pigeon Island Coral Reef", location: "Trincomalee", pos: "100% 100%" }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 space-y-12">
      {/* Title */}
      <div className="space-y-3">
        <span className="text-xs font-black uppercase tracking-widest text-[#f3bd5a] flex items-center gap-1.5">
          ⭐ Verified Stories
        </span>
        <h1 className={`font-display text-4xl sm:text-5xl font-black tracking-tight ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
          Cinematic Stories & Traveler Reviews
        </h1>
        <p className={`text-sm sm:text-base max-w-3xl leading-relaxed opacity-85 ${darkMode ? "text-slate-300" : "text-[#0e3835]"}`}>
          Watch real video journals from travelers across Sri Lanka's tea highlands, safari parks, and coastal fort towns.
        </p>
      </div>

      {/* Video Stories Grid */}
      <div className="space-y-4">
        <h3 className="font-display text-2xl font-black text-[#f3bd5a]">Featured Video Journals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videoStories.map((story) => (
            <Card
              key={story.id}
              onClick={() => setActiveVideoModal(story)}
              className={`group overflow-hidden border rounded-3xl shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer ${
                darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"
              }`}
            >
              <div className="relative h-60 w-full overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${story.poster})`,
                    backgroundPosition: story.bgPos,
                    backgroundSize: "300% 200%"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 grid place-items-center">
                  <div className="h-12 w-12 rounded-full bg-[#f3bd5a] text-[#071d1f] grid place-items-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Play className="h-6 w-6 fill-[#071d1f] ml-0.5" />
                  </div>
                </div>

                <div className="absolute top-3 left-3">
                  <Badge className="bg-black/70 border border-[#f3bd5a]/40 text-[#f3bd5a] text-[10px] uppercase font-black">
                    {story.badge}
                  </Badge>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] text-slate-300 font-bold uppercase">{story.duration}</span>
                  <h4 className="font-display text-base font-black leading-tight">{story.title}</h4>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Testimonials Marquee Component */}
      <div className="space-y-4">
        <TestimonialsSection
          title="What Travelers Say About Ceylon Compass"
          description="Read genuine feedback from international visitors who explored Sri Lanka with our AI itinerary engine."
          testimonials={testimonials}
          darkMode={darkMode}
        />
      </div>

      {/* Photo Gallery Showcase */}
      <div className="space-y-6 pt-6 border-t border-current/15">
        <div className="flex items-center gap-2">
          <Camera className="h-6 w-6 text-[#f3bd5a]" />
          <h3 className="font-display text-2xl font-black">Traveler Snapshot Gallery</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <div key={i} className="group relative h-48 rounded-2xl overflow-hidden shadow-lg border border-white/20">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: "url('/sri-lanka-destinations-mosaic.png')",
                  backgroundPosition: img.pos,
                  backgroundSize: "300% 200%"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-90" />
              <div className="absolute bottom-3 left-3 text-white">
                <h5 className="font-extrabold text-xs">{img.title}</h5>
                <span className="text-[10px] text-[#f3bd5a] font-bold">{img.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative w-full max-w-3xl rounded-3xl overflow-hidden bg-black border border-white/20 shadow-2xl">
            <button
              onClick={() => setActiveVideoModal(null)}
              className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-black/60 text-white grid place-items-center hover:bg-black/80"
            >
              <X className="h-6 w-6" />
            </button>
            <video controls autoPlay className="w-full h-auto max-h-[75vh]">
              <source src={activeVideoModal.video} type="video/mp4" />
            </video>
            <div className="p-5 text-white bg-slate-900">
              <Badge className="bg-[#f3bd5a] text-[#071d1f] font-black text-[10px] uppercase mb-1">
                {activeVideoModal.badge}
              </Badge>
              <h3 className="font-display text-xl font-black">{activeVideoModal.title}</h3>
              <p className="text-xs text-slate-300 mt-1">"{activeVideoModal.quote}"</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
