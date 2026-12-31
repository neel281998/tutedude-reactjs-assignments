import { useState } from 'react';
import { useTasks } from '../context/TaskContext.jsx';

export default function TaskInput() {
  const { dispatch, ACTIONS } = useTasks();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a task title before adding.');
      return;
    }
    dispatch({
      type: ACTIONS.ADD_TASK,
      payload: { title, priority },
    });
    setTitle('');
    setPriority('medium');
    setError('');
  };

  return (
    <form className="task-input-form" onSubmit={handleSubmit} noValidate>
      <div className="input-row">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          placeholder="What needs to get done today?"
          aria-label="New task title"
          className="task-text-input"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Task priority"
          className="priority-select"
        >
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>

        <button type="submit" className="btn btn-primary">
          + Add Task
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
