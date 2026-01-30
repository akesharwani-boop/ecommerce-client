import { useMutation } from '@tanstack/react-query';
import { authService } from './auth.service';
import { tokenService } from '@/services/token.service';
import type { LoginRequest, SignupRequest, AuthResponse } from '../types/auth.types';
import type { AxiosResponse } from 'axios';

export const useLogin = () => {
  return useMutation<AxiosResponse<AuthResponse>, Error, LoginRequest>({
    mutationFn: (data) => authService.login(data),
    onSuccess: (res) => {
      const { access_token, refresh_token } = res.data;
      tokenService.setTokens(access_token, refresh_token);
    },
  });
};

export const useSignup = () => {
  return useMutation<AxiosResponse<AuthResponse>, Error, SignupRequest>({
    mutationFn: (data) => authService.signup(data),
    onSuccess: (res) => {
      const { access_token, refresh_token } = res.data;
      tokenService.setTokens(access_token, refresh_token);
    },
  });
};