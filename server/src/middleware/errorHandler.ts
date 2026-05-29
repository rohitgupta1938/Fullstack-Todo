import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/responses.js';

export interface ApiError extends Error {
  statusCode?: number;
}

export function errorHandler(
  error: ApiError,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error('Error:', error);

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal server error';

  sendError(res, message, statusCode);
}

export function notFoundHandler(req: Request, res: Response): void {
  sendError(res, 'Route not found', 404);
}
