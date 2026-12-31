import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <section className="card prose-card">
      <span className="pill">About This App</span>
      <h1>Architecture Overview</h1>
      <p>
        This project demonstrates production-style frontend architecture using plain React 18,
        React Router v6, Context API authentication, and Jest + React Testing Library.
      </p>
      <ul className="check-list">
        <li>Dynamic routes: <code>/profile/101</code>, <code>/profile/42</code>, and <code>/order/ORD-901</code></li>
        <li>Nested routes inside <code>/dashboard</code> (Overview, Counter, Orders)</li>
        <li>ProtectedRoute automatically redirects unauthenticated visitors to <code>/login</code></li>
        <li>Fallback <code>*</code> route displays a styled 404 page</li>
      </ul>
      <div className="cta-row">
        <Link to="/profile/42" className="btn btn-outline">
          Try Protected Profile (/profile/42)
        </Link>
        <Link to="/order/ORD-901" className="btn btn-outline">
          Try Protected Order (/order/ORD-901)
        </Link>
      </div>
    </section>
  );
}
