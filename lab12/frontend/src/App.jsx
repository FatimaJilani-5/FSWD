import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/footer';
import CartDrawer from './components/CartDrawer';
import AdminModal from './components/AdminModal';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import WishlistPage from './pages/WishlistPage';
import './App.css';

export default function App() {
  const { toast } = useStore();

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
          </Routes>
        </main>
        <Footer />
        <CartDrawer />
        <AdminModal />
        {toast && <div className="toast">{toast.message}</div>}
      </div>
    </BrowserRouter>
  );
}