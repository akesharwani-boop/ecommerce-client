import { Navigate, Outlet } from 'react-router-dom';
import { isAuthenticated } from '@/utils/guards';

export const PrivateRoute = () => {
  return isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;
};