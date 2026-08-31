import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import MapPage from './pages/MapPage';
import HotelsPage from './pages/HotelsPage';
import PlannerPage from './pages/PlannerPage';
import FAQPage from './pages/FAQPage';
import AIChatPage from './pages/AIChatPage';
import UserDashboardPage from './pages/UserDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import FlightsPage from './pages/FlightsPage';
import TrainsPage from './pages/TrainsPage';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // "login" or "signup"
  const [authToast, setAuthToast] = useState("");

  // User State: stored in localStorage
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('ceylon_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ceylon_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ceylon_user');
    }
  }, [currentUser]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleOpenLogin = () => {
    setAuthMode("login");
    setIsAuthOpen(true);
  };

  const handleOpenSignup = () => {
    setAuthMode("signup");
    setIsAuthOpen(true);
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setIsAuthOpen(false);
    setAuthToast(`Welcome to Ceylon Compass, ${user.name || "Traveler"}!`);
    setTimeout(() => {
      setAuthToast("");
    }, 4500);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <Router font-sans>
      <div className={`min-h-screen transition-colors duration-300 relative ${darkMode ? 'bg-[#0b132b] text-slate-100' : 'bg-[#fffdf7] text-[#0e3835]'}`}>
        
        {/* GLOBAL FLOATING SUCCESS TOAST */}
        {authToast && (
          <div className="fixed top-24 right-5 z-50 animate-bounce">
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-800 text-white font-black text-xs shadow-2xl flex items-center gap-3 border border-emerald-400">
              <CheckCircle2 className="h-5 w-5 text-emerald-300 shrink-0" />
              <div>
                <span className="font-black text-sm block">Account Created Successfully!</span>
                <span className="text-[10px] opacity-90 font-semibold">{authToast}</span>
              </div>
              <button onClick={() => setAuthToast("")} className="ml-2 opacity-70 hover:opacity-100">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <Header 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode}
          currentUser={currentUser}
          onOpenLogin={handleOpenLogin}
          onOpenSignup={handleOpenSignup}
          onLogout={handleLogout}
        />

        <main className="pb-16">
          <Routes>
            <Route path="/" element={<HomePage darkMode={darkMode} />} />
            <Route path="/destinations" element={<DestinationsPage darkMode={darkMode} />} />
            <Route path="/map" element={<MapPage darkMode={darkMode} />} />
            <Route path="/hotels" element={<HotelsPage darkMode={darkMode} />} />
            <Route path="/planner" element={<PlannerPage darkMode={darkMode} />} />
            <Route path="/faq" element={<FAQPage darkMode={darkMode} />} />
            <Route path="/chat" element={<AIChatPage darkMode={darkMode} />} />
            <Route path="/flights" element={<FlightsPage darkMode={darkMode} />} />
            <Route path="/trains" element={<TrainsPage darkMode={darkMode} />} />
            
            {/* User Dashboard */}
            <Route 
              path="/dashboard" 
              element={<UserDashboardPage darkMode={darkMode} currentUser={currentUser} />} 
            />

            {/* Admin Dashboard */}
            <Route 
              path="/admin" 
              element={
                currentUser?.role === 'admin' ? (
                  <AdminDashboardPage darkMode={darkMode} currentUser={currentUser} />
                ) : (
                  <Navigate to="/dashboard" replace />
                )
              } 
            />
          </Routes>
        </main>

        <Footer darkMode={darkMode} />

        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          initialMode={authMode}
          onLoginSuccess={handleLoginSuccess}
          darkMode={darkMode}
        />
      </div>
    </Router>
  );
}
