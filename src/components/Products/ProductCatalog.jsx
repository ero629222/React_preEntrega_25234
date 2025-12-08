import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';
import ProductFilters from './ProductFilters';
import ProductPagination from './ProductPagination';
import ProductItem from './ProductItem';
import { getProducts, MOCKAPI_REQUIRED_MESSAGE } from '../../services/productService';
import { normalizeCategory, translateCategory } from '../../utils/categoryLabels';
import { useCatalog } from '../../context/CatalogContext';
import { useAuth } from '../../context/AuthContext';

const PAGE_SIZE = 6;

function ProductCatalog() {
  const { updateCategories } = useCatalog();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState(() => normalizeCategory(searchParams.get('categoria') ?? ''));
  const [currentPage, setCurrentPage] = useState(1);
  const [catalogSource, setCatalogSource] = useState('mockapi');

  const fetchProducts = async () => {
    setIsLoading(true);
    setError('');
    try {
      const { items, source } = await getProducts();
      setProducts(items);
      setCatalogSource(source);
    } catch (err) {
      console.error(err);
      setError('No pudimos traer los productos. Probá nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const unique = new Map();
    products.forEach((product) => {
      const slug = normalizeCategory(product.category);
      if (!slug || unique.has(slug)) {
        return;
      }
      unique.set(slug, translateCategory(product.category));
    });
    return Array.from(unique, ([slug, label]) => ({ slug, label }))
      .sort((a, b) => a.label.localeCompare(b.label, 'es', { sensitivity: 'base' }));
  }, [products]);

  useEffect(() => {
    updateCategories(categories);
  }, [categories, updateCategories]);

  useEffect(() => {
    const paramCategory = normalizeCategory(searchParams.get('categoria') ?? '');
    const paramSearch = searchParams.get('q') ?? '';

    setSelectedCategory((prev) => (prev === paramCategory ? prev : paramCategory));
    setSearchTerm((prev) => (prev === paramSearch ? prev : paramSearch));
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    return products.filter((product) => {
      const categorySlug = normalizeCategory(product.category);
      const matchSearch = product.title?.toLowerCase().includes(normalizedSearch)
        || categorySlug.includes(normalizedSearch);
      const matchCategory = selectedCategory ? categorySlug === selectedCategory : true;
      return matchSearch && matchCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));

  useEffect(() => {
    setCurrentPage((prev) => (prev > totalPages ? totalPages : prev));
  }, [totalPages]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return filteredProducts.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredProducts, currentPage]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set('q', value);
    } else {
      nextParams.delete('q');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    const nextParams = new URLSearchParams(searchParams);
    if (category) {
      nextParams.set('categoria', category);
    } else {
      nextParams.delete('categoria');
    }
    setSearchParams(nextParams, { replace: true });
  };

  if (isLoading) {
    return <p className="text-center">Cargando productos... 🛍️</p>;
  }

  return (
    <>
      <Helmet>
        <title>Productos | LFC Store</title>
        <meta name="description" content="Explorá el catálogo de productos y filtrá por categoría en LFC Store." />
      </Helmet>
      <section className="glass-panel p-4 mb-4" aria-live="polite">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-start gap-4 mb-4">
          <div>
            <h1 className="h3">Catálogo LFC Store</h1>
            <p className="text-secondary">
              Filtrá, buscá y sumá productos al carrito.
            </p>
            {/* Filtrá, buscá y sumá productos al carrito. Iniciá sesión como admin@hotmail.com (contraseña "admin") para administrar el catálogo. (Ver README) */}
          </div>
        </div>
        {error && (
          <div className="alert alert-danger d-flex justify-content-between align-items-center" role="alert">
            {error}
            <button type="button" className="btn btn-sm btn-outline-light" onClick={fetchProducts}>
              Reintentar
            </button>
          </div>
        )}
        {catalogSource !== 'mockapi' && (
          <div className="alert alert-warning mb-3" role="status">
            Estás viendo datos de demostración provenientes de una API pública. {MOCKAPI_REQUIRED_MESSAGE}
          </div>
        )}
        <ProductFilters
          searchTerm={searchTerm}
          onSearch={handleSearchChange}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
        />
      </section>
      <section className="glass-panel p-4">
        {filteredProducts.length === 0 ? (
          <p className="text-center">No encontramos productos con esos filtros.</p>
        ) : (
          <>
            <div className="row g-4">
              {paginatedProducts.map((product) => (
                <div key={product.id} className="col-12 col-md-6 col-lg-4">
                  <ProductItem
                    product={product}
                    disableActions={false}
                    showAdminActions={false}
                  />
                </div>
              ))}
            </div>
            <ProductPagination currentPage={currentPage} totalPages={totalPages} onChangePage={setCurrentPage} />
          </>
        )}
      </section>
    </>
  );
}

export default ProductCatalog;
