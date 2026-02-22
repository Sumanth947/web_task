import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useProductSearch } from '../hooks/useProductSearch';
import { useCart } from '../context/CartContext';
import { Rating } from '../components/Rating';
import { ProductCardSkeleton } from '../components/Skeleton';
import './ProductListPage.css';

const LIMIT = 10;
const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'asc', label: 'Price: Low to High' },
  { value: 'desc', label: 'Price: High to Low' },
];

function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <span className="product-card-category">{product.category}</span>
      <Link to={`/product/${product.id}`} className="product-card-link">
        <div className="product-card-image-wrap">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="product-card-image"
          />
        </div>
        <h3 className="product-card-title">{product.title}</h3>
        {product.rating != null && (
          <div className="product-card-rating">
            <Rating value={product.rating} />
          </div>
        )}
        <p className="product-card-price">${product.price.toFixed(2)}</p>
      </Link>
      <button
        type="button"
        className="product-card-add"
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>
    </article>
  );
}

export default function ProductListPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortByPrice, setSortByPrice] = useState('');
  const [page, setPage] = useState(1);
  const { addToCart } = useCart();

  const isSearching = searchQuery.trim().length > 0;
  const searchResult = useProductSearch(searchQuery, sortByPrice || null);
  const listResult = useProducts(page, LIMIT, sortByPrice || null);

  const { products, loading, error } = isSearching ? searchResult : listResult;
  const total = isSearching ? searchResult.total : listResult.total;
  const totalPages = Math.ceil(total / LIMIT) || 1;

  return (
    <div className="product-list-page">
      <header className="product-list-hero">
        <h1>Products</h1>
        <p className="product-list-hero-sub">Browse and add items to your cart.</p>
      </header>

      <div className="product-list-toolbar">
        <div className="product-list-controls">
          <div className="product-list-search-wrap">
            <span className="product-list-search-icon" aria-hidden>⌕</span>
            <input
              type="search"
              placeholder="Search by name or category..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (!isSearching) setPage(1);
              }}
              className="product-list-search"
              aria-label="Search products"
            />
          </div>
          <select
            value={sortByPrice}
            onChange={(e) => setSortByPrice(e.target.value)}
            className="product-list-sort"
            aria-label="Sort by price"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && (
        <div className="product-list-meta">
          <span className="product-list-count">Loading…</span>
        </div>
      )}
      {!loading && !error && products.length > 0 && (
        <div className="product-list-meta">
          <span className="product-list-count">
            {total === 1 ? '1 product' : `${total} products`}
          </span>
        </div>
      )}

      {loading && (
        <ul className="product-list">
          {Array.from({ length: 8 }, (_, i) => (
            <li key={i}>
              <ProductCardSkeleton />
            </li>
          ))}
        </ul>
      )}
      {error && (
        <div className="product-list-state product-list-state-error" role="alert">
          <span className="product-list-state-icon">!</span>
          {error}
        </div>
      )}
      {!loading && !error && products.length === 0 && (
        <div className="product-list-state product-list-state-empty">
          <span className="product-list-state-icon product-list-state-icon-empty" aria-hidden>◇</span>
          <p>
            {isSearching ? 'No products match your search.' : 'No products found.'}
          </p>
          {isSearching && (
            <button
              type="button"
              className="product-list-clear-search"
              onClick={() => setSearchQuery('')}
            >
              Clear search
            </button>
          )}
        </div>
      )}
      {!loading && !error && products.length > 0 && (
        <>
          <ul className="product-list">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} onAddToCart={addToCart} />
              </li>
            ))}
          </ul>
          {!isSearching && totalPages > 1 && (
            <nav className="product-list-pagination" aria-label="Pagination">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="product-list-pagination-btn"
              >
                Previous
              </button>
              <span className="product-list-pagination-info">
                Page {page} of {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="product-list-pagination-btn"
              >
                Next
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
