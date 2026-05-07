import { v4 as uuidv4 } from 'uuid';
import { Task, CreateTaskDto, UpdateTaskDto } from '../types/task';

class TaskService {
  private tasks: Map<string, Task> = new Map();

  constructor() {
    // Seed with sample tasks
    const samples: CreateTaskDto[] = [
      { title: 'Set up CI/CD pipeline', description: 'Configure GitHub Actions for automated testing and deployment', priority: 'high', status: 'in-progress' },
      { title: 'Write unit tests', description: 'Cover all service layer functions with Jest', priority: 'medium', status: 'todo' },
      { title: 'Update API documentation', description: 'Document all endpoints with OpenAPI spec', priority: 'low', status: 'todo' },
      { title: 'Code review for PR #42', description: 'Review authentication middleware changes', priority: 'high', status: 'done' },
      { title: 'Fix login page bug', description: 'Users cannot log in with SSO on Safari', priority: 'high', status: 'in-progress' },
    ];
    samples.forEach(s => this.create(s));
  }

  getAll(): Task[] {
    return Array.from(this.tasks.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getById(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  create(dto: CreateTaskDto): Task {
    const now = new Date().toISOString();
    const task: Task = {
      id: uuidv4(),
      title: dto.title,
      description: dto.description ?? '',
      priority: dto.priority,
      status: dto.status ?? 'todo',
      createdAt: now,
      updatedAt: now,
    };
    this.tasks.set(task.id, task);
    return task;
  }

  update(id: string, dto: UpdateTaskDto): Task | undefined {
    const existing = this.tasks.get(id);
    if (!existing) return undefined;
    const updated: Task = {
      ...existing,
      ...dto,
      updatedAt: new Date().toISOString(),
    };
    this.tasks.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.tasks.delete(id);
  }
}

export const taskService = new TaskService();
