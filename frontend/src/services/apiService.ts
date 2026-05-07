import { Task, CreateTaskDto, UpdateTaskDto, ApiResponse } from '../types/task';

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api';
const DELETE_SECRET = import.meta.env.VITE_DELETE_SECRET ?? 'x-delete-secret-2024';

async function request<T>(path: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data: ApiResponse<T> = await res.json();
  if (!res.ok) throw new Error(data.message ?? data.error ?? 'Request failed');
  return data;
}

export const apiService = {
  getTasks: () => request<Task[]>('/tasks'),

  getTask: (id: string) => request<Task>(`/tasks/${id}`),

  createTask: (dto: CreateTaskDto) =>
    request<Task>('/tasks', { method: 'POST', body: JSON.stringify(dto) }),

  updateTask: (id: string, dto: UpdateTaskDto) =>
    request<Task>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(dto) }),

  deleteTask: (id: string) =>
    request<void>(`/tasks/${id}`, {
      method: 'DELETE',
      headers: { 'x-delete-secret': DELETE_SECRET },
    }),
};
