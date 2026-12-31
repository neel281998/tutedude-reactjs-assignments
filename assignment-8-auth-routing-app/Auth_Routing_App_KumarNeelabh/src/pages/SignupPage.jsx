import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [touched, setTouched] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const emailError = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? 'Enter a valid email address.'
    : '';
  const passwordError = password.length < 6 ? 'Password must be at least 6 characters.' : '';
  const confirmError =
    confirmPassword !== password || !confirmPassword ? 'Passwords must match.' : '';

  const isValid = !emailError && !passwordError && !confirmError;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true, confirmPassword: true });
    setFormError('');
    if (!isValid) return;

    try {
      setSubmitting(true);
      await signup(email.trim(), password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card auth-card">
      <span className="pill">Create Account</span>
      <h1>Sign Up</h1>
      <p className="muted">All fields are validated before enabling account creation.</p>

      <form onSubmit={handleSubmit} className="stack-form" noValidate>
        <div className="field">
          <label htmlFor="signup-email">Email Address</label>
          <input
            id="signup-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setTouched((t) => ({ ...t, email: true }));
            }}
            placeholder="you@example.com"
          />
          {touched.email && emailError && <span className="err">{emailError}</span>}
        </div>

        <div className="field">
          <label htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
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

        <div className="field">
          <label htmlFor="signup-confirm">Confirm Password</label>
          <input
            id="signup-confirm"
            type="password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setTouched((t) => ({ ...t, confirmPassword: true }));
            }}
            placeholder="Re-enter password"
          />
          {touched.confirmPassword && confirmError && <span className="err">{confirmError}</span>}
        </div>

        {formError && <p className="err form-err">{formError}</p>}

        <button type="submit" className="btn btn-primary" disabled={!isValid || submitting}>
          {submitting ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <p className="auth-switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </section>
  );
}
