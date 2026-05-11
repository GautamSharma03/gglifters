import { Navigate, useLocation } from 'react-router-dom';
import { getStoredAdmin } from '../services/auth';

function ProtectedRoute({ children }) {
  const location = useLocation();
  const admin = getStoredAdmin();

  if (!admin?.token) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;
