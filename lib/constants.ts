export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const AUTH_ENDPOINTS = {
  REGISTER: `${API_BASE_URL}/auth/register`,
  LOGIN: `${API_BASE_URL}/auth/login`,
  REFRESH: `${API_BASE_URL}/auth/refresh`,
} as const;

export const TODO_ENDPOINTS = {
  GET_ALL: `${API_BASE_URL}/todos`,
  CREATE: `${API_BASE_URL}/todos`,
  UPDATE: (id: string) => `${API_BASE_URL}/todos/${id}`,
  DELETE: (id: string) => `${API_BASE_URL}/todos/${id}`,
  TOGGLE: (id: string) => `${API_BASE_URL}/todos/${id}/toggle`,
} as const;

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER: 'user',
} as const;

export const TOKEN_EXPIRATION_TIME = 15 * 60 * 1000; // 15 minutes in milliseconds
