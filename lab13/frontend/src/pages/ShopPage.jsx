import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const { products, loading, searchQuery, setSearchQuery } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  const categories = ['All', 'Skincare', 'Lip Care', 'Makeup', 'Fragrance'];

  const handleCategory = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  let filtered = products.filter((p) => {
    const matchesCat =
      selectedCategory === 'All' || (p.category || 'Skincare') === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (sortBy === 'price-low') {
    filtered = [...filtered].sort((a, b) => Number(a.price) - Number(b.price));
  } else if (sortBy === 'price-high') {
    filtered = [...filtered].sort((a, b) => Number(b.price) - Number(a.price));
  }

  return (
    <div className="container">
      <div className="shop-header glass-panel">
        <div>
          <h1>{selectedCategory === 'All' ? 'All Beauty Essentials' : selectedCategory}</h1>
          <p>{filtered.length} products available</p>
        </div>

        <div className="shop-controls">
          <input
            type="text"
            placeholder="Filter by keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ maxWidth: '220px' }}
          />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ maxWidth: '180px' }}>
            <option value="featured">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="filter-pills" style={{ marginBottom: '1.75rem' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`pill ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => handleCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading products...</p>
      ) : filtered.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', borderRadius: '20px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>
            No matching products found. Try clearing your search or switching categories.
          </p>
        </div>
      ) : (
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}