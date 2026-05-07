import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ApiResponse } from '../types/task';

export const validateBody =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const errors = (result.error as ZodError).errors.map(e => e.message);
      const response: ApiResponse = {
        success: false,
        error: 'Validation failed',
        message: errors.join('; '),
      };
      res.status(400).json(response);
      return;
    }
    req.body = result.data;
    next();
  };
