import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';

function Cart() {
  const { cart, decrementItem, addToCart, removeFromCart, clearCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="glass-panel p-4 text-center">
        <Helmet>
          <title>Carrito vacío | LFC Store</title>
        </Helmet>
        <h1 className="h4">Tu carrito está vacío 😔</h1>
        <p>Iniciá una búsqueda y empezá a sumar productos.</p>
        <Link className="btn btn-gradient" to="/">Ir al catálogo</Link>
      </div>
    );
  }

  return (
    <div className="glass-panel p-4">
      <Helmet>
        <title>Carrito | LFC Store</title>
        <meta name="description" content="Revisá los productos que vas a comprar en LFC Store." />
      </Helmet>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h1 className="h3 m-0">Tu Carrito</h1>
          <p className="text-secondary m-0">Gestioná cantidades, eliminá items o desistí de la compra.</p>
        </div>
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={clearCart}
          aria-label="Desistir y vaciar el carrito"
        >
          Desistir · Vaciar todo
        </button>
      </div>
      <div className="d-flex flex-column gap-3">
        {cart.map((item) => (
          <article key={item.id} className="d-flex flex-column flex-md-row align-items-center gap-3 border rounded-4 p-3" aria-label={`Producto ${item.title}`}>
            <div className="d-flex align-items-center gap-3 flex-grow-1 w-100">
              <img src={item.image} alt={item.title} width="80" height="80" style={{ objectFit: 'contain' }} />
              <div>
                <h2 className="h6 mb-1">{item.title}</h2>
                <p className="text-secondary small mb-1">Precio: ${Number(item.price).toFixed(2)}</p>
                <p className="text-secondary small mb-0">Subtotal: ${(Number(item.price) * item.quantity).toFixed(2)}</p>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2">
              <button type="button" className="btn btn-outline-dark btn-sm" aria-label={`Restar una unidad de ${item.title}`} onClick={() => decrementItem(item.id)}>
                <FiMinus aria-hidden="true" />
              </button>
              <span className="fw-semibold" aria-live="polite">{item.quantity}</span>
              <button type="button" className="btn btn-outline-dark btn-sm" aria-label={`Sumar una unidad de ${item.title}`} onClick={() => addToCart(item)}>
                <FiPlus aria-hidden="true" />
              </button>
              <button type="button" className="btn btn-outline-danger btn-sm" aria-label={`Eliminar ${item.title}`} onClick={() => removeFromCart(item.id)}>
                <FiTrash2 aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3 mt-4">
        <p className="h5 m-0">Total: ${cartTotal.toFixed(2)}</p>
        <Link className="btn btn-gradient px-4" to="/checkout">
          Proceder al checkout
        </Link>
      </div>
    </div>
  );
}

export default Cart;