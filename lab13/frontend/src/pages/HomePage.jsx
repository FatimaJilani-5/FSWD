import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { CATEGORY_TILES } from '../utils/productMedia';
import ProductCard from '../components/ProductCard';
import NewsletterBanner from '../components/NewsletterBanner';

export default function HomePage() {
  const { products, loading } = useStore();
  const trending = products.slice(0, 4);

  return (
    <div className="container">
      {/* Editorial Campaign Hero */}
      <section className="hero-editorial glass-panel">
        <div className="hero-copy">
          <span className="hero-eyebrow">AUTUMN / WINTER COLLECTION</span>
          <h1>Soft Radiance, Everyday Rituals.</h1>
          <p>
            Discover clean botanical serums, plush lip oils, and sunlit fragrances crafted
            for an effortless glass-skin finish.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <Link to="/shop" className="btn-primary" style={{ textDecoration: 'none' }}>
              Shop Collection
            </Link>
            <Link to="/shop?category=Skincare" className="btn-glass" style={{ textDecoration: 'none' }}>
              Explore Skincare
            </Link>
          </div>
        </div>
        <div className="hero-gallery">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"
            alt="Maison Glow Beauty"
            className="hero-img-main"
          />
        </div>
      </section>

      {/* Value Props Strip */}
      <section className="perks-strip">
        <div className="perk glass-panel">
          <strong>Cruelty-Free</strong>
          <span>100% vegan botanical formulas</span>
        </div>
        <div className="perk glass-panel">
          <strong>Free Shipping</strong>
          <span>On all orders over $50</span>
        </div>
        <div className="perk glass-panel">
          <strong>Dermatologist Tested</strong>
          <span>Gentle for sensitive skin</span>
        </div>
        <div className="perk glass-panel">
          <strong>Easy Returns</strong>
          <span>30-day glow guarantee</span>
        </div>
      </section>

      {/* Shop by Category */}
      <div className="section-header">
        <h2>Shop by Category</h2>
        <Link to="/shop" className="view-all-link">View All →</Link>
      </div>
      <div className="category-grid">
        {CATEGORY_TILES.map((cat) => (
          <Link
            key={cat.name}
            to={`/shop?category=${encodeURIComponent(cat.name)}`}
            className="category-tile glass-panel"
          >
            <img src={cat.image} alt={cat.name} />
            <div className="category-overlay">
              <h3>{cat.name}</h3>
              <span>{cat.tagline}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Trending Now */}
      <div className="section-header">
        <h2>Trending Essentials</h2>
        <Link to="/shop" className="view-all-link">Explore Catalog →</Link>
      </div>
      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading beauty collection...</p>
      ) : (
        <div className="product-grid">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div id="newsletter">
        <NewsletterBanner />
      </div>
    </div>
  );
}