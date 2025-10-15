// Archivo: src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; 
import { CartProvider } from './context/CartContext.jsx'; 
import App from './App.jsx';
import './index.css';

// -----------------------------------------------------------------------
// Lógica para determinar el basename (SOLUCIÓN A LOS ERRORES DE HOSTEADO Y LOCAL)
// -----------------------------------------------------------------------

// Si la variable de ambiente VITE_PUBLIC_BASE existe, la usamos (para hosting).
// Si no existe (estamos en local), usamos la raíz '/'.
const base = '/papa';
// par la versión local import.meta.env.VITE_PUBLIC_BASE || '/';
// para la versión WEB '/papa';

// -----------------------------------------------------------------------

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* En Local: 'base' es '/' -> Funciona en http://localhost:5173/
        En Build: 'base' es '/papa' -> Funciona en /papa/
    */}
    <BrowserRouter basename={base}> 
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
