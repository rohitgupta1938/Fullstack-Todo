import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { RootState, AppDispatch } from '@/store/store';
import { setUser, setTokens, setError, setLoading, logout } from '@/store/slices/authSlice';
import { apiClient } from '@/lib/api';
import { AUTH_ENDPOINTS, STORAGE_KEYS } from '@/lib/constants';
import { User, AuthResponse } from '@/lib/types';

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    // Load auth from localStorage on mount
    const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
    const userStr = localStorage.getItem(STORAGE_KEYS.USER);

    if (token && refreshToken && userStr) {
      const user = JSON.parse(userStr);
      dispatch(setUser(user));
      dispatch(setTokens({ accessToken: token, refreshToken }));
    }
  }, [dispatch]);

  const register = async (email: string, password: string, name: string) => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const response = await apiClient.post<AuthResponse>(AUTH_ENDPOINTS.REGISTER, {
        email,
        password,
        name,
      });

      if (!response.success || !response.data) {
        throw new Error(response.error || 'Registration failed');
      }

      const { user, accessToken, refreshToken } = response.data;
      dispatch(setUser(user));
      dispatch(setTokens({ accessToken, refreshToken }));
      
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      apiClient.setToken(accessToken);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);

      return { success: true };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Registration failed';
      dispatch(setError(message));
      return { success: false, error: message };
    } finally {
      dispatch(setLoading(false));
    }
  };

  const login = async (email: string, password: string) => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const response = await apiClient.post<AuthResponse>(AUTH_ENDPOINTS.LOGIN, {
        email,
        password,
      });

      if (!response.success || !response.data) {
        throw new Error(response.error || 'Login failed');
      }

      const { user, accessToken, refreshToken } = response.data;
      dispatch(setUser(user));
      dispatch(setTokens({ accessToken, refreshToken }));
      
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      apiClient.setToken(accessToken);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);

      return { success: true };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed';
      dispatch(setError(message));
      return { success: false, error: message };
    } finally {
      dispatch(setLoading(false));
    }
  };

  const logoutUser = () => {
    dispatch(logout());
    apiClient.clearToken();
  };

  return {
    ...auth,
    register,
    login,
    logout: logoutUser,
    isAuthenticated: !!auth.user && !!auth.accessToken,
  };
}
