import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children, element }) {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children || element || null;
}

export default ProtectedRoute;
