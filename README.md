<div align="center">

<img src="./assets/hero.svg" width="100%" alt="KALUDON (TRACE ANPR)"/>

<a href="https://github.com/chilkotikartik/kaludon"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=18&duration=2600&pause=800&color=00FF9C&center=true&vCenter=true&width=780&height=42&lines=KALUDON%20%28TRACE%20ANPR%29%20%E2%80%94%20Next.js%20%C2%B7%20TypeScript%20%C2%B7%20Tailwind%20CSS%3BNext-gen%20ANPR%20and%20intelligent%20traffic%20surveillance%20command%20center%3BClean%20Architecture%20%C2%B7%20Automated%20Setup%20%C2%B7%20Production%20Ready" alt="KALUDON (TRACE ANPR) animated summary"/></a>

<img src="https://img.shields.io/badge/Next.js-0A0E14?style=flat-square&labelColor=0A0E14&color=00FF9C" alt="Next.js"/> <img src="https://img.shields.io/badge/TypeScript-0A0E14?style=flat-square&labelColor=0A0E14&color=00FF9C" alt="TypeScript"/> <img src="https://img.shields.io/badge/Tailwind%20CSS-0A0E14?style=flat-square&labelColor=0A0E14&color=00FF9C" alt="Tailwind CSS"/>

</div>

<img src="./assets/divider.svg" width="100%" alt=""/>

Welcome to **KALUDON** (TRACE ANPR), an enterprise-grade, full-stack Automatic Number Plate Recognition (ANPR) Command and Control Platform built for modern traffic surveillance, high-speed vehicle tracking, automated hot-listing, and real-time spatial analytics.

Designed for Smart City infrastructures, law enforcement agencies, and highway authorities, KALUDON transforms raw edge-camera detections into actionable intelligence through interactive map visualization, trajectory reconstruction, and instant security alerting.

<img src="./assets/divider.svg" width="100%" alt=""/>

## Key Platform Modules

### 1. Central Command Dashboard (`/`)
The primary operational hub designed for mission-critical monitoring:
- **Interactive GIS Map**: Powered by Leaflet, displaying live positions of camera nodes, active alerts, and vehicle detection markers.
- **Live ANPR Stream**: Real-time ticker showing plate numbers, confidence scores, camera locations, and detection timestamps.
- **Top Metrics Overview**: Instant counters for total daily detections, active watchlist matches, network camera status, and average system latency.

### 2. Vehicle Trajectory Reconstruction (`/trajectory`)
Forensic path tracking across distributed camera networks:
- **Route Plotting**: Maps the chronological path of any vehicle across camera checkpoints with directional polylines.
- **Time-Stamped Waypoints**: Detailed log of exact detection times, speeds, and camera locations to accurately estimate vehicle direction and velocity.

### 3. Real-Time Watchlist & Alert Center (`/alerts`)
Automated threat detection and emergency notification workflow:
- **Hotlist Matching**: Instant match alerts for stolen vehicles, wanted suspects, or flagged transport.
- **Alert Triage & Resolution**: Allows operators to review, acknowledge, dismiss, or escalate high-priority security notifications.
- **Custom Rule Engine**: Set up alerts by vehicle class, speed thresholds, or geo-fenced boundaries.

### 4. Manual Review Workspace (`/review`)
Quality assurance tool for low-confidence or obstructed reads:
- **Crop Inspection**: View zoomed-in license plate crops alongside full camera snapshots.
- **Human-in-the-Loop Correction**: Easily edit and re-classify plate characters to maintain high dataset accuracy.

### 5. Traffic & Heatmap Analytics (`/analytics`)
Data-driven insights for urban planning and traffic management:
- **Spatial Heatmaps**: Density mapping highlighting high-traffic corridors and congestion bottlenecks.
- **Hourly Flow Charts**: Recharts-powered graphs comparing morning and evening peak traffic hours.
- **Travel Time Estimations**: Calculate average travel times between specific highway checkpoints.

### 6. Edge System & Camera Health (`/system`)
Infrastructure diagnostics and hardware monitoring:
- **Camera Network Grid**: Live operational state (`Online`, `Degraded`, `Offline`) across all edge devices.
- **System Metrics**: Latency checks, frame drop rates, bandwidth usage, and hardware heartbeats.

<img src="./assets/divider.svg" width="100%" alt=""/>

## Architecture & Technology Stack

