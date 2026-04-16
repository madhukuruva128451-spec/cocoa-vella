import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

export default function Navbar({ cartItemCount }) {
  return (
    <nav style={{ padding: '20px 0', borderBottom: '1px solid rgba(44, 30, 22, 0.1)', backgroundColor: 'var(--color-cream)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', fontWeight: 'bold' }}>
          Cocoa Veda
        </Link>
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <Link to="/" style={{ textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>Home</Link>
          <Link to="/shop" style={{ textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>Shop</Link>
          <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <ShoppingCart size={20} />
            {cartItemCount > 0 && (
              <span style={{ background: 'var(--color-gold)', color: 'white', borderRadius: '50%', padding: '2px 8px', fontSize: '0.8rem' }}>
                {cartItemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
