import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import {
  Users,
  ShieldCheck,
  Globe,
  Plus,
  Trash2,
  Edit,
  RefreshCw,
  Settings,
  BarChart3,
  Calendar,
  Image as ImageIcon,
  Upload,
  FileText,
  Save,
  CheckCircle2,
  Eye
} from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { supabase } from "../lib/supabaseClient";

export default function AdminDashboardPage({ darkMode, currentUser }) {
  // Protect Route: Only allow admin
  if (!currentUser || currentUser.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  const [activeTab, setActiveTab] = useState("sections");
  const [loading, setLoading] = useState(false);
  const [usersList, setUsersList] = useState([]);
  const [destinationsList, setDestinationsList] = useState([]);
  const [userTripsList, setUserTripsList] = useState([]);

  // Section Editing State
  const [siteSections, setSiteSections] = useState({
    hero_title: "Discover Sri Lanka Beyond the Ordinary",
    hero_subtitle: "Custom day-by-day itineraries, luxury tea plantation stays, blue train mountain tickets, and wild leopard safaris tailored in seconds.",
    hero_banner_image: "/sri-lanka-journey-hero.png",
    announcement_text: "Smart AI Travel Companion • Sri Lanka",
    helpline_phone: "+94 (0) 77 123 4567"
  });
  const [sectionSaveSuccess, setSectionSaveSuccess] = useState(false);

  // Form states for creating/editing Destination
  const [editingDestId, setEditingDestId] = useState(null);
  const [destName, setDestName] = useState("");
  const [destTagline, setDestTagline] = useState("");
  const [destRegion, setDestRegion] = useState("Cultural Triangle");
  const [destCost, setDestCost] = useState("$42");
  const [destBadge, setDestBadge] = useState("Top Highlight");
  const [destImageUrl, setDestImageUrl] = useState("");

  // User Management State
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserRole, setNewUserRole] = useState("user");

  // Fetch Supabase data
  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: profilesData } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
      const { data: destsData } = await supabase.from("destinations").select("*").order("created_at", { ascending: false });
      const { data: tripsData } = await supabase.from("user_trips").select("*").order("created_at", { ascending: false });
      const { data: sectionData } = await supabase.from("site_sections").select("*").eq("id", "home_page").single();

      if (profilesData) setUsersList(profilesData);
      if (destsData) setDestinationsList(destsData);
      if (tripsData) setUserTripsList(tripsData);
      if (sectionData) {
        setSiteSections({
          hero_title: sectionData.hero_title || siteSections.hero_title,
          hero_subtitle: sectionData.hero_subtitle || siteSections.hero_subtitle,
          hero_banner_image: sectionData.hero_banner_image || siteSections.hero_banner_image,
          announcement_text: sectionData.announcement_text || siteSections.announcement_text,
          helpline_phone: sectionData.helpline_phone || siteSections.helpline_phone
        });
      }
    } catch (err) {
      console.error("Supabase fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Save Section Content Changes
  const handleSaveSections = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.from("site_sections").upsert([
      {
        id: "home_page",
        hero_title: siteSections.hero_title,
        hero_subtitle: siteSections.hero_subtitle,
        hero_banner_image: siteSections.hero_banner_image,
        announcement_text: siteSections.announcement_text,
        helpline_phone: siteSections.helpline_phone,
        updated_at: new Date().toISOString()
      }
    ]);

    setLoading(false);
    if (error) {
      alert("Error saving section content: " + error.message);
    } else {
      setSectionSaveSuccess(true);
      setTimeout(() => setSectionSaveSuccess(false), 2000);
    }
  };

  // Image File Upload Helper
  const handleFileUpload = (e, callback) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      callback(reader.result); // Base64 data URL string
    };
    reader.readAsDataURL(file);
  };

  // Destination Actions
  const handleSaveDestination = async (e) => {
    e.preventDefault();
    if (!destName.trim()) return;

    if (editingDestId) {
      // Update existing destination
      const { error } = await supabase.from("destinations").update({
        name: destName.trim(),
        tagline: destTagline.trim(),
        region: destRegion,
        est_cost: destCost,
        badge: destBadge,
        image_url: destImageUrl
      }).eq("id", editingDestId);

      if (!error) {
        alert("Destination updated!");
        setEditingDestId(null);
        clearDestForm();
        fetchData();
      }
    } else {
      // Create new destination
      const { error } = await supabase.from("destinations").insert([
        {
          name: destName.trim(),
          tagline: destTagline.trim() || "Scenic Sri Lanka destination",
          region: destRegion,
          icon: "🌴",
          rating: "4.9",
          reviews: "100+",
          est_cost: destCost,
          badge: destBadge,
          image_url: destImageUrl,
          highlights: ["Guided Local Expedition", "Scenic Viewpoints", "Cultural Highlights"]
        }
      ]);

      if (!error) {
        alert(`Destination ${destName} added!`);
        clearDestForm();
        fetchData();
      }
    }
  };

  const clearDestForm = () => {
    setEditingDestId(null);
    setDestName("");
    setDestTagline("");
    setDestCost("$42");
    setDestBadge("Top Highlight");
    setDestImageUrl("");
  };

  const editDestination = (dest) => {
    setEditingDestId(dest.id);
    setDestName(dest.name);
    setDestTagline(dest.tagline || "");
    setDestRegion(dest.region || "Cultural Triangle");
    setDestCost(dest.est_cost || "$42");
    setDestBadge(dest.badge || "Top Highlight");
    setDestImageUrl(dest.image_url || "");
  };

  const deleteDestination = async (destId) => {
    if (window.confirm("Delete this destination from database?")) {
      const { error } = await supabase.from("destinations").delete().eq("id", destId);
      if (!error) fetchData();
    }
  };

  // User Actions
  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!newUserEmail.trim() || !newUserName.trim()) return;

    const { error } = await supabase.from("profiles").insert([
      { email: newUserEmail.trim(), name: newUserName.trim(), role: newUserRole, password_hash: "user123" }
    ]);

    if (!error) {
      alert(`User ${newUserName} created!`);
      setNewUserName("");
      setNewUserEmail("");
      fetchData();
    } else {
      alert("Error creating user: " + error.message);
    }
  };

  const toggleUserRole = async (userId, currentRole) => {
    const newRole = currentRole === "admin" ? "user" : "admin";
    const { error } = await supabase.from("profiles").update({ role: newRole }).eq("id", userId);
    if (!error) fetchData();
  };

  const deleteUser = async (userId, userEmail) => {
    if (userEmail === "admin@gmail.com") {
      alert("Master Admin user cannot be deleted!");
      return;
    }
    if (window.confirm("Delete this user profile?")) {
      const { error } = await supabase.from("profiles").delete().eq("id", userId);
      if (!error) fetchData();
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 space-y-8">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-current/15 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f3bd5a]/20 text-[#f3bd5a] border border-[#f3bd5a]/40 text-xs font-black uppercase tracking-wider mb-2">
            <ShieldCheck className="h-4 w-4" /> Admin CMS Control Portal
          </div>
          <h1 className={`font-display text-3xl sm:text-4xl font-black tracking-tight ${darkMode ? "text-white" : "text-[#0e3835]"}`}>
            Website CMS & Section Editor
          </h1>
          <p className="text-xs sm:text-sm opacity-80 mt-1">
            Logged in as <strong className="text-[#f3bd5a]">{currentUser.email}</strong> • Full website editing & image upload permissions.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            onClick={fetchData}
            disabled={loading}
            className="rounded-2xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-xs px-4 py-2.5 hover:brightness-110 shadow-md flex items-center gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh CMS</span>
          </Button>
        </div>
      </div>

      {/* Admin Nav Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-current/10">
        {[
          { id: "sections", label: "📝 Section Content Editor", icon: FileText },
          { id: "destinations", label: `🖼️ Destinations & Images (${destinationsList.length})`, icon: ImageIcon },
          { id: "users", label: `👥 User Management (${usersList.length})`, icon: Users },
          { id: "trips", label: `🗺️ User Trip Logs (${userTripsList.length})`, icon: Calendar },
          { id: "overview", label: "📊 Analytics", icon: BarChart3 }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-black whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab.id
                ? "bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] shadow-md scale-105"
                : darkMode
                  ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
                  : "bg-slate-200 text-[#0e3835] hover:bg-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: SECTION CONTENT EDITOR */}
      {activeTab === "sections" && (
        <Card className={`p-6 sm:p-8 rounded-3xl border shadow-xl space-y-6 ${darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"}`}>
          <div className="flex items-center justify-between border-b border-current/10 pb-4">
            <div>
              <h3 className="font-display text-xl font-black text-[#f3bd5a]">Home Page Section Content Editor</h3>
              <p className="text-xs opacity-75 mt-0.5">Edit home page titles, subtext, video/hero background images, and helpline phone numbers.</p>
            </div>
            {sectionSaveSuccess && (
              <span className="text-xs font-black text-emerald-400 bg-emerald-500/20 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" /> Section Saved!
              </span>
            )}
          </div>

          <form onSubmit={handleSaveSections} className="space-y-5 text-xs font-semibold">
            {/* Hero Main Headline */}
            <div>
              <label className="block mb-1.5 font-bold uppercase tracking-wider text-[10px] text-[#f3bd5a]">Hero Main Title Headline</label>
              <input
                type="text"
                value={siteSections.hero_title}
                onChange={(e) => setSiteSections({ ...siteSections, hero_title: e.target.value })}
                className={`w-full p-3.5 rounded-xl border text-sm font-bold ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"}`}
              />
            </div>

            {/* Hero Subtitle Description */}
            <div>
              <label className="block mb-1.5 font-bold uppercase tracking-wider text-[10px] text-[#f3bd5a]">Hero Subtitle Description</label>
              <textarea
                rows="3"
                value={siteSections.hero_subtitle}
                onChange={(e) => setSiteSections({ ...siteSections, hero_subtitle: e.target.value })}
                className={`w-full p-3.5 rounded-xl border text-xs font-semibold ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"}`}
              />
            </div>

            {/* Top Announcement Badge Text */}
            <div>
              <label className="block mb-1.5 font-bold uppercase tracking-wider text-[10px] text-[#f3bd5a]">Announcement Badge Text</label>
              <input
                type="text"
                value={siteSections.announcement_text}
                onChange={(e) => setSiteSections({ ...siteSections, announcement_text: e.target.value })}
                className={`w-full p-3.5 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"}`}
              />
            </div>

            {/* Helpline Phone Number */}
            <div>
              <label className="block mb-1.5 font-bold uppercase tracking-wider text-[10px] text-[#f3bd5a]">24/7 Helpline Support Phone Number</label>
              <input
                type="text"
                value={siteSections.helpline_phone}
                onChange={(e) => setSiteSections({ ...siteSections, helpline_phone: e.target.value })}
                className={`w-full p-3.5 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"}`}
              />
            </div>

            {/* Hero Image File Upload / URL */}
            <div className="space-y-2">
              <label className="block font-bold uppercase tracking-wider text-[10px] text-[#f3bd5a]">Hero Background Image / Poster URL</label>
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <input
                  type="text"
                  value={siteSections.hero_banner_image}
                  onChange={(e) => setSiteSections({ ...siteSections, hero_banner_image: e.target.value })}
                  placeholder="/sri-lanka-journey-hero.png or image URL"
                  className={`flex-1 p-3.5 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300 text-[#0e3835]"}`}
                />
                <label className="cursor-pointer rounded-xl bg-slate-800 hover:bg-slate-700 text-white px-4 py-3.5 text-xs font-black flex items-center gap-2 shrink-0 border border-slate-700">
                  <Upload className="h-4 w-4 text-[#f3bd5a]" /> Upload Image File
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, (dataUrl) => setSiteSections({ ...siteSections, hero_banner_image: dataUrl }))}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <Button type="submit" disabled={loading} className="rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black text-sm px-6 py-3.5 hover:brightness-110 shadow-md flex items-center gap-2">
              <Save className="h-4 w-4" />
              <span>Save & Update Section Content</span>
            </Button>
          </form>
        </Card>
      )}

      {/* TAB 2: DESTINATIONS & IMAGE MANAGER */}
      {activeTab === "destinations" && (
        <div className="space-y-6">
          {/* Add / Edit Destination Form */}
          <Card className={`p-6 sm:p-8 rounded-3xl border shadow-xl space-y-4 ${darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"}`}>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-black text-[#f3bd5a]">
                {editingDestId ? "✏️ Edit Destination Record" : "➕ Add Destination to Supabase"}
              </h3>
              {editingDestId && (
                <button onClick={clearDestForm} className="text-xs text-rose-400 font-bold hover:underline">
                  Cancel Edit
                </button>
              )}
            </div>

            <form onSubmit={handleSaveDestination} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold">
              <div>
                <label className="block mb-1 opacity-80">Destination Name</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Sigiriya"
                  value={destName}
                  onChange={(e) => setDestName(e.target.value)}
                  className={`w-full p-3 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"}`}
                />
              </div>

              <div>
                <label className="block mb-1 opacity-80">Region</label>
                <select
                  value={destRegion}
                  onChange={(e) => setDestRegion(e.target.value)}
                  className={`w-full p-3 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"}`}
                >
                  <option value="Cultural Triangle">Cultural Triangle</option>
                  <option value="Hill Country">Hill Country</option>
                  <option value="South Coast">South Coast</option>
                  <option value="Wildlife">Wildlife</option>
                  <option value="Beach">Beach</option>
                  <option value="East Coast">East Coast</option>
                </select>
              </div>

              <div>
                <label className="block mb-1 opacity-80">Est. Daily Budget ($)</label>
                <input
                  type="text"
                  placeholder="$42"
                  value={destCost}
                  onChange={(e) => setDestCost(e.target.value)}
                  className={`w-full p-3 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"}`}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block mb-1 opacity-80">Tagline / Short Vibe</label>
                <input
                  type="text"
                  placeholder="Ancient 5th-century rock fortress..."
                  value={destTagline}
                  onChange={(e) => setDestTagline(e.target.value)}
                  className={`w-full p-3 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"}`}
                />
              </div>

              <div>
                <label className="block mb-1 opacity-80">Badge Tag</label>
                <input
                  type="text"
                  placeholder="UNESCO World Heritage Site"
                  value={destBadge}
                  onChange={(e) => setDestBadge(e.target.value)}
                  className={`w-full p-3 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"}`}
                />
              </div>

              {/* Destination Cover Image File Upload / URL */}
              <div className="sm:col-span-3 space-y-2">
                <label className="block font-bold opacity-80">Destination Cover Photo Image</label>
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <input
                    type="text"
                    placeholder="Image URL or Base64 data"
                    value={destImageUrl}
                    onChange={(e) => setDestImageUrl(e.target.value)}
                    className={`flex-1 p-3 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"}`}
                  />
                  <label className="cursor-pointer rounded-xl bg-slate-800 hover:bg-slate-700 text-white px-4 py-3 text-xs font-black flex items-center gap-2 shrink-0 border border-slate-700">
                    <Upload className="h-4 w-4 text-[#f3bd5a]" /> Upload Image File
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, (dataUrl) => setDestImageUrl(dataUrl))}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="sm:col-span-3">
                <Button type="submit" className="rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black py-3 px-6">
                  {editingDestId ? "Save Changes" : "+ Add Destination Record"}
                </Button>
              </div>
            </form>
          </Card>

          {/* Destinations Table */}
          <div className={`rounded-3xl border shadow-xl overflow-hidden ${darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"}`}>
            <div className="p-4 border-b border-current/10 font-black text-sm text-[#f3bd5a]">
              Active Destinations ({destinationsList.length})
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className={`uppercase text-[10px] tracking-wider border-b ${darkMode ? "bg-slate-800/80 border-slate-700" : "bg-slate-100 border-slate-200"}`}>
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Region</th>
                    <th className="p-4">Badge</th>
                    <th className="p-4">Daily Cost</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-current/10">
                  {destinationsList.map((d) => (
                    <tr key={d.id} className="hover:bg-current/5 transition-colors">
                      <td className="p-4 font-bold">{d.name}</td>
                      <td className="p-4">{d.region}</td>
                      <td className="p-4"><span className="px-2.5 py-1 rounded-md bg-[#fff7e6] dark:bg-[#f3bd5a]/20 text-[#0e3835] dark:text-[#f3bd5a] font-black border border-[#f3bd5a]/60 dark:border-[#f3bd5a]/30 text-[10px]">{d.badge}</span></td>
                      <td className="p-4 font-bold text-[#f3bd5a]">{d.est_cost}</td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => editDestination(d)}
                          className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 cursor-pointer"
                          title="Edit Destination"
                        >
                          <Edit className="h-4 w-4 inline" />
                        </button>
                        <button
                          onClick={() => deleteDestination(d.id)}
                          className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 cursor-pointer"
                          title="Delete Destination"
                        >
                          <Trash2 className="h-4 w-4 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: USER MANAGEMENT */}
      {activeTab === "users" && (
        <div className="space-y-6">
          <Card className={`p-6 rounded-3xl border shadow-xl ${darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"}`}>
            <h3 className="font-display text-lg font-black text-[#f3bd5a] mb-4">Add User Profile</h3>
            <form onSubmit={handleCreateUser} className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-semibold">
              <input
                required
                type="text"
                placeholder="Full Name"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                className={`p-3 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"}`}
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                className={`p-3 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"}`}
              />
              <select
                value={newUserRole}
                onChange={(e) => setNewUserRole(e.target.value)}
                className={`p-3 rounded-xl border ${darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-300"}`}
              >
                <option value="user">User Role</option>
                <option value="admin">Admin Role 👑</option>
              </select>
              <Button type="submit" className="rounded-xl bg-gradient-to-r from-[#f3bd5a] to-[#e5aa43] text-[#071d1f] font-black">
                + Create User Profile
              </Button>
            </form>
          </Card>

          <div className={`rounded-3xl border shadow-xl overflow-hidden ${darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"}`}>
            <div className="p-4 border-b border-current/10 font-black text-sm text-[#f3bd5a]">
              Registered Profiles ({usersList.length})
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className={`uppercase text-[10px] tracking-wider border-b ${darkMode ? "bg-slate-800/80 border-slate-700" : "bg-slate-100 border-slate-200"}`}>
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Role</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-current/10">
                  {usersList.map((u) => (
                    <tr key={u.id} className="hover:bg-current/5 transition-colors">
                      <td className="p-4 font-bold">{u.name}</td>
                      <td className="p-4">{u.email}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                          u.role === "admin" ? "bg-amber-400 text-slate-950" : "bg-slate-200 dark:bg-slate-800 text-current"
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => toggleUserRole(u.id, u.role)}
                          className="px-2.5 py-1 rounded-lg bg-blue-500/20 text-blue-400 font-bold cursor-pointer"
                        >
                          Toggle Role
                        </button>
                        <button
                          onClick={() => deleteUser(u.id, u.email)}
                          className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: USER TRIPS LOG */}
      {activeTab === "trips" && (
        <div className={`rounded-3xl border shadow-xl overflow-hidden ${darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"}`}>
          <div className="p-4 border-b border-current/10 font-black text-sm text-[#f3bd5a]">
            Saved User Trip Plans & Budget Logs ({userTripsList.length})
          </div>
          {userTripsList.length === 0 ? (
            <div className="p-8 text-center text-xs opacity-75">No user trip logs saved yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className={`uppercase text-[10px] tracking-wider border-b ${darkMode ? "bg-slate-800/80 border-slate-700" : "bg-slate-100 border-slate-200"}`}>
                  <tr>
                    <th className="p-4">User Email</th>
                    <th className="p-4">Start City</th>
                    <th className="p-4">Group Style</th>
                    <th className="p-4">Days</th>
                    <th className="p-4">Est. Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-current/10">
                  {userTripsList.map((t) => (
                    <tr key={t.id} className="hover:bg-current/5 transition-colors">
                      <td className="p-4 font-bold">{t.user_email}</td>
                      <td className="p-4">{t.start_city}</td>
                      <td className="p-4">{t.group_style}</td>
                      <td className="p-4">{t.duration_days} Days</td>
                      <td className="p-4 font-black text-[#f3bd5a]">{t.estimated_cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: OVERVIEW ANALYTICS */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card className={`p-6 rounded-3xl border shadow-xl ${darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"}`}>
            <span className="text-xs font-bold uppercase opacity-75">Users Registered</span>
            <div className="text-3xl font-black text-[#f3bd5a] mt-1">{usersList.length}</div>
          </Card>
          <Card className={`p-6 rounded-3xl border shadow-xl ${darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"}`}>
            <span className="text-xs font-bold uppercase opacity-75">Active Destinations</span>
            <div className="text-3xl font-black text-emerald-400 mt-1">{destinationsList.length}</div>
          </Card>
          <Card className={`p-6 rounded-3xl border shadow-xl ${darkMode ? "border-slate-800 bg-[#0f172a] text-white" : "border-[#dcd0a8] bg-white text-[#0e3835]"}`}>
            <span className="text-xs font-bold uppercase opacity-75">Saved Trip Plans</span>
            <div className="text-3xl font-black text-cyan-400 mt-1">{userTripsList.length}</div>
          </Card>
        </div>
      )}
    </div>
  );
}
