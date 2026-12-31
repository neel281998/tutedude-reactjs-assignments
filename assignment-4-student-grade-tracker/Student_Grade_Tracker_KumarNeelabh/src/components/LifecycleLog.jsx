import { Component } from 'react';

class LifecycleLog extends Component {
  render() {
    const { logs, onClear } = this.props;

    return (
      <aside className="card lifecycle-panel" aria-label="Class Component Lifecycle Log">
        <div className="lifecycle-header">
          <div>
            <h3>Lifecycle Event Log</h3>
            <p>Live events from <code>componentDidMount</code>, <code>componentDidUpdate</code> &amp; <code>componentWillUnmount</code></p>
          </div>
          <button type="button" className="btn btn-sm btn-outline" onClick={onClear}>
            Clear Log
          </button>
        </div>

        <ul className="log-list">
          {logs.length === 0 ? (
            <li className="log-empty">No lifecycle events recorded yet.</li>
          ) : (
            logs.map((entry) => (
              <li key={entry.id} className="log-item">
                <span className={`log-method method-${entry.method}`}>{entry.method}</span>
                <span className="log-msg">{entry.message}</span>
                <span className="log-time">{entry.time}</span>
              </li>
            ))
          )}
        </ul>
      </aside>
    );
  }
}

export default LifecycleLog;
