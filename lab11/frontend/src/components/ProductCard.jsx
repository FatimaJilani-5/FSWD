import { useStore } from '../context/StoreContext';

const CATEGORY_FALLBACKS = {
  Skincare: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
  'Lip Care': 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80',
  Makeup: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80',
  Fragrance: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80',
};

export default function ProductCard({ product }) {
  const { addToCart, setActiveReviewProduct, reviews } = useStore();
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const imgSrc =
    product.imageUrl ||
    CATEGORY_FALLBACKS[product.category] ||
    CATEGORY_FALLBACKS.Skincare;

  return (
    <article className="product-card glass-panel">
      <div>
        <div className="product-swatch" style={{ padding: 0, overflow: 'hidden' }}>
          <span className="category-badge" style={{ zIndex: 2 }}>
            {product.category || 'Skincare'}
          </span>
          <img
            src={imgSrc}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">
          {product.description || 'Infused with damask rose extract and hyaluronic hydration.'}
        </p>
      </div>

      <div>
        <div style={{ marginBottom: '0.75rem' }}>
          <button
            className="btn-glass"
            style={{ fontSize: '0.78rem', padding: '0.35rem 0.75rem' }}
            onClick={() => setActiveReviewProduct(product)}
          >
            ★ Reviews ({productReviews.length})
          </button>
        </div>
        <div className="product-footer">
          <span className="price-tag">${Number(product.price).toFixed(2)}</span>
          <button className="btn-primary" onClick={() => addToCart(product)}>
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
}