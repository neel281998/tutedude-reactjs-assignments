import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchOrderSummary } from '../data/mockData.js';

export default function OrderDetailsPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetchOrderSummary(orderId)
      .then((data) => {
        if (active) setOrder(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [orderId]);

  return (
    <section className="card prose-card">
      <span className="pill">Dynamic Order Route • /order/:orderId</span>
      <h1>Order {orderId}</h1>

      {loading && <p className="muted">Loading order details...</p>}
      {error && <p className="err">{error}</p>}

      {order && !loading && (
        <div className="detail-grid">
          <div><span>Item</span><strong>{order.item}</strong></div>
          <div><span>Status</span><strong>{order.status}</strong></div>
          <div><span>Amount</span><strong>₹{order.amount}</strong></div>
          <div><span>Date</span><strong>{order.date}</strong></div>
        </div>
      )}

      <div className="cta-row">
        <Link to="/dashboard/orders" className="btn btn-outline">All Orders</Link>
        <Link to="/dashboard" className="btn btn-primary">Dashboard</Link>
      </div>
    </section>
  );
}
