import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { cart, wishlist, setIsCartOpen, setIsAdminOpen, searchQuery, setSearchQuery } = useStore();
  const navigate = useNavigate();
  const itemCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/shop');
  };

  return (
    <>
      <div className="promo-bar">
        FREE EXPRESS SHIPPING ON ORDERS OVER $50 · USE CODE <strong>GLOW15</strong> FOR 15% OFF
      </div>
      <header className="navbar">
        <Link to="/" className="brand-logo" style={{ textDecoration: 'none' }}>
          Maison Glow <span className="brand-tag">Beauty</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop All</Link>
          <Link to="/shop?category=Skincare">Skincare</Link>
          <Link to="/shop?category=Makeup">Makeup</Link>
          <Link to="/shop?category=Fragrance">Fragrance</Link>
        </nav>

        <form className="nav-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search serums, tints..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <div className="nav-actions">
          <Link to="/wishlist" className="btn-glass" style={{ textDecoration: 'none' }}>
            ♡ ({wishlist.length})
          </Link>
          <button className="btn-glass" onClick={() => setIsAdminOpen(true)}>
            + Admin
          </button>
          <button className="btn-primary" onClick={() => setIsCartOpen(true)}>
            Bag ({itemCount})
          </button>
        </div>
      </header>
    </>
  );
}