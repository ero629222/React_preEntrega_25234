import axios from 'axios';

const FALLBACK_PRODUCTS_URL = 'https://fakestoreapi.com/products';
const configuredMockApi = import.meta.env?.VITE_MOCKAPI_BASE?.trim();
const PRODUCTS_URL = configuredMockApi ? configuredMockApi.replace(/\/$/, '') : null;
export const MOCKAPI_REQUIRED_MESSAGE = 'Configurá VITE_MOCKAPI_BASE en tu archivo .env para usar el CRUD de productos (ver README).';

const fetchFallback = async (suffix = '') => {
  const { data } = await axios.get(`${FALLBACK_PRODUCTS_URL}${suffix}`);
  return data;
};

export const getProducts = async () => {
  if (!PRODUCTS_URL) {
    const items = await fetchFallback('');
    return { items, source: 'public' };
  }

  try {
    const { data } = await axios.get(PRODUCTS_URL);
    return { items: data, source: 'mockapi' };
  } catch (error) {
    console.warn('MockAPI no respondió, usando datos públicos', error);
    const fallbackItems = await fetchFallback('');
    return { items: fallbackItems, source: 'fallback' };
  }
};

export const getProductById = async (id) => {
  if (PRODUCTS_URL) {
    try {
      const { data } = await axios.get(`${PRODUCTS_URL}/${id}`);
      return data;
    } catch (error) {
      console.warn(`MockAPI no devolvió el producto ${id}, buscando en la API pública`, error);
    }
  }

  const fallbackData = await fetchFallback(`/${id}`);
  return fallbackData;
};

export const createProduct = async (product) => {
  if (!PRODUCTS_URL) {
    throw new Error(MOCKAPI_REQUIRED_MESSAGE);
  }
  const { data } = await axios.post(PRODUCTS_URL, product);
  return data;
};

export const updateProduct = async (id, product) => {
  if (!PRODUCTS_URL) {
    throw new Error(MOCKAPI_REQUIRED_MESSAGE);
  }
  const { data } = await axios.put(`${PRODUCTS_URL}/${id}`, product);
  return data;
};

export const deleteProduct = async (id) => {
  if (!PRODUCTS_URL) {
    throw new Error(MOCKAPI_REQUIRED_MESSAGE);
  }
  return axios.delete(`${PRODUCTS_URL}/${id}`);
};
