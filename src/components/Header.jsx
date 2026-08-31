import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Compass, 
  MapPin, 
  Map, 
  Building2, 
  Calendar, 
  Sun, 
  Moon, 
  User, 
  LogOut, 
  Shield, 
  Menu, 
  X,
  Bot,
  Plane,
  Train,
  Sparkles
} from 'lucide-react';
import { Button } from './ui/button';

export default function Header({ darkMode, toggleDarkMode, currentUser, onOpenLogin, onOpenSignup, onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const centralNavLinks = [
    { name: 'Home', shortName: 'Home', path: '/', icon: Compass },
    { name: 'Destinations', shortName: 'Places', path: '/destinations', icon: MapPin },
    { name: 'Interactive Map', shortName: 'Map', path: '/map', icon: Map },
    { name: 'Hotels', shortName: 'Hotels', path: '/hotels', icon: Building2 },
    { name: 'Flights', shortName: 'Flights', path: '/flights', icon: Plane },
    { name: 'Trains', shortName: 'Trains', path: '/trains', icon: Train },
    { name: 'Customizer', shortName: 'Planner', path: '/planner', icon: Calendar }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`sticky top-0 z-50 w-full backdrop-blur-2xl transition-all duration-300 border-b ${
      darkMode 
        ? 'border-slate-800/80 bg-[#040914]/90 text-white shadow-2xl shadow-black/50' 
        : 'border-black/5 bg-[#fffdf7]/90 text-[#0e3835] shadow-lg shadow-[#0e3835]/5'
    }`}>
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-3 sm:px-5 lg:px-8 w-full gap-1.5 sm:gap-3 overflow-x-hidden md:overflow-x-visible">
        
        {/* Left: Brand Logo (Always fully visible across Mobile, Tablet & PC) */}
        <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0 transition-transform duration-300 hover:scale-[1.02]">
          <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 xl:h-11 xl:w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#f3bd5a] via-[#ffe8aa] to-[#f3bd5a] text-[#071d1f] shadow-lg shadow-[#f3bd5a]/30 border border-[#f3bd5a]/80">
            <Compass className="h-5 w-5 sm:h-5.5 sm:w-5.5 xl:h-6 xl:w-6 stroke-[2.5] transition-transform duration-700 group-hover:rotate-45" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5 sm:h-3 sm:w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f3bd5a] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-[#b47b10]"></span>
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base sm:text-lg xl:text-xl font-black tracking-tight leading-none text-[#0e3835] dark:text-white">
              Ceylon<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b47b10] to-[#f3bd5a] dark:from-[#f3bd5a] dark:to-[#ffe8aa]">Compass</span>
            </span>
            <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest text-[#0e3835]/80 dark:text-slate-300 mt-0.5 hidden sm:block">
              Luxury Expeditions ✨
            </span>
          </div>
        </Link>

        {/* Center: PC Navigation Links (Compact Breakpoints) */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 bg-black/5 dark:bg-white/5 p-1 xl:p-1.5 rounded-full border border-current/10 shadow-inner shrink">
          {centralNavLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-1 px-2 xl:px-3 py-1 xl:py-1.5 rounded-full text-[11px] xl:text-xs font-black transition-all duration-300 shrink-0 whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] shadow-md shadow-[#f3bd5a]/30 scale-[1.02]'
                    : darkMode
                      ? 'text-slate-100 hover:text-[#f3bd5a] hover:bg-white/10'
                      : 'text-[#0e3835] hover:text-[#b47b10] hover:bg-black/5'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#071d1f]' : 'text-[#b47b10] dark:text-[#f3bd5a]'}`} />
                <span className="hidden xl:inline">{link.name}</span>
                <span className="xl:hidden">{link.shortName}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right-Side Action Controls (Safe Padding & Zero LogOut Icon Clipping) */}
        <div className="flex items-center gap-1 sm:gap-2 xl:gap-2.5 shrink-0">
          
          {/* AI Chat Button */}
          <Link to="/chat" className="hidden md:block shrink-0">
            <Button
              size="sm"
              className={`rounded-full text-xs font-black px-2.5 xl:px-4 py-1.5 whitespace-nowrap transition-all duration-300 shadow-md flex items-center gap-1 cursor-pointer border ${
                isActive('/chat')
                  ? 'bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] border-[#f3bd5a] shadow-[#f3bd5a]/30'
                  : darkMode
                    ? 'bg-gradient-to-r from-emerald-950/90 to-teal-900/90 text-[#f3bd5a] border-[#f3bd5a]/50 hover:brightness-125 shadow-emerald-950/40'
                    : 'bg-gradient-to-r from-[#0e3835] to-[#124e4a] text-[#f3bd5a] border-[#f3bd5a]/60 hover:brightness-110 shadow-[#0e3835]/30'
              }`}
            >
              <Bot className="h-3.5 w-3.5 text-[#f3bd5a] shrink-0" />
              <span className="hidden lg:inline">AI Chat</span>
              <Sparkles className="h-3 w-3 text-[#f3bd5a] hidden xl:inline" />
            </Button>
          </Link>

          {/* Dark Mode Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className={`p-1.5 sm:p-2 rounded-full border transition-all duration-300 cursor-pointer shadow-md shrink-0 flex items-center justify-center hover:scale-105 ${
              darkMode 
                ? 'border-amber-400/40 bg-white/10 text-amber-300 hover:bg-white/20' 
                : 'border-[#dcd0a8] bg-[#fff7e6] text-[#0e3835] hover:bg-[#ffeed0]'
            }`}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme Mode"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4 text-[#b47b10]" />}
          </button>

          {/* User Account Controls: Truncates Long Names for Zero Clipping */}
          {currentUser ? (
            <div className="hidden sm:flex items-center gap-1.5 xl:gap-2 shrink-0">
              {currentUser.role === 'admin' ? (
                <Link to="/admin" className="shrink-0">
                  <Button 
                    size="sm"
                    className="rounded-full bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-3 sm:px-3.5 py-1.5 hover:brightness-110 shadow-md border-none flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Shield className="h-3.5 w-3.5 shrink-0 text-[#071d1f]" />
                    <span className="max-w-[70px] sm:max-w-[90px] lg:max-w-[110px] xl:max-w-[140px] truncate block">{currentUser.name || 'Admin'}</span>
                  </Button>
                </Link>
              ) : (
                <Link to="/dashboard" className="shrink-0">
                  <Button 
                    size="sm"
                    className="rounded-full bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-3 sm:px-3.5 py-1.5 hover:brightness-110 shadow-md border-none flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <User className="h-3.5 w-3.5 shrink-0" />
                    <span className="max-w-[70px] sm:max-w-[90px] lg:max-w-[110px] xl:max-w-[140px] truncate block">{currentUser.name || 'Traveler'}</span>
                  </Button>
                </Link>
              )}

              <button
                onClick={onLogout}
                className="p-1.5 sm:p-2 rounded-full border border-rose-500/40 text-rose-500 dark:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                title="Log Out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-1.5 sm:gap-2 shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={onOpenLogin}
                className="text-xs font-black rounded-full text-[#0e3835] dark:text-white hover:bg-black/5 dark:hover:bg-white/15 px-2.5 sm:px-3.5 py-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                Sign In
              </Button>

              <Button
                size="sm"
                onClick={onOpenSignup}
                className="rounded-full bg-gradient-to-r from-[#f3bd5a] via-[#f7cb78] to-[#e5aa43] text-[#071d1f] font-black text-xs px-3.5 sm:px-5 py-1.5 hover:scale-105 transition-transform duration-300 shadow-md border-none cursor-pointer whitespace-nowrap shrink-0"
              >
                Join Free
              </Button>
            </div>
          )}

          {/* Mobile Hamburger Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full border border-current/20 text-current shrink-0 hover:bg-current/10 cursor-pointer"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

        </div>
      </div>

      {/* MOBILE & TABLET DRAWER MENU */}
      {mobileMenuOpen && (
        <div className={`lg:hidden border-b px-4 py-5 space-y-4 backdrop-blur-2xl transition-all shadow-2xl animate-fadeIn ${
          darkMode ? 'border-slate-800 bg-[#040914]/98 text-white' : 'border-[#dcd0a8] bg-[#fffdf7]/98 text-[#0e3835]'
        }`}>
          {/* Mobile Auth Actions Box */}
          <div className="p-3.5 rounded-2xl bg-current/5 border border-current/10 space-y-2.5">
            {currentUser ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-[#b47b10] dark:text-[#f3bd5a]" />
                    <span className="font-black text-sm">{currentUser.name || 'Traveler'}</span>
                  </div>
                  <Button
                    onClick={onLogout}
                    size="sm"
                    variant="outline"
                    className="text-xs font-black border-rose-500/40 text-rose-500 px-3 py-1 rounded-full"
                  >
                    Log Out
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs py-2 shadow-md">
                      My Dashboard
                    </Button>
                  </Link>
                  {currentUser.role === 'admin' && (
                    <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="outline" className="w-full rounded-xl text-xs font-black py-2 border-amber-500/50 text-amber-500">
                        Admin CMS
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button
                  onClick={() => { setMobileMenuOpen(false); onOpenLogin(); }}
                  variant="outline"
                  className="w-full rounded-xl text-xs font-black py-2.5 border-current/20 text-current"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => { setMobileMenuOpen(false); onOpenSignup(); }}
                  className="w-full rounded-xl bg-gradient-to-r from-[#f3bd5a] via-[#f7cb78] to-[#e5aa43] text-[#071d1f] font-black text-xs py-2.5 shadow-md border-none"
                >
                  Join Free
                </Button>
              </div>
            )}
          </div>

          {/* Navigation Links Grid */}
          <div className="grid grid-cols-2 gap-2">
            {[...centralNavLinks, { name: 'AI Chat Assistant', shortName: 'AI Chat', path: '/chat', icon: Bot }].map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 p-3 rounded-2xl text-xs font-black border transition-all ${
                    active
                      ? 'bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] border-none shadow-md'
                      : 'border-current/15 bg-current/5 hover:bg-current/10'
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#071d1f]' : 'text-[#b47b10] dark:text-[#f3bd5a]'}`} />
                  <span className="truncate">{link.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
