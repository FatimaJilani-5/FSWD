import { useState } from 'react';
import { useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import ReviewModal from './components/ReviewModal';
import AdminModal from './components/AdminModal'; // <-- 1. ADD THIS IMPORT
import NewsletterBanner from './components/NewsletterBanner';
import './App.css';

export default function App() {
  const { products, loading, toast } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Skincare', 'Lip Care', 'Makeup', 'Fragrance'];
  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => (p.category || 'Skincare') === selectedCategory);

  return (
    <div>
      <Navbar />

      <main className="container">
        <HeroBanner />

        <div className="section-header">
          <h2>Curated Essentials</h2>
          <div className="filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading beauty collection...</p>
        ) : filteredProducts.length === 0 ? (
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '18px', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)' }}>
              No products in this category yet. Click <strong>Load Curated Collection</strong> above or <strong>+ Admin</strong> in the header.
            </p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <NewsletterBanner />
      </main>

      <CartDrawer />
      <ReviewModal />
      <AdminModal /> {/* <-- 2. ADD THIS COMPONENT */}

      {toast && <div className="toast">{toast.message}</div>}
    </div>
  );
}