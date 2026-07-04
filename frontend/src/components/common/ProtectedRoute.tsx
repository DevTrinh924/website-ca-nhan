// frontend/src/components/common/ProtectedRoute.tsx
import { Navigate, useLocation } from 'react-router-dom';
import AccountApi from '../../services/ClientServer';

interface ProtectedRouteProps {
  children: React.ReactNode;
  adminOnly?: boolean;
  requireAuth?: boolean;
}

const ProtectedRoute = ({ children, adminOnly = false, requireAuth = true }: ProtectedRouteProps) => {
  const location = useLocation();
  
  const isAuthenticated = AccountApi.isAuthenticated();
  const isAdmin = AccountApi.isAdmin();
  const user = AccountApi.getCurrentUserFromStorage();

  console.log("[ProtectedRoute] User:", user);
  console.log("[ProtectedRoute] isAuthenticated:", isAuthenticated);
  console.log("[ProtectedRoute] isAdmin:", isAdmin);

  if (requireAuth) {
    if (!isAuthenticated || !user) {
      return <Navigate to="/" state={{ from: location }} replace />;
    }

    if (adminOnly && !isAdmin) {
      return <Navigate to="/login" replace />;
    }
  } else {
    // Nếu route không yêu cầu auth nhưng user đã đăng nhập
    if (isAuthenticated && user) {
      return <Navigate to={isAdmin ? '/admin' : '/'} replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;