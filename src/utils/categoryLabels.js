const TRANSLATIONS = {
  'electronics': 'Tecnología',
  'jewelery': 'Joyería',
  "men's clothing": 'Ropa masculina',
  "women's clothing": 'Ropa femenina',
  'home': 'Hogar',
  'toys': 'Juguetes',
  'books': 'Libros',
  'sports': 'Deportes',
};

export const normalizeCategory = (category) => (category ? category.toString().trim().toLowerCase() : '');

const startCase = (value) => value
  .split(/\s+/)
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(' ');

export const translateCategory = (category) => {
  const normalized = normalizeCategory(category);
  if (!normalized) {
    return 'Sin categoría';
  }
  if (TRANSLATIONS[normalized]) {
    return TRANSLATIONS[normalized];
  }
  if (category) {
    return startCase(category);
  }
  return startCase(normalized);
};
