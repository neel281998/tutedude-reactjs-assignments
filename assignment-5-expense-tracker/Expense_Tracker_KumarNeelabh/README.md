# Assignment 5 — Personal Expense Tracker (Custom Hooks & LocalStorage)

**Student:** Kumar Neelabh  
**Stack:** Plain React 18 (JavaScript + JSX) & Plain CSS with Vite  
**Live Deployment:** https://tutedude-a5-expense-tracker.vercel.app  
**GitHub Repository:** https://github.com/neel281998/tutedude-reactjs-assignments/tree/main/assignment-5-expense-tracker/Expense_Tracker_KumarNeelabh

## Custom Hooks Built
- `useLocalStorage`: Generic persistent state synced with browser `localStorage` and cross-tab `storage` events.
- `useFormInput`: Reusable controlled form state, validation, and reset helper.
- `useExpenses`: CRUD operations (`addExpense`, `updateExpense`, `deleteExpense`, `toggleMarkExpense`, `resetDemoData`).
- `useExpenseFilters`: Search, category, date-range filtering, multi-field sorting, monthly summary, and category breakdown memoization.

## Features
- Record expenses with title, amount, category, date, and recurring reminder flag.
- Edit, delete, and flag/mark expenses.
- Total spending, all-time total, average, monthly summary, and category bar chart.

## Run Locally
```bash
npm install
npm run dev
```

## Screenshots
See the `screenshots/` folder for Desktop, Tablet, and Mobile views.
