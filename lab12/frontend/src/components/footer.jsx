import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer glass-panel">
      <div className="footer-grid">
        <div>
          <h3 className="brand-logo" style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>
            Maison Glow
          </h3>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', maxWidth: '280px', lineHeight: 1.6 }}>
            Cruelty-free botanical skincare, silk lip tints, and soft fragrances designed for everyday radiance.
          </p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/shop">All Products</Link>
          <Link to="/shop?category=Skincare">Skincare</Link>
          <Link to="/shop?category=Lip Care">Lip Care</Link>
          <Link to="/shop?category=Makeup">Makeup</Link>
          <Link to="/shop?category=Fragrance">Fragrance</Link>
        </div>
        <div>
          <h4>Customer Care</h4>
          <Link to="/wishlist">Saved Wishlist</Link>
          <a href="#newsletter">Glow Club</a>
          <span>Free Returns · 30 Days</span>
          <span>Support: hello@maisonglow.co</span>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} Maison Glow Botanical Beauty · Full-Stack E-Commerce
      </div>
    </footer>
  );
}