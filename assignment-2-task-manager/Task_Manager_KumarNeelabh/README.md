# Assignment 2 — Task Manager (Context API & useReducer)

**Student:** Kumar Neelabh  
**Stack:** Plain React 18 (JavaScript + JSX) & Plain CSS with Vite  
**Live Deployment:** https://tutedude-a2-task-manager.vercel.app  
**GitHub Repository:** https://github.com/neel281998/tutedude-reactjs-assignments/tree/main/assignment-2-task-manager/Task_Manager_KumarNeelabh

## Features Implemented
- **Context API Setup:** Dedicated `TaskContext` and `TaskProvider` exposing global state and dispatch via `useTasks()`.
- **useReducer Logic:** Explicit action types (`ADD_TASK`, `TOGGLE_TASK`, `EDIT_TASK`, `DELETE_TASK`, `CLEAR_ALL_TASKS`, `SET_FILTER`) managed via pure reducer switch cases.
- **Modular Components:** `TaskInput`, `TaskSummary` (total/completed/remaining counts, progress bar, filters, Clear All), `TaskList`, and `TaskItem` (complete toggle, inline edit with Save/Cancel, delete).
- **Advanced CSS Styling:** Centered layout, hover elevations, greyed-out strikethrough completed items, grouped action buttons, smooth animations, and responsive design.

## Run Locally
```bash
npm install
npm run dev
```

## Screenshots
See the `screenshots/` folder for Desktop, Tablet, and Mobile views.
