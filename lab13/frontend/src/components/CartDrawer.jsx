import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, placeOrder } = useStore();
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [address, setAddress] = useState('');

  if (!isCartOpen) return null;

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1),
    0
  );

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !address) return;
    const ok = await placeOrder({ customerName, customerEmail, address });
    if (ok) {
      setCustomerName('');
      setCustomerEmail('');
      setAddress('');
    }
  };

  return (
    <div className="overlay" onClick={() => setIsCartOpen(false)}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.75rem' }}>Your Beauty Bag</h2>
          <button className="btn-glass" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>

        {cart.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', marginTop: '2rem', textAlign: 'center' }}>
            Your bag is currently empty. Add a serum or lip tint to begin.
          </p>
        ) : (
          <>
            <div style={{ flex: 1 }}>
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                      {item.product?.name || item.name}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      ${Number(item.price).toFixed(2)} × {item.quantity || 1}
                    </div>
                  </div>
                  <button
                    className="btn-glass"
                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem' }}
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid rgba(201,107,133,0.2)', paddingTop: '1rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '1.1rem', marginBottom: '1rem' }}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <form onSubmit={handleCheckout} className="form-row">
                <input
                  type="text"
                  placeholder="Recipient Full Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  placeholder="Email Address (for receipt)"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Delivery Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.25rem' }}>
                  Complete Checkout
                </button>
              </form>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}