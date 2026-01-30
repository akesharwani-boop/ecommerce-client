import { api } from '@/services/axios';
import type { LoginRequest, SignupRequest, AuthResponse } from '../types/auth.types';

class AuthService {
  login(data: LoginRequest) {
    return api.post<AuthResponse>('/auth/login', data);
  }

  signup(data: SignupRequest) {
    return api.post<AuthResponse>('/users', data);
  }

  refresh(refreshToken: string) {
    return api.post<{ access_token: string }>('/auth/refresh-token', {
      refreshToken,
    });
  }

  getProfile() {
    return api.get('/auth/profile');
  }
}

export const authService = new AuthService();