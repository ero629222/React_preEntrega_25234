import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

function Cart() {
  const { cart } = useCart(); // Obtener el estado del carrito (Requerimiento #1)

  // Cálculo del total
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div>
        <h1>Tu Carrito está Vacío 😔</h1>
        <Link to="/">Volver a la tienda</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Carrito de Compras</h1>
      {cart.map(item => (
        <div key={item.id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <img src={item.image} alt={item.title} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
            <div>
              <h4>{item.title}</h4>
              <p>Precio Unitario: ${item.price.toFixed(2)}</p>
            </div>
          </div>
          <p>Cantidad: **{item.quantity}**</p>
          <p>Subtotal: **${(item.price * item.quantity).toFixed(2)}**</p>
        </div>
      ))}
      <h2 style={{ textAlign: 'right', marginTop: '20px' }}>Total a Pagar: ${total.toFixed(2)}</h2>
      
      {/* Enlace a ruta protegida */}
      <Link to="/checkout">
        <button style={{ padding: '15px 30px', backgroundColor: 'green', color: 'white', border: 'none', cursor: 'pointer', fontSize: '18px', display: 'block', marginLeft: 'auto' }}>
          Proceder al Checkout (Ruta Protegida)
        </button>
      </Link>
    </div>
  );
}

export default Cart;