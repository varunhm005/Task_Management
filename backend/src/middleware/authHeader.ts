import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types/task';

const DELETE_SECRET = process.env.DELETE_SECRET ?? 'x-delete-secret-2024';

export const requireDeleteHeader = (req: Request, res: Response, next: NextFunction): void => {
  const header = req.headers['x-delete-secret'];
  if (!header || header !== DELETE_SECRET) {
    const response: ApiResponse = {
      success: false,
      error: 'Forbidden',
      message: 'Missing or invalid x-delete-secret header',
    };
    res.status(403).json(response);
    return;
  }
  next();
};
