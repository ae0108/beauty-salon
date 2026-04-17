import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, role = 'user' }) => {
  const { isAuthenticated, userRole } = useSelector((state) => state.auth);

  if (!isAuthenticated || (role === 'admin' && userRole !== 'admin')) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;