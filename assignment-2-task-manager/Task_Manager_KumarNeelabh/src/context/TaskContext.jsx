import { createContext, useContext, useReducer } from 'react';
import { initialState, taskReducer, ACTIONS } from './taskReducer.js';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const value = {
    tasks: state.tasks,
    filter: state.filter,
    dispatch,
    ACTIONS,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used inside a TaskProvider');
  }
  return context;
}
