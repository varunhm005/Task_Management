import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types/task';

export const notFoundHandler = (_req: Request, res: Response): void => {
  const response: ApiResponse = {
    success: false,
    error: 'Not Found',
    message: 'The requested resource does not exist',
  };
  res.status(404).json(response);
};

export const globalErrorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error('[Error]', err.message, err.stack);
  const response: ApiResponse = {
    success: false,
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'production' ? 'An unexpected error occurred' : err.message,
  };
  res.status(500).json(response);
};
