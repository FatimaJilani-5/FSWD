import { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_KEY = import.meta.env.VITE_API_KEY || 'secret-store-key';

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mg_wishlist') || '[]');
    } catch {
      return [];
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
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
    localStorage.setItem('mg_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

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
      showToast('Could not connect to backend API', 'error');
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

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      showToast(exists ? 'Removed from Wishlist' : `Saved ${product.name} to Wishlist`);
      return exists ? prev.filter((p) => p.id !== product.id) : [...prev, product];
    });
  };

  const isWishlisted = (id) => wishlist.some((p) => p.id === id);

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
        const msg = Array.isArray(json.message)
          ? json.message.join(', ')
          : json.error?.message || json.message || 'Failed to add product';
        showToast(msg, 'error');
        return false;
      }
    } catch {
      showToast('Server error adding product', 'error');
      return false;
    }
  };

  const addToCart = async (product, quantity = 1) => {
    try {
      const res = await fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          name: product.name,
          price: Number(product.price),
          quantity,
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
    const totalAmount = Number(
      cart
        .reduce((sum, item) => sum + Number(item.price) * (item.quantity || 1), 0)
        .toFixed(2)
    );

    try {
      const res = await fetch(`${API_URL}/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY,
        },
        body: JSON.stringify({
          customerName: customerDetails.customerName,
          customerEmail: customerDetails.customerEmail || 'guest@maisonglow.co',
          address: customerDetails.address,
          items: cart,
          totalAmount,
        }),
      });
      const json = await res.json();
      if (res.ok) {
        setCart([]);
        setIsCartOpen(false);
        showToast('Order placed! Thank you for shopping Maison Glow.');
        return true;
      } else {
        const msg = Array.isArray(json.message)
          ? json.message.join(', ')
          : json.error?.message || json.message || 'Checkout failed';
        console.error('Checkout error:', json);
        showToast(msg, 'error');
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
        wishlist,
        toggleWishlist,
        isWishlisted,
        searchQuery,
        setSearchQuery,
        loading,
        toast,
        isCartOpen,
        setIsCartOpen,
        isAdminOpen,
        setIsAdminOpen,
        activeReviewProduct,
        setActiveReviewProduct,
        addProduct,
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