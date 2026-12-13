import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { cart, setIsCartOpen, setIsAdminOpen } = useStore();
  const itemCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <header className="navbar">
      <div className="brand-logo">
        Maison Glow <span className="brand-tag">Botanical Beauty</span>
      </div>
      <div className="nav-actions">
        <button className="btn-glass" onClick={() => setIsAdminOpen(true)}>
          + Admin
        </button>
        <button className="btn-primary" onClick={() => setIsCartOpen(true)}>
          Beauty Bag ({itemCount})
        </button>
      </div>
    </header>
  );
}