| Layer | Component | Description |
| :--- | :--- | :--- |
| **Frontend Framework** | Next.js 14 (App Router) | React Server Components & client-side interactive UI using TypeScript |
| **Styling & UI** | Tailwind CSS + PostCSS | Custom glassmorphism dark-theme dashboard with responsive controls |
| **Mapping Engine** | Leaflet & React-Leaflet | Dynamic vector maps, custom markers, heatmaps, and route polylines |
| **Data Visualization** | Recharts | Smooth analytical graphs, traffic flow trends, and alert metrics |
| **Database & API** | Supabase & Next.js API Routes | PostgreSQL database for sightings, watchlist storage, and REST API endpoints |

<img src="./assets/divider.svg" width="100%" alt=""/>

## Repository Structure

```text
anpr-command-web/
├── public/                 # Static assets, camera icons, and mock datasets
├── src/
│   ├── app/
│   │   ├── page.tsx        # Command Center Central Dashboard
│   │   ├── alerts/         # Watchlist & Emergency Alert Interface
│   │   ├── analytics/      # Traffic Analytics & Spatial Heatmaps
│   │   ├── review/         # Manual Plate Verification Workspace
│   │   ├── system/         # Infrastructure & Camera Health Dashboard
│   │   ├── trajectory/     # Vehicle Trajectory Reconstruction Page
│   │   └── api/            # Serverless API Endpoints
│   │       ├── alerts/     # Threat management & acknowledgment endpoints
│   │       ├── analytics/  # Aggregated heatmap & summary metrics
│   │       ├── anpr/       # Live detection ingest pipeline
│   │       ├── cameras/    # Camera node status & metadata
│   │       ├── health/     # System diagnostic health check
│   │       ├── plates/     # Forensic license plate search engine
│   │       ├── review/     # Manual crop review update endpoints
│   │       ├── sightings/  # Sightings feed query & filtering API
│   │       ├── trajectory/ # Vehicle path reconstruction algorithm
│   │       └── watchlist/  # Hotlisted plate management
│   ├── components/         # Modular UI Components (MapView, Sidebar, TopBar, etc.)
│   └── lib/                # Database clients, analytical helpers, & TypeScript types
├── tailwind.config.ts      # Tailwind UI Theme Customization
└── package.json            # Project dependencies and script commands
```

<img src="./assets/divider.svg" width="100%" alt=""/>

## Quick Start & Development Setup

### 1. Prerequisites
Ensure you have the following installed on your local machine:
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher (or `yarn` / `pnpm`)
- **Git**

### 2. Installation
Clone the repository and install all required node modules:

```bash
git clone https://github.com/chilkotiKartik/kaludon.git
cd kaludon
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-instance.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Running the Development Server
Launch the application locally in development mode:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to access the Command Center.

<img src="./assets/divider.svg" width="100%" alt=""/>

## API Reference Guide

### Detection Ingest & Query
- `POST /api/anpr` — Receive incoming ANPR edge camera payloads.
- `GET /api/sightings` — Query vehicle detection history with date and location filters.
- `GET /api/plates/search` — Perform exact or fuzzy searches on plate numbers.

### Surveillance & Intelligence
- `GET /api/trajectory/[plate]` — Fetch ordered geospatial checkpoints for trajectory plotting.
- `GET /api/watchlist` — Retrieve active hotlisted plates.
- `POST /api/watchlist` — Add a new license plate to the security watchlist.

### Analytics & Diagnostics
- `GET /api/analytics/summary` — Retrieve system-wide statistical counts.
- `GET /api/analytics/heatmap` — Obtain spatial density points for traffic flow.
- `GET /api/cameras` — Check online status of all registered ANPR camera units.
- `GET /api/health` — Returns system uptime and API status.

<img src="./assets/divider.svg" width="100%" alt=""/>

## Build & Production Deployment

To compile and verify the production build locally:

```bash
# Build production bundle
npm run build

# Start production server
npm run start
```

<img src="./assets/divider.svg" width="100%" alt=""/>

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

<div align="center">

<img src="./assets/divider.svg" width="100%" alt=""/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0A0E14,50:00B4FF,100:00FF9C&height=115&section=footer&text=KALUDON%20%28TRACE%20ANPR%29%20%C2%B7%20KARTIK%20CHILKOTI&fontSize=16&fontColor=E2E8F0&fontAlignY=70&animation=fadeIn" width="100%" alt="Footer"/>

</div>
