import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartPage.css';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <header className="cart-page-header">
          <h1>Cart</h1>
          <p className="cart-page-sub">Items you add will appear here.</p>
        </header>
        <div className="cart-empty">
          <span className="cart-empty-icon" aria-hidden>◇</span>
          <p>Your cart is empty.</p>
          <Link to="/" className="cart-empty-link">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <header className="cart-page-header">
        <h1>Cart</h1>
        <p className="cart-page-sub">{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>
      </header>
      <ul className="cart-list">
        {cart.map((item) => (
          <li key={item.id} className="cart-item">
            <div className="cart-item-image-wrap">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="cart-item-image"
              />
            </div>
            <div className="cart-item-info">
              <Link to={`/product/${item.id}`} className="cart-item-title">
                {item.title}
              </Link>
              <p className="cart-item-meta">
                ${item.price.toFixed(2)} each
              </p>
              <div className="cart-item-actions">
                <div className="cart-item-qty">
                  <button
                    type="button"
                    className="cart-item-qty-btn"
                    onClick={() => updateQuantity(item.id, Math.max(0, item.quantity - 1))}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="cart-item-qty-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="cart-item-qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span className="cart-item-line-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="cart-item-remove"
              onClick={() => removeFromCart(item.id)}
              aria-label={`Remove ${item.title} from cart`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="cart-summary">
        <div className="cart-summary-row">
          <span>Subtotal</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <div className="cart-summary-row cart-summary-total">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
