import { CATEGORY_COLORS, formatCurrency } from '../utils/constants.js';

export default function ExpenseItem({ expense, onToggleMark, onEdit, onDelete }) {
  const accent = CATEGORY_COLORS[expense.category] || '#64748b';

  return (
    <li className={`expense-item ${expense.marked ? 'is-marked' : ''}`}>
      <div className="exp-accent" style={{ background: accent }} />
      <div className="exp-main">
        <div className="exp-title-row">
          <strong>{expense.title}</strong>
          {expense.recurring && <span className="pill-recurring">Recurring</span>}
          {expense.marked && <span className="pill-marked">★ Flagged</span>}
        </div>
        <div className="exp-meta">
          <span>{expense.category}</span>
          <span>&bull;</span>
          <span>{expense.date}</span>
        </div>
      </div>

      <div className="exp-amount">{formatCurrency(expense.amount)}</div>

      <div className="exp-actions">
        <button
          type="button"
          className="btn-icon"
          onClick={() => onToggleMark(expense.id)}
          title={expense.marked ? 'Unflag expense' : 'Flag expense'}
          aria-label={expense.marked ? 'Unflag expense' : 'Flag expense'}
        >
          {expense.marked ? '★' : '☆'}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline"
          onClick={() => onEdit(expense)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(expense.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
