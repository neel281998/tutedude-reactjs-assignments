import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateField,
  submitSignup,
  resetForm,
  selectUserState,
} from '../store/slices/userSlice.js';
import { setActivePage, addToast } from '../store/slices/uiSlice.js';

export default function SignupPage() {
  const dispatch = useDispatch();
  const { form, errors, status, successMessage, currentUser } = useSelector(selectUserState);
  const [dirty, setDirty] = useState(false);

  const isFormValid = Object.keys(errors).length === 0 && form.terms && form.fullName.trim().length >= 2;

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setDirty(true);
    dispatch(updateField({ name, value: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setDirty(true);
    const result = await dispatch(submitSignup(form));
    if (submitSignup.fulfilled.match(result)) {
      dispatch(addToast({ message: 'Signup successful! Welcome!', type: 'success' }));
    }
  };

  if (status === 'success' || currentUser) {
    return (
      <section className="card center-card">
        <div className="status-icon">✓</div>
        <h2>Account Ready</h2>
        <p>{successMessage || `Signed in as ${currentUser.fullName} (${currentUser.email}).`}</p>
        <div className="actions-row center">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => dispatch(setActivePage('menu'))}
          >
            Go to Pizza Menu →
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="card form-shell">
      <div className="section-head">
        <span className="pill">userSlice • Redux-Managed Form</span>
        <h1>Create Account</h1>
        <p>All inputs, validation errors, loading, and submission states live inside Redux.</p>
      </div>

      <form onSubmit={handleSubmit} className="stack-form" noValidate>
        <div className="two-col">
          <div className="field">
            <label htmlFor="s-name">Full Name</label>
            <input id="s-name" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Kumar Neelabh" />
            {dirty && errors.fullName && <span className="err">{errors.fullName}</span>}
          </div>
          <div className="field">
            <label htmlFor="s-email">Email</label>
            <input id="s-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
            {dirty && errors.email && <span className="err">{errors.email}</span>}
          </div>
        </div>

        <div className="two-col">
          <div className="field">
            <label htmlFor="s-phone">Phone Number</label>
            <input id="s-phone" name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" />
            {dirty && errors.phone && <span className="err">{errors.phone}</span>}
          </div>
          <div className="field">
            <span className="lbl">Gender</span>
            <div className="radio-row">
              {['Male', 'Female', 'Other'].map((g) => (
                <label key={g} className="radio-pill">
                  <input type="radio" name="gender" value={g} checked={form.gender === g} onChange={handleChange} />
                  <span>{g}</span>
                </label>
              ))}
            </div>
            {dirty && errors.gender && <span className="err">{errors.gender}</span>}
          </div>
        </div>

        <div className="two-col">
          <div className="field">
            <label htmlFor="s-pass">Password</label>
            <input id="s-pass" name="password" type="password" value={form.password} onChange={handleChange} placeholder="Min 8 chars, 1 upper, 1 digit" />
            {dirty && errors.password && <span className="err">{errors.password}</span>}
          </div>
          <div className="field">
            <label htmlFor="s-confirm">Confirm Password</label>
            <input id="s-confirm" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Repeat password" />
            {dirty && errors.confirmPassword && <span className="err">{errors.confirmPassword}</span>}
          </div>
        </div>

        <div className="field">
          <label className="check-row">
            <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} />
            <span>I accept the Terms &amp; Conditions.</span>
          </label>
          {dirty && errors.terms && <span className="err">{errors.terms}</span>}
        </div>

        <div className="actions-row">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={status === 'loading' || (dirty && !isFormValid)}
          >
            {status === 'loading' ? 'Creating Account...' : 'Sign Up with Redux'}
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              dispatch(resetForm());
              setDirty(false);
            }}
          >
            Reset
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => dispatch(setActivePage('menu'))}
          >
            Skip to Menu
          </button>
        </div>
      </form>
    </section>
  );
}
