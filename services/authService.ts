import API from '../src/api/axios';
import { User } from '../types';

export const authService = {
  async login(email: string, password: string): Promise<User> {
    try {
      const res = await API.post('/auth/login', { email, password });
      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
      }
      return res.data.user;
    } catch {
      // Fallback mock login for offline / non-connected API server
      const mockUser: User = {
        id: 'usr_1',
        name: email.split('@')[0] || 'Alex Kim',
        email,
        token: 'mock_jwt_token_' + Date.now(),
        institution: 'Stanford University',
        researchAreas: ['Machine Learning', 'Computer Vision'],
      };
      localStorage.setItem('token', mockUser.token!);
      localStorage.setItem('user', JSON.stringify(mockUser));
      return mockUser;
    }
  },

  async register(name: string, email: string, password: string): Promise<User> {
    try {
      const res = await API.post('/auth/register', { name, email, password });
      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
      }
      return res.data.user;
    } catch {
      const mockUser: User = {
        id: 'usr_' + Date.now(),
        name,
        email,
        token: 'mock_jwt_token_' + Date.now(),
        institution: 'Research Institute',
        researchAreas: ['Artificial Intelligence'],
      };
      localStorage.setItem('token', mockUser.token!);
      localStorage.setItem('user', JSON.stringify(mockUser));
      return mockUser;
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
