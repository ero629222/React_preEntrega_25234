import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

function Header({ isAuthenticated, onLogout }) {
  const { cart } = useCart();
  // Calcula el total de productos en el carrito para mostrar en el Navbar
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0); 

  return (
    <header style={{ backgroundColor: '#333', color: 'white', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1 style={{ margin: 0 }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Mi eCommerce</Link>
      </h1>
      
      <nav>
        <Link to="/" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>Productos</Link>
        <Link to="/cart" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>
          🛒 Carrito ({cartItemCount})
        </Link>
        
        {isAuthenticated ? (
          <>
            <Link to="/dashboard" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>Panel</Link>
            <button onClick={onLogout} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '16px' }}>
              Cerrar Sesión
            </button>
          </>
        ) : (
          <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Iniciar Sesión</Link>
        )}
      </nav>
    </header>
  );
}

export default Header;