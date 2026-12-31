export const ACTIONS = {
  ADD_TASK: 'ADD_TASK',
  TOGGLE_TASK: 'TOGGLE_TASK',
  EDIT_TASK: 'EDIT_TASK',
  DELETE_TASK: 'DELETE_TASK',
  CLEAR_ALL_TASKS: 'CLEAR_ALL_TASKS',
  SET_FILTER: 'SET_FILTER',
};

export const initialState = {
  filter: 'all',
  tasks: [
    {
      id: 't-1',
      title: 'Review React Context API architecture',
      priority: 'high',
      completed: true,
      createdAt: '2026-12-30',
    },
    {
      id: 't-2',
      title: 'Implement useReducer switch cases for CRUD actions',
      priority: 'high',
      completed: false,
      createdAt: '2026-12-31',
    },
    {
      id: 't-3',
      title: 'Polish responsive styling for mobile and tablet',
      priority: 'medium',
      completed: false,
      createdAt: '2026-12-31',
    },
    {
      id: 't-4',
      title: 'Prepare screenshots and ZIP submission package',
      priority: 'low',
      completed: false,
      createdAt: '2026-12-31',
    },
  ],
};

export function taskReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_TASK: {
      const title = action.payload.title.trim();
      if (!title) return state;
      const newTask = {
        id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title,
        priority: action.payload.priority || 'medium',
        completed: false,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      return {
        ...state,
        tasks: [newTask, ...state.tasks],
      };
    }

    case ACTIONS.TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        ),
      };

    case ACTIONS.EDIT_TASK: {
      const trimmed = action.payload.title.trim();
      if (!trimmed) return state;
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? {
                ...task,
                title: trimmed,
                priority: action.payload.priority || task.priority,
              }
            : task
        ),
      };
    }

    case ACTIONS.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case ACTIONS.CLEAR_ALL_TASKS:
      return {
        ...state,
        tasks: [],
      };

    case ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
  }
}
