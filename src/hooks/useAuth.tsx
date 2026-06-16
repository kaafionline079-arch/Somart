import { useCallback, useEffect, useState } from 'react';
import type { User } from '@/lib/auth';
import * as authApi from '@/lib/auth';

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: false,
    isAuthenticated: false,
    error: null,
  });

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setState((prev) => ({
          ...prev,
          user: JSON.parse(savedUser),
          isAuthenticated: true,
        }));
      } catch (err) {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const register = useCallback(async (email: string, password: string, fullName?: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await authApi.register(email, password, fullName);
      const user = response.user;
      localStorage.setItem('user', JSON.stringify(user));
      setState({
        user,
        isLoading: false,
        isAuthenticated: true,
        error: null,
      });
      return user;
    } catch (err: any) {
      const error = err.message || 'Registration failed';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error,
      }));
      throw new Error(error);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await authApi.login(email, password);
      const user = response.user;
      localStorage.setItem('user', JSON.stringify(user));
      setState({
        user,
        isLoading: false,
        isAuthenticated: true,
        error: null,
      });
      return user;
    } catch (err: any) {
      const error = err.message || 'Login failed';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error,
      }));
      throw new Error(error);
    }
  }, []);

  const logout = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      await authApi.logout();
      localStorage.removeItem('user');
      setState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
        error: null,
      });
    } catch (err: any) {
      const error = err.message || 'Logout failed';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error,
      }));
      throw new Error(error);
    }
  }, []);

  return {
    ...state,
    register,
    login,
    logout,
  };
};

export default useAuth;