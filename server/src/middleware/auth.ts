import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt.js';
import { sendError } from '../utils/responses.js';

export interface AuthRequest extends Request {
  userId?: string;
  email?: string;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      sendError(res, 'No authorization token provided', 401);
      return;
    }

    const payload = verifyAccessToken(token, process.env.JWT_SECRET || 'your-secret-key-change-in-production');
    req.userId = payload.userId;
    req.email = payload.email;
    next();
  } catch (error) {
    if (error instanceof Error && error.message === 'jwt expired') {
      sendError(res, 'Token expired', 401);
    } else {
      sendError(res, 'Invalid token', 401);
    }
  }
}
