import { useState, useEffect } from 'react';
import { fetchProducts } from '../api/products';

/**
 * Fetch paginated products. Optional sort by price (client-side on current page).
 */
export function useProducts(page = 1, limit = 10, sortByPrice = null) {
  const [data, setData] = useState({ products: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    fetchProducts({ page, limit, signal: controller.signal })
      .then((json) => {
        setData({ products: json.products, total: json.total });
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [page, limit]);

  const products =
    sortByPrice === 'asc'
      ? [...data.products].sort((a, b) => a.price - b.price)
      : sortByPrice === 'desc'
        ? [...data.products].sort((a, b) => b.price - a.price)
        : data.products;

  return { products, total: data.total, loading, error };
}
