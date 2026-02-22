import { Link, useParams } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { useCart } from '../context/CartContext';
import { Rating } from '../components/Rating';
import { ProductDetailSkeleton } from '../components/Skeleton';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { product, loading, error } = useProduct(id);
  const { addToCart } = useCart();

  if (loading) {
    return (
      <div className="product-detail-page">
        <ProductDetailSkeleton />
      </div>
    );
  }
  if (error) {
    return (
      <div className="product-detail-page">
        <div className="product-detail-state product-detail-state-error" role="alert">
          <span className="product-detail-state-icon">!</span>
          {error}
        </div>
        <Link to="/" className="product-detail-back">← Back to products</Link>
      </div>
    );
  }
  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="product-detail-state">
          <span className="product-detail-state-icon product-detail-state-icon-empty">◇</span>
          Product not found.
        </div>
        <Link to="/" className="product-detail-back">← Back to products</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <Link to="/" className="product-detail-back">
        ← Back to products
      </Link>
      <article className="product-detail">
        <div className="product-detail-image-wrap">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="product-detail-image"
          />
        </div>
        <div className="product-detail-info">
          <div className="product-detail-meta-row">
            {product.brand && (
              <span className="product-detail-brand">{product.brand}</span>
            )}
            <span className="product-detail-category">{product.category}</span>
          </div>
          <h1 className="product-detail-title">{product.title}</h1>
          {product.rating != null && (
            <div className="product-detail-rating">
              <Rating value={product.rating} showValue />
            </div>
          )}
          <p className="product-detail-price">${product.price.toFixed(2)}</p>
          <p className="product-detail-description">{product.description}</p>
          <button
            type="button"
            className="product-detail-add"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </article>
    </div>
  );
}
