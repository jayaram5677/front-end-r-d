# ⚡ PulseWatch — Full-Stack Cloud Infrastructure Observability Dashboard

PulseWatch is a full-stack, real-time cloud infrastructure observability application built with a **Node.js + Express + TypeScript** backend, **Server-Sent Events (SSE)** live telemetry streaming, and a **React 18 + Vite + Tailwind CSS** frontend.

---

## 🛠️ Full-Stack Architecture

```
pulsewatch/
├── server/
│   ├── src/
│   │   ├── store/
│   │   │   └── dataStore.ts          # Server state & telemetry data store
│   │   ├── services/
│   │   │   └── telemetryEngine.ts    # Server-side SSE metric generator & broadcaster
│   │   ├── routes/
│   │   │   └── apiRoutes.ts          # Express REST API endpoints
│   │   └── index.ts                  # Express server on port 5000
│   └── tsconfig.json
├── src/                               # React Frontend on port 3000
│   ├── api/
│   │   └── apiService.ts             # Fetch API client & EventSource SSE listener
│   ├── context/
│   │   └── DataContext.tsx           # Connected to backend REST & SSE stream
│   └── ...
└── package.json                      # Single-command orchestrator via `concurrently`
```

---

## 📡 REST API & SSE Endpoint Documentation

- `GET /api/metrics/stream` — **Server-Sent Events (SSE)** continuous stream broadcasting live metrics, service status changes, and alerts every 2 seconds.
- `GET /api/overview` — Fetch system overview KPIs and time-series performance data.
- `GET /api/services` — List of production services, latencies, and uptime SLOs.
- `POST /api/services/:id/restart` — Trigger backend service restart action.
- `GET /api/incidents` — List active & resolved incidents.
- `POST /api/incidents` — Declare a new incident.
- `POST /api/incidents/:id/updates` — Add timeline update to an incident.
- `GET /api/alerts` — Fetch active alerts.
- `POST /api/alerts/:id/ack` — Acknowledge an alert on backend.
- `POST /api/simulation/spike` — Trigger synthetic server-wide load spike for live demoing.

---

## 💻 Running Full-Stack Locally

Run both the Express backend (`http://localhost:5000`) and Vite frontend (`http://localhost:3000`) concurrently with a single command:

```bash
# 1. Navigate to project root
cd /Users/jayaramvadigineni/.gemini/antigravity/scratch/pulsewatch

# 2. Install all dependencies (frontend + backend)
npm install

# 3. Start full-stack development environment
npm run dev
```

---

## 💬 Recruiter Talking Points (Full-Stack Architecture)

> *"PulseWatch is a full-stack real-time observability platform. I engineered a Node.js + Express backend in TypeScript that streams telemetry metrics to the React frontend using Server-Sent Events (SSE).*
>
> *Every 2 seconds, the server broadcasts high-frequency metric data across open HTTP stream connections. When a user performs actions like acknowledging an alert, declaring an incident, or restarting a service, REST API calls persist those changes on the server and broadcast updates to all connected clients.*
>
> *I configured Vite API proxying (`/api` -> port 5000) and structured the repo with `concurrently` so the entire full-stack app launches with a single `npm run dev` command."*
