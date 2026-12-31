import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="card center-card">
      <div className="code-404">404</div>
      <h1>404 – Page Not Found</h1>
      <p className="muted">The route you tried to visit does not exist in this application.</p>
      <Link to="/" className="btn btn-primary">
        Return Home
      </Link>
    </section>
  );
}
