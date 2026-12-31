import { TaskProvider } from './context/TaskContext.jsx';
import TaskInput from './components/TaskInput.jsx';
import TaskSummary from './components/TaskSummary.jsx';
import TaskList from './components/TaskList.jsx';

export default function App() {
  return (
    <TaskProvider>
      <div className="page-wrapper">
        <main className="app-container">
          <header className="app-header">
            <h1>Task Manager</h1>
            <p className="subtitle">Keep track of your daily tasks and mark progress as you go.</p>
          </header>

          <TaskInput />
          <TaskSummary />
          <TaskList />

          <footer className="app-footer">
            Task Manager &middot; React Assignment 2
          </footer>
        </main>
      </div>
    </TaskProvider>
  );
}
