import { z } from 'zod';

export const prioritySchema = z.enum(['low', 'medium', 'high']);
export const statusSchema = z.enum(['todo', 'in-progress', 'done']);

export const createTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be under 200 characters').trim(),
  description: z.string().max(1000, 'Description must be under 1000 characters').trim().optional(),
  priority: prioritySchema,
  status: statusSchema.optional(),
});

export const updateTaskSchema = createTaskSchema.partial().refine(
  data => Object.values(data).some(v => v !== undefined),
  { message: 'At least one field is required' }
);

export type CreateTaskFormData = z.infer<typeof createTaskSchema>;
export type UpdateTaskFormData = z.infer<typeof updateTaskSchema>;
