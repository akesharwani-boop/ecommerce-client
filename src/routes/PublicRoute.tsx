import { Navigate, Outlet } from 'react-router-dom';
import { isAuthenticated } from '@/utils/guards';

export const PublicRoute = () => {
  return isAuthenticated() ? <Navigate to="/" replace /> : <Outlet />;
};