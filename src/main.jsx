// Archivo: src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; 
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './context/AuthContext.jsx';
import { CartProvider } from './context/CartContext.jsx'; 
import { CatalogProvider } from './context/CatalogContext.jsx';
import App from './App.jsx';
import GlobalStyles from './styles/GlobalStyles.js';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';

// -----------------------------------------------------------------------
// Lógica para determinar el basename (SOLUCIÓN A LOS ERRORES DE HOSTEADO Y LOCAL)
// -----------------------------------------------------------------------

// Si la variable de ambiente VITE_PUBLIC_BASE existe, la usamos (para hosting).
// Si no existe (estamos en local), usamos la raíz '/'.
const base = import.meta.env.VITE_PUBLIC_BASE || '/';

// -----------------------------------------------------------------------

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* En Local: 'base' es '/' -> Funciona en http://localhost:5173/
        En Build: 'base' es '/papa' -> Funciona en /papa/
    */}
    <BrowserRouter basename={base}> 
      <HelmetProvider>
        <AuthProvider>
          <CartProvider>
            <CatalogProvider>
              <GlobalStyles />
              <App />
            </CatalogProvider>
          </CartProvider>
        </AuthProvider>
      </HelmetProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
