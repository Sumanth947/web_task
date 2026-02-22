import './Skeleton.css';

export function Skeleton({ className = '', style = {}, width, height }) {
  return (
    <div
      className={`skeleton ${className}`.trim()}
      style={{ width, height, ...style }}
      aria-hidden
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <article className="product-card product-card-skeleton">
      <div className="product-card-image-wrap">
        <Skeleton className="skeleton-block" />
      </div>
      <div className="product-card-skeleton-body">
        <Skeleton height={14} className="skeleton-line" style={{ width: '90%' }} />
        <Skeleton height={14} className="skeleton-line" style={{ width: '60%' }} />
        <Skeleton height={18} className="skeleton-line" style={{ width: '40%', marginTop: 8 }} />
      </div>
      <Skeleton height={36} className="skeleton-button" style={{ margin: '0 1.125rem 1.125rem' }} />
    </article>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="product-detail-skeleton">
      <Skeleton height={20} className="skeleton-line" style={{ width: 120, marginBottom: 24 }} />
      <div className="product-detail-skeleton-grid">
        <Skeleton className="skeleton-block" style={{ aspectRatio: '1', borderRadius: 'var(--radius-xl)' }} />
        <div className="product-detail-skeleton-info">
          <Skeleton height={28} className="skeleton-line" style={{ width: '80%' }} />
          <Skeleton height={14} className="skeleton-line" style={{ width: 100, marginTop: 12 }} />
          <Skeleton height={24} className="skeleton-line" style={{ width: 80, marginTop: 12 }} />
          <Skeleton height={14} className="skeleton-line" style={{ width: '100%', marginTop: 16 }} />
          <Skeleton height={14} className="skeleton-line" style={{ width: '95%', marginTop: 8 }} />
          <Skeleton height={14} className="skeleton-line" style={{ width: '70%', marginTop: 8 }} />
          <Skeleton height={44} className="skeleton-button" style={{ width: 140, marginTop: 24 }} />
        </div>
      </div>
    </div>
  );
}
