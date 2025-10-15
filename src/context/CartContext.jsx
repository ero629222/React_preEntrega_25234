import React, { createContext, useState, useContext } from 'react';

// 1. Crear el Contexto
const CartContext = createContext();

// 2. Crear un Hook personalizado para usar el carrito
export const useCart = () => useContext(CartContext);

// 3. Crear el Proveedor del Contexto
export const CartProvider = ({ children }) => {
  // Estado del carrito (Requerimiento #1)
  const [cart, setCart] = useState([]);

  // Función para agregar o incrementar producto (Ampliación del carrito - Requerimiento #2)
  const addToCart = (product) => {
    setCart(prevCart => {
      // Verifica si el producto ya está en el carrito
      const existingItem = prevCart.find(item => item.id === product.id);

      if (existingItem) {
        // Si existe, incrementa la cantidad
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Si no existe, lo agrega con cantidad 1
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Valor proporcionado al resto de la aplicación
  const value = {
    cart,
    addToCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};