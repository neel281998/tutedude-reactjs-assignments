# Assignment 8 — Multi-Page Authentication App (Routing, Protected Navigation & Testing)

**Student:** Kumar Neelabh  
**Stack:** Plain React 18 (JS/JSX), React Router v6, Context API, Jest, React Testing Library & Plain CSS  
**Live Deployment:** _Pending Vercel deployment_

## Parts Implemented
- **Part A — React Router:** `BrowserRouter`, `NavLink` active styles, `/`, `/about`, `/login`, `/signup`, nested `/dashboard` (`/dashboard/counter`, `/dashboard/orders`), dynamic routes (`/profile/:userId`, `/order/:orderId`), and 404 fallback.
- **Part B — AuthContext:** Global authentication with `login`, `signup`, `logout`, `localStorage` session persistence, validated Login/Signup forms, and `ProtectedRoute`.
- **Part C — Testing:** Jest + React Testing Library test suites (`src/__tests__/Counter.test.jsx` and `src/__tests__/AuthRouting.test.jsx`) covering UI rendering, user interactions, min/max boundaries, snapshots, async mocks, `act()`, Context API, Router, dynamic params, and protected redirects.

## Run Locally & Test
```bash
npm install
npm test
npm run dev
```

## Screenshots
See the `screenshots/` folder for Desktop, Tablet, and Mobile views.
