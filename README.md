# ⚡ PulseWatch — Full-Stack Cloud Infrastructure Observability Dashboard

<p align="center">
  <a href="https://front-end-r-d.vercel.app" target="_blank">
    <img src="https://img.shields.io/badge/🚀%20Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo">
  </a>
  <a href="https://github.com/jayaram5677/front-end-r-d" target="_blank">
    <img src="https://img.shields.io/badge/📂%20GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository">
  </a>
</p>

> 🌐 **Live link:** https://front-end-r-d.vercel.app

PulseWatch is a full-stack, real-time cloud infrastructure observability dashboard built with a **Node.js + Express + TypeScript** backend, **Server-Sent Events (SSE)** for live telemetry streaming, and a **React 18 + Vite + Tailwind CSS** frontend.

---

## 🛠️ Full-Stack Architecture

```text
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
├── src/                              # React Frontend on port 3000
│   ├── api/
│   │   └── apiService.ts             # Fetch API client & EventSource SSE listener
│   ├── context/
│   │   └── DataContext.tsx           # Connected to backend REST & SSE stream
│   └── ...
└── package.json                      # Single-command orchestrator via `concurrently`
```

---

## 🚀 Live link

**Production Deployment:** https://front-end-r-d.vercel.app

---

## 📡 REST API & SSE Endpoint Documentation

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/metrics/stream` | Continuous SSE stream broadcasting live metrics every 2 seconds |
| GET | `/api/overview` | Fetch system overview KPIs and performance metrics |
| GET | `/api/services` | List all production services and health status |
| POST | `/api/services/:id/restart` | Restart a backend service |
| GET | `/api/incidents` | Fetch active and resolved incidents |
| POST | `/api/incidents` | Create a new incident |
| POST | `/api/incidents/:id/updates` | Add incident timeline updates |
| GET | `/api/alerts` | Fetch active alerts |
| POST | `/api/alerts/:id/ack` | Acknowledge an alert |
| POST | `/api/simulation/spike` | Trigger synthetic load spike for demonstration |

---

## 💻 Running the Project Locally

```bash
# Clone the repository
git clone https://github.com/jayaram5677/front-end-r-d.git

# Navigate into the project
cd front-end-r-d

# Install dependencies
npm install

# Start frontend and backend
npm run dev
```

Frontend:
```
http://localhost:3000
```

Backend:
```
http://localhost:5000
```

---

## 🚀 Tech Stack

### Frontend
- React 18
- Vite
- TypeScript
- Tailwind CSS
- Context API
- Server-Sent Events (SSE)

### Backend
- Node.js
- Express.js
- TypeScript
- REST API
- Server-Sent Events (SSE)

---

## 💬 Recruiter Talking Points

> **PulseWatch** is a full-stack real-time cloud infrastructure observability platform. I engineered a **Node.js + Express backend** in **TypeScript** that streams telemetry metrics to a **React** frontend using **Server-Sent Events (SSE)**.

> Every **2 seconds**, the backend broadcasts high-frequency metric updates across active HTTP stream connections. User actions such as acknowledging alerts, declaring incidents, or restarting services are persisted via REST APIs and synchronized across all connected clients in real time.

> The project is structured with **Vite**, **TypeScript**, and **concurrently**, allowing the complete full-stack application to launch using a single `npm run dev` command. The frontend is deployed on **Vercel** for fast, production-ready hosting.

---

## 🌐 Deployment

**Live Website:** https://front-end-r-d.vercel.app

**GitHub Repository:** https://github.com/jayaram5677/front-end-r-d
