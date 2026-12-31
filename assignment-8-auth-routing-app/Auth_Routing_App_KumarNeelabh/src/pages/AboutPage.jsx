import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <section className="card prose-card">
      <h1>About</h1>
      <p>
        A multi-page React application with React Router v6, Context API authentication,
        and automated component tests using Jest and React Testing Library.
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
