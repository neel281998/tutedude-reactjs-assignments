import ExpenseItem from './ExpenseItem.jsx';

export default function ExpenseList({ expenses, onToggleMark, onEdit, onDelete, onResetDemo }) {
  return (
    <section className="card list-card" aria-label="Expense List">
      <div className="card-heading">
        <h3>Expense History ({expenses.length})</h3>
        <button type="button" className="btn-link" onClick={onResetDemo}>
          Restore Sample Data
        </button>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-box">
          <p>No expenses match your current filters.</p>
        </div>
      ) : (
        <ul className="expense-list">
          {expenses.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onToggleMark={onToggleMark}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
