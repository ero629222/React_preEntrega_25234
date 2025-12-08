import React, { useEffect, useState } from 'react';
import { FiSave, FiRotateCcw } from 'react-icons/fi';

const initialForm = {
  title: '',
  price: '',
  description: '',
  category: '',
  image: '',
};

function ProductForm({ onSubmit, editingProduct, onCancel, isReadOnly = false }) {
  const [formValues, setFormValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingProduct) {
      setFormValues({
        title: editingProduct.title ?? '',
        price: editingProduct.price?.toString() ?? '',
        description: editingProduct.description ?? '',
        category: editingProduct.category ?? '',
        image: editingProduct.image ?? '',
      });
    } else {
      setFormValues(initialForm);
    }
  }, [editingProduct]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formValues.title.trim()) {
      newErrors.title = 'El nombre es obligatorio.';
    }
    if (!formValues.price || Number(formValues.price) <= 0) {
      newErrors.price = 'El precio debe ser mayor a 0.';
    }
    if (!formValues.description || formValues.description.length < 10) {
      newErrors.description = 'La descripción debe tener al menos 10 caracteres.';
    }
    if (!formValues.category.trim()) {
      newErrors.category = 'Ingresá una categoría.';
    }
    if (!formValues.image.trim()) {
      newErrors.image = 'Pegá una URL de imagen válida.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isReadOnly) {
      return;
    }
    if (!validate()) {
      return;
    }
    setIsSubmitting(true);
    try {
      const success = await onSubmit({
        ...formValues,
        price: Number(formValues.price),
      });
      if (success && !editingProduct) {
        setFormValues(initialForm);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (isReadOnly) {
      return;
    }
    setFormValues(initialForm);
    setErrors({});
    if (onCancel) {
      onCancel();
    }
  };

  const disabled = isReadOnly || isSubmitting;

  return (
    <form onSubmit={handleSubmit} className="d-flex flex-column gap-3" aria-label="Formulario de administración de productos">
      {isReadOnly && (
        <p className="text-secondary small mb-0">
          Catálogo en modo lectura: configurá tu MockAPI para editar productos.
        </p>
      )}
      <fieldset className="row g-3" disabled={disabled}>
        <div className="col-md-6">
          <label className="form-label required" htmlFor="title">Nombre</label>
          <input
            id="title"
            name="title"
            className={`form-control ${errors.title ? 'is-invalid' : ''}`}
            value={formValues.title}
            onChange={handleChange}
            placeholder="Gorra retro"
          />
          {errors.title && <div className="invalid-feedback">{errors.title}</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label required" htmlFor="price">Precio</label>
          <input
            id="price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            className={`form-control ${errors.price ? 'is-invalid' : ''}`}
            value={formValues.price}
            onChange={handleChange}
            placeholder="9500"
          />
          {errors.price && <div className="invalid-feedback">{errors.price}</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label required" htmlFor="category">Categoría</label>
          <input
            id="category"
            name="category"
            className={`form-control ${errors.category ? 'is-invalid' : ''}`}
            value={formValues.category}
            onChange={handleChange}
            placeholder="accesorios"
          />
          {errors.category && <div className="invalid-feedback">{errors.category}</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label required" htmlFor="image">Imagen (URL)</label>
          <input
            id="image"
            name="image"
            className={`form-control ${errors.image ? 'is-invalid' : ''}`}
            value={formValues.image}
            onChange={handleChange}
            placeholder="https://"
          />
          {errors.image && <div className="invalid-feedback">{errors.image}</div>}
        </div>
        <div className="col-12">
          <label className="form-label required" htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            rows={3}
            className={`form-control ${errors.description ? 'is-invalid' : ''}`}
            value={formValues.description}
            onChange={handleChange}
            placeholder="Describe el producto en pocas palabras"
          />
          {errors.description && <div className="invalid-feedback">{errors.description}</div>}
        </div>
      </fieldset>
      <div className="d-flex gap-2 justify-content-end">
        <button type="button" className="btn btn-outline-secondary d-flex align-items-center gap-2" onClick={handleReset} disabled={disabled}>
          <FiRotateCcw aria-hidden="true" /> Desistir
        </button>
        <button type="submit" className="btn btn-gradient d-flex align-items-center gap-2" disabled={disabled}>
          <FiSave aria-hidden="true" /> {editingProduct ? 'Guardar cambios' : 'Crear producto'}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
