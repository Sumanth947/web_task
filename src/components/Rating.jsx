import './Rating.css';

export function Rating({ value, max = 5, showValue = false }) {
  const n = Math.min(max, Math.max(0, Number(value) || 0));
  const full = Math.floor(n);
  const hasHalf = n % 1 >= 0.5;
  const empty = max - full - (hasHalf ? 1 : 0);

  return (
    <span className="rating" title={`${n.toFixed(1)} out of ${max}`}>
      <span className="rating-stars" aria-hidden>
        {Array.from({ length: full }, (_, i) => (
          <span key={`f-${i}`} className="rating-star rating-star-full" />
        ))}
        {hasHalf && <span className="rating-star rating-star-half" />}
        {Array.from({ length: empty }, (_, i) => (
          <span key={`e-${i}`} className="rating-star rating-star-empty" />
        ))}
      </span>
      {showValue && (
        <span className="rating-value">{n.toFixed(1)}</span>
      )}
    </span>
  );
}
