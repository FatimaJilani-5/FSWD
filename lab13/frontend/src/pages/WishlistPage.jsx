import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <div className="container">
      <div className="section-header">
        <h2>Your Saved Wishlist ({wishlist.length})</h2>
        <Link to="/shop" className="view-all-link">Continue Shopping →</Link>
      </div>

      {wishlist.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', borderRadius: '22px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
            You haven’t saved any beauty favorites yet. Tap the heart icon on any product!
          </p>
          <Link to="/shop" className="btn-primary" style={{ textDecoration: 'none' }}>
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}