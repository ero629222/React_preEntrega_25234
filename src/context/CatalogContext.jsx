import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CatalogContext = createContext(undefined);

export function CatalogProvider({ children }) {
  const [categories, setCategories] = useState([]);

  const updateCategories = useCallback((nextCategories = []) => {
    if (!Array.isArray(nextCategories)) {
      setCategories([]);
      return;
    }

    setCategories((prev) => {
      const sameLength = nextCategories.length === prev.length;
      if (sameLength) {
        const isEqual = nextCategories.every((item, index) => {
          const previous = prev[index];
          return previous?.slug === item.slug && previous?.label === item.label;
        });
        if (isEqual) {
          return prev;
        }
      }
      return nextCategories;
    });
  }, []);

  const value = useMemo(() => ({
    categories,
    updateCategories,
  }), [categories, updateCategories]);

  return (
    <CatalogContext.Provider value={value}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error('useCatalog must be used within a CatalogProvider');
  }
  return context;
}
