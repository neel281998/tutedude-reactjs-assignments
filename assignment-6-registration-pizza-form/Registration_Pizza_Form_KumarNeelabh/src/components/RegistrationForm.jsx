import { useState, useMemo } from 'react';
import { validateRegistration, getPasswordStrength } from '../utils/validation.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  gender: '',
  terms: false,
};

export default function RegistrationForm({ onRegistered, onGoToPizza }) {
  const [values, setValues] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [submittedUser, setSubmittedUser] = useState(null);

  const errors = useMemo(() => validateRegistration(values), [values]);
  const isValid = Object.keys(errors).length === 0;
  const strength = getPasswordStrength(values.password);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleReset = () => {
    setValues(INITIAL_FORM);
    setTouched({});
    setSubmittedUser(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = Object.keys(INITIAL_FORM).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);
    if (!isValid) return;

    const record = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      gender: values.gender,
      registeredAt: new Date().toLocaleString(),
    };
    try {
      localStorage.setItem('marios_registered_user', JSON.stringify(record));
    } catch {}
    setSubmittedUser(record);
    if (onRegistered) onRegistered(record);
  };

  if (submittedUser) {
    return (
      <section className="card success-card" aria-live="polite">
        <div className="success-icon">✓</div>
        <h2>Registration Successful!</h2>
        <p>
          Welcome aboard, <strong>{submittedUser.name}</strong>! Your account details have been
          validated and saved locally.
        </p>
        <div className="receipt-grid">
          <div><span>Email</span><strong>{submittedUser.email}</strong></div>
          <div><span>Phone</span><strong>{submittedUser.phone}</strong></div>
          <div><span>Gender</span><strong>{submittedUser.gender}</strong></div>
          <div><span>Registered</span><strong>{submittedUser.registeredAt}</strong></div>
        </div>
        <div className="actions-row center">
          <button type="button" className="btn btn-primary" onClick={onGoToPizza}>
            Order Mario&apos;s Pizza →
          </button>
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            Register Another User
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="card form-card" aria-label="User Registration Form">
      <div className="card-header">
        <span className="badge">Part 1 • Real-Time Validation</span>
        <h2>Create Your Account</h2>
        <p>All fields validate live. The submit button unlocks once every rule passes.</p>
      </div>

      <form onSubmit={handleSubmit} className="reg-form" noValidate>
        <div className="two-col">
          <div className="field">
            <label htmlFor="reg-name">Full Name</label>
            <input
              id="reg-name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              placeholder="Kumar Neelabh"
            />
            {touched.name && errors.name && <span className="err">{errors.name}</span>}
          </div>

          <div className="field">
            <label htmlFor="reg-email">Email Address</label>
            <input
              id="reg-email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
            {touched.email && errors.email && <span className="err">{errors.email}</span>}
          </div>
        </div>

        <div className="two-col">
          <div className="field">
            <label htmlFor="reg-phone">Phone Number (10 digits)</label>
            <input
              id="reg-phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              placeholder="9876543210"
            />
            {touched.phone && errors.phone && <span className="err">{errors.phone}</span>}
          </div>

          <div className="field">
            <span className="label-text">Gender</span>
            <div className="radio-row">
              {['Male', 'Female', 'Other'].map((g) => (
                <label key={g} className="radio-pill">
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={values.gender === g}
                    onChange={handleChange}
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
            {touched.gender && errors.gender && <span className="err">{errors.gender}</span>}
          </div>
        </div>

        <div className="two-col">
          <div className="field">
            <label htmlFor="reg-password">Password</label>
            <input
              id="reg-password"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              placeholder="Min 8 chars, 1 uppercase, 1 digit"
            />
            {values.password && (
              <div className="strength-wrap">
                <div className="strength-track">
                  <div
                    className={`strength-bar s-${strength.score}`}
                    style={{ width: `${(strength.score / 4) * 100}%` }}
                  />
                </div>
                <small>{strength.label}</small>
              </div>
            )}
            {touched.password && errors.password && <span className="err">{errors.password}</span>}
          </div>

          <div className="field">
            <label htmlFor="reg-confirm">Confirm Password</label>
            <input
              id="reg-confirm"
              name="confirmPassword"
              type="password"
              value={values.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter password"
            />
            {touched.confirmPassword && errors.confirmPassword && (
              <span className="err">{errors.confirmPassword}</span>
            )}
          </div>
        </div>

        <div className="field">
          <label className="check-row">
            <input
              type="checkbox"
              name="terms"
              checked={values.terms}
              onChange={handleChange}
            />
            <span>I accept the Terms &amp; Conditions and Privacy Policy.</span>
          </label>
          {touched.terms && errors.terms && <span className="err">{errors.terms}</span>}
        </div>

        <div className="actions-row">
          <button type="submit" className="btn btn-primary" disabled={!isValid}>
            Register Account
          </button>
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            Reset Form
          </button>
        </div>
      </form>
    </section>
  );
}
