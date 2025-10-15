import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../../context/CartContext';

function ProductDetail() {
  const { productId } = useParams(); // Obtener parámetro dinámico
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // Llamada a API específica por ID
        const response = await axios.get(`https://fakestoreapi.com/products/${productId}`);
        setProduct(response.data);
      } catch (err) {
        console.error("Error al obtener detalle:", err);
        setError("Producto no encontrado o error en la conexión.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [productId]); // Se ejecuta al cargar y si cambia el ID

  if (isLoading) {
    return <h2>Cargando detalles del producto...</h2>;
  }

  if (error) {
    return <h2 style={{ color: 'red' }}>Error: {error}</h2>;
  }

  return (
    <div style={{ padding: '20px', display: 'flex', gap: '40px', maxWidth: '900px', margin: '0 auto', border: '1px solid #eee', borderRadius: '8px' }}>
      <img src={product.image} alt={product.title} style={{ width: '40%', height: 'auto', maxHeight: '400px', objectFit: 'contain' }} />
      <div>
        <h1>{product.title}</h1>
        <p style={{ color: '#555' }}>Categoría: {product.category}</p>
        <p>{product.description}</p>
        <h2>${product.price.toFixed(2)}</h2>
        <p style={{ fontWeight: 'bold' }}>Rating: {product.rating.rate} ({product.rating.count} reviews)</p>
        <button onClick={() => addToCart(product)} style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', backgroundColor: 'teal', color: 'white', border: 'none', borderRadius: '4px' }}>
          Añadir al Carrito
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;