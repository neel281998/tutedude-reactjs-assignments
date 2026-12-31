import { useTasks } from '../context/TaskContext.jsx';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
];

export default function TaskSummary() {
  const { tasks, filter, dispatch, ACTIONS } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <section className="summary-section" aria-label="Task Summary">
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-num">{total}</span>
          <span className="stat-lbl">Total Tasks</span>
        </div>
        <div className="stat-card stat-completed">
          <span className="stat-num">{completed}</span>
          <span className="stat-lbl">Completed</span>
        </div>
        <div className="stat-card stat-pending">
          <span className="stat-num">{pending}</span>
          <span className="stat-lbl">Remaining</span>
        </div>
      </div>

      <div className="progress-wrap">
        <div className="progress-meta">
          <span>Completion Progress</span>
          <strong>{percent}%</strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div className="toolbar">
        <div className="filter-group" role="group" aria-label="Filter tasks">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`filter-btn ${filter === item.id ? 'active' : ''}`}
              onClick={() => dispatch({ type: ACTIONS.SET_FILTER, payload: item.id })}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn btn-danger-outline"
          disabled={total === 0}
          onClick={() => dispatch({ type: ACTIONS.CLEAR_ALL_TASKS })}
        >
          Clear All Tasks
        </button>
      </div>
    </section>
  );
}
