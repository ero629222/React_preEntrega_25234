import React from 'react';
import { FiSearch, FiX } from 'react-icons/fi';

function ProductFilters({
  searchTerm,
  onSearch,
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <section className="mb-4" aria-label="Filtros y búsqueda">
      <div className="row g-3 align-items-end">
        <div className="col-md-6">
          <label className="form-label" htmlFor="search">Buscar por nombre o categoría</label>
          <div className="input-group">
            <span className="input-group-text" id="icon-search">
              <FiSearch aria-hidden="true" />
            </span>
            <input
              id="search"
              type="search"
              className="form-control"
              placeholder="Remera, joyería, tecnología..."
              value={searchTerm}
              onChange={(e) => onSearch(e.target.value)}
              aria-describedby="icon-search"
            />
            {searchTerm && (
              <button type="button" className="btn btn-outline-secondary" onClick={() => onSearch('')} aria-label="Limpiar búsqueda">
                <FiX aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <div className="col-md-6">
          <p className="mb-2 fw-semibold">Categorías</p>
          <div className="d-flex flex-wrap gap-2" id="categorias">
            <span
              role="button"
              tabIndex={0}
              className={`badge rounded-pill px-3 py-2 category-pill ${!selectedCategory ? 'text-bg-dark' : 'bg-light text-dark'}`}
              onClick={() => onSelectCategory('')}
              onKeyDown={(e) => e.key === 'Enter' && onSelectCategory('')}
            >
              Todas
            </span>
            {categories.map(({ slug, label }) => (
              <span
                key={slug}
                role="button"
                tabIndex={0}
                className={`badge rounded-pill px-3 py-2 category-pill ${selectedCategory === slug ? 'text-bg-primary' : 'bg-light text-dark'}`}
                onClick={() => onSelectCategory(slug)}
                onKeyDown={(e) => e.key === 'Enter' && onSelectCategory(slug)}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductFilters;
