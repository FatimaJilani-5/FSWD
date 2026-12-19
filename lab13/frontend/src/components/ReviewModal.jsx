import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function ReviewModal() {
  const { activeReviewProduct, setActiveReviewProduct, reviews, submitReview } = useStore();
  const [author, setAuthor] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);

  if (!activeReviewProduct) return null;

  const productReviews = reviews.filter((r) => r.productId === activeReviewProduct.id);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment) return;
    const ok = await submitReview({
      productId: activeReviewProduct.id,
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
    <div className="modal-center" onClick={() => setActiveReviewProduct(null)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <h3>{activeReviewProduct.name} Reviews</h3>
          <button className="btn-glass" onClick={() => setActiveReviewProduct(null)}>✕</button>
        </div>

        <div style={{ maxHeight: '160px', overflowY: 'auto', marginBottom: '1rem' }}>
          {productReviews.length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No reviews yet. Be the first!</p>
          ) : (
            productReviews.map((rev, idx) => (
              <div key={rev.id || idx} style={{ padding: '0.6rem', background: 'rgba(255,255,255,0.7)', borderRadius: '10px', marginBottom: '0.5rem' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                  {rev.author || 'Guest'} — {'★'.repeat(rev.rating || 5)}
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{rev.comment}</p>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSubmit} className="form-row">
          <input
            type="text"
            placeholder="Your Name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            <option value={5}>★★★★★ (5/5)</option>
            <option value={4}>★★★★☆ (4/5)</option>
            <option value={3}>★★★☆☆ (3/5)</option>
          </select>
          <textarea
            rows="2"
            placeholder="Share your thoughts on the texture or finish..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary">Post Review</button>
        </form>
      </div>
    </div>
  );
}