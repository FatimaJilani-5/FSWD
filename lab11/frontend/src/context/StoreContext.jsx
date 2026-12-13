import { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

const API_URL = 'http://localhost:3000';
const API_KEY = 'secret-store-key';

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activeReviewProduct, setActiveReviewProduct] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    Promise.all([fetchProducts(), fetchCart(), fetchReviews()]).finally(() =>
      setLoading(false)
    );
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      const json = await res.json();
      setProducts(Array.isArray(json) ? json : json.data || []);
    } catch {
      showToast('Could not connect to NestJS backend on port 3000', 'error');
    }
  };

  const fetchCart = async () => {
    try {
      const res = await fetch(`${API_URL}/cart`);
      const json = await res.json();
      setCart(Array.isArray(json) ? json : json.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await fetch(`${API_URL}/reviews`);
      const json = await res.json();
      setReviews(Array.isArray(json) ? json : json.data || []);
    } catch (err) {
      console.error(err);
    }
  };

 const addProduct = async (newProduct) => {
    try {
      const res = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY,
        },
        body: JSON.stringify({
          name: newProduct.name,
          price: Number(newProduct.price),
          description: newProduct.description || 'Luxurious daily botanical formula.',
          category: newProduct.category || 'Skincare',
        }),
      });
      const json = await res.json();
      if (res.ok) {
        await fetchProducts();
        showToast(`Added "${newProduct.name}" to catalog`);
        return true;
      } else {
        const msg = Array.isArray(json.message) ? json.message.join(', ') : (json.error?.message || json.message || 'Failed to add product');
        showToast(msg, 'error');
        return false;
      }
    } catch {
      showToast('Server error adding product', 'error');
      return false;
    }
  };
  const seedDemoProducts = async () => {
    const sampleItems = [
      {
        name: 'Damask Rose Dew Serum',
        price: 42.0,
        category: 'Skincare',
        description: 'Hydrating botanical facial oil infused with cold-pressed rosehip & squalane.',
        imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: 'Silk Petal Lip Tint',
        price: 24.0,
        category: 'Lip Care',
        description: 'Weightless sheer berry stain with shea butter and vitamin E.',
        imageUrl: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: 'Peony & Blush Eau de Parfum',
        price: 78.0,
        category: 'Fragrance',
        description: 'Soft floral notes of white peony, pink peppercorn, and warm cashmere.',
        imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80',
      },
      {
        name: 'Cloud Whipped Moisturizer',
        price: 38.5,
        category: 'Skincare',
        description: 'Barrier-repairing ceramide cream for a plush, glass-skin glow.',
        imageUrl: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=600&q=80',
      },
    ];

    for (const item of sampleItems) {
      await addProduct(item);
    }
    showToast('Loaded curated beauty collection!');
  };

  const addToCart = async (product) => {
    try {
      const res = await fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          name: product.name,
          price: Number(product.price),
          quantity: 1,
        }),
      });
      if (res.ok) {
        await fetchCart();
        showToast(`Added ${product.name} to your bag`);
      }
    } catch {
      showToast('Failed to update bag', 'error');
    }
  };

  const removeFromCart = async (id) => {
    try {
      const res = await fetch(`${API_URL}/cart/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchCart();
        showToast('Item removed from bag');
      }
    } catch {
      showToast('Failed to remove item', 'error');
    }
  };

  const placeOrder = async (customerDetails) => {
    const total = cart.reduce(
      (sum, item) => sum + Number(item.price) * (item.quantity || 1),
      0
    );
    try {
      const res = await fetch(`${API_URL}/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY,
        },
        body: JSON.stringify({
          ...customerDetails,
          items: cart,
          total,
        }),
      });
      const json = await res.json();
      if (res.ok) {
        setCart([]);
        setIsCartOpen(false);
        showToast('Order placed! Thank you for shopping with Maison Glow.');
        return true;
      } else {
        showToast(json.error?.message || 'Checkout failed', 'error');
        return false;
      }
    } catch {
      showToast('Checkout connection failed', 'error');
      return false;
    }
  };

  const submitReview = async (reviewData) => {
    try {
      const res = await fetch(`${API_URL}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reviewData),
      });
      if (res.ok) {
        await fetchReviews();
        showToast('Review posted!');
        return true;
      }
    } catch {
      showToast('Could not submit review', 'error');
    }
    return false;
  };

  const subscribeNewsletter = async (email) => {
    try {
      const res = await fetch(`${API_URL}/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        showToast('Welcome to the Glow Club! Subscribed.');
        return true;
      }
    } catch {
      showToast('Subscription failed', 'error');
    }
    return false;
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        reviews,
        loading,
        toast,
        isCartOpen,
        setIsCartOpen,
        isAdminOpen,
        setIsAdminOpen,
        activeReviewProduct,
        setActiveReviewProduct,
        addProduct,
        seedDemoProducts,
        addToCart,
        removeFromCart,
        placeOrder,
        submitReview,
        subscribeNewsletter,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);