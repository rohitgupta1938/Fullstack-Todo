import { Types } from 'mongoose';

export interface User {
  id: Types.ObjectId;
  email: string;
  name: string;
}

export interface Todo {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TokenPayload {
  userId: string;
  email: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}
