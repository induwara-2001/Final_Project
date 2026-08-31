import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Heart, Shield, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer({ darkMode }) {
  return (
    <footer className={`border-t transition-colors duration-300 ${
      darkMode 
        ? 'border-slate-800 bg-[#040814] text-slate-300' 
        : 'border-[#e0d6b5] bg-[#0e3835] text-amber-50'
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#f3bd5a] to-[#ffe8aa] text-[#071d1f] shadow-md">
                <Compass className="h-6 w-6 stroke-[2.5]" />
              </div>
              <span className="font-display text-xl font-black tracking-tight text-white">
                Ceylon<span className="text-[#f3bd5a]">Compass</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed opacity-80">
              Curating high-end Sri Lanka travel itineraries, boutique tea country villas, blue train mountain tickets, and wild leopard safaris.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-black uppercase tracking-wider text-[#f3bd5a]">Explore Expedition</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li><Link to="/destinations" className="hover:text-[#f3bd5a] transition-colors">Destinations</Link></li>
              <li><Link to="/map" className="hover:text-[#f3bd5a] transition-colors">Interactive Map</Link></li>
              <li><Link to="/hotels" className="hover:text-[#f3bd5a] transition-colors">Luxury Hotels</Link></li>
              <li><Link to="/flights" className="hover:text-[#f3bd5a] transition-colors">Flight Ticket Prices</Link></li>
              <li><Link to="/trains" className="hover:text-[#f3bd5a] transition-colors">Train Booking Guide</Link></li>
            </ul>
          </div>

          {/* Planning & AI */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-black uppercase tracking-wider text-[#f3bd5a]">Trip Intelligence</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li><Link to="/planner" className="hover:text-[#f3bd5a] transition-colors">AI Trip Customizer</Link></li>
              <li><Link to="/chat" className="hover:text-[#f3bd5a] transition-colors">AI Chat Guide</Link></li>
              <li><Link to="/faq" className="hover:text-[#f3bd5a] transition-colors">Travel FAQ & Visa</Link></li>
              <li><Link to="/dashboard" className="hover:text-[#f3bd5a] transition-colors">Traveler Dashboard</Link></li>
            </ul>
          </div>

          {/* Concierge Hotline */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-black uppercase tracking-wider text-[#f3bd5a]">24/7 Chauffeur Helpline</h4>
            <div className="space-y-2 text-xs opacity-90 font-medium">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#f3bd5a]" />
                <span>+94 11 234 5678 (Hotline)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#f3bd5a]" />
                <span>concierge@ceyloncompass.lk</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#f3bd5a]" />
                <span>Colombo & Kandy, Sri Lanka</span>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-current/10 flex flex-col sm:flex-row items-center justify-between text-xs opacity-75 gap-4">
          <p>© 2026 Ceylon Compass. All rights reserved. Designed for Sri Lanka Expeditions.</p>
          <div className="flex items-center gap-4">
            <Link to="/admin" className="hover:text-[#f3bd5a] flex items-center gap-1 font-bold">
              <Shield className="h-3.5 w-3.5" /> Admin Access
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
