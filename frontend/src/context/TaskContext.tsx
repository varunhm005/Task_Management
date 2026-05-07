import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { Task, CreateTaskDto, UpdateTaskDto, FilterStatus, FilterPriority } from '../types/task';
import { apiService } from '../services/apiService';

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  filterStatus: FilterStatus;
  filterPriority: FilterPriority;
}

type TaskAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_FILTER_STATUS'; payload: FilterStatus }
  | { type: 'SET_FILTER_PRIORITY'; payload: FilterPriority };

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
  searchQuery: '',
  filterStatus: 'all',
  filterPriority: 'all',
};

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'SET_LOADING': return { ...state, loading: action.payload };
    case 'SET_ERROR': return { ...state, error: action.payload };
    case 'SET_TASKS': return { ...state, tasks: action.payload, loading: false };
    case 'ADD_TASK': return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK': return {
      ...state,
      tasks: state.tasks.map(t => t.id === action.payload.id ? action.payload : t),
    };
    case 'DELETE_TASK': return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };
    case 'SET_SEARCH': return { ...state, searchQuery: action.payload };
    case 'SET_FILTER_STATUS': return { ...state, filterStatus: action.payload };
    case 'SET_FILTER_PRIORITY': return { ...state, filterPriority: action.payload };
    default: return state;
  }
}

interface TaskContextValue {
  state: TaskState;
  filteredTasks: Task[];
  fetchTasks: () => Promise<void>;
  createTask: (dto: CreateTaskDto) => Promise<void>;
  updateTask: (id: string, dto: UpdateTaskDto) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  setSearch: (q: string) => void;
  setFilterStatus: (s: FilterStatus) => void;
  setFilterPriority: (p: FilterPriority) => void;
}

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const fetchTasks = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const res = await apiService.getTasks();
      dispatch({ type: 'SET_TASKS', payload: res.data ?? [] });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: (err as Error).message });
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const createTask = useCallback(async (dto: CreateTaskDto) => {
    const res = await apiService.createTask(dto);
    if (res.data) dispatch({ type: 'ADD_TASK', payload: res.data });
  }, []);

  const updateTask = useCallback(async (id: string, dto: UpdateTaskDto) => {
    const res = await apiService.updateTask(id, dto);
    if (res.data) dispatch({ type: 'UPDATE_TASK', payload: res.data });
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    await apiService.deleteTask(id);
    dispatch({ type: 'DELETE_TASK', payload: id });
  }, []);

  const setSearch = useCallback((q: string) => dispatch({ type: 'SET_SEARCH', payload: q }), []);
  const setFilterStatus = useCallback((s: FilterStatus) => dispatch({ type: 'SET_FILTER_STATUS', payload: s }), []);
  const setFilterPriority = useCallback((p: FilterPriority) => dispatch({ type: 'SET_FILTER_PRIORITY', payload: p }), []);

  const filteredTasks = useMemo(() => {
    const q = state.searchQuery.toLowerCase();
    return state.tasks.filter(task => {
      const matchesSearch = !q || task.title.toLowerCase().includes(q) || task.description.toLowerCase().includes(q);
      const matchesStatus = state.filterStatus === 'all' || task.status === state.filterStatus;
      const matchesPriority = state.filterPriority === 'all' || task.priority === state.filterPriority;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [state.tasks, state.searchQuery, state.filterStatus, state.filterPriority]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  return (
    <TaskContext.Provider value={{ state, filteredTasks, fetchTasks, createTask, updateTask, deleteTask, setSearch, setFilterStatus, setFilterPriority }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext(): TaskContextValue {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider');
  return ctx;
}
