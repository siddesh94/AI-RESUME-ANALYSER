import { Navigate } from 'react-router-dom';
import { useAppStore } from '../store/appstore';

interface PublicRouteProps {
  children: React.ReactNode;
}

/**
 * PublicRoute Component
 * Routes that are only accessible to unauthenticated users
 * Redirects to dashboard if user is already authenticated
 */
export const PublicRoute = ({ children }: PublicRouteProps) => {
  const token = useAppStore((state) => state.token);
  const user = useAppStore((state) => state.user);

  if (token && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};
