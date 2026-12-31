import { Component } from 'react';

class ControlsBar extends Component {
  render() {
    const {
      total,
      passed,
      failed,
      average,
      filter,
      sortBy,
      showTracker,
      onFilterChange,
      onSortChange,
      onToggleTracker,
    } = this.props;

    return (
      <section className="controls-section">
        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-val">{total}</span>
            <span className="stat-lbl">Total Students</span>
          </div>
          <div className="stat-box stat-pass">
            <span className="stat-val">{passed}</span>
            <span className="stat-lbl">Passed</span>
          </div>
          <div className="stat-box stat-fail">
            <span className="stat-val">{failed}</span>
            <span className="stat-lbl">Failed</span>
          </div>
          <div className="stat-box stat-avg">
            <span className="stat-val">{average}%</span>
            <span className="stat-lbl">Class Average</span>
          </div>
        </div>

        <div className="card toolbar">
          <div className="filter-btns" role="group" aria-label="Filter students">
            {[
              { id: 'all', label: 'All' },
              { id: 'passed', label: 'Passed Only' },
              { id: 'failed', label: 'Failed Only' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter-btn ${filter === item.id ? 'active' : ''}`}
                onClick={() => onFilterChange(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="right-controls">
            <select
              aria-label="Sort students"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="sort-select"
            >
              <option value="default">Sort: Default</option>
              <option value="grade-desc">Grade: High → Low</option>
              <option value="grade-asc">Grade: Low → High</option>
              <option value="name-asc">Name: A → Z</option>
            </select>

            <button
              type="button"
              className="btn btn-outline"
              onClick={onToggleTracker}
            >
              {showTracker ? 'Unmount List' : 'Mount List'}
            </button>
          </div>
        </div>
      </section>
    );
  }
}

export default ControlsBar;
