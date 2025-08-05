import React, { createContext, useReducer, ReactNode, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Task = {
  id: string;
  title: string;
  done: boolean;
};

type State = {
  tasks: Task[];
};

type Action =
  | { type: 'ADD_TASK'; payload: { title: string } }
  | { type: 'TOGGLE_TASK'; payload: { id: string } }
  | { type: 'DELETE_TASK'; payload: { id: string } }
  | { type: 'SET_TASKS'; payload: { tasks: Task[] } };

const initialState: State = {
  tasks: [],
};

function tasksReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_TASKS':
      return { tasks: action.payload.tasks };
    case 'ADD_TASK':
      const newTask: Task = {
        id: Date.now().toString(),
        title: action.payload.title,
        done: false,
      };
      return { tasks: [newTask, ...state.tasks] };
    case 'TOGGLE_TASK':
      return {
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? { ...task, done: !task.done } : task
        ),
      };
    case 'DELETE_TASK':
      return {
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
      };
    default:
      return state;
  }
}

const TasksContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});

const STORAGE_KEY = '@tasks';

export const TasksProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(tasksReducer, initialState);

  // Charger les tâches au lancement
  useEffect(() => {
    (async () => {
      try {
        const savedTasks = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedTasks) {
          dispatch({ type: 'SET_TASKS', payload: { tasks: JSON.parse(savedTasks) } });
        }
      } catch (e) {
        console.error('Erreur chargement tâches', e);
      }
    })();
  }, []);

  // Sauvegarder à chaque changement de tâches
  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
      } catch (e) {
        console.error('Erreur sauvegarde tâches', e);
      }
    })();
  }, [state.tasks]);

  return (
    <TasksContext.Provider value={{ state, dispatch }}>
      {children}
    </TasksContext.Provider>
  );
};

// Hook pour utiliser facilement le contexte
export const useTasks = () => useContext(TasksContext);
