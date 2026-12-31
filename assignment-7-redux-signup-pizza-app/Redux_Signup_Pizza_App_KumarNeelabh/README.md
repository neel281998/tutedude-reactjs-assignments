# Assignment 7 — User Signup & Pizza Ordering App (Redux Toolkit)

**Student:** Kumar Neelabh  
**Stack:** Plain React 18 (JavaScript + JSX), Redux Toolkit, React Redux & Plain CSS with Vite  
**Live Deployment:** _Pending Vercel deployment_

## Architecture & Slices
- **`userSlice`:** Signup form inputs, Redux-based validation, `submitSignup` async thunk (`loading`/`success`/`error`), login/logout session state persisted in `localStorage`.
- **`pizzaSlice`:** Pizza customization options, dynamic rule unlocking **Premium Toppings** when **Large (12")** is selected, live price preview selector.
- **`cartSlice`:** Shopping cart CRUD, quantity updates, clear cart, `submitOrder` async thunk, and memoized `createSelector` selectors (count, subtotal, tax, total, `canCheckout`).
- **`uiSlice`:** Active page navigation (`Signup`, `Menu`, `Cart`, `Checkout`), toast notifications, and confirmation modal state.

## Run Locally
```bash
npm install
npm run dev
```

## Screenshots
See the `screenshots/` folder for Desktop, Tablet, and Mobile views.
