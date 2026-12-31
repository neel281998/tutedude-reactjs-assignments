import { useState } from 'react';
import { useTasks } from '../context/TaskContext.jsx';

export default function TaskItem({ task }) {
  const { dispatch, ACTIONS } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftPriority, setDraftPriority] = useState(task.priority);

  const handleSave = (e) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    dispatch({
      type: ACTIONS.EDIT_TASK,
      payload: { id: task.id, title: draftTitle, priority: draftPriority },
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setIsEditing(false);
  };

  return (
    <li className={`task-item ${task.completed ? 'is-completed' : ''}`}>
      <button
        type="button"
        className={`check-btn ${task.completed ? 'checked' : ''}`}
        onClick={() => dispatch({ type: ACTIONS.TOGGLE_TASK, payload: task.id })}
        aria-label={task.completed ? `Mark "${task.title}" incomplete` : `Mark "${task.title}" complete`}
      >
        {task.completed ? '✓' : ''}
      </button>

      {isEditing ? (
        <form className="edit-form" onSubmit={handleSave}>
          <input
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            className="edit-input"
            aria-label="Edit task title"
            autoFocus
          />
          <select
            value={draftPriority}
            onChange={(e) => setDraftPriority(e.target.value)}
            className="edit-select"
            aria-label="Edit task priority"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <div className="btn-group">
            <button type="submit" className="btn btn-sm btn-save">Save</button>
            <button type="button" className="btn btn-sm btn-cancel" onClick={handleCancel}>Cancel</button>
          </div>
        </form>
      ) : (
        <>
          <div className="task-content">
            <span className="task-title">{task.title}</span>
            <div className="task-meta">
              <span className={`priority-pill priority-${task.priority}`}>
                {task.priority}
              </span>
              <span className="task-date">{task.createdAt}</span>
              <span className="task-status">
                {task.completed ? 'Completed' : 'In Progress'}
              </span>
            </div>
          </div>

          <div className="btn-group">
            <button
              type="button"
              className="btn btn-sm btn-edit"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-sm btn-delete"
              onClick={() => dispatch({ type: ACTIONS.DELETE_TASK, payload: task.id })}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}
