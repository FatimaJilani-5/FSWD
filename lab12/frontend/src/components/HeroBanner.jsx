import { useStore } from '../context/StoreContext';

export default function HeroBanner() {
  const { products, seedDemoProducts } = useStore();

  return (
    <section className="hero-card glass-panel">
      <div className="hero-text">
        <h1>Soft Radiance, Everyday Rituals.</h1>
        <p>
          Explore clean skincare, silk lip tints, and rosewater serums crafted for a
          dewy, luminous finish.
        </p>
        {products.length < 3 && (
          <button
            className="btn-primary"
            style={{ marginTop: '1.25rem' }}
            onClick={seedDemoProducts}
          >
            Load Curated Collection
          </button>
        )}
      </div>

      <img
        src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
        alt="Maison Glow Beauty"
        style={{
          width: '280px',
          height: '190px',
          objectFit: 'cover',
          borderRadius: '18px',
          border: '1px solid rgba(255,255,255,0.9)',
        }}
      />
    </section>
  );
}