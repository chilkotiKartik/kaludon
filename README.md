# 🚨 TRACE-SIH — ANPR Command & Control Center

**TRACE-SIH** (Automatic Number Plate Recognition & Traffic Intelligence Platform) is a modern, high-performance Command and Control web platform built for real-time vehicle surveillance, automated plate recognition review, hotspot analytics, and vehicle trajectory tracking.

---

## 🌟 Key Features

- 🛰️ **Real-Time ANPR Feed & Live Map**: Dynamic GIS mapping using Leaflet to plot camera nodes, live vehicle sightings, and flagged watchlist detections.
- 🎯 **Automated Watchlist Alerts**: Instant detection and alerting system for hot-listed, stolen, or flagged license plates.
- 🗺️ **Vehicle Trajectory Tracking**: Chronological pathing and route reconstruction across multi-camera ANPR checkpoints.
- 🔍 **Plate Search & Manual Review**: Forensic plate search, crop thumbnail review, and manual verification workspace for low-confidence reads.
- 📊 **Traffic & Heatmap Analytics**: Travel time estimations, congestion analysis, peak-hour distributions, and hotspot heatmaps powered by Recharts.
- 🖥️ **Camera & System Health Monitoring**: Operational status tracking, latency diagnostics, uptime metrics, and edge device health checks.
- ⚡ **RESTful API Backend**: Scalable Next.js API routes with Supabase integration for persistent data logging and query handling.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router, TypeScript) |
| **Frontend UI** | React 18, TailwindCSS, PostCSS |
| **Interactive Maps** | Leaflet, React-Leaflet |
| **Data Visualization** | Recharts |
| **Database & Auth** | Supabase (`@supabase/supabase-js`) |
| **State & Fetching** | React Custom Hooks & Server API Routes |

---

## 📁 Project Structure

```text
anpr-command-web/
├── public/                 # Static assets, SVG icons, and mock snapshots
├── src/
│   ├── app/
│   │   ├── page.tsx        # Command Center Dashboard
│   │   ├── review/         # Sightings & Manual Review Workspace
│   │   ├── trajectory/     # Vehicle Trajectory & Route Reconstruction
│   │   ├── alerts/         # Active Watchlist & Flagged Alerts
│   │   ├── analytics/      # Traffic Analytics & Heatmap Reports
│   │   ├── system/         # Camera Grid & System Health Monitoring
│   │   └── api/            # Serverless API Endpoints
│   │       ├── anpr/       # Ingest ANPR detection events
│   │       ├── sightings/  # Query plate sightings with filter options
│   │       ├── trajectory/ # Fetch historical route points for plate ID
│   │       ├── watchlist/  # Manage target plate watchlist
│   │       └── analytics/  # Heatmap, summary & travel-time aggregations
│   ├── components/         # Reusable UI Components (MapView, TopBar, Sidebar, etc.)
│   └── lib/                # Utilities, Supabase Client, Types, & Analytics Helpers
├── tailwind.config.ts      # Tailwind CSS Theme & Styling Config
└── package.json            # Project Dependencies & Scripts
```

---

## 🚀 Quick Start Guide

### Prerequisites

- **Node.js**: v18.x or higher
- **npm** / **yarn** / **pnpm**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Komali0208/TRACE-SIH.git
   cd TRACE-SIH
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚙️ Build & Deployment

To generate an optimized production bundle:

```bash
# Build the application
npm run build

# Start production server
npm run start
```

---

## 📡 API Reference

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/anpr` | `POST` | Ingest real-time plate recognition events |
| `/api/sightings` | `GET` | Retrieve filtered vehicle sightings list |
| `/api/plates/search` | `GET` | Search plate records by partial or exact match |
| `/api/trajectory/[plate]` | `GET` | Fetch chronological location history for a plate |
| `/api/watchlist` | `GET` / `POST` | Retrieve or add license plates to active watchlist |
| `/api/analytics/summary` | `GET` | Aggregated traffic metrics and alert counters |
| `/api/analytics/heatmap` | `GET` | Density coordinates for traffic mapping |
| `/api/cameras` | `GET` | Live status of registered ANPR camera feeds |
| `/api/health` | `GET` | Edge system health & diagnostic status |

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.
