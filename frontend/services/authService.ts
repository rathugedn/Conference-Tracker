import API from '../api/axios';
import { User } from '../types';

const normalizeUser = (userData: any, fallbackEmail: string): User => ({
  id: userData?._id || userData?.id || `user_${Date.now()}`,
  name: userData?.name || fallbackEmail.split('@')[0] || 'User',
  email: userData?.email || fallbackEmail,
  token: userData?.token,
});

export const authService = {
  async login(email: string, password: string): Promise<User> {
    try {
      const res = await API.post('/auth/login', { email, password });
      const token = res.data?.token;
      const user = normalizeUser(res.data?.user, email);
      if (token) {
        user.token = token;
        localStorage.setItem('token', token);
      }
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Unable to reach the authentication server';
      throw new Error(message);
    }
  },

  async register(name: string, email: string, password: string): Promise<User> {
    try {
      const res = await API.post('/auth/register', { name, email, password });
      const token = res.data?.token;
      const user = normalizeUser(res.data?.user, email);
      if (token) {
        user.token = token;
        localStorage.setItem('token', token);
      }
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Registration failed';
      throw new Error(message);
    }
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  },
};
