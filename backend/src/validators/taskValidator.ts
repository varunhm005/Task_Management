import { z } from 'zod';

export const prioritySchema = z.enum(['low', 'medium', 'high']);
export const statusSchema = z.enum(['todo', 'in-progress', 'done']);

export const createTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be under 200 characters').trim(),
  description: z.string().max(1000, 'Description must be under 1000 characters').trim().optional().default(''),
  priority: prioritySchema,
  status: statusSchema.optional().default('todo'),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200).trim().optional(),
  description: z.string().max(1000).trim().optional(),
  priority: prioritySchema.optional(),
  status: statusSchema.optional(),
}).refine(data => Object.keys(data).length > 0, {
  message: 'At least one field must be provided for update',
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
