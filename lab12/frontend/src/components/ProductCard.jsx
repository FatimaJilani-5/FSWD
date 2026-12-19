import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { getProductMedia } from '../utils/productMedia';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, reviews } = useStore();
  const { image, badge } = getProductMedia(product);
  const saved = isWishlisted(product.id);
  const productReviews = reviews.filter((r) => r.productId === product.id);

  return (
    <article className="product-card glass-panel">
      <div>
        <div className="product-swatch">
          <span className="category-badge">{badge}</span>
          <button
            className={`wishlist-btn ${saved ? 'active' : ''}`}
            onClick={() => toggleWishlist(product)}
            title={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          >
            {saved ? '♥' : '♡'}
          </button>
          <Link to={`/product/${product.id}`} className="product-img-link">
            <img src={image} alt={product.name} className="product-img" />
          </Link>
        </div>

        <div className="product-meta">
          <span className="product-cat-label">{product.category || 'Skincare'}</span>
          <span className="product-rating">★ {productReviews.length > 0 ? '4.9' : 'New'} ({productReviews.length})</span>
        </div>

        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
        <p className="product-desc">{product.description}</p>
      </div>

      <div className="product-footer">
        <span className="price-tag">${Number(product.price).toFixed(2)}</span>
        <button className="btn-primary" onClick={() => addToCart(product)}>
          + Add to Bag
        </button>
      </div>
    </article>
  );
}