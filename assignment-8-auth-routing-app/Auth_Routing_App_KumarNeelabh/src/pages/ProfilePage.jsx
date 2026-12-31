import { useParams, Link } from 'react-router-dom';
import { SAMPLE_USERS } from '../data/mockData.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProfilePage() {
  const { userId } = useParams();
  const { user } = useAuth();
  const profile = SAMPLE_USERS[userId] || {
    id: userId,
    name: user?.name || `User ${userId}`,
    role: 'Community Member',
    email: user?.email || `user${userId}@example.com`,
    city: 'India',
    joined: '2026',
  };

  return (
    <section className="card prose-card">
      <span className="pill">Dynamic Route • useParams()</span>
      <h1>Profile #{userId}</h1>
      <div className="detail-grid">
        <div><span>Name</span><strong>{profile.name}</strong></div>
        <div><span>Role</span><strong>{profile.role}</strong></div>
        <div><span>Email</span><strong>{profile.email}</strong></div>
        <div><span>Location</span><strong>{profile.city}</strong></div>
        <div><span>Member Since</span><strong>{profile.joined}</strong></div>
      </div>

      <div className="cta-row">
        <Link to="/profile/101" className="btn btn-outline">User #101</Link>
        <Link to="/profile/42" className="btn btn-outline">User #42</Link>
        <Link to="/dashboard" className="btn btn-primary">Back to Dashboard</Link>
      </div>
    </section>
  );
}
