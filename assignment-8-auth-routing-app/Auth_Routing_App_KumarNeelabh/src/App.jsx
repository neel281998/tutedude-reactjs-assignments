import Navbar from './components/Navbar.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-container">
        <AppRoutes />
      </main>
      <footer className="footer">
        Tutedude React.js Assignment 8 &bull; Kumar Neelabh
      </footer>
    </div>
  );
}
