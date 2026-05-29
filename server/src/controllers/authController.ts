import { Response } from 'express';
import { z } from 'zod';
import { User } from '../models/User.js';
import { comparePasswords } from '../utils/password.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.js';
import { sendSuccess, sendError } from '../utils/responses.js';
import { AuthRequest } from '../middleware/auth.js';

const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required'),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

export async function register(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { email, password, name } = registerSchema.parse(req.body);

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      sendError(res, 'Email already registered', 400);
      return;
    }

    const user = new User({ email, password, name });
    await user.save();

    const payload = { userId: user._id.toString(), email: user.email };
    const accessToken = generateAccessToken(
      payload,
      process.env.JWT_SECRET || 'your-secret-key-change-in-production'
    );
    const refreshToken = generateRefreshToken(
      payload,
      process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-change-in-production'
    );

    sendSuccess(
      res,
      {
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
        },
        accessToken,
        refreshToken,
      },
      'User registered successfully',
      201
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      sendError(res, error.errors[0].message, 400);
    } else if (error instanceof Error) {
      sendError(res, error.message, 400);
    } else {
      sendError(res, 'Registration failed', 500);
    }
  }
}

export async function login(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      sendError(res, 'Invalid credentials', 401);
      return;
    }

    const isPasswordValid = await comparePasswords(password, user.password);
    if (!isPasswordValid) {
      sendError(res, 'Invalid credentials', 401);
      return;
    }

    const payload = { userId: user._id.toString(), email: user.email };
    const accessToken = generateAccessToken(
      payload,
      process.env.JWT_SECRET || 'your-secret-key-change-in-production'
    );
    const refreshToken = generateRefreshToken(
      payload,
      process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-change-in-production'
    );

    sendSuccess(
      res,
      {
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
        },
        accessToken,
        refreshToken,
      },
      'Login successful'
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      sendError(res, error.errors[0].message, 400);
    } else if (error instanceof Error) {
      sendError(res, error.message, 400);
    } else {
      sendError(res, 'Login failed', 500);
    }
  }
}

export async function refreshAccessToken(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      sendError(res, 'Refresh token is required', 400);
      return;
    }

    const payload = verifyRefreshToken(
      refreshToken,
      process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-change-in-production'
    );

    const user = await User.findById(payload.userId);
    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }

    const newPayload = { userId: user._id.toString(), email: user.email };
    const accessToken = generateAccessToken(
      newPayload,
      process.env.JWT_SECRET || 'your-secret-key-change-in-production'
    );

    sendSuccess(
      res,
      { accessToken },
      'Token refreshed successfully'
    );
  } catch (error) {
    if (error instanceof Error && error.message === 'jwt expired') {
      sendError(res, 'Refresh token expired', 401);
    } else {
      sendError(res, 'Invalid refresh token', 401);
    }
  }
}
