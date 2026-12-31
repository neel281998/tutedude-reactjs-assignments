# Assignment 4 — Student Grade Tracker (Class Components & Lifecycle)

**Student:** Kumar Neelabh  
**Stack:** Plain React 18 (Class Components, JS/JSX) & Plain CSS with Vite  
**Live Deployment:** https://tutedude-a4-student-grade-tracker.vercel.app  
**GitHub Repository:** https://github.com/neel281998/tutedude-reactjs-assignments/tree/main/assignment-4-student-grade-tracker/Student_Grade_Tracker_KumarNeelabh

## Features Implemented
- **Class-Based Architecture:** Every component (`App`, `StudentForm`, `ControlsBar`, `StudentList`, `StudentItem`, `LifecycleLog`) extends `React.Component` with `constructor`, `super`, `this.state`, and `setState()`.
- **Lifecycle Methods:**
  - `componentDidMount()`: Loads initial sample student records and logs mount event.
  - `componentDidUpdate()`: Highlights modified/added rows and logs updates to console and live UI log.
  - `componentWillUnmount()`: Cleans up timers and logs component unmounts.
- **Validation & Filtering:** Grade updates and new student entries are strictly validated between `0` and `100`. Passed students are highlighted **green** (`>= 50`) and failed students **red** (`< 50`). Supports filtering (All / Passed / Failed) and sorting (Grade High→Low, Low→High, Name A→Z).

## Run Locally
```bash
npm install
npm run dev
```

## Screenshots
See the `screenshots/` folder for Desktop, Tablet, and Mobile views.
