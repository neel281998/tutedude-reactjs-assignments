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
            <span className="eyebrow">Context API &amp; useReducer</span>
            <h1>Task Manager</h1>
            <p className="subtitle">
              Global state management powered strictly by React Context and <code>useReducer</code>.
            </p>
          </header>

          <TaskInput />
          <TaskSummary />
          <TaskList />

          <footer className="app-footer">
            Tutedude React.js Assignment 2 &bull; Kumar Neelabh
          </footer>
        </main>
      </div>
    </TaskProvider>
  );
}
