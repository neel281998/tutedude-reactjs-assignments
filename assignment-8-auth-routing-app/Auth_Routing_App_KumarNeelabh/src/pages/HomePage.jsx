import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="hero-card">
      <h1>Multi-Page Auth &amp; Protected Routes</h1>
      <p>
        Client-side navigation with dynamic routes (<code>/profile/:userId</code>,{' '}
        <code>/order/:orderId</code>), nested dashboard views, and protected route redirects.
      </p>
      <div className="cta-row">
        <Link to={isAuthenticated ? '/dashboard' : '/login'} className="btn btn-primary">
          {isAuthenticated ? 'Open Dashboard' : 'Sign In'}
        </Link>
        <Link to="/about" className="btn btn-outline">
          About
        </Link>
      </div>

      <div className="feature-grid">
        <div className="mini-card">
          <h3>Routing</h3>
          <p>Active NavLink styles, nested dashboard routes, dynamic URL params, and 404 page.</p>
        </div>
        <div className="mini-card">
          <h3>Authentication</h3>
          <p>Validated Login and Signup forms, protected routes, and persistent session state.</p>
        </div>
        <div className="mini-card">
          <h3>Component Tests</h3>
          <p>Jest and React Testing Library coverage for Counter, async mocks, Context, and Router.</p>
        </div>
      </div>
    </section>
  );
}
