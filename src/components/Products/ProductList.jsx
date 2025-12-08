import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { toast } from 'react-toastify';
import { useSearchParams } from 'react-router-dom';
import ProductItem from './ProductItem';
import ProductForm from './ProductForm';
import ProductFilters from './ProductFilters';
import ProductPagination from './ProductPagination';
import ConfirmModal from '../Shared/ConfirmModal';
import { createProduct, deleteProduct, getProducts, updateProduct, MOCKAPI_REQUIRED_MESSAGE } from '../../services/productService';
import { normalizeCategory, translateCategory } from '../../utils/categoryLabels';
import { useCatalog } from '../../context/CatalogContext';

const PAGE_SIZE = 6;

function ProductList() {
  const { updateCategories } = useCatalog();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState(() => normalizeCategory(searchParams.get('categoria') ?? ''));
  const [currentPage, setCurrentPage] = useState(1);
  const [modalState, setModalState] = useState({ isOpen: false, product: null });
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

  const handleSubmitProduct = async (payload) => {
    if (catalogSource !== 'mockapi') {
      toast.info('Catálogo en modo lectura. Configurá VITE_MOCKAPI_BASE para habilitar el CRUD.');
      return false;
    }
    try {
      if (editingProduct) {
        const updated = await updateProduct(editingProduct.id, payload);
        setProducts((prev) => prev.map((item) => (item.id === editingProduct.id ? updated : item)));
        toast.success('Producto actualizado');
      } else {
        const created = await createProduct(payload);
        setProducts((prev) => [created, ...prev]);
        toast.success('Producto creado');
      }
      setEditingProduct(null);
      return true;
    } catch (err) {
      console.error(err);
      toast.error(err?.message ?? 'Ocurrió un error al guardar.');
      return false;
    }
  };

  const handleDeleteProduct = async () => {
    if (catalogSource !== 'mockapi') {
      toast.info(MOCKAPI_REQUIRED_MESSAGE);
      setModalState({ isOpen: false, product: null });
      return;
    }
    if (!modalState.product) return;
    try {
      await deleteProduct(modalState.product.id);
      setProducts((prev) => prev.filter((product) => product.id !== modalState.product.id));
      toast.success('Producto eliminado');
    } catch (err) {
      console.error(err);
      toast.error(err?.message ?? 'No se pudo eliminar el producto.');
    } finally {
      setModalState({ isOpen: false, product: null });
    }
  };

  useEffect(() => {
    const paramCategory = normalizeCategory(searchParams.get('categoria') ?? '');
    const paramSearch = searchParams.get('q') ?? '';

    setSelectedCategory((prev) => (prev === paramCategory ? prev : paramCategory));
    setSearchTerm((prev) => (prev === paramSearch ? prev : paramSearch));
  }, [searchParams]);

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
        <title>Catálogo | LFC Store</title>
        <meta name="description" content="Administrá productos, buscá por categoría y gestioná MockAPI en vivo." />
      </Helmet>
      <section className="glass-panel p-4 mb-4" aria-live="polite">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-start gap-4 mb-4">
          <div>
            <h1 className="h3">Administración del Catálogo</h1>
            <p className="text-secondary">MockAPI + Context + filtros en vivo.</p>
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
        <ProductFilters
          searchTerm={searchTerm}
          onSearch={handleSearchChange}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
        />
        {catalogSource !== 'mockapi' && (
          <div className="alert alert-warning" role="status">
            Estás viendo datos de demostración provenientes de una API pública. {MOCKAPI_REQUIRED_MESSAGE}
          </div>
        )}
        <ProductForm
          editingProduct={editingProduct}
          onSubmit={handleSubmitProduct}
          onCancel={() => setEditingProduct(null)}
          isReadOnly={catalogSource !== 'mockapi'}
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
                    onEdit={setEditingProduct}
                    onDelete={(selected) => setModalState({ isOpen: true, product: selected })}
                    disableActions={catalogSource !== 'mockapi'}
                  />
                </div>
              ))}
            </div>
            <ProductPagination currentPage={currentPage} totalPages={totalPages} onChangePage={setCurrentPage} />
          </>
        )}
      </section>
      <ConfirmModal
        isOpen={modalState.isOpen}
        title="¿Eliminar producto?"
        message={modalState.product ? `Vas a eliminar ${modalState.product.title}.` : ''}
        onConfirm={handleDeleteProduct}
        onCancel={() => setModalState({ isOpen: false, product: null })}
      />
    </>
  );
}

export default ProductList;