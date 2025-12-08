import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ToastContainer } from 'react-toastify';
import Layout from './components/Layout/Layout';
import ProductCatalog from './components/Products/ProductCatalog';
import ProductList from './components/Products/ProductList';
import ProductDetail from './components/Products/ProductDetail';
import Cart from './components/Cart/Cart';
import Login from './components/Auth/Login';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import AdminRoute from './components/Auth/AdminRoute';

const Dashboard = () => (
  <section className="glass-panel p-4 text-center">
    <Helmet>
      <title>Panel privado | LFC Store</title>
    </Helmet>
    <h1 className="h4 mb-3">Panel de usuario</h1>
    <p>Accediste a una ruta protegida gracias al sistema de autenticación.</p>
  </section>
);

const Checkout = () => (
  <section className="glass-panel p-4 text-center">
    <Helmet>
      <title>Checkout | LFC Store</title>
    </Helmet>
    <h1 className="h4 mb-3">Checkout en proceso</h1>
    <p>Simulá el flujo de pago o vuelve al carrito para editarlo.</p>
  </section>
);

function App() {
  return (
    <Layout>
      <Helmet>
        <title>LFC Store | Catálogo pastel</title>
        <meta name="description" content="Explorá productos, gestioná tu carrito y administra el stock con MockAPI." />
      </Helmet>
      <Routes>
        <Route path="/" element={<ProductCatalog />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/cart"
          element={(
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/admin"
          element={(
            <AdminRoute>
              <ProductList />
            </AdminRoute>
          )}
        />
        <Route
          path="/product/:productId"
          element={<ProductDetail />}
        />
        <Route
          path="/dashboard"
          element={(
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/checkout"
          element={(
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          )}
        />
        <Route path="*" element={<p>404 - Página no encontrada</p>} />
      </Routes>
      <ToastContainer position="bottom-right" autoClose={2000} pauseOnHover={false} />
    </Layout>
  );
}

export default App;
