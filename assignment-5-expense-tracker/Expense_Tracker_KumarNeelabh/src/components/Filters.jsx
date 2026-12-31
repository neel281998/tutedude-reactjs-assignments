import { CATEGORIES } from '../utils/constants.js';

export default function Filters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  fromDate,
  onFromDateChange,
  toDate,
  onToDateChange,
  sortBy,
  onSortChange,
  onReset,
}) {
  return (
    <section className="card filters-card" aria-label="Expense Filters">
      <div className="card-heading">
        <h3>Filter &amp; Sort</h3>
        <button type="button" className="btn-link" onClick={onReset}>
          Reset Filters
        </button>
      </div>

      <div className="filters-grid">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search title or category..."
          aria-label="Search expenses"
        />

        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={fromDate}
          onChange={(e) => onFromDateChange(e.target.value)}
          aria-label="From date"
        />

        <input
          type="date"
          value={toDate}
          onChange={(e) => onToDateChange(e.target.value)}
          aria-label="To date"
        />

        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort expenses"
        >
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Amount: High → Low</option>
          <option value="amount-asc">Amount: Low → High</option>
          <option value="category">Category A → Z</option>
        </select>
      </div>
    </section>
  );
}
