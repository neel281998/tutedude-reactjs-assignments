import { formatCurrency, CATEGORY_COLORS } from '../utils/constants.js';

export default function CategoryChart({ breakdown, total }) {
  return (
    <section className="card chart-card" aria-label="Category Breakdown Chart">
      <div className="card-heading">
        <h3>Spending by Category</h3>
        <span className="muted-sm">{breakdown.length} active</span>
      </div>

      {breakdown.length === 0 ? (
        <p className="muted-sm">No expenses in current filter range.</p>
      ) : (
        <div className="bars-list">
          {breakdown.map((item) => {
            const pct = total > 0 ? Math.round((item.total / total) * 100) : 0;
            const color = CATEGORY_COLORS[item.name] || '#64748b';
            return (
              <div key={item.name} className="bar-row">
                <div className="bar-meta">
                  <span className="bar-name">
                    <span className="dot" style={{ background: color }} />
                    {item.name}
                  </span>
                  <strong>
                    {formatCurrency(item.total)} ({pct}%)
                  </strong>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${pct}%`, background: color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
