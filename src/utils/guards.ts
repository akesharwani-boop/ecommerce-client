import { tokenService } from '@/services/token.service';

export const isAuthenticated = (): boolean => {
  return !!tokenService.getAccessToken();
};