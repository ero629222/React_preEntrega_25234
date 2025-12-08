import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowLeft, FiShoppingCart } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useCart } from '../../context/CartContext';
import { getProductById } from '../../services/productService';
import { translateCategory } from '../../utils/categoryLabels';

function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      setError('');
      try {
        const response = await getProductById(productId);
        setProduct(response);
      } catch (err) {
        console.error('Error al obtener detalle:', err);
        setError('Producto no encontrado o error en la conexión.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.title} sumado al carrito`);
  };

  const handleGoBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  if (isLoading) {
    return <p>Cargando detalles del producto...</p>;
  }

  if (error) {
    return (
      <div className="glass-panel p-4 text-center">
        <p className="text-danger">{error}</p>
        <button type="button" className="btn btn-outline-dark d-inline-flex align-items-center gap-2" onClick={handleGoBack}>
          <FiArrowLeft aria-hidden="true" /> Volver
        </button>
      </div>
    );
  }

  return (
    <section className="glass-panel p-4">
      <Helmet>
        <title>{product.title} | LFC Store</title>
        <meta name="description" content={product.description ?? 'Detalle de producto'} />
      </Helmet>
      <button type="button" className="btn btn-link text-decoration-none d-inline-flex align-items-center gap-2 mb-3" onClick={handleGoBack}>
        <FiArrowLeft aria-hidden="true" /> Volver al listado
      </button>
      <div className="row g-4">
        <div className="col-md-6">
          <img src={product.image} alt={product.title} className="w-100" style={{ maxHeight: '400px', objectFit: 'contain' }} />
        </div>
        <div className="col-md-6 d-flex flex-column gap-3">
          <span className="badge text-bg-dark text-uppercase d-inline-block" style={{ width: 'fit-content' }}>
            {translateCategory(product.category)}
          </span>
          <h1 className="h4">{product.title}</h1>
          <p>{product.description ?? 'Sin descripción disponible.'}</p>
          <p className="h3">${Number(product.price).toFixed(2)}</p>
          <button type="button" className="btn btn-gradient d-flex align-items-center gap-2" onClick={handleAddToCart}>
            <FiShoppingCart aria-hidden="true" /> Añadir al carrito
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;