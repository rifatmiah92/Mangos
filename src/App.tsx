/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Checkout from './components/Checkout';
import Footer from './components/Footer';
import ProductDetailsModal from './components/ProductDetailsModal';
import SuccessModal from './components/SuccessModal';
import { PRODUCTS } from './constants/products';

export default function App() {
  // Simple, powerful client-side path router
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  // Cart single checkout item state
  const [cartItem, setCartItem] = useState({
    product: PRODUCTS[0],
    quantity: 1
  });

  // Active product details modal state
  const [modalProduct, setModalProduct] = useState(null);

  // Success order trigger state (for success modal)
  const [recentOrder, setRecentOrder] = useState(null);

  // Local order tracking history store
  const [orders, setOrders] = useState(() => {
    try {
      const stored = localStorage.getItem('sovereign_mango_orders_v1');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  });

  // Sync orders with local storage
  useEffect(() => {
    try {
      localStorage.setItem('sovereign_mango_orders_v1', JSON.stringify(orders));
    } catch (e) {
      console.error('Error writing orders list to localStorage:', e);
    }
  }, [orders]);

  // Push state window path updates
  const navigate = (newPath) => {
    window.history.pushState({}, '', newPath);
    setCurrentPath(newPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync back/forward browser arrows
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update cart item quantity
  const updateCartQuantity = (newQty) => {
    if (newQty < 1) return;
    setCartItem((prev) => ({
      ...prev,
      quantity: newQty
    }));
  };

  // Triggered when product card "Order Now" gets clicked
  const handleOrderInitiation = (product) => {
    setCartItem({
      product: product,
      quantity: 1
    });
    navigate('/checkout');
  };

  // Handle successful order submissions
  const handleOrderSuccess = (newOrder) => {
    // Record in local state list
    setOrders((prev) => [newOrder, ...prev]);
    // Set for displaying the Modal
    setRecentOrder(newOrder);
  };

  // Handle closing success modal (takes user back to homepage / resets state)
  const handleCloseSuccessModal = () => {
    setRecentOrder(null);
    setCartItem({
      product: PRODUCTS[0],
      quantity: 1
    });
    navigate('/');
  };

  return (
    <div className="relative min-h-screen bg-warm-bg text-brand-dark antialiased font-sans flex flex-col justify-between">
      
      {/* Sticky Top Header Component */}
      <Header currentPath={currentPath} navigate={navigate} />

      {/* Render current view depending on URL pathname */}
      <main className="flex-grow">
        {currentPath === '/checkout' ? (
          /* Secure Checkout Sub-Page View */
          <Checkout
            cartItem={cartItem}
            updateCartQuantity={updateCartQuantity}
            onOrderSuccess={handleOrderSuccess}
            navigate={navigate}
          />
        ) : (
          /* High-Converting E-Commerce Landing Page View */
          <div className="animate-in fade-in duration-300">
            {/* 1. Hero Promo section */}
            <Hero onOrderNow={() => handleOrderInitiation(PRODUCTS[0])} />

            {/* 2. Products responsive Grid section */}
            <Products
              onDetailsClick={setModalProduct}
              onOrderConfirm={handleOrderInitiation}
            />

            {/* 3. About company story section (incorporates Wy Choose Us) */}
            <About />

            {/* 4. Customer reviews section */}
            <Reviews />

            {/* 5. FAQ section */}
            <FAQ />

            {/* 6. Lead Contact Form Section */}
            <Contact />
          </div>
        )}
      </main>

      {/* Footer brand links Section */}
      <Footer navigate={navigate} />

      {/* Product Information Details Overlay Modal */}
      {modalProduct && (
        <ProductDetailsModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
          onOrderNow={handleOrderInitiation}
        />
      )}

      {/* Order Complete Success Overlay Modal */}
      {recentOrder && (
        <SuccessModal
          order={recentOrder}
          onClose={handleCloseSuccessModal}
        />
      )}

    </div>
  );
}
