const API_BASE_URL = 'http://localhost:5198/api';

export interface User {
  id: string;
  email: string;
  fullName?: string;
  avatar?: string;
  role: string;
  phone?: string;
  address?: string;
  bio?: string;
}

export interface AuthResponse {
  message: string;
  user: User;
}

async function apiCall<T>(
  endpoint: string,
  method: string = 'GET',
  body?: any
): Promise<T> {
  const options: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'API request failed');
  }

  return response.json();
}

export const register = async (
  email: string,
  password: string,
  fullName?: string
): Promise<AuthResponse> => {
  return apiCall('/auth/register', 'POST', {
    email,
    password,
    fullName,
  });
};

export const login = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  return apiCall('/auth/login', 'POST', {
    email,
    password,
  });
};

export const logout = async (): Promise<any> => {
  return apiCall('/auth/logout', 'POST');
};

export const getUser = async (id: string): Promise<User> => {
  return apiCall(`/auth/user/${id}`, 'GET');
};

export default { register, login, logout, getUser };