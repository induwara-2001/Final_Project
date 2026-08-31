# 🏝️ Ceylon Compass — Island Travel & Financial Intelligence Suite

<div align="center">

![Ceylon Compass Banner](https://img.shields.io/badge/Ceylon%20Compass-Travel%20%26%20AI%20Suite-0e3835?style=for-the-badge&logo=compass)

**Your Ultimate AI-Powered Gateway to Sri Lanka (Ceylon) Travel, Scenic Railways, Flight Intelligence & Trip Planning**

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o--mini-412991?style=flat-square&logo=openai&logoColor=white)](https://openai.com/)
[![Node-Cron](https://img.shields.io/badge/Node--Cron-Active-emerald?style=flat-square&logo=node.js&logoColor=white)](https://github.com/node-cron/node-cron)
[![Redis Cache](https://img.shields.io/badge/Redis-Worker%20Engine-DC382D?style=flat-square&logo=redis&logoColor=white)](https://redis.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

[Features](#-key-features) • [Tech Stack](#%EF%B8%8F-system-architecture--tech-stack) • [Getting Started](#-getting-started) • [API Endpoints](#-api-endpoints--services) • [Project Structure](#-project-structure)

</div>

---

## 📖 Overview

**Ceylon Compass** is an all-in-one luxury travel, transport, and financial intelligence platform designed for travelers exploring Sri Lanka. Combining interactive itinerary customizers, scenic train schedules, real-time flight ticket price predictors, wildlife safari guides, and guardrailed OpenAI-driven AI assistance, Ceylon Compass makes discovering the "Pearl of the Indian Ocean" seamless, smart, and magical.

Whether you're booking the world-famous **Ella Odyssey Highland Blue Train**, estimating your total 7-day budget from London or Dubai, or planning a leopard tracking safari in **Yala National Park**, Ceylon Compass guides you every step of the way.

---

## ✨ Key Features

### 🤖 1. Guardrailed AI Travel Concierge
- **Powered by OpenAI GPT-4o-mini** with automatic fallback to a **built-in Sri Lanka travel intelligence engine** when offline or unconfigured.
- Strict travel domain guardrails ensuring expert guidance on visas, local cuisine, tea estate tours, and cultural etiquette.
- Responds to detailed multi-day inquiries (e.g., *3-day Tea Country Expedition*, *7-day Island Circuit*).

### 🚂 2. Sri Lanka Railways Scenic Train Guide
- Comprehensive timetable & fare explorer for iconic routes:
  - **Kandy → Nanu Oya (Nuwara Eliya) → Ella** (*Ella Odyssey #1041, Podi Menike #1005, Udarata Menike #1015*)
  - **Colombo Fort → Kandy Intercity Express**
  - **Colombo Fort → Galle Coastal Ocean Line**
- Real-time seat class comparisons: 1st Class Observation Saloon, 1st AC, 2nd & 3rd Reserved.
- Photo stop highlights (St. Clair's Waterfalls, Demodara Loop, Nine Arch Viaduct) and direct links to official booking portals.

### ✈️ 3. Real-Time Flight Search & Budget Predictor Engine
- Search flights to **Colombo Bandaranaike International Airport (CMB)** from major hubs (*London LHR, Dubai DXB, Singapore SIN, Sydney SYD*).
- Cabin class price multipliers (Economy, Premium Economy, Business, First).
- **12-Month Price Trend Analytics** to identify high and low travel seasons.
- **Rule-Based Historical Spending Model** to forecast all trip costs (Flights + Stays + Transport + Activities + Dining).

### 🗺️ 4. Interactive Destination Explorer & Route Planner
- Highlighting UNESCO Heritage Sites: **Sigiriya Rock Citadel, Dambulla Cave Temple, Galle Dutch Fort, and Temple of the Tooth**.
- Day-by-day dynamic itinerary generator with live Google Maps routing links, travel distances, and daily expense estimates.

### 🏨 5. Curated Heritage Hotels & Luxury Eco-Resorts
- Hand-picked accommodations including *Heritance Tea Factory Nuwara Eliya*, *98 Acres Eco Resort Ella*, *Heritance Ahungalla*, and riverside retreats.

### 👤 6. Dual Dashboard & Authentication System
- **User Dashboard**: Save customized itineraries, track upcoming bookings, and manage traveler profile details.
- **Admin Dashboard**: System administration route guarded by role-based access control (`admin`).

### ⏰ 7. Automated Fare Monitoring & Redis Caching
- **Node-Cron Background Scheduler**: Automatically checks fare drops across saved user trips every 6 hours and triggers simulated Nodemailer alerts.
- **Redis Worker & Cache Service**: Pre-caches exchange rates (USD/EUR/GBP to LKR), destination weather forecasts, and AI prompt completions.

### 🌓 8. Glassmorphic Dark Mode & Modern UI
- Premium dark mode toggle using an ultra-sleek deep navy palette (`#0b132b`), fluid transitions, and responsive components built with Tailwind CSS.

---

## 🛠️ System Architecture & Tech Stack

```mermaid
graph TD
    User([Traveler / Admin]) -->|Interacts| UI[Vite + React 19 Frontend]
    UI -->|Tailwind CSS / Lucide / Framer Motion| View[Interactive Pages & Modals]
    UI -->|REST API Requests| Server[Express.js Node API Server :8787]
    
    Server -->|Chat / Planner Prompts| OpenAI[OpenAI API GPT-4o-mini]
    Server -->|Offline Intelligence| Fallback[Local Sri Lanka AI Engine]
    Server -->|Scheduled Tasks| Cron[Node-Cron Scheduler]
    Server -->|Email Alerts| Mail[Nodemailer Transporter]
    
    UI -->|Client Auth & Data| Supabase[Supabase Client / LocalStorage]
    Server -->|Caching Engine| Redis[Redis Cache Worker]
```

### **Frontend**
- **Framework**: React 19, Vite 6
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v3.4, PostCSS, Autoprefixer, Custom Utilities (`src/styles.css`)
- **UI Components**: Radix UI (Avatar, Slot), Lucide React Icons, Framer Motion, Class Variance Authority

### **Backend**
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js 4.21
- **AI Engine**: OpenAI API (`gpt-4o-mini`) + Intelligent Local Fallback Engine
- **Background Jobs**: `node-cron`, `nodemailer`
- **Database & Auth**: `@supabase/supabase-js`, LocalStorage persistence
- **Caching Service**: Redis Cache Architecture (`server/redisWorker.js`)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have the following installed on your machine:
- **Node.js** (v18.0 or higher)
- **npm** (v9.0 or higher)
- *(Optional)* **Redis Server** running on `127.0.0.1:6379` for caching worker features.

---

### Installation Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/induwara-2001/Final_Project.git
   cd Final_Project
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**

   Create a `.env` file in the root directory:
   ```env
   PORT=8787
   OPENAI_API_KEY=your_openai_api_key_here
   ```

   Create a `.env` file in the `server/` directory:
   ```env
   PORT=8787
   OPENAI_API_KEY=your_openai_api_key_here
   OPENAI_MODEL=gpt-4o-mini
   REDIS_HOST=127.0.0.1
   REDIS_PORT=6379
   ```
   > 💡 *Note: If `OPENAI_API_KEY` is not provided, the platform automatically switches to the built-in Sri Lanka Local Intelligence Engine for instant offline AI replies!*

---

### Running the Application

#### 1. Start the Express API Backend
```bash
npm run server
```
*Backend will start at:* `http://localhost:8787`

#### 2. Start the Frontend Dev Server
Open a new terminal window and run:
```bash
npm run dev
```
*Frontend will be available at:* `http://localhost:5173`

#### 3. (Optional) Run the Redis Caching Worker
```bash
node server/redisWorker.js
```

---

## 📡 API Endpoints & Services

The Express backend (`server/index.js`) exposes the following endpoints:

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/` | `GET` | Server status, service health, and active features summary. |
| `/api/health` | `GET` | Health check endpoint returning OpenAI config & cron status. |
| `/api/chat` | `POST` | AI Travel Assistant endpoint (OpenAI or Local Sri Lanka Engine). |
| `/api/planner/generate` | `POST` | Generates day-by-day customized itineraries & cost breakdowns. |
| `/api/trains/search` | `POST` | Returns live timetables, photo stops, and fares for train routes. |
| `/api/flights/search` | `POST` | Searches flights, cabin class rates, and 12-month trends. |
| `/api/budget/predict` | `POST` | Predicts overall trip financial requirements based on parameters. |
| `/api/cron/status` | `GET` | Returns status of the background price monitoring scheduler. |
| `/api/cron/run-now` | `POST` | Manually triggers the background fare checking job immediately. |

---

## 📁 Project Structure

```
Travel/
├── public/                     # Static media assets, hero videos & destination imagery
│   ├── images/                 # Destination & train photo galleries
│   └── sri-lanka-hero.mp4      # High-definition landing page hero video
├── server/                     # Express API & Backend Services
│   ├── cronJob.js              # Node-cron background fare monitor & email dispatcher
│   ├── index.js                # Core Express API server & AI handler
│   ├── redisWorker.js          # Redis live rate & weather caching worker
│   └── .env.example            # Backend environment template
├── src/                        # React Frontend Source Code
│   ├── components/             # Reusable UI components (Header, Footer, AuthModal)
│   │   └── ui/                 # Avatar, Badge, Button, Card, Testimonial cards
│   ├── data/                   # Ceylon travel datasets & train timetables
│   │   └── travelData.js
│   ├── lib/                    # Helper libraries (Supabase client, clsx utilities)
│   ├── pages/                  # Page Views
│   │   ├── AIChatPage.jsx      # Guardrailed AI Concierge Chat
│   │   ├── AdminDashboardPage.jsx # Admin management portal
│   │   ├── DestinationsPage.jsx # Destination showcase
│   │   ├── FAQPage.jsx         # Travel FAQs & guides
│   │   ├── FlightsPage.jsx     # Flight search & budget predictor
│   │   ├── HomePage.jsx        # Landing hero page & featured tours
│   │   ├── HotelsPage.jsx      # Luxury hotel & eco-chalet catalog
│   │   ├── MapPage.jsx         # Interactive geographical map
│   │   ├── PlannerPage.jsx     # Dynamic trip customizer
│   │   ├── ReviewsPage.jsx     # Traveler testimonials
│   │   ├── TrainsPage.jsx      # Scenic train schedules & fares
│   │   └── UserDashboardPage.jsx # Saved trips & traveler profile
│   ├── App.jsx                 # App routing, global state & dark mode theme
│   ├── main.jsx                # React DOM entry point
│   └── styles.css              # Custom Tailwind CSS & glassmorphism styles
├── package.json                # Dependencies & script definitions
├── tailwind.config.js          # Tailwind CSS custom theme configuration
└── vite.config.js              # Vite bundling setup
```

---

## 🌺 Destination Highlights

<div align="center">

| 🏰 Sigiriya Lion Rock | 🚂 Nine Arch Bridge | ☕ Nuwara Eliya Tea Estates | 🐆 Yala Wildlife Safari |
| :---: | :---: | :---: | :---: |
| 5th-century UNESCO Fortress | Famous Highland Blue Train Viaduct | High-altitude tea plucking & tasting | World's highest leopard density |

</div>

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">

**Made with ❤️ for Sri Lanka Tourism & Travelers Worldwide**  
*Ceylon Compass — Navigating the Pearl of the Indian Ocean*

</div>
