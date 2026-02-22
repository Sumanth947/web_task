import { useState, useEffect } from 'react';
import { fetchCategories } from '../api/products';

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetchCategories({ signal: controller.signal })
      .then(setCategories)
      .catch(() => setCategories([]))
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  return { categories, loading };
}
