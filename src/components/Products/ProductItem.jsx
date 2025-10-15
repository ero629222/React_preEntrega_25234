import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext'; 

function ProductItem({ product }) {
  const { addToCart } = useCart();

  // Evento de clic (Requerimiento #1)
  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.title} añadido al carrito.`);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
      <img src={product.image} alt={product.title} style={{ width: '100%', height: '150px', objectFit: 'contain', marginBottom: '10px' }} />
      <h3>{product.title}</h3>
      <p>Precio: **${product.price.toFixed(2)}**</p>
      
      {/* Navegación a Ruta Dinámica (Requerimiento #4) */}
      <Link to={`/product/${product.id}`} style={{ display: 'block', margin: '10px 0', color: 'blue' }}>
        Ver Detalle
      </Link>
      
      <button onClick={handleAddToCart} style={{ padding: '8px 15px', cursor: 'pointer' }}>
        Agregar al Carrito 🛒
      </button>
    </div>
  );
}

export default ProductItem;
