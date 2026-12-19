import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function NewsletterBanner() {
  const { subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    const ok = await subscribeNewsletter(email);
    if (ok) setEmail('');
  };

  return (
    <section className="newsletter-box glass-panel">
      <div>
        <h3 style={{ fontSize: '1.6rem', marginBottom: '0.25rem' }}>Join the Maison Glow Club</h3>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          Receive early access to seasonal launches and botanical skincare notes.
        </p>
      </div>
      <form className="newsletter-form" onSubmit={handleSubscribe}>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary">Subscribe</button>
      </form>
    </section>
  );
}