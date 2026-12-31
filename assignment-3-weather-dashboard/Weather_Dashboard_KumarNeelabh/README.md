# Assignment 3 — Weather Information Dashboard (useEffect & API Fetching)

**Student:** Kumar Neelabh  
**Stack:** Plain React 18 (JavaScript + JSX) & Plain CSS with Vite  
**Live Deployment:** https://tutedude-a3-weather-dashboard.vercel.app  
**GitHub Repository:** https://github.com/neel281998/tutedude-reactjs-assignments/tree/main/assignment-3-weather-dashboard/Weather_Dashboard_KumarNeelabh

## Features Implemented
- **Data Fetching with `useEffect`:** Fetches live weather on mount (default: `London`) and whenever the selected city changes. Works out-of-the-box via **Open-Meteo** (no API key required) and automatically uses **OpenWeatherMap** if `VITE_OPENWEATHER_API_KEY` is provided (see `.env.example`).
- **Loading & Error States:** Displays loading placeholders and friendly error messages (`City not found` / `Unable to fetch data`) with retry support.
- **Cleanup Functions & Advanced Patterns:**
  - `AbortController` cleanup for in-flight API requests.
  - Conditional 60-second auto-refresh (`setInterval` + `clearInterval`).
  - Debounced search hint (`setTimeout` + `clearTimeout`).
  - Window `resize` & `keydown` (`/` shortcut to focus input) listeners with `removeEventListener`.
  - Document title sync effect.

## Run Locally
```bash
npm install
npm run dev
```

## Screenshots
See the `screenshots/` folder for Desktop, Tablet, and Mobile views.
