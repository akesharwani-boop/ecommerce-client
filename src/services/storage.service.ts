import { tokenService } from './token.service';

export const clearStorage = () => {
  tokenService.clear();
};