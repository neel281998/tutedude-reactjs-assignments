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
        <div className="footer-inner">AuthRoute &middot; React Assignment 8</div>
      </footer>
    </div>
  );
}
