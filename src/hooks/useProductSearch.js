import { useState, useEffect } from 'react';
import { useDebounce } from './useDebounce';
import { searchProducts, fetchProductsByCategory, fetchCategories } from '../api/products';

const DEBOUNCE_MS = 300;

/** Normalize search query to category slug form (lowercase, spaces → hyphens). */
function toSlug(str) {
  return str.trim().toLowerCase().replace(/\s+/g, '-');
}

/**
 * Debounced search (300ms). Uses AbortController to cancel previous request.
 * If the query matches a category slug or name, uses the category endpoint; otherwise uses search.
 * Returns products and optional client-side sort by price.
 */
export function useProductSearch(query, sortByPrice = null) {
  const debouncedQuery = useDebounce(query, DEBOUNCE_MS);
  const [data, setData] = useState({ products: [], total: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    fetchCategories({ signal: controller.signal })
      .then(setCategories)
      .catch(() => setCategories([]));
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (debouncedQuery.trim() === '') {
      setData({ products: [], total: 0 });
      setLoading(false);
      setError(null);
      return;
    }
    const slug = toSlug(debouncedQuery);
    const matchedCategory = categories.find(
      (c) => c.slug === slug || c.slug === debouncedQuery.trim().toLowerCase() || (c.name && c.name.toLowerCase() === debouncedQuery.trim().toLowerCase())
    );
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    const promise = matchedCategory
      ? fetchProductsByCategory({ categorySlug: matchedCategory.slug, signal: controller.signal })
      : searchProducts({ q: debouncedQuery, signal: controller.signal });
    promise
      .then((json) => {
        setData({ products: json.products || [], total: json.total || 0 });
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [debouncedQuery, categories]);

  const products =
    sortByPrice === 'asc'
      ? [...data.products].sort((a, b) => a.price - b.price)
      : sortByPrice === 'desc'
        ? [...data.products].sort((a, b) => b.price - a.price)
        : data.products;

  return { products, total: data.total, loading, error };
}
