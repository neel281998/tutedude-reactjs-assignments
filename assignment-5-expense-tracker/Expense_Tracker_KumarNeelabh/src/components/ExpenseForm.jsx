import { useEffect, useCallback } from 'react';
import { CATEGORIES } from '../utils/constants.js';
import { useFormInput } from '../hooks/useFormInput.js';

const EMPTY_FORM = {
  title: '',
  amount: '',
  category: CATEGORIES[0],
  date: new Date().toISOString().slice(0, 10),
  recurring: false,
};

export default function ExpenseForm({ editingExpense, onAdd, onUpdate, onCancelEdit }) {
  const validateExpense = useCallback((vals) => {
    const errs = {};
    if (!vals.title.trim()) errs.title = 'Title is required.';
    const amt = Number(vals.amount);
    if (vals.amount === '' || Number.isNaN(amt) || amt <= 0) {
      errs.amount = 'Enter a valid amount > 0.';
    }
    if (!vals.date) errs.date = 'Date is required.';
    return errs;
  }, []);

  const { values, errors, handleChange, setAllValues, validate, reset } = useFormInput(
    EMPTY_FORM,
    validateExpense
  );

  useEffect(() => {
    if (editingExpense) {
      setAllValues({
        title: editingExpense.title,
        amount: String(editingExpense.amount),
        category: editingExpense.category,
        date: editingExpense.date,
        recurring: Boolean(editingExpense.recurring),
      });
    } else {
      reset();
    }
  }, [editingExpense, setAllValues, reset]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (editingExpense) {
      onUpdate(editingExpense.id, {
        ...values,
        title: values.title.trim(),
      });
    } else {
      onAdd({
        ...values,
        title: values.title.trim(),
      });
    }
    reset();
  };

  return (
    <form className="card expense-form" onSubmit={handleSubmit} noValidate>
      <div className="card-heading">
        <h2>{editingExpense ? 'Edit Expense' : 'Add New Expense'}</h2>
        <span className="hook-tag">useFormInput()</span>
      </div>

      <div className="field">
        <label htmlFor="exp-title">Expense Title</label>
        <input
          id="exp-title"
          name="title"
          type="text"
          value={values.title}
          onChange={handleChange}
          placeholder="e.g., Electricity Bill"
        />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </div>

      <div className="two-col">
        <div className="field">
          <label htmlFor="exp-amount">Amount (₹)</label>
          <input
            id="exp-amount"
            name="amount"
            type="number"
            min="1"
            step="0.01"
            value={values.amount}
            onChange={handleChange}
            placeholder="500"
          />
          {errors.amount && <span className="field-error">{errors.amount}</span>}
        </div>

        <div className="field">
          <label htmlFor="exp-date">Date</label>
          <input
            id="exp-date"
            name="date"
            type="date"
            value={values.date}
            onChange={handleChange}
          />
          {errors.date && <span className="field-error">{errors.date}</span>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="exp-cat">Category</label>
        <select
          id="exp-cat"
          name="category"
          value={values.category}
          onChange={handleChange}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <label className="checkbox-row">
        <input
          name="recurring"
          type="checkbox"
          checked={values.recurring}
          onChange={handleChange}
        />
        <span>Mark as monthly recurring expense reminder</span>
      </label>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingExpense ? 'Update Expense' : '+ Record Expense'}
        </button>
        {editingExpense && (
          <button type="button" className="btn btn-outline" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
