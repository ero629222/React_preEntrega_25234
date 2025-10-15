import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ isAuthenticated, children }) {
  // Si no está autenticado, redirige a la página de login.
  if (!isAuthenticated) {
    // Navigate reemplaza la entrada en el historial, impidiendo volver atrás con la flecha.
    return <Navigate to="/login" replace />; 
  }
  // Si está autenticado, renderiza el componente hijo (Dashboard o Checkout).
  return children;
}

export default ProtectedRoute;
