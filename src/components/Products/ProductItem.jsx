import React from 'react';
import { Link } from 'react-router-dom';
import { FiEdit, FiEye, FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useCart } from '../../context/CartContext';
import { translateCategory } from '../../utils/categoryLabels';

function ProductItem({ product, onEdit, onDelete, disableActions = false, showAdminActions = true }) {
  const { addToCart } = useCart();
  const categoryLabel = translateCategory(product.category);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.title} sumado al carrito`);
  };

  const handleEdit = () => {
    if (disableActions || !showAdminActions || !onEdit) return;
    onEdit(product);
  };

  const handleDelete = () => {
    if (disableActions || !showAdminActions || !onDelete) return;
    onDelete(product);
  };

  return (
    <article className="border rounded-4 p-3 h-100 d-flex flex-column justify-content-between" aria-label={`Producto ${product.title}`}>
      <div>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className="badge text-bg-info text-uppercase">{categoryLabel}</span>
          {showAdminActions && (
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1"
              onClick={handleEdit}
              aria-label={`Editar ${product.title}`}
              disabled={disableActions}
              title={disableActions ? 'Solo lectura' : undefined}
            >
              <FiEdit aria-hidden="true" />
            </button>
          )}
        </div>
        <img
          src={product.image}
          alt={product.title}
          className="w-100 mb-3"
          style={{ height: '180px', objectFit: 'contain' }}
        />
        <h3 className="h6">{product.title}</h3>
        <p className="fw-semibold">${Number(product.price).toFixed(2)}</p>
      </div>
      <div className="d-flex flex-wrap gap-2 mt-3">
        <Link className="btn btn-outline-dark flex-grow-1 d-flex align-items-center gap-2" to={`/product/${product.id}`} aria-label={`Ver detalle de ${product.title}`}>
          <FiEye aria-hidden="true" /> Ver detalle
        </Link>
        <button type="button" className="btn btn-gradient flex-grow-1 d-flex align-items-center gap-2" onClick={handleAddToCart}>
          <FiShoppingCart aria-hidden="true" /> Añadir
        </button>
        {showAdminActions && (
          <button
            type="button"
            className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2"
            onClick={handleDelete}
            aria-label={`Eliminar ${product.title}`}
            disabled={disableActions}
            title={disableActions ? 'Solo lectura' : undefined}
          >
            <FiTrash2 aria-hidden="true" /> Borrar
          </button>
        )}
      </div>
    </article>
  );
}

export default ProductItem;
