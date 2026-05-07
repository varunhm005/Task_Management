import { Router, Request, Response } from 'express';
import { taskService } from '../services/taskService';
import { validateBody } from '../middleware/validateRequest';
import { requireDeleteHeader } from '../middleware/authHeader';
import { createTaskSchema, updateTaskSchema } from '../validators/taskValidator';
import { ApiResponse, Task } from '../types/task';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  const tasks = taskService.getAll();
  const response: ApiResponse<Task[]> = { success: true, data: tasks };
  res.json(response);
});

router.get('/:id', (req: Request, res: Response) => {
  const task = taskService.getById(req.params.id);
  if (!task) {
    const response: ApiResponse = { success: false, error: 'Not Found', message: 'Task not found' };
    res.status(404).json(response);
    return;
  }
  const response: ApiResponse<Task> = { success: true, data: task };
  res.json(response);
});

router.post('/', validateBody(createTaskSchema), (req: Request, res: Response) => {
  const task = taskService.create(req.body);
  const response: ApiResponse<Task> = { success: true, data: task, message: 'Task created successfully' };
  res.status(201).json(response);
});

router.patch('/:id', validateBody(updateTaskSchema), (req: Request, res: Response) => {
  const task = taskService.update(req.params.id, req.body);
  if (!task) {
    const response: ApiResponse = { success: false, error: 'Not Found', message: 'Task not found' };
    res.status(404).json(response);
    return;
  }
  const response: ApiResponse<Task> = { success: true, data: task, message: 'Task updated successfully' };
  res.json(response);
});

router.delete('/:id', requireDeleteHeader, (req: Request, res: Response) => {
  const deleted = taskService.delete(req.params.id);
  if (!deleted) {
    const response: ApiResponse = { success: false, error: 'Not Found', message: 'Task not found' };
    res.status(404).json(response);
    return;
  }
  const response: ApiResponse = { success: true, message: 'Task deleted successfully' };
  res.json(response);
});

export default router;
