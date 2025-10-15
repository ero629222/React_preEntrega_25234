import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductItem from './ProductItem';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // Estado de carga (Requerimiento #2)
  const [error, setError] = useState(null);       // Estado de error (Requerimiento #2)

  // Manejo de efectos secundarios (Requerimiento #2)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Conexión con API de Fake Store
        const response = await axios.get('https://fakestoreapi.com/products'); 
        setProducts(response.data);
      } catch (err) {
        console.error("Error al obtener productos:", err);
        setError("Ocurrió un error al cargar los productos. Intente más tarde.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []); // Array de dependencias vacío para ejecutarse al montar (Requerimiento #2)

  // Renderizado condicional
  if (isLoading) {
    return <h2>Cargando productos... 🛍️</h2>;
  }

  if (error) {
    return <h2 style={{ color: 'red' }}>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Productos Disponibles</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {products.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;