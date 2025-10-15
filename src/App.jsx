import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import ProductList from './components/Products/ProductList';
import ProductDetail from './components/Products/ProductDetail';
import Cart from './components/Cart/Cart';
import Login from './components/Auth/Login';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// Componentes simples para las rutas protegidas
const Dashboard = () => <h1>Panel de Usuario - ¡Ruta Protegida!</h1>;
const Checkout = () => <h1>Checkout - ¡Procesando Pago!</h1>;

function App() {
  // Simulación de autenticación (Requerimiento #4)
  // Cambia a 'false' para probar la ruta protegida
  const [isAuthenticated, setIsAuthenticated] = useState(false); 

  const handleLogin = (status) => {
    setIsAuthenticated(status);
  };

  return (
    <Layout isAuthenticated={isAuthenticated} onLogout={() => handleLogin(false)}>
      <Routes>
        {/* Rutas principales (Requerimiento #3) */}
        <Route path="/" element={<ProductList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login onLogin={() => handleLogin(true)} />} />
        
        {/* Ruta Dinámica (Requerimiento #4) */}
        <Route path="/product/:productId" element={<ProductDetail />} />
        
        {/* Rutas Protegidas (Requerimiento #4) */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/checkout" 
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Checkout />
            </ProtectedRoute>
          } 
        />
        
        {/* Manejo de rutas no encontradas */}
        <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
      </Routes>
    </Layout>
  );
}

export default App;
