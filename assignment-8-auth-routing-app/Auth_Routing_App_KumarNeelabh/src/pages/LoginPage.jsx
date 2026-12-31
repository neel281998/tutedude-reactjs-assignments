import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const emailError = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? 'Enter a valid email address.'
    : '';
  const passwordError = password.length < 6 ? 'Password must be at least 6 characters.' : '';
  const isValid = !emailError && !passwordError;

  const fillDemo = () => {
    setEmail('demo@tutedude.com');
    setPassword('React123');
    setTouched({ email: true, password: true });
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    setFormError('');
    if (!isValid) return;

    try {
      setSubmitting(true);
      await login(email.trim(), password);
      navigate(redirectPath, { replace: true });
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card auth-card">
      <span className="pill">Part B • Authentication</span>
      <h1>Sign In</h1>
      <p className="muted">
        Login to access protected routes (Dashboard, Profile, and Order Details).
      </p>

      <form onSubmit={handleSubmit} className="stack-form" noValidate>
        <div className="field">
          <label htmlFor="login-email">Email Address</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setTouched((t) => ({ ...t, email: true }));
            }}
            placeholder="demo@tutedude.com"
          />
          {touched.email && emailError && <span className="err">{emailError}</span>}
        </div>

        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setTouched((t) => ({ ...t, password: true }));
            }}
            placeholder="At least 6 characters"
          />
          {touched.password && passwordError && <span className="err">{passwordError}</span>}
        </div>

        {formError && <p className="err form-err">{formError}</p>}

        <button type="submit" className="btn btn-primary" disabled={!isValid || submitting}>
          {submitting ? 'Signing In...' : 'Sign In'}
        </button>

        <button type="button" className="btn btn-outline" onClick={fillDemo}>
          Fill Demo Credentials
        </button>
      </form>

      <p className="auth-switch">
        New here? <Link to="/signup">Create an account</Link>
      </p>
    </section>
  );
}
