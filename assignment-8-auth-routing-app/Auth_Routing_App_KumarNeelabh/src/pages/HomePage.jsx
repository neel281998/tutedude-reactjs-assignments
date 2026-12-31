import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="hero-card">
      <span className="pill">React Router v6 • AuthContext • Jest &amp; RTL</span>
      <h1>Multi-Page Authentication &amp; Protected Routing</h1>
      <p>
        Explore client-side navigation, dynamic URL parameters (<code>/profile/:userId</code>,{' '}
        <code>/order/:orderId</code>), protected dashboard routes, and automated component testing.
      </p>
      <div className="cta-row">
        <Link to={isAuthenticated ? '/dashboard' : '/login'} className="btn btn-primary">
          {isAuthenticated ? 'Open Dashboard →' : 'Sign In to Continue →'}
        </Link>
        <Link to="/about" className="btn btn-outline">
          Learn More
        </Link>
      </div>

      <div className="feature-grid">
        <div className="mini-card">
          <h3>Part A • Routing</h3>
          <p>BrowserRouter, NavLink active states, nested dashboard routes, dynamic params, and 404 fallback.</p>
        </div>
        <div className="mini-card">
          <h3>Part B • AuthContext</h3>
          <p>Validated Login/Signup flows, protected route guards, and localStorage session persistence.</p>
        </div>
        <div className="mini-card">
          <h3>Part C • Testing</h3>
          <p>Jest + React Testing Library covering Counter, async calls, mocks, act(), Context &amp; Router.</p>
        </div>
      </div>
    </section>
  );
}
