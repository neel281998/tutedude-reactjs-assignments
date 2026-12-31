import { useState } from 'react';

export default function Counter({ initial = 0, min = 0, max = 10 }) {
  const [count, setCount] = useState(initial);

  const increment = () => setCount((c) => Math.min(max, c + 1));
  const decrement = () => setCount((c) => Math.max(min, c - 1));
  const reset = () => setCount(initial);

  return (
    <div className="counter-card">
      <h3>Interactive Counter</h3>
      <p className="muted">
        Range enforced: <strong>{min}</strong> to <strong>{max}</strong>
      </p>
      <div className="counter-display" data-testid="counter-value">
        {count}
      </div>
      <div className="counter-actions">
        <button type="button" className="btn btn-outline" onClick={decrement} disabled={count <= min}>
          Decrement
        </button>
        <button type="button" className="btn btn-primary" onClick={increment} disabled={count >= max}>
          Increment
        </button>
        <button type="button" className="btn btn-outline" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}
