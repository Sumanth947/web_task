import { Link, Outlet } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Layout.css';

export default function Layout() {
  const { cartCount } = useCart();
  return (
    <div className="layout">
      <header className="layout-header">
        <Link to="/" className="layout-brand">
          Product Store
        </Link>
        <nav>
          <Link to="/" className="layout-nav-link">Products</Link>
          <Link to="/cart" className="layout-nav-link cart-link">
            <span className="cart-icon" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </span>
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </nav>
      </header>
      <main className="layout-main">
        <Outlet />
      </main>
    </div>
  );
}
