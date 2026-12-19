import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { getProductMedia } from '../utils/productMedia';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { products, reviews, addToCart, toggleWishlist, isWishlisted, submitReview } = useStore();
  const product = products.find((p) => String(p.id) === String(id));

  const [selectedShade, setSelectedShade] = useState(0);
  const [qty, setQty] = useState(1);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h2>Product not found</h2>
        <Link to="/shop" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem', textDecoration: 'none' }}>
          Back to Shop
        </Link>
      </div>
    );
  }

  const { image, badge, shades } = getProductMedia(product);
  const saved = isWishlisted(product.id);
  const productReviews = reviews.filter((r) => r.productId === product.id);

  const handleReview = async (e) => {
    e.preventDefault();
    if (!comment) return;
    const ok = await submitReview({
      productId: product.id,
      author: author || 'Verified Buyer',
      rating: Number(rating),
      comment,
    });
    if (ok) {
      setAuthor('');
      setComment('');
    }
  };

  return (
    <div className="container">
      <Link to="/shop" className="view-all-link" style={{ display: 'inline-block', marginBottom: '1.25rem' }}>
        ← Back to Shop
      </Link>

      <div className="pdp-grid glass-panel">
        <div className="pdp-image-wrap">
          <span className="category-badge">{badge}</span>
          <img src={image} alt={product.name} />
        </div>

        <div className="pdp-info">
          <span className="product-cat-label">{product.category || 'Skincare'}</span>
          <h1>{product.name}</h1>
          <div className="pdp-price">${Number(product.price).toFixed(2)}</div>
          <p className="pdp-desc">{product.description}</p>

          <div style={{ margin: '1.25rem 0' }}>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
              Select Shade / Size: <strong>{shades[selectedShade] || shades[0]}</strong>
            </label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {shades.map((shade, idx) => (
                <button
                  key={shade}
                  className={`pill ${selectedShade === idx ? 'active' : ''}`}
                  onClick={() => setSelectedShade(idx)}
                >
                  {shade}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginTop: '1.5rem' }}>
            <select value={qty} onChange={(e) => setQty(Number(e.target.value))} style={{ width: '80px' }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <button className="btn-primary" style={{ flex: 1 }} onClick={() => addToCart(product, qty)}>
              Add to Bag — ${(Number(product.price) * qty).toFixed(2)}
            </button>
            <button className="btn-glass" onClick={() => toggleWishlist(product)}>
              {saved ? '♥' : '♡'}
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="pdp-reviews glass-panel">
        <h2>Customer Reviews ({productReviews.length})</h2>
        <div className="review-list">
          {productReviews.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No reviews yet. Share your thoughts below!</p>
          ) : (
            productReviews.map((rev, idx) => (
              <div key={rev.id || idx} className="review-item">
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                  {rev.author || 'Guest'} · <span style={{ color: 'var(--rose-primary)' }}>{'★'.repeat(rev.rating || 5)}</span>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{rev.comment}</p>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleReview} className="form-row" style={{ marginTop: '1.5rem', maxWidth: '480px' }}>
          <input type="text" placeholder="Your Name" value={author} onChange={(e) => setAuthor(e.target.value)} />
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            <option value={5}>★★★★★ (5/5)</option>
            <option value={4}>★★★★☆ (4/5)</option>
            <option value={3}>★★★☆☆ (3/5)</option>
          </select>
          <textarea rows="3" placeholder="Write a review..." value={comment} onChange={(e) => setComment(e.target.value)} required />
          <button type="submit" className="btn-primary">Submit Review</button>
        </form>
      </div>
    </div>
  );
}