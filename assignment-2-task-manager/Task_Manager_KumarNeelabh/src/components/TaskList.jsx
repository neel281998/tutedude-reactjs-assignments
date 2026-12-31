import { useTasks } from '../context/TaskContext.jsx';
import TaskItem from './TaskItem.jsx';

export default function TaskList() {
  const { tasks, filter } = useTasks();

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">🗂️</div>
        <h3>No tasks yet</h3>
        <p>Add your first task above to start tracking your progress.</p>
      </div>
    );
  }

  if (visibleTasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">✨</div>
        <h3>No {filter} tasks</h3>
        <p>Switch filter tabs above to view other tasks.</p>
      </div>
    );
  }

  return (
    <ul className="task-list" aria-label="Task List">
      {visibleTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
