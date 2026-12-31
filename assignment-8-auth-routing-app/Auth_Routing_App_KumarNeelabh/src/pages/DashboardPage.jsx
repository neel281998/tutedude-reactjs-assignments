import { NavLink, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { SAMPLE_ORDERS } from '../data/mockData.js';

export function DashboardOverview() {
  const { user } = useAuth();
  return (
    <div className="dash-panel">
      <h2>Welcome back, {user.name}!</h2>
      <p className="muted">
        Signed in as <strong>{user.email}</strong> ({user.role}).
      </p>
      <div className="feature-grid two">
        <div className="mini-card">
          <h3>Active Profile</h3>
          <p>Inspect dynamic route params for your account or a mentor profile.</p>
          <Link to={`/profile/${user.id}`} className="text-link">View /profile/{user.id} →</Link>
        </div>
        <div className="mini-card">
          <h3>Recent Orders</h3>
          <p>You have {SAMPLE_ORDERS.length} sample orders ready to inspect.</p>
          <Link to="/dashboard/orders" className="text-link">Open Orders →</Link>
        </div>
      </div>
    </div>
  );
}

export function DashboardOrders() {
  return (
    <div className="dash-panel">
      <h2>Recent Orders</h2>
      <ul className="order-list">
        {SAMPLE_ORDERS.map((order) => (
          <li key={order.id} className="order-row">
            <div>
              <strong>{order.item}</strong>
              <small>{order.id} &bull; {order.date}</small>
            </div>
            <span className="status-tag">{order.status}</span>
            <Link to={`/order/${order.id}`} className="btn btn-sm btn-outline">
              Details
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <section className="card dash-card">
      <div className="dash-head">
        <div>
          <span className="pill">Protected Route • Nested Layout</span>
          <h1>Dashboard</h1>
        </div>
        <nav className="subnav" aria-label="Dashboard sections">
          <NavLink to="/dashboard" end className={({ isActive }) => (isActive ? 'sub-link active' : 'sub-link')}>
            Overview
          </NavLink>
          <NavLink to="/dashboard/counter" className={({ isActive }) => (isActive ? 'sub-link active' : 'sub-link')}>
            Counter
          </NavLink>
          <NavLink to="/dashboard/orders" className={({ isActive }) => (isActive ? 'sub-link active' : 'sub-link')}>
            Orders
          </NavLink>
        </nav>
      </div>

      <Outlet />
    </section>
  );
}
