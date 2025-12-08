import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function AdminRoute({ children, redirectPath = '/login' }) {
  const { isAuthenticated, isAuthenticating, user } = useAuth();
  const location = useLocation();

  if (isAuthenticating) {
    return <p className="text-center">Validando sesión...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to={redirectPath} replace state={{ from: location }} />;
  }

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
}

export default AdminRoute;
