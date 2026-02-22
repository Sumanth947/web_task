const BASE = 'https://dummyjson.com/products';

/**
 * Fetch product list with pagination. Supports AbortController for cancellation.
 * @param {{ page?: number, limit?: number, signal?: AbortSignal }} options
 */
export async function fetchProducts({ page = 1, limit = 10, signal } = {}) {
  const skip = (page - 1) * limit;
  const url = `${BASE}?limit=${limit}&skip=${skip}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

/**
 * Fetch a single product by ID. Supports AbortController.
 */
export async function fetchProduct(id, { signal } = {}) {
  const res = await fetch(`${BASE}/${id}`, { signal });
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
}

/**
 * Search products by query (name/category). Supports AbortController.
 * @param {{ q: string, signal?: AbortSignal }} options
 */
export async function searchProducts({ q, signal } = {}) {
  const url = `${BASE}/search?q=${encodeURIComponent(q || '')}&limit=100`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Failed to search products');
  return res.json();
}

/**
 * Fetch products by category slug. Supports AbortController.
 * Use this when the user searches by category name/slug.
 * @param {{ categorySlug: string, limit?: number, signal?: AbortSignal }} options
 */
export async function fetchProductsByCategory({ categorySlug, limit = 100, signal } = {}) {
  const slug = encodeURIComponent(categorySlug || '');
  const url = `${BASE}/category/${slug}?limit=${limit}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Failed to fetch products by category');
  return res.json();
}

/**
 * Fetch all product categories.
 */
export async function fetchCategories({ signal } = {}) {
  const res = await fetch(`${BASE}/categories`, { signal });
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}
