import { formatCurrency } from '../utils/constants.js';

export default function Summary({ filteredTotal, overallTotal, count, recurringCount, monthlySummary }) {
  const avg = count > 0 ? filteredTotal / count : 0;

  return (
    <section className="summary-grid" aria-label="Expense Summary">
      <div className="kpi-card kpi-primary">
        <span>Filtered Spending</span>
        <strong>{formatCurrency(filteredTotal)}</strong>
        <small>{count} expense{count === 1 ? '' : 's'} shown</small>
      </div>

      <div className="kpi-card">
        <span>All-Time Saved</span>
        <strong>{formatCurrency(overallTotal)}</strong>
        <small>Synced to localStorage</small>
      </div>

      <div className="kpi-card">
        <span>Average Entry</span>
        <strong>{formatCurrency(avg)}</strong>
        <small>{recurringCount} recurring reminder{recurringCount === 1 ? '' : 's'}</small>
      </div>

      <div className="kpi-card">
        <span>Monthly Totals</span>
        <div className="monthly-mini">
          {monthlySummary.length === 0 ? (
            <small>No data</small>
          ) : (
            monthlySummary.slice(0, 2).map((m) => (
              <div key={m.month} className="month-row">
                <span>{m.month}</span>
                <strong>{formatCurrency(m.total)}</strong>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